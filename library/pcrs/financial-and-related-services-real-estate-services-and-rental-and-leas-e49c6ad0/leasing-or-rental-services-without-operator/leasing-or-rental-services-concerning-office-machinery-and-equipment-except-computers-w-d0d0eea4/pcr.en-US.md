---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-office-machinery-and-equipment-except-computers-w-d0d0eea4
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Rental availability of office machinery, furniture and safes without operator, excluding computers

## 1. Scope and Applicability

This cross-brand category covers operating rental or hiring of all office machinery and equipment within CPC3.0 73123: photocopiers and office imaging equipment where that is their classified primary function; typewriters and dedicated word processors; accounting machinery, electronic calculators, cash registers and other calculating machines; office desks, chairs, cabinets and other office furniture; safes and similar secure office storage. Short and long rental periods are included. Every function remains in scope; one brand, copier model or material is not representative of every stratum. Classify multifunction equipment by evidenced primary function and disclose borderline cases rather than counting it in two categories. Dedicated fax/telecommunications rental belongs to 73125, computer/peripheral rental to 73124 and pure financial leasing to 71152. Rental with operator, separately sold document-production services, independent tenant business activity and the goods merely stored in a safe are excluded. Equipment operation necessary to the stated rental service is included regardless of who pays its electricity. [un-cpc3-2025]

Report imaging strata by print/copy/scan function, mono/colour, format, speed, duty capacity and marking technology; text/accounting strata by dedicated function, transaction/output capacity, media and power configuration; furniture by seating/work-surface/storage function, dimensions, load, ergonomics and construction; safes by usable volume, load and evidenced security/fire performance. A desk, safe, calculator and copier are not interchangeable outputs. Retain separate stratum results and observed activity (pages, transactions, occupied hours) alongside availability; aggregate only a disclosed physical portfolio with explicit weights, never claim cross-function equivalence. Manufacturer BOM, repair, electrical mode and treatment evidence for non-imaging machinery and safes is a required site/supplier gap, not an exclusion.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-office-machinery-and-equipment-except-computers-w-d0d0eea4 |
| classification_refs | CPC3.0 73123 |
| covered_products | Copying/office imaging; typing/dedicated word processing; accounting/calculating/cash-register machinery; office furniture; safes and similar equipment |
| excluded_products | Computers and peripherals; primary telecommunications equipment; financial leasing; operator-supplied or separately sold document-production services |
| representative_product | Qualified 24-hour duty-slot service block within one declared functional stratum, not a generic office machine |
| production_route | Acquire/subrent asset, configure and deliver, maintain availability, operate, clean/repair/refurbish, return and responsible retirement |
| market_state | Cross-brand operating short/long rental; new/used assets retain history |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provision of one specified office-equipment duty slot, meeting the declared functional stratum and quality, without operator |
| How much | 1 defined service block: one duty slot available for 24 elapsed hours; Q = H_eligible / 24 h, measured from cp_duty |
| How well | Contractually promised capability, condition, safety and response terms actually maintained; no invented security grade or copier yield |
| How long or cycle | 24 elapsed hours per block within [t0,t1); use UTC instants and elapsed seconds/3600; clip intervals to observation window; calendar months and leap days use actual endpoints |
| reference_flow_link | `reference_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Office-equipment rental availability service block |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum and primary classification; brand-independent capability and configuration; duty slot and physical asset identifiers; 24-hour block and exact window endpoints; maintained quality and downtime rules; substitution and overlapping commitments; activity and consumable coverage; observed period or full-lifecycle basis; asset history residual phase and capacity; future maintenance and terminal obligations; supplier scope and inventory expansion basis |

The count unit counts explicitly defined 24-hour rental service blocks, not physical assets. Q comes from raw elapsed time in cp_duty. Supporting property does not establish service-product identity; the unresolved reference-product UUID remains blank. Declare every qualifier.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `duty_denominator` | Office-equipment rental availability service block | Number of items | Item(s) | Q=H_eligible/(24 h). For each duty slot union qualified intervals across substitutions and clip [t0,t1); count only contract availability actually maintained at quality. Downtime, undelivered and suspended duties do not count Q. Maintained duties count despite no lessee use. Shared/partial slots use explicit contractual duty. Unknown or Q<=0 retains physical flows and blocks normalization. |
| `unit_conversion` | actual assets and inputs | native reference property | Item(s); kg; MJ; t km | Convert native units first; seconds/3600=h, 24h=one defined block, kWh*3.6=MJ. Mass requires actual weighing/configuration; no default asset mass, life or page yield. Pages, transactions, use hours and availability are not interchangeable. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared actual asset acquisition/manufacture history and condition, included service duties and metered operation, with original asset quantities, prior burden postings and downstream responsibility |
| starting_condition_role | Physical lifecycle and operating-rental attribution boundary; used acquisition is not an automatic zero-burden reset |
| product_classification_scope | CPC3.0 73123 |
| recursive_input_rule | A purchased same-category availability service is a supplier product at its native defined block reference and covered scope; expand once, exclude covered physical assets/operation locally; unresolved coverage blocks completion |
| upstream_dataset_requirement | Supplier inventory must state original reference amount R>0, compatible unit, configuration, geography/time, lifecycle stages and emissions/treatment coverage; whole-asset vector uses original size/count, never the attributed fraction as its reference |
| disclosure | Disclose observed-period, completed-life or prospective-full-life model; rights and maintenance duties; physical coverage matrix; missing primary data and identity; scenario version and uncertainty. No implicit source cutoff or guaranteed reuse benefit. |

| rule_id | Rule |
| --- | --- |
| `boundary_physical` | Include raw-material and asset manufacture/assembly, packaging, deliveries/returns, storage and idle assets, cleaning, power in all measured modes, actual paper/consumables, repair/refurbishment, responsible administration, and terminal collection/treatment. Use supplier complete assets or disaggregated BOM/manufacturing, never both for the same component. JRC device and cartridge boundaries inform separate scope checking, not extra additive cradle-to-grave copies. [jrc-imaging-2024; jrc-furniture-2017] |
| `boundary_time` | Observed-period accounting retains attributable committed future replacement, maintenance and retirement obligations separately from observed flows; it cannot be described as completed full life. Prospective full life requires evidenced scenarios for all relevant future stages, capacity and responsible beneficiaries. Allocate native lifetime obligations across their responsible lifetime beneficiaries before matching each Q. Later actual treatment replaces the matching scenario or enters a versioned reconciliation delta; it is not added again. |
| `boundary_routes` | No material cutoff, negligible furniture-use assumption, arbitrary reuse target, assumed lifetime or recycling credit is imported. Screen actual cleaning, powered furniture/safes, coatings and emissions. Return-to-rental, repair, material recovery, incineration and landfill are distinct evidenced routes. Unlisted real chemicals, component configurations, battery chemistries or residual treatments require new specific cards and identity gaps before completion. |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `assets` | Original assets and manufacturing history | required | All strata, with occurrence-specific cards | Foreground attribution and supplier coverage | Matching Q defined service blocks |
| `delivery` | Distribution and storage | required | All strata, with occurrence-specific cards | Foreground attribution and supplier coverage | Matching Q defined service blocks |
| `operation` | Duty availability and actual operation | required | All strata, with occurrence-specific cards | Foreground attribution and supplier coverage | Matching Q defined service blocks |
| `maintenance` | Cleaning repair and refurbishment | required | All strata, with occurrence-specific cards | Foreground attribution and supplier coverage | Matching Q defined service blocks |
| `administration` | Rental administration | required | All strata, with occurrence-specific cards | Foreground attribution and supplier coverage | Matching Q defined service blocks |
| `recovery` | Collection and terminal treatment | required | All strata, with occurrence-specific cards | Foreground attribution and supplier coverage | Matching Q defined service blocks |

Cards are explicit conditional candidates, not a universal BOM. Establish occurrence or absence per card; variants, other materials, batteries, parts, wastes and residues stay in category scope and require added specific cards. Never repeat supplier-covered manufacture, operation or treatment. Every cp_* link points to its process-owned protocol.

### Process: Original assets and manufacturing history (`assets`)

#### Inputs

##### Product flows

###### Electrophotographic office photocopier (`asset_copier`)

Mandatory quantity derivation: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


copier stratum; exact configuration and supplier stages.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_assets evidence.

- Selected flow: Electrophotographic office photocopier
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `jrc-imaging-2024`

###### Mechanical office typewriter (`asset_typewriter`)

Mandatory quantity derivation: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


mechanical text stratum.

UN classification establishes product/service inclusion only. The service-block definition, physical attribution and B/Q equations are authored PCR rules; supplier/foreground evidence is required for actual asset quantities and allocation.

- Selected flow: Mechanical office typewriter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`

###### Dedicated electronic word processor (`asset_wordprocessor`)

Mandatory quantity derivation: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


dedicated word-processing stratum; not general computer.

UN classification establishes product/service inclusion only. The service-block definition, physical attribution and B/Q equations are authored PCR rules; supplier/foreground evidence is required for actual asset quantities and allocation.

- Selected flow: Dedicated electronic word processor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`

###### Electronic desktop calculator (`asset_calculator`)

Mandatory quantity derivation: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


calculator stratum.

UN classification establishes product/service inclusion only. The service-block definition, physical attribution and B/Q equations are authored PCR rules; supplier/foreground evidence is required for actual asset quantities and allocation.

- Selected flow: Electronic desktop calculator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`

###### Electronic cash register (`asset_register`)

Mandatory quantity derivation: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


cash-register stratum.

UN classification establishes product/service inclusion only. The service-block definition, physical attribution and B/Q equations are authored PCR rules; supplier/foreground evidence is required for actual asset quantities and allocation.

- Selected flow: Electronic cash register
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`

###### Wood-particleboard office desk (`asset_desk`)

Mandatory quantity derivation: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


work-surface stratum; exact finish and frame.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_assets evidence.

- Selected flow: Wood-particleboard office desk
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `jrc-furniture-2017`

###### Upholstered office swivel chair (`asset_chair`)

Mandatory quantity derivation: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


seating stratum; exact upholstery and base.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_assets evidence.

- Selected flow: Upholstered office swivel chair
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `jrc-furniture-2017`

###### Steel office filing cabinet (`asset_cabinet`)

Mandatory quantity derivation: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


storage-furniture stratum.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_assets evidence.

- Selected flow: Steel office filing cabinet
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `jrc-furniture-2017`

###### Steel office safe (`asset_safe`)

Mandatory quantity derivation: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


safe stratum; exact security/fire configuration; concrete infill needs added configuration.

UN classification establishes product/service inclusion only. The service-block definition, physical attribution and B/Q equations are authored PCR rules; supplier/foreground evidence is required for actual asset quantities and allocation.

- Selected flow: Steel office safe
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Determine native B from original quantity/residual capacity by allocation_capital; divide B/Q then expand once against positive compatible supplier R; do not repeat contained components.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Distribution and storage (`delivery`)

#### Inputs

##### Product flows

###### Road freight transport by diesel lorry (`freight`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual delivery/return/collection procured; mass-distance reference; no separate supplier fuel.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_delivery evidence.

- Selected flow: Road freight transport by diesel lorry
- Flow property / unit: Mass-distance / t km
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_delivery`
- Sources: `jrc-imaging-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_freight)
  - Upper: max(H_freight)
  - Unit: t km
  - Basis: Per reference flow, independently screened by qa_matched_records for freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Corrugated cardboard transport box (`box`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual packaging supplied outside asset dataset.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_delivery evidence.

- Selected flow: Corrugated cardboard transport box
- Flow property / unit: Mass / kg
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_delivery`
- Sources: `jrc-furniture-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_box)
  - Upper: max(H_box)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for box
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`warehouse_electricity`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


metered storage/idle and handling electricity outside supplier asset/service scope.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_delivery.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_delivery`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_warehouse_electricity)
  - Upper: max(H_warehouse_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for warehouse_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Duty availability and actual operation (`operation`)

#### Inputs

##### Product flows

###### Alternating current (`operation_electricity`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual operating, ready, sleep/off and powered furniture/safe electricity; conditional nonpowered absence.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_operation evidence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-imaging-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_operation_electricity)
  - Upper: max(H_operation_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for operation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated office copy paper (`copy_paper`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual consumed paper including test/jam/spoil; no cartridge-contained duplication.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_operation evidence.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-imaging-2024`

###### Filled black toner cartridge for electrophotographic copier (`toner_cartridge`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual compatible black cartridge with contents/container/BOM boundary; colour requires separate each-colour cards.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_operation evidence.

- Selected flow: Filled black toner cartridge for electrophotographic copier
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-imaging-2024`

###### Filled black aqueous ink cartridge for office inkjet device (`ink_cartridge`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual inkjet variant; add exact device card; do not also purchase contained bulk ink.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_operation evidence.

- Selected flow: Filled black aqueous ink cartridge for office inkjet device
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-imaging-2024`

###### Black inked typewriter ribbon (`ribbon`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual mechanical/electronic text equipment ribbon use.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_operation.

- Selected flow: Black inked typewriter ribbon
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources:

###### Thermal cash-register receipt paper (`receipt_paper`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual receipt media; chemical formulation/site fate evidence needed.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_operation.

- Selected flow: Thermal cash-register receipt paper
- Flow property / unit: Mass / kg
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources:

###### Primary lithium manganese dioxide button cell (`button_cell`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual calculator/register/safe backup chemistry and cell scope; alternatives require separate specific chains.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_operation.

- Selected flow: Primary lithium manganese dioxide button cell
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources:

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Office-equipment rental availability service block (`reference_service`)

Mandatory quantity derivation: Output 1 Item(s) defined service block per reference flow; original qualified window output is Q; no supplier expansion.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


one qualified 24-hour duty block.

UN classification establishes product/service inclusion only. The service-block definition, physical attribution and B/Q equations are authored PCR rules; supplier/foreground evidence is required for actual asset quantities and allocation.

- Selected flow: Office-equipment rental availability service block
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_duty`
- Sources: `un-cpc3-2025`

##### Waste flows

##### Elementary flows

###### Ozone to air (`ozone_air`)

Mandatory quantity derivation: This process owns one measured attributable constituent/compartment direct emission B; output B/Q without supplier expansion. Reconcile supplier-contained emissions to avoid duplication.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


measured direct release from imaging operation; not supplier upstream ozone.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_operation.

- Selected flow: Ozone to air
- Flow property / unit: Mass / kg
- Amount rule: This process owns one measured attributable constituent/compartment direct emission B; output B/Q without supplier expansion. Reconcile supplier-contained emissions to avoid duplication.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ozone_air)
  - Upper: max(H_ozone_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ozone_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Formaldehyde to indoor air (`formaldehyde_air`)

Mandatory quantity derivation: This process owns one measured attributable constituent/compartment direct emission B; output B/Q without supplier expansion. Reconcile supplier-contained emissions to avoid duplication.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


measured attributable release from furniture use; compartment and collection time verified.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_operation evidence.

- Selected flow: Formaldehyde to indoor air
- Flow property / unit: Mass / kg
- Amount rule: This process owns one measured attributable constituent/compartment direct emission B; output B/Q without supplier expansion. Reconcile supplier-contained emissions to avoid duplication.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `jrc-furniture-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_formaldehyde_air)
  - Upper: max(H_formaldehyde_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for formaldehyde_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Cleaning repair and refurbishment (`maintenance`)

#### Inputs

##### Product flows

###### Polyamide office-chair caster assembly (`caster`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual chair replacement; exact assembly supplier scope.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_maintenance evidence.

- Selected flow: Polyamide office-chair caster assembly
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-furniture-2017`

###### Mechanical lock assembly for office safe (`safe_lock`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual safe repair; electronic lock variant requires own card.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_maintenance.

- Selected flow: Mechanical lock assembly for office safe
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:

###### Polyurethane furniture varnish (`varnish`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual coating formulation; split other formulations and constituent releases.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_maintenance evidence.

- Selected flow: Polyurethane furniture varnish
- Flow property / unit: Mass / kg
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-furniture-2017`

###### Isopropanol cleaning solvent (`isopropanol`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual solvent cleaning; issued/returned/consumed and prior-posting lot state.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_maintenance.

- Selected flow: Isopropanol cleaning solvent
- Flow property / unit: Mass / kg
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:

###### Tap water (`water`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual cleaning; document density for volume conversion.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_maintenance.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`repair_electricity`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual workshop repair/refurbishment energy outside complete repair suppliers.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_maintenance evidence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources: `jrc-imaging-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_electricity)
  - Upper: max(H_repair_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Isopropanol to air (`isopropanol_air`)

Mandatory quantity derivation: This process owns one measured attributable constituent/compartment direct emission B; output B/Q without supplier expansion. Reconcile supplier-contained emissions to avoid duplication.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


measured compound emission from actual cleaning; one owner here; unknown residual stays gap.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_maintenance.

- Selected flow: Isopropanol to air
- Flow property / unit: Mass / kg
- Amount rule: This process owns one measured attributable constituent/compartment direct emission B; output B/Q without supplier expansion. Reconcile supplier-contained emissions to avoid duplication.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_isopropanol_air)
  - Upper: max(H_isopropanol_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for isopropanol_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Rental administration (`administration`)

#### Inputs

##### Product flows

###### Office-equipment rental booking administration service (`booking_service`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual purchased administration per evidenced handled order including failed/cancelled orders; supplier scope.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_administration.

- Selected flow: Office-equipment rental booking administration service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_administration`
- Sources:

###### Alternating current (`admin_electricity`)

Mandatory quantity derivation: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


own administration metered attribution outside booking supplier.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_administration.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Raw records undergo native unit/stock conversion and disjoint attribution to native B; direct/already-attributed amounts bypass another share; after B/Q expand once against positive compatible R. Consumables post actual consumption and previously unposted irreversible loss, preserving prior-posting lot state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_administration`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_admin_electricity)
  - Upper: max(H_admin_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for admin_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Collection and terminal treatment (`recovery`)

#### Inputs

##### Product flows

###### Dismantling treatment of discarded electrophotographic photocopier (`weee_dismantling`)

Mandatory quantity derivation: Native B is evidenced actually treated mass assigned to the responsible duty; apply actual_treatment attribution then B/Q and expand once using positive compatible R; dispatch is not treatment proof; actuals replace scenarios.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


only actual evidenced route for waste_copier; measured treated mass, not dispatch mass; alternatives need specific route cards.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_recovery evidence.

- Selected flow: Dismantling treatment of discarded electrophotographic photocopier
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources: `jrc-imaging-2024`

###### Manual dismantling and density separation treatment of spent black toner cartridge (`cartridge_recovery`)

Mandatory quantity derivation: Native B is evidenced actually treated mass assigned to the responsible duty; apply actual_treatment attribution then B/Q and expand once using positive compatible R; dispatch is not treatment proof; actuals replace scenarios.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


Authored conditional candidate only: use when actual supplier records confirm manual dismantling followed by density separation for waste_cartridge. Feed/reference is kg of whole spent black cartridge as received, including separately quantified residual toner and container components; do not substitute cartridge count or virgin-polymer output. Match actual feed moisture/composition and supplier R. The single treatment supplier owns its included dust capture, separated residual toner, reject polymer and wash-water fates and provides actual downstream technology/acceptance records; any uncovered residue requires its own specific additional card and owner or an explicit unresolved gap. Confirm reuse/remanufacture versus this destructive treatment by actual custody; alternative routes are gaps until separately evidenced. JRC supports cartridge lifecycle scope, not this treatment technology.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_recovery evidence.

- Selected flow: Manual dismantling and density separation treatment of spent black toner cartridge
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources: `jrc-imaging-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cartridge_recovery)
  - Upper: max(H_cartridge_recovery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cartridge_recovery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Flotation deinking pulping treatment of discarded printed office paper (`paper_recycling`)

Mandatory quantity derivation: Native B is evidenced actually treated mass assigned to the responsible duty; apply actual_treatment attribution then B/Q and expand once using positive compatible R; dispatch is not treatment proof; actuals replace scenarios.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


Authored conditional candidate only: actual supplier must confirm hydrapulping with flotation deinking accepts waste_paper with its measured ink/coating/contamination. Feed/reference is kg of printed office paper as received; retain measured moisture/dry-solids conversion if supplier R is dry feed, never use recovered-pulp output without evidenced yield conversion. The treatment supplier owns covered deinking sludge, screening rejects, wastewater and final effluent/direct emissions, with actual downstream sludge/reject technologies and residual custody disclosed; uncovered actual residues need specific cards/owners or unresolved gaps. Thermal receipt paper is not assumed acceptable. Alternative non-deinking, incineration or landfill routes require separate evidence/cards. JRC supports paper-use/waste scope only, not flotation technology.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_recovery evidence.

- Selected flow: Flotation deinking pulping treatment of discarded printed office paper
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources: `jrc-imaging-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_recycling)
  - Upper: max(H_paper_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Incineration treatment of discarded thermal receipt paper (`thermal_incineration`)

Mandatory quantity derivation: Native B is evidenced actually treated mass assigned to the responsible duty; apply actual_treatment attribution then B/Q and expand once using positive compatible R; dispatch is not treatment proof; actuals replace scenarios.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


only actual evidenced route for waste_thermal; measured treated mass, not dispatch mass; alternatives need specific route cards.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_recovery.

- Selected flow: Incineration treatment of discarded thermal receipt paper
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources:

###### Energy-recovery incineration of discarded coated particleboard (`panel_incineration`)

Mandatory quantity derivation: Native B is evidenced actually treated mass assigned to the responsible duty; apply actual_treatment attribution then B/Q and expand once using positive compatible R; dispatch is not treatment proof; actuals replace scenarios.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


only actual evidenced route for waste_panel; measured treated mass, not dispatch mass; alternatives need specific route cards.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_recovery evidence.

- Selected flow: Energy-recovery incineration of discarded coated particleboard
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources: `jrc-furniture-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_panel_incineration)
  - Upper: max(H_panel_incineration)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for panel_incineration
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric arc furnace remelting treatment of separated office-safe steel scrap (`steel_recycling`)

Mandatory quantity derivation: Native B is evidenced actually treated mass assigned to the responsible duty; apply actual_treatment attribution then B/Q and expand once using positive compatible R; dispatch is not treatment proof; actuals replace scenarios.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


Authored conditional candidate only, without a supporting technology source: actual furnace/supplier acceptance must match waste_steel composition, coatings and contamination after verified separation of infill, batteries and nonsteel parts. Feed/reference is kg of accepted separated steel scrap; supplier R expressed per steel output requires measured process yield conversion, not assumed equivalence. The single remelting supplier owns covered furnace dust, slag, off-gas capture residues and emissions, documenting actual hazardous-dust and slag downstream treatment and residual responsibility; uncovered residues require specific cards/owners or a gap. Do not credit hypothetical displaced virgin steel or count safe infill as steel scrap. Other steel recovery/disposal technologies remain gaps until independently evidenced.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_recovery.

- Selected flow: Electric arc furnace remelting treatment of separated office-safe steel scrap
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_recycling)
  - Upper: max(H_steel_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Landfill treatment of discarded polyurethane upholstery foam (`foam_landfill`)

Mandatory quantity derivation: Native B is evidenced actually treated mass assigned to the responsible duty; apply actual_treatment attribution then B/Q and expand once using positive compatible R; dispatch is not treatment proof; actuals replace scenarios.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


only actual evidenced route for waste_foam; measured treated mass, not dispatch mass; alternatives need specific route cards.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_recovery evidence.

- Selected flow: Landfill treatment of discarded polyurethane upholstery foam
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources: `jrc-furniture-2017`

###### Hydrometallurgical recycling treatment of spent primary lithium manganese dioxide button cells (`cell_treatment`)

Mandatory quantity derivation: Native B is evidenced actually treated mass assigned to the responsible duty; apply actual_treatment attribution then B/Q and expand once using positive compatible R; dispatch is not treatment proof; actuals replace scenarios.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


Authored conditional candidate only; no cited JRC source verifies this chemistry/technology. Require facility-specific evidence that the complete primary lithium manganese dioxide button cells in waste_cell are accepted with evidenced lithium-metal safe deactivation/pretreatment, electrolyte containment and actual hydrometallurgical train. Feed/reference is kg of whole accepted spent cells, with cell/casing/electrolyte scope matching supplier R; neither lithium-ion cells nor recovered-metal output is equivalent. Supplier owns covered electrolyte/pretreatment residues, leach liquor, metal-bearing precipitate, filter cake, wastewater, off-gas and final residues with actual downstream treatment/acceptance evidence; missing facility or residue evidence blocks this route and remains a named gap. No metal recovery yield or substitution credit is assumed; alternative chemistries/routes need separate cards/evidence.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_recovery.

- Selected flow: Hydrometallurgical recycling treatment of spent primary lithium manganese dioxide button cells
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cell_treatment)
  - Upper: max(H_cell_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cell_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hazardous-waste incineration of spent isopropanol cleaning solvent (`solvent_incineration`)

Mandatory quantity derivation: Native B is evidenced actually treated mass assigned to the responsible duty; apply actual_treatment attribution then B/Q and expand once using positive compatible R; dispatch is not treatment proof; actuals replace scenarios.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


only actual evidenced route for waste_solvent; measured treated mass, not dispatch mass; alternatives need specific route cards.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_recovery.

- Selected flow: Hazardous-waste incineration of spent isopropanol cleaning solvent
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_solvent_incineration)
  - Upper: max(H_solvent_incineration)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for solvent_incineration
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aerobic activated sludge treatment of office-equipment cleaning wastewater (`wastewater_treatment`)

Mandatory quantity derivation: Native B is evidenced actually treated mass assigned to the responsible duty; apply actual_treatment attribution then B/Q and expand once using positive compatible R; dispatch is not treatment proof; actuals replace scenarios.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


Authored conditional candidate only, not a source-established universal route: actual facility acceptance and monitoring must confirm wastewater composition is compatible with its aerobic activated-sludge train; segregate solvents, toner, metals and hazardous batches where required by actual acceptance. Feed/reference is kg of received wet wastewater, with density/volume conversion, measured contaminant loads and supplier R matched; constituent mass is not added as another wet-water quantity. The supplier owns covered screening grit, excess/waste activated sludge, treatment off-gas, final effluent and downstream sludge treatment with actual route evidence; uncovered residuals require specific cards/owners or an explicit gap. Unknown treatability/actual technology blocks this candidate; other biological/physicochemical or hazardous-liquid routes remain evidence gaps until specifically added.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_recovery.

- Selected flow: Aerobic activated sludge treatment of office-equipment cleaning wastewater
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater_treatment)
  - Upper: max(H_wastewater_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded electrophotographic photocopier (`waste_copier`)

Mandatory quantity derivation: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


electronic equipment; separately record battery removal.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_recovery evidence.

- Selected flow: Discarded electrophotographic photocopier
- Flow property / unit: Mass / kg
- Amount rule: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources: `jrc-imaging-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_copier)
  - Upper: max(H_waste_copier)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_copier
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent black toner cartridge (`waste_cartridge`)

Mandatory quantity derivation: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual residual toner and cartridge whole mass.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_recovery evidence.

- Selected flow: Spent black toner cartridge
- Flow property / unit: Mass / kg
- Amount rule: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources: `jrc-imaging-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cartridge)
  - Upper: max(H_waste_cartridge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cartridge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded printed office paper (`waste_paper`)

Mandatory quantity derivation: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual paper dispatch; substrate ownership excludes stored documents unconnected with rental.

JRC imaging is linked only for the relevant imaging lifecycle-stage principle, not proof of this exact material, quantity, treatment technology or applicability to non-imaging strata. Exact occurrence, supplier scope and route require cp_recovery evidence.

- Selected flow: Discarded printed office paper
- Flow property / unit: Mass / kg
- Amount rule: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources: `jrc-imaging-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_paper)
  - Upper: max(H_waste_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded thermal receipt paper (`waste_thermal`)

Mandatory quantity derivation: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


chemistry and accepted route confirmed; not automatically ordinary paper recycling.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_recovery.

- Selected flow: Discarded thermal receipt paper
- Flow property / unit: Mass / kg
- Amount rule: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_thermal)
  - Upper: max(H_waste_thermal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_thermal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded coated wood-particleboard furniture panel (`waste_panel`)

Mandatory quantity derivation: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual dismantled board; composition/contamination specified.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_recovery evidence.

- Selected flow: Discarded coated wood-particleboard furniture panel
- Flow property / unit: Mass / kg
- Amount rule: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources: `jrc-furniture-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_panel)
  - Upper: max(H_waste_panel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_panel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Steel scrap from office safe (`waste_steel`)

Mandatory quantity derivation: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual separated steel; infill and hazardous parts excluded.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_recovery.

- Selected flow: Steel scrap from office safe
- Flow property / unit: Mass / kg
- Amount rule: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_steel)
  - Upper: max(H_waste_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded polyurethane chair upholstery foam (`waste_foam`)

Mandatory quantity derivation: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual removed foam; textile cover separate if present.

JRC furniture is linked only for the relevant furniture lifecycle/material/repair or end-of-life principle, not proof of this exact formulation, material quantity or treatment technology. Exact occurrence and route require cp_recovery evidence.

- Selected flow: Discarded polyurethane chair upholstery foam
- Flow property / unit: Mass / kg
- Amount rule: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources: `jrc-furniture-2017`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_foam)
  - Upper: max(H_waste_foam)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_foam
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent primary lithium manganese dioxide button cell (`waste_cell`)

Mandatory quantity derivation: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual removed cells; no lithium-ion or lead-acid substitution.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_recovery.

- Selected flow: Spent primary lithium manganese dioxide button cell
- Flow property / unit: Mass / kg
- Amount rule: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cell)
  - Upper: max(H_waste_cell)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cell
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent isopropanol cleaning solvent (`waste_solvent`)

Mandatory quantity derivation: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


actual collected solvent mixture with measured isopropanol concentration.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_recovery.

- Selected flow: Spent isopropanol cleaning solvent
- Flow property / unit: Mass / kg
- Amount rule: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_solvent)
  - Upper: max(H_waste_solvent)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_solvent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Office-equipment cleaning wastewater (`wastewater`)

Mandatory quantity derivation: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.

Original collection and normalization context: per reference flow; native B and Q match the same duty/time


wet wastewater mass distinct from solvent/solid constituent mass.

Authored conditional foreground candidate; no retained external source is claimed to establish its exact material/chemistry/technology or quantity. Keep supplier/route evidence unresolved until actually collected under cp_recovery.

- Selected flow: Office-equipment cleaning wastewater
- Flow property / unit: Mass / kg
- Amount rule: Collect native generation, storage and dispatch by custody batch; dispatch ledger amount B/Q only, no supplier expansion, and not treated quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater)
  - Upper: max(H_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Rule |
| --- | --- |
| `allocation_configuration` | Shared physical duties require disjoint availability intervals or evidenced divisible functional-capacity shares whose simultaneous sum<=1; several users/contracts alone cannot replicate one asset availability. For filled toner/ink cartridges the scope matrix distinguishes container, contents and any photoreceptor/developer parts; selecting the complete consumable supply excludes separately posting its contained toner, ink or components. Partial-use/replacement fractions derive from actual capacity and remainder; a container across repeated uses/remanufacture retains prior-posting history and adds only incremental refurbishment. Unused returns deducted from net supply receive no additional return credit. |
| `allocation_native` | Each quantity path has one owner: raw record -> native unit/stock conversion -> disjoint attribution -> native B -> B/Q -> supplier expansion. Direct/already-attributed amounts bypass another share. Native B remains a service/asset/material quantity; expanded environmental vector I never returns as native B. Rent, price and asset value are not universal physical drivers. |
| `allocation_capital` | For each original physical asset, record native original quantity N0>0 and residual fraction f in [0,1]. Freeze f and evidenced remaining capacity C>0 together at each phase opening; d for all beneficiaries, failed work and idle capacity is finite, nonnegative, complete and bounded with sum(d)<=C. Native B_a=N0*f*d_a/C, then divide by matching Q once. Prior phases plus current disjoint allocations plus remaining native burden must conserve N0. Revision uses versioned whole-history restatement or conserved remaining fraction; subtract current-phase allocations only from that phase residual. Early retirement resolves remaining burden across responsible lifetime beneficiaries with explicit reconciliation, never silently zero or wholly charged to the final reporting window. |
| `allocation_shared` | For a positive shared pool use complete finite nonnegative drivers including other customers, failed/idle capacity; denominator D>0 and 0<=d_target<=D. B_target=P*d_target/D. Zero pools bypass division; unknown positive pool/driver remains a gap. Direct trip-attributed freight and already covered assets bypass another trip/share. Returned usable assets retain original history; refurbishment adds actual incremental inputs without avoided-new-production credit. |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_duty | operation | reference_service | Contract duty and physical availability log | duty slot; asset serial; stratum; promised UTC endpoints; actual qualified endpoints; downtime; replacement pair; shared rights; window t0/t1 | Verify promised duty against physical performance; reconcile delivery, downtime, substitution, quality and cross-contract asset conflicts; clip window then union intervals and difference actual timestamps | s; h; Item(s) | Each event and window close | Complete window including unused, failed and idle | All duty slots and linked assets | H_eligible is union-hours of qualified intervals per slot; Q=H_eligible/24h; substitution overlap adds no duty output; correct incompatible overlapping physical assignments | Contract; acceptance; quality log; asset conflict matrix; reliable clock |
| cp_assets | assets | All specific cards of this process | Original assets and manufacturing history original records | row id; raw batch quantity/unit; timestamps; supplier original R and stage coverage; direct attribution or shared pool P/all d; duty slot; matching Q window; occurrence/absence evidence; original N0; manufacture/prior-owner history; original size/configuration; phase residual f; remaining C; all beneficiary/idle raw capacity-time; prior/current phase postings; revision version; retirement responsibility | Reconcile row-specific original meter, purchasing, stock and service records; confirm exact object/chemistry; preserve supplier coverage matrix/version; do not infer physical quantity from money; verify supplier reference/composition per original asset; collect evidenced remaining capacity and actual calendar time; never invert an environmental vector to asset count Mandatory derivation and reconciliation before delivery: allocation_capital native B=N0*f*d/C with frozen f/C; current remainder=N0*f minus current-phase disjoint allocations; reconcile prior phases separately; supplier expansion once after B/Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; MJ; t km; s; h | Each event and window close | Declared period plus full history and tagged future obligations | All process assets/services/beneficiaries | per reference flow | Original measurement/composition/calibration; supplier primary inventory; attribution/coverage reconciliation; signed occurrence/absence |
| cp_delivery | delivery | All specific cards of this process | Distribution and storage original records | row id; raw batch quantity/unit; timestamps; supplier original R and stage coverage; direct attribution or shared pool P/all d; duty slot; matching Q window; occurrence/absence evidence; trip id; actual load t; freight/vehicle distance km; other loads/empty legs; all storage use and idle; supplier fuel coverage | Reconcile row-specific original meter, purchasing, stock and service records; confirm exact object/chemistry; preserve supplier coverage matrix/version; do not infer physical quantity from money Mandatory derivation and reconciliation before delivery: Convert native units first; attribute raw quantity once to B; purchased product B/Q expands once against R, direct emissions B/Q do not expand, waste dispatch is ledger only; t km differs from vehicle-km; already-attributed freight bypasses another load/purpose share; retain empty and failed delivery attribution Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; MJ; t km; s; h | Each event and window close | Declared period plus full history and tagged future obligations | All process assets/services/beneficiaries | per reference flow | Original measurement/composition/calibration; supplier primary inventory; attribution/coverage reconciliation; signed occurrence/absence |
| cp_operation | operation | All specific cards of this process | Duty availability and actual operation original records | row id; raw batch quantity/unit; timestamps; supplier original R and stage coverage; direct attribution or shared pool P/all d; duty slot; matching Q window; occurrence/absence evidence; mode meter/endpoints; pages/transactions/spoil; consumable opening/purchase/issue/return/closing; lot prior-posting/unused transfer; ozone/formaldehyde constituent, compartment, sampling time and emission mass | Reconcile row-specific original meter, purchasing, stock and service records; confirm exact object/chemistry; preserve supplier coverage matrix/version; do not infer physical quantity from money Mandatory derivation and reconciliation before delivery: Convert native units first; attribute raw quantity once to B; purchased product B/Q expands once against R, direct emissions B/Q do not expand, waste dispatch is ledger only; modes are disjoint; reconcile consumption/irreversible loss from stock; unused returns deducted from net supply receive no additional credit; paper and cartridge contents/container coverage once; this process alone owns ozone/formaldehyde direct releases Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; MJ; t km; s; h | Each event and window close | Declared period plus full history and tagged future obligations | All process assets/services/beneficiaries | per reference flow | Original measurement/composition/calibration; supplier primary inventory; attribution/coverage reconciliation; signed occurrence/absence |
| cp_maintenance | maintenance | All specific cards of this process | Cleaning repair and refurbishment original records | row id; raw batch quantity/unit; timestamps; supplier original R and stage coverage; direct attribution or shared pool P/all d; duty slot; matching Q window; occurrence/absence evidence; part id/component boundary; solvent/coating opening/purchase/issue/return/closing and prior-posting; cleaning volatile constituent/air mass; waste-liquid/wastewater/solid custody cut; repair supplier coverage | Reconcile row-specific original meter, purchasing, stock and service records; confirm exact object/chemistry; preserve supplier coverage matrix/version; do not infer physical quantity from money Mandatory derivation and reconciliation before delivery: Convert native units first; attribute raw quantity once to B; purchased product B/Q expands once against R, direct emissions B/Q do not expand, waste dispatch is ledger only; issue is not consumption: deduct unused returns/staged inventory; previously unposted irreversible discard also posts upstream supply; prior-posted internal transfer is not new manufacture; reconcile isopropanol consumption, measured air, waste-liquid constituent and stocks; unexplained residual remains gap Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; MJ; t km; s; h | Each event and window close | Declared period plus full history and tagged future obligations | All process assets/services/beneficiaries | per reference flow | Original measurement/composition/calibration; supplier primary inventory; attribution/coverage reconciliation; signed occurrence/absence |
| cp_administration | administration | All specific cards of this process | Rental administration original records | row id; raw batch quantity/unit; timestamps; supplier original R and stage coverage; direct attribution or shared pool P/all d; duty slot; matching Q window; occurrence/absence evidence | Reconcile row-specific original meter, purchasing, stock and service records; confirm exact object/chemistry; preserve supplier coverage matrix/version; do not infer physical quantity from money Mandatory derivation and reconciliation before delivery: Convert native units first; attribute raw quantity once to B; purchased product B/Q expands once against R, direct emissions B/Q do not expand, waste dispatch is ledger only Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; MJ; t km; s; h | Each event and window close | Declared period plus full history and tagged future obligations | All process assets/services/beneficiaries | per reference flow | Original measurement/composition/calibration; supplier primary inventory; attribution/coverage reconciliation; signed occurrence/absence |
| cp_recovery | recovery | All specific cards of this process | Collection and terminal treatment original records | row id; raw batch quantity/unit; timestamps; supplier original R and stage coverage; direct attribution or shared pool P/all d; duty slot; matching Q window; occurrence/absence evidence; custody batch; generated G; opening S0/closing S1; dispatch D; actual treated T; receiver/route; composition/moisture; treatment supplier R/residual coverage; scenario id/later actual; terminal responsibility/beneficiaries | Reconcile row-specific original meter, purchasing, stock and service records; confirm exact object/chemistry; preserve supplier coverage matrix/version; do not infer physical quantity from money; reconcile weights, handoff manifests and actual treatment certificates; identify every actual residue fate; dispatch ledger does not require completed treatment Mandatory derivation and reconciliation before delivery: Measured dispatch D primary; S0+G-D=S1 reconciles without adjusting D again; T independent of D by custody batch; assign native T to terminal responsible beneficiaries as B, then B/Q expands once by treatment supplier R; one downstream residue owner; pending treatment gap/tagged scenario is replaced by actual Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; MJ; t km; s; h | Each event and window close | Declared period plus full history and tagged future obligations | All process assets/services/beneficiaries | per reference flow | Original measurement/composition/calibration; supplier primary inventory; attribution/coverage reconciliation; signed occurrence/absence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_blocks | reference_service | Q=H_eligible/(24 h); H_eligible=union qualified elapsed seconds per duty slot/3600; one asset cannot meet incompatible simultaneous promises; substitutes do not create second output | H_eligible; cp_duty | Q | |
| native_attribution | all inventory rows | Obtain native B by allocation_native, allocation_shared and allocation_capital; zero shared pool bypasses division, positive pool requires complete nonnegative drivers; freeze capital phase residual/capacity together | N0; f; C; d; P; D; cp_assets; cp_delivery; cp_operation; cp_maintenance; cp_administration | B | |
| actual_treatment | treatment service cards | Allocate actual treated T across lifetime terminal responsibility to native B; dispatch D is ledger only and not added to T; actual replaces scenario or versioned delta | T; D; cp_recovery | B_treatment | |
| typed_inventory | all inventory rows | I=Σ_p[(B_p/Q)/R_p*V_p]+Σ_t[(B_t/Q)/R_t*V_t]+E/Q+I_inherited. p is disjoint purchased products; t is locally responsible actual treatment, with mutually exclusive coverage; R>0 and unit-compatible. E is native direct elementary vector, no expansion. Inherited unnormalized attributable total divides by matching Q; already normalized compatible vector stays unchanged without expansion; unknown basis remains gap. Reference output and waste-dispatch ledger are excluded from I. | B_p; B_t; Q; R_p; R_t; V_p; V_t; E; I_inherited; cp_recovery | I | |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

These are PCR-authored accounting rules for physical/service attribution, not numerical equations claimed as JRC mandates.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_scope | all strata | Complete function/configuration/lifecycle; copiers cannot represent furniture/safes; primary-classification conflict requires review | Contracts, physical specifications, primary use and supplier stage matrix |
| quality_measurement | all quantities | Trace raw quantity/unit/window/Q/attribution/lot prior-posting/supplier R; missing quantities block complete normalized result | Calibration, clocks, weights, ledgers and versioned reconciliation |
| quality_limits | future stages and sources | Separate observations/projections/gaps; do not import JRC sample life, material share, negligible-use, recycling credit or procurement targets | Supplier evidence, scenario version and sensitivity analysis |

### Synthetic dimensional checks

These nonunit examples test authored bookkeeping only; they are not observed equipment quantities or empirical defaults.

- One promised duty in a 72 h window is served by asset A during [0,30) h and substitute B during [24,60) h. The qualified union is 60 h, so Q=2.5 blocks, not 66/24; the final 12 h unavailable duty contributes no Q but retains its responsible costs. B does not create a second output during the 6 h overlap. If A is also assigned to an incompatible simultaneous duty during [12,18) h, correct the asset conflict before accepting either claim; independent evidenced multi-asset duties can be counted separately.
- One original asset has N0=1 Item(s), prior-phase posted fraction 0.35 and frozen phase opening f=0.65. Remaining evidenced capacity is 120 days*24 h/day=2880 h. Raw target duty 9 days*24=216 h gives d/C=0.075 and native B_target=0.04875 Item(s). Other beneficiaries occupy 37 days and idle capacity 14 days: their postings are 0.2004166667 and 0.0758333333 Item(s). Current-phase total is 0.325, remaining is 0.325; 0.35+0.325+0.325=1. A revised phase freezes f_new=0.325 with remaining C_new=60 days*24=1440 h; a new 6-day duty derives 144/1440=0.1 and B_new=0.0325. Do not subtract the old 0.35 again from the already residual phase. For the target's 9 available days, Q=9 blocks and B_target/Q=0.0054166667 Item(s)/block. Full original-asset supplier reference remains R=1 Item(s), never 0.04875.
- Direct attributable electricity is 66 kWh; a separate 15 kWh shared pool has target driver 3 h and complete all-beneficiary/idle denominator 10 h. B=66+15*3/10=70.5 kWh=253.8 MJ. At Q=2.5 blocks, native B/Q=101.52 MJ/block. A synthetic supplier inventory with R=3.6 MJ and a single illustrative component V=6 kg gives I=169.2 kg/block; this illustrative component is not an emission factor. Do not feed 169.2 back as electricity B, share it again or divide by Q again. If a compatible inherited vector is already 4 kg/block, add 4 unchanged; an unnormalized attributable total of 10 kg divides by Q to the same 4 kg/block.
- Waste opening S0=3 kg, generation G=11 kg and measured dispatch D=8 kg leave S1=6 kg. Actual treated T=5 kg is separate, leaving 3 kg of this dispatch pending; at Q=2.5, actual treatment basis is 2 kg/block, not 8/2.5 or (8+5)/2.5. If an 8 kg treatment scenario was recorded, replace its treated 5 kg portion with actual evidence and retain only the tagged 3 kg pending scenario; do not add actual 5 kg to the original 8 kg scenario. Any treatment residue outside supplier scope requires its own specific card/gap.
- An unposted solvent lot opens with 5 kg and receives 4 kg. Gross issue 6 kg with unused return 1 kg gives actual consumption 5 kg and closing unposted stock 4 kg. With independently evidenced isopropanol air 1.5 kg and 7 kg collected wet solvent waste at 50% isopropanol, the constituent balance is 5=1.5+3.5 kg. Post upstream consumed solvent 5 kg once, direct isopropanol 1.5 kg once, and wet waste 7 kg on its separate custody/treatment basis. The remaining unposted 4 kg retains its state through transfers. A previously posted transferred child quantity must not generate new upstream supply; unknown residual is not presumed air.

## 9. Validation Rules

| rule_id | Rule |
| --- | --- |
| `validate_identity` | Require every exact stratum, duty qualifier, original asset reference, supplier coverage and selected atomic identity; blank UUID is unresolved, not a generic substitute. Count property verifies neither a rental product nor implicit time equivalence. Record signed absence evidence for conditional rows; unlisted actual flows require specific additions. |
| `validate_quantity` | Reject missing/nonpositive Q, incompatible function aggregation, overlapping incompatible physical assignments, unsupported future stages, nonconserved phases, missing prior-posting state, duplicate supplier scope or a second Q/share/expansion. Keep performed and skipped checks explicit; unsupported finite algebra remains manual review, not methodological approval. |
| `validate_fate` | Reconcile waste generation, opening/closing stock, dispatch and actually treated quantity separately by custody batch. Dispatch does not prove treatment. Every actual downstream residue has one supplier-covered owner or specific added card/gap. Pending treatment is an explicit gap or tagged scenario, later replaced. Direct releases require constituent and compartment evidence; unexplained mass residual is not an air emission. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Function-stratified normalized rental-availability inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Rental studies matching function/quality/duration/lifecycle basis |
| excluded_use | Unqualified cross-function comparison, complete conclusions with missing Q, rent-only footprint, undisclosed projections, automatic recovery credits |
| required_metadata | functional stratum and primary classification; brand-independent capability and configuration; duty slot and physical asset identifiers; 24-hour block and exact window endpoints; maintained quality and downtime rules; substitution and overlapping commitments; activity and consumable coverage; observed period or full-lifecycle basis; asset history residual phase and capacity; future maintenance and terminal obligations; supplier scope and inventory expansion basis |
| required_quality_disclosure | Identity gaps, absence evidence, source boundaries, period/future obligations, skipped checks and uncertainty |
| update_trigger | Changed configuration/duty, availability, capacity, life, treatment route, supplier scope or actual replacement of scenario |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF396-399. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Parent operating-rental and complete 73123 inclusions/exclusions; not lifecycle quantities |
| `jrc-imaging-2024` | official_guidance | Bernad Beltran, D., Alfieri, F., Spiliotopoulos, C. Imaging equipment and its consumables. Preparatory Study for Ecodesign. JRC134590, 2024, doi:10.2760/389662; PDF13-15,170-173,176-177. https://publications.jrc.ec.europa.eu/repository/bitstream/JRC134590/qr/JRC134590_01.pdf | Device/cartridge, operational modes, paper and refurbishment-stage scope; preparatory study, not current law. Printed-page FU does not replace rental availability; no sample parameter/credit adoption |
| `jrc-furniture-2017` | official_guidance | Donatello, S., Gama Caldas, M., Wolf, O. Revision of EU Green Public Procurement (GPP) criteria for Furniture. Technical Report: Final version. JRC107824, August 2017, doi:10.2760/14246; PDF18-21,23-26,113-116. https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/contentype/product_group_documents/1581683289/TR_Furniture_Final_05_09_2017.pdf | Furniture materials/manufacture/packaging/distribution/use/refurbishment/separated terminal routes; historical voluntary procurement study, not current law. Its 5% material scope exclusion, negligible-use statement and 50% reuse example are not adopted. Safes and non-imaging machinery still require independent supplier/foreground evidence |
