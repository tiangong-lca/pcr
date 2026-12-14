---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.veterinary-services-for-pet-animals
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Veterinary services for pet animals

## 1. Scope and Applicability

This category covers the full UN pet-animal veterinary category across providers, brands and pet species: hospital and nonhospital medical, surgical and dental services aimed at curing, restoring or maintaining animal health; hospital, laboratory and technical services; and dietary recommendations. Livestock and other-animal services are separately classified by actual animal population. One dog, clinic, method, procedure or candidate resource route never defines the whole category. `unsd-cpc3-2025` supports identity only.

This is environmental resource and responsibility accounting, not clinical advice. It provides no drug dose, diagnostic threshold, treatment choice, universal clinical recipe or assumed animal outcome. Candidate resource cards are conditional illustrations, without empirical use rates; actual alternative chemicals, medicines, materials, transport, feeds, energy, sample methods, waste and treatment need specific atomic cards and evidence. A declared advice-only episode does not require anaesthesia or imaging. Clinical choice remains outside this PCR.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.veterinary-services-for-pet-animals |
| classification_refs | CPC 3.0 83510 |
| covered_products | Full medical/surgical/dental, hospital/nonhospital, laboratory/technical and dietary-advice strata for pet animals |
| excluded_products | Livestock83520, other animals83590; unrelated husbandry, grooming or boarding; separately scoped lifelong owner care |
| representative_product | One documented accepted pet veterinary episode, with actual function and finite obligations |
| production_route | Intake → actual care/technical/advice strata → accepted service/report → finite follow-up and waste settlement |
| market_state | Delivered service; unsuccessful clinical outcome does not erase resources |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contract-defined pet veterinary function within the full category |
| How much | 1 accepted qualified service episode; animal, visit, sample and procedure extent declared |
| How well | Documented actual service/method quality, acceptance and case mix; no cure or diagnostic guarantee |
| How long or cycle | Actual interval and finite contracted follow-up/report/waste responsibilities with deadlines |
| reference_flow_link | `reference_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified veterinary service episode for pet animals (identity unresolved) |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pet species and care population; hospital or nonhospital setting and provider scope; medical surgical dental laboratory technical or dietary function strata; episode definition animal visit specimen and method extent; actual case mix quality and acceptance without cure guarantee; original accepted Q and failure or withdrawal responsibility; service interval and finite included follow-up deadline; supplier inclusions native carried asset and stock histories; sample custody specific chemical fates and waste completion; shared drivers pending versions and unresolved routes |

Declare all ten qualifiers in dataset metadata or equivalent referenced fields. Count support does not identify the veterinary service or make unlike case mixes comparable.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount1; original Q finite positive compatible accepted episodes; staff-hours, animal visits, samples and clinical successes are not interchangeable output counts. |
| `power_units` | electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh=sum(W*h)/1000; MJ=kWh*3.6; preserve nonoverlapping actual care, technical and advice intervals. |
| `chemical_mass` | chemicals and waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use actual gross-mixture mass or separately identified component mass; density/temperature and gas pressure/composition required for volume conversions. No fixed dose, emission fraction or waste yield. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual contracted episode with opening asset/manufacture stock, chemical compartments, sample custody and waste obligations |
| starting_condition_role | Observed starting state; neither free inherited burden nor repeated manufacture |
| product_classification_scope | Complete pet veterinary scope in section1 across actual species and functions |
| recursive_input_rule | Record one compatible purchased complete veterinary/laboratory service, inspect supplier inclusions and avoid re-expanding included internal resources |
| upstream_dataset_requirement | Matched chemical formulation, equipment configuration or exact service; finite positive S, property/unit, included stages, geography and period |
| disclosure | All actual strata and resources, capital/operating separation, failures/idle, native/carried histories, stock loss, custody, finite duties, specific waste completion and gaps |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `b_scope` | full veterinary scope | Cover hospital/nonhospital medical, surgical, dental, laboratory/technical work and dietary recommendations across all pet species and providers. Route cards do not narrow the category; define actual strata before accounting. | `unsd-cpc3-2025` |
| `b_resources` | attributable service | Collect upstream resource manufacture, actual operating electricity, shared overhead, capital shares, failed/idle work, direct emissions, loss, waste and finite closeout duties. Client animal lifelong feeding, excretion and owner care beyond the finite service are separate goal/scope studies; no health-benefit or avoided-care credits. Include actual inpatient feeding or travel with separate atomic resources, never omit it as client care. Detailed ledger policy is authored candidate policy, informed generally by GHG principles, not an empirical veterinary rule. | `ghg-product-2011` |
| `b_new_routes` | missing actual exchanges | Every actual drug/formulation, anaesthetic species, sterilant, detergent, gas, water grade, consumable, packaging, specimen transport, animal feed, wastewater, tissue, sharps or other waste needs one exact atomic identity and process-owned protocol. Blank UUID is an identity gap, never evidence of absence. Candidate cards do not validate uncited routes or authorize medical practice. | `ghg-product-2011` |
| `b_external` | purchased service | Verify complete supplier scope and finite positive compatible reference S before input expansion; supplier-included work, reagents, power, treatment or transport cannot be collected a second time internally. Preserve excluded obligations with original Q. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `care` | Pet medical, surgical, dental and hospital care | conditional | actual contracted care or internal clinical follow-up | foreground service stage | original cohort Q accepted episodes |
| `technical` | Pet laboratory and technical work | conditional | actual internal technical work or purchased laboratory service | foreground service stage | original cohort Q accepted episodes |
| `advice` | Intake, dietary advice, reporting and closure | required | all accepted episodes, including dietary-advice-only episodes | foreground service stage | original cohort Q accepted episodes |
| `settle` | Waste custody and conditional completed treatment | conditional | actual generated waste or historical cohort obligation | foreground service stage | original cohort Q accepted episodes |

### Process: Pet medical, surgical, dental and hospital care (`care`)

#### Inputs

##### Product flows

###### Alternating current (`care_power`)

Allocate measured clinical and hospital electricity, including actual internal follow-up, sterilizer operation and assigned standby; subtract technical/advice submeters and supplier-included loads.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocate measured clinical and hospital electricity, including actual internal follow-up, sterilizer operation and assigned standby; subtract technical/advice submeters and supplier-included loads.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_care_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_care_power)
  - Upper: max(H_care_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for care_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable mains water (`potable_water`)

Meter actual supplied potable-grade water for the clinical route; sterilizer distilled water or other actual grade needs a separate card.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m3
- Amount rule: Meter actual supplied potable-grade water for the clinical route; sterilizer distilled water or other actual grade needs a separate card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_potable_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_potable_water)
  - Upper: max(H_potable_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for potable_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Isoflurane liquid, CAS 26675-46-7 (`isoflurane_supply`)

Conditional actual isoflurane use only. Eligible native manufacture covers allocated consumed plus irreversible unused loss; previously posted or carried manufacture is excluded from new supplier calls. Physical charge is not automatically air emission.

- Selected flow: Isoflurane liquid, CAS 26675-46-7
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual isoflurane use only. Eligible native manufacture covers allocated consumed plus irreversible unused loss; previously posted or carried manufacture is excluded from new supplier calls. Physical charge is not automatically air emission.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_isoflurane_supply`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_isoflurane_supply)
  - Upper: max(H_isoflurane_supply)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for isoflurane_supply
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Compressed medicinal oxygen gas (`oxygen_supply`)

Actual oxygen route only; allocated cylinder draw and irreversible unused loss on a mass basis with matched gas-only supplier reference; cylinder manufacture is separate.

- Selected flow: Compressed medicinal oxygen gas
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual oxygen route only; allocated cylinder draw and irreversible unused loss on a mass basis with matched gas-only supplier reference; cylinder manufacture is separate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_oxygen_supply`
- Sources: `ghg-product-2011`

###### Aqueous ethanol solution, 70% ethanol by mass (`ethanol_solution`)

Conditional exact purchased formulation only, never a clinical recommendation. Record gross solution used plus irreversible unused loss; ethanol component, packaging and residual waste remain separate. Other formulations need separate identity.

- Selected flow: Aqueous ethanol solution, 70% ethanol by mass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional exact purchased formulation only, never a clinical recommendation. Record gross solution used plus irreversible unused loss; ethanol component, packaging and residual waste remain separate. Other formulations need separate identity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol_solution`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol_solution)
  - Upper: max(H_ethanol_solution)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol_solution
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sterile stainless-steel scalpel blade (`steel_blade`)

Actual blade type and sterile pack; count used and irreversibly discarded unused blades; compatible blade-only manufacture excludes separately recorded pack and handle.

- Selected flow: Sterile stainless-steel scalpel blade
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual blade type and sterile pack; count used and irreversibly discarded unused blades; compatible blade-only manufacture excludes separately recorded pack and handle.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steel_blade`
- Sources: `ghg-product-2011`

#### Outputs

##### Elementary flows

###### Isoflurane emission to air (`isoflurane_air`)

Only species-specific measured or validated modelled release to air, with separate unused stock, circuit, patient-return, capture, recovery, non-air fate and unknown compartments; no combustion CO2 formula and no supplier expansion.

- Selected flow: Isoflurane emission to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only species-specific measured or validated modelled release to air, with separate unused stock, circuit, patient-return, capture, recovery, non-air fate and unknown compartments; no combustion CO2 formula and no supplier expansion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_isoflurane_air`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_isoflurane_air)
  - Upper: max(H_isoflurane_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for isoflurane_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Pet laboratory and technical work (`technical`)

#### Inputs

##### Product flows

###### Digital veterinary X-ray imaging apparatus (`xray_asset`)

Actual digital apparatus configuration only. Native D=R*d/C eligible for compatible manufacture; carried vector D_V posts directly once; physical use with manufacture already posted makes zero manufacturing calls. Electricity is separate.

- Selected flow: Digital veterinary X-ray imaging apparatus
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual digital apparatus configuration only. Native D=R*d/C eligible for compatible manufacture; carried vector D_V posts directly once; physical use with manufacture already posted makes zero manufacturing calls. Electricity is separate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_xray_asset`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_xray_asset)
  - Upper: max(H_xray_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for xray_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`technical_power`)

Actual internal imaging/laboratory power and assigned idle resources; include repeat/failed work, exclude care/advice meter intervals and complete purchased-service loads.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual internal imaging/laboratory power and assigned idle resources; include repeat/failed work, exclude care/advice meter intervals and complete purchased-service loads.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_technical_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_technical_power)
  - Upper: max(H_technical_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for technical_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Additive-free polypropylene specimen tube with polypropylene cap (`pp_tube`)

One actual tube-plus-cap product configuration, with compatible whole-product supplier reference. Consumed and irreversible unused-loss portions include original manufacturing status; specimens are not the tube manufacture.

- Selected flow: Additive-free polypropylene specimen tube with polypropylene cap
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: One actual tube-plus-cap product configuration, with compatible whole-product supplier reference. Consumed and irreversible unused-loss portions include original manufacturing status; specimens are not the tube manufacture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pp_tube`
- Sources: `ghg-product-2011`

###### Canine whole-blood complete blood count laboratory service (`outsourced_blood_count`)

Conditional canine whole-blood method-qualified purchased service per accepted report; verify sample transport, reagents, repeats, custody and waste inclusions. Other species, matrices or methods need separate cards; no diagnostic threshold.

- Selected flow: Canine whole-blood complete blood count laboratory service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional canine whole-blood method-qualified purchased service per accepted report; verify sample transport, reagents, repeats, custody and waste inclusions. Other species, matrices or methods need separate cards; no diagnostic threshold.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_outsourced_blood_count`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_outsourced_blood_count)
  - Upper: max(H_outsourced_blood_count)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for outsourced_blood_count
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Intake, dietary advice, reporting and closure (`advice`)

#### Inputs

##### Product flows

###### Alternating current (`advice_power`)

Actual intake, dietary-advice, reporting and finite report-correction electricity including an actual internal follow-up report; no overlap with care or technical resources.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual intake, dietary-advice, reporting and finite report-correction electricity including an actual internal follow-up report; no overlap with care or technical resources.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_advice_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_advice_power)
  - Upper: max(H_advice_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for advice_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Qualified veterinary service episode for pet animals (identity unresolved) (`reference_service`)

Fixed output 1 per declared reference service; original Q counts compatible accepted episodes, not clinical success, number of visits, animals, samples or staff-hours.

- Selected flow: Qualified veterinary service episode for pet animals (identity unresolved)
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reference_service`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste custody and conditional completed treatment (`settle`)

#### Inputs

##### Product flows

###### Saturated-steam autoclave disinfection service for infectious stainless-steel scalpel blades (`steam_sharps_treatment`)

Conditional actual qualified operator and compatible blade-only feed, free of separately excluded pharmaceutical/chemical/radioactive contamination. Scope: received segregated blades through completed validated saturated-steam cycle and release of disinfected blades; steam, power, operation and cycle residues included. Transport, container manufacture and downstream treated-blade disposal excluded and separately unresolved until evidenced. Use completed-input S only; no default yield, legal qualification or credit.

- Selected flow: Saturated-steam autoclave disinfection service for infectious stainless-steel scalpel blades
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual qualified operator and compatible blade-only feed, free of separately excluded pharmaceutical/chemical/radioactive contamination. Scope: received segregated blades through completed validated saturated-steam cycle and release of disinfected blades; steam, power, operation and cycle residues included. Transport, container manufacture and downstream treated-blade disposal excluded and separately unresolved until evidenced. Use completed-input S only; no default yield, legal qualification or credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steam_sharps_treatment`
- Sources: `who-waste-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steam_sharps_treatment)
  - Upper: max(H_steam_sharps_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steam_sharps_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Infectious used stainless-steel scalpel blades (`infectious_steel_sharps`)

Actual newly discarded infectious used blade mass, excluding container tare and previously generated opening waste; generation alone makes zero supplier calls.

- Selected flow: Infectious used stainless-steel scalpel blades
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual newly discarded infectious used blade mass, excluding container tare and previously generated opening waste; generation alone makes zero supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_infectious_steel_sharps`
- Sources: `who-waste-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_infectious_steel_sharps)
  - Upper: max(H_infectious_steel_sharps)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for infectious_steel_sharps
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded liquid isoflurane residue (`isoflurane_residue`)

Weigh actual discarded liquid separately from vapor or captured media, preserve chemistry and original Q; its treatment technology remains an explicit gap unless independently evidenced.

- Selected flow: Discarded liquid isoflurane residue
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Weigh actual discarded liquid separately from vapor or captured media, preserve chemistry and original Q; its treatment technology remains an explicit gap unless independently evidenced.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_isoflurane_residue`
- Sources: `who-waste-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_isoflurane_residue)
  - Upper: max(H_isoflurane_residue)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for isoflurane_residue
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `a_once` | allocation and expansion | Subdivide first. For an indivisible positive pool use finite nonnegative drivers and a finite positive total across every beneficiary, including failures and idle responsibility. Known zero pool bypasses division; unknown is not zero. Allocate native amounts to original cohorts first; only eligible upstream product/service INPUT q_native calls compatible supplier q_native/S. S is finite positive with matched property/unit and boundary, distinct from carried V. Add direct/carried vectors once; divide total cohort vector by finite positive original Q once. Output waste generation, reference service and direct elementary emissions make zero supplier calls. | `ghg-product-2011` |
| `a_asset` | original manufacture and capacity | For every original manufacturing stage separate finalized manufacture, eligible unexpanded native R and already expanded carried V; no portion occupies two states. Validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original histories and finite signed vector V before EVERY branch. d=0 leaves R,V,C/history unchanged without division even C=0 with remaining burden. Positive d requires C>0: native D=R*d/C, R_next=R-D, or carried D_V=V*d/C, V_next=V-D_V, mutually exclusive for each portion; both C_next=C-d. Known zero burden bypasses division after validation but positive use still reduces capacity. Manufacturing-posted physical use calls no manufacture. C-only prospective revision preserves N0, history,R,V. Retirement assigns residual R/V to evidenced responsible output cohorts, never a zero-output sink. Unknown responsibility remains a gap. | `ghg-product-2011` |
| `a_stock` | consumables and gas | Physical opening+receipts=use+irreversible unused loss+returns+closing plus separately evidenced other transfers. Reconcile consumed physical history separately from manufacture finalized history. Eligible native consumed+loss portions expand once; already posted manufacture or carried physical movement makes zero new calls, carried vector posts once. Preserve paired recovery/refill/return without manufacturing the recovered substance again. Weigh gross mixtures separately from components; unknown chemical fate is never air by subtraction. | `ghg-product-2011` |
| `a_custody` | waste and sample custody | Nonwaste retained/returned specimens are custody, not waste generation. Onsite closing=onsite opening+new generation-dispatch; transit closing=transit opening+dispatch-receipt; operator pending closing=operator opening+receipt-completion; record returns/transfers/losses separately in each compartment. Do not generate opening waste again or redispatch already received waste. Actual treatment belongs to original generating Q, including historical waste, not equipment lifetime shares. Only verified completed compatible feed invokes the actual specific treatment input. Replace matched pending/scenario by incremental actual completion once, or post versioned delta with unique settlement key; disclose residual and downstream gaps. | `ghg-product-2011` |
| `a_followup` | finite internal clinical/report duty | Record finite follow-up as nonexchange cp_followup with original event/cohort Q, contract deadline, versions, matched forecast, pending extent, actual performing care/technical/advice protocols and unique settlement key. It is not a purchased support session or durable asset fraction. Actual internal examination and actual reporting resources both retain their performing process; replace only remaining forecast by incremental actual resources once. Ongoing animal care outside the finite duty is a separately scoped study. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Every exchange protocol aggregates per declared reference flow: allocate actual cohort-native quantity before eligible input expansion, add direct/carried vectors, and normalize original Q once under a_once. The row-specific measurements and all ledger conditions remain mandatory.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_care_power` | `care` | Alternating current | collected foreground record | meter start/end; time; W; h; clinical equipment ID; follow-up event ID; assigned standby; site total; technical/advice exclusions; all beneficiary drivers | Calibrated electricity meter and disjoint equipment/time logs; W*h/1000 kWh then *3.6 MJ. | MJ | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Meter calibration and complete clinical/follow-up versus technical/reporting reconciliation |
| `cp_potable_water` | `care` | Potable mains water | collected foreground record | water meter start/end; calibration; grade; site; cleaning cycles; shared driver; included supplier water | Calibrated water meter, supply specification and disjoint cycle records; no electricity-meter proxy. | m3 | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Water meter and supply-grade evidence |
| `cp_isoflurane_supply` | `care` | Isoflurane liquid, CAS 26675-46-7 | collected foreground record | chemical CAS and lot; opening unconsumed physical stock; receipts; use; return; unused irreversible loss; closing stock; native eligible versus posted/carried manufacture; transfer pairing; density temperature if volume; fate of each loss | Weigh bottles and reconcile stock separately from vaporizer/capture compartments and original manufacturing ledger; no prescribed dose or loss fraction. | kg | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Lot specification, scale calibration, original native/carried/posted history and loss-fate evidence |
| `cp_oxygen_supply` | `care` | Compressed medicinal oxygen gas | collected foreground record | gas grade; cylinder tare/full/closing mass; return; transfer; unused loss; leak fate; manufacture ledger; pressure temperature composition if gas-volume conversion | Calibrated weighing or validated gas metering and actual state equation; separate physical and manufacturing balances. | kg | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Supplier purity certificate, cylinder mass logs and conversion validation |
| `cp_ethanol_solution` | `care` | Aqueous ethanol solution, 70% ethanol by mass | collected foreground record | supplier formulation and batch; gross opening receipts use return loss closing; measured mass fraction; packaging boundary; prior manufacture postings; recovered liquid; specific fate evidence | Weigh gross mixture, verify purchased concentration; do not infer waste gross mass or air fate from ethanol component. | kg | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Actual formulation certificate, stock balance, separate packaging and fates |
| `cp_steel_blade` | `care` | Sterile stainless-steel scalpel blade | collected foreground record | blade model alloy; sterile pack boundary; count opening receipts used loss return closing; original manufacture status; measured per-blade mass; sharps batch | Count stock and use records; weigh representative actual blade configuration for count-to-mass only. | Item(s) | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Model, pack exclusions, counts, mass measurements and sharps cross-reference |
| `cp_xray_asset` | `technical` | Digital veterinary X-ray imaging apparatus | collected foreground record | asset serial; generator detector console and included shielding; acquisition original N0; finalized native portions; unexpanded R; finite signed carried V; original manufacture phase; remaining compatible C; actual d; failed/idle beneficiaries; prospective revisions; retirement residual owner | Original asset and expansion ledger, evidenced remaining operating-minute capacity and complete beneficiary use logs; no mass or lifetime default. | Item(s) | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Original conserved manufacture, configuration scope, C/d evidence and retirement responsibility |
| `cp_technical_power` | `technical` | Alternating current | collected foreground record | technical submeter; apparatus serial; active idle and repeat interval; W; h; sample/event ID; purchased-service exclusions; allocation drivers | Calibrated meter or validated disjoint power/time integration, then kWh*3.6. | MJ | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Meter/time logs, sample linkage and complete nonoverlapping site reconciliation |
| `cp_pp_tube` | `technical` | Additive-free polypropylene specimen tube with polypropylene cap | collected foreground record | tube capacity resin cap and additives specification; count opening receipts use unused loss returns closing; whole-product manufacture history; specimen mass/custody; discard event | Count actual tube-plus-cap stock; preserve tube and sample ledgers independently; never infer whole tubes from sample aliquot volume. | Item(s) | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Actual product configuration, stock reconciliation and specimen/discard separation |
| `cp_outsourced_blood_count` | `technical` | Canine whole-blood complete blood count laboratory service | collected foreground record | supplier method species matrix sample count; order/report IDs; acceptance; supplier reference S; included transport reagent custody repeats waste; excluded duties; original Q | Read actual report and supplier boundary; count compatible accepted units; do not also expand supplier-included materials internally. | Item(s) | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Method/supplier qualification and complete inclusion/exclusion reconciliation |
| `cp_advice_power` | `advice` | Alternating current | collected foreground record | report/advice event; work interval; workstation meter W h; finite follow-up ID; shared office pool; care/technical exclusions; beneficiary drivers | Meter reporting workstation or validated integration; reconcile separate examination and reporting intervals, shared loads and original cohort. | MJ | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Workstation logs, accepted report and shared-load reconciliation |
| `cp_infectious_steel_sharps` | `settle` | Infectious used stainless-steel scalpel blades | collected foreground record | original generating cohort Q; blade/discard batch; gross tare net mass; newly designated waste; onsite transit operator opening; dispatch receipt completed; storage transport return and loss; downstream operator evidence | Calibrated segregated weighing and batch custody ledger; unused noninfectious blades or other sharps get distinct actual cards. | kg | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Net-mass evidence and each custody compartment separately reconciled |
| `cp_isoflurane_residue` | `settle` | Discarded liquid isoflurane residue | collected foreground record | chemical lot; gross residual liquid; container tare; original cohort Q; designation date; onsite transit operator opening; dispatch receipt completion; waste composition; recovered transfers and unknown fates | Weigh compatible liquid mass and reconcile custody without assuming autoclave suitability or incineration. | kg | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Chemical identity, original stock linkage, unknown fate and actual operator gap disclosure |
| `cp_isoflurane_air` | `care` | Isoflurane emission to air | collected foreground record | CAS; measured air concentration flow time background calibration or validated model version; fresh charge; circuit opening/closing; patient-return basis; capture recovery transfer; unused-loss measured air; non-air fate; unknown mass uncertainty | Integrate species mass concentration*exhaust volume with compatible units or documented validated compartment model; never infer unknown residual as air. | kg | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Species/fate measurement, calibration/model applicability and uncertainty, paired transfers |
| `cp_steam_sharps_treatment` | `settle` | Saturated-steam autoclave disinfection service for infectious stainless-steel scalpel blades | collected foreground record | original cohort Q; waste batch chemistry/exclusions; qualified operator; method/cycle validation; gross tare net completed-input; receipt ID; completion certificate/version; S and supplier inclusions; separated disinfected blades condensate/residues; downstream destinations; scenario matched quantity; unique settlement key | Reconcile actual completion certificate with compatible operator dataset and waste custody; reception alone is insufficient; supplier outputs are inspected, not duplicated as foreground outputs. | kg | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Cycle validation, complete input basis, supplier boundary and unresolved downstream scope |
| `cp_reference_service` | `advice` | Qualified veterinary service episode for pet animals (identity unresolved) | collected foreground record | original cohort ID; pet species and function strata; contract episode definition; accepted completion IDs; actual animal/visit/sample counts; quality acceptance; service interval; finite duties and deadline; failed/withdrawn activity responsibility | Reconcile contract and accepted service register; assign failed and withdrawn resources to actual responsible output cohorts, or retain an unresolved responsibility gap. | Item(s) | each actual batch/event, reconciled each period | original cohort interval through finite obligation closure | actual performing site/operator with supplier scope | per declared reference flow | Acceptance register, explicit service equivalence and finite-duty scope |
| `cp_followup` | `advice` | nonexchange finite internal follow-up event register | nonexchange event register | original event/cohort Q; finite contract deadline; care/technical/advice performing IDs; actual resource protocol IDs; version; matched forecast; incremental completion; pending scope; unique once-only key | Read actual contract and completion evidence; link cp_care_power, cp_technical_power and cp_advice_power plus every actually used atomic resource; no exchange for this register | event record, not an exchange unit | each version and actual event | original deadline through settlement | actual performing service site | Replace only matched remaining forecast with incremental actual resources once, original Q unchanged | Contract, deadlines, actual resource links, version/settlement uniqueness and unresolved pending scope |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `c_once` | cohort environmental vector | B=sum((q_native_i/S_i)*B_supplier_i)+B_direct+B_carried; b=B/Q. Only eligible input calls; source allocation precedes expansion; never normalize again. | eligible cohort native q; compatible positive supplier S; supplier vector; direct vector; carried vector; original positive Q | vector per1 accepted episode | `ghg-product-2011` |
| `c_energy` | care technical advice power | kWh=sum(W*h)/1000; MJ=kWh*3.6, or calibrated actual meter difference; disjoint pools and event links before a_once | calibrated W; h; meter start; meter end; all beneficiary drivers; excluded overlapping intervals | allocated cohort MJ | `ghg-product-2011` |
| `c_asset` | manufacture portion | For every original manufacturing stage separate finalized manufacture, eligible unexpanded native R and already expanded carried V; no portion occupies two states. Validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original histories and finite signed vector V before EVERY branch. d=0 leaves R,V,C/history unchanged without division even C=0 with remaining burden. Positive d requires C>0: native D=R*d/C, R_next=R-D, or carried D_V=V*d/C, V_next=V-D_V, mutually exclusive for each portion; both C_next=C-d. Known zero burden bypasses division after validation but positive use still reduces capacity. Manufacturing-posted physical use calls no manufacture. C-only prospective revision preserves N0, history,R,V. Retirement assigns residual R/V to evidenced responsible output cohorts, never a zero-output sink. Unknown responsibility remains a gap. | original N0; native remaining R; finite signed V; remaining C; actual d; original history; beneficiary responsibility | eligible native D or direct carried D_V; conserved remaining R/V/C | `ghg-product-2011` |
| `c_stock` | chemical and consumable stock | Physical opening+receipts=use+irreversible unused loss+returns+closing plus separately evidenced other transfers. Reconcile consumed physical history separately from manufacture finalized history. Eligible native consumed+loss portions expand once; already posted manufacture or carried physical movement makes zero new calls, carried vector posts once. Preserve paired recovery/refill/return without manufacturing the recovered substance again. Weigh gross mixtures separately from components; unknown chemical fate is never air by subtraction. | opening; receipts; use; irreversible unused loss; returns; closing; other paired transfers; manufacture eligibility; mixture fraction; density temperature pressure | physical balance and distinct eligible native/carried/posted manufacture | `ghg-product-2011` |
| `c_isoflurane` | isoflurane air and compartments | Species air mass=sum((measured mass concentration-background)*exhaust volume) with validated units or validated model. Finite nonnegative physical compartments, actual transfers, recovery and non-air fate; unknown residual stays unknown; no inferred factor. | species concentration; background; exhaust volume; calibration; model version; stock air; circuit air; recovered; non-air; unknown uncertainty | specific air kg and disclosed compartment gaps | `ghg-product-2011` |
| `c_custody` | waste settlement | Nonwaste retained/returned specimens are custody, not waste generation. Onsite closing=onsite opening+new generation-dispatch; transit closing=transit opening+dispatch-receipt; operator pending closing=operator opening+receipt-completion; record returns/transfers/losses separately in each compartment. Do not generate opening waste again or redispatch already received waste. Actual treatment belongs to original generating Q, including historical waste, not equipment lifetime shares. Only verified completed compatible feed invokes the actual specific treatment input. Replace matched pending/scenario by incremental actual completion once, or post versioned delta with unique settlement key; disclose residual and downstream gaps. | onsite opening; generated; dispatched; transit opening; received; operator opening; completed; returns transfers losses; original Q; matched forecast version; settlement key | three separate closing compartments and actual completed input | `ghg-product-2011` |
| `c_followup` | finite internal duty | Record finite follow-up as nonexchange cp_followup with original event/cohort Q, contract deadline, versions, matched forecast, pending extent, actual performing care/technical/advice protocols and unique settlement key. It is not a purchased support session or durable asset fraction. Actual internal examination and actual reporting resources both retain their performing process; replace only remaining forecast by incremental actual resources once. Ongoing animal care outside the finite duty is a separately scoped study. | original Q; original event; contract deadline; actual performing resources; prior actual; remaining forecast; incremental completion; pending scope; settlement key | once-only updated original cohort vector with pending extent | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `q_identity` | actual selected resources | Verify all actual flow/support identities and chemical/grade/method configuration; historical official AC and count/energy identity support supplies no veterinary service, medicine or waste identity. | Direct official objects and compatible supplier evidence |
| `q_complete` | full route | All required protocol fields nonempty or explicit unknown with material gap; reconcile physical, manufacture, custody and vector ledgers independently. No unsupported zero, factor, default lifetime, waste route or clinical parameter. | Actual original records and completeness matrix |
| `q_boundary` | all-impact use | GHG source supplies carbon-accounting principles only; the candidate detailed resource policy and its extension to other impacts need scientific review. Actual operator technical/legal suitability needs separate evidence. | Explicit limits, scope and pending review disclosure |

### Synthetic accounting example (not clinical data or defaults)

All numbers here are invented arithmetic demonstrations, not doses, expected veterinary consumption, yields or supplier factors. Original Q=4 compatible accepted episodes. A hypothetical manufacturing/energy environmental vector has one declared component: fossil carbon dioxide to air, kg CO2; isoflurane to air is a separate kg-species component and never converted to CO2. These isolated ledgers do not demonstrate full-route completeness.

Native asset branch: original N0=1 apparatus, finalized manufacture0.4 already assigned to prior responsible output cohorts outside Q4, R=0.6 and no carried V for that same portion, C=60 operating min; d=12 min gives D=0.12, R_next=0.48,C_next=48; 0.4+0.12+0.48=1. Supplier reference S=2 identical apparatus, vector100 kg CO2 gives6 kg CO2 for this cohort. A DIFFERENT carried-only original phase has original N0=1 apparatus, all1 apparatus manufacture previously expanded and carried (not finalized elsewhere), eligible R=0, V=30 kg CO2 and C=60 min; d=12 posts6 kg CO2 directly, V_next=24,C_next=48 and makes zero supplier calls. It is an alternative illustration, excluded from the native-base cohort sum below. C-only revision of the native remainder48→96 min preserves original1, finalized0.52 and R0.48; later d24 gives D0.12,R0.36,C72. Immediate retirement is an ALTERNATIVE to continued use: assign native residual0.48 to evidenced responsible original output cohorts, not both retirement and further draw. As a separate no-use state demonstration (not a continuation of the positive-use branch), valid d=0,C=0 with R0.48 or V24 preserves state without division; do not borrow R from the native account into the carried-only account.

Isoflurane stock example, kg: opening physically unused0.10+receipts0=use0.02+irreversible unused loss0.01+return0+closing0.07. Manufacture ledger: original0.12=historically physically consumed/finalized0.02 (already assigned to prior responsible output cohorts outside Q4)+current native eligible0.03+remaining0.07. Thus no omitted loss; S=0.5 kg exact liquid, vector5 kg CO2 gives0.3 kg CO2. Distinct circuit: fresh0.02+opening0=measured/model-verified air0.012+recovered liquid0.005+closing circuit0.003; no stock-loss air is asserted. Unused loss0.01 has unknown physical fate, explicitly unresolved, not an air residual. Recovered0.005 has no new manufacture; if actually discarded later, its separate liquid-waste card/route and original Q remain required. These synthetic air and manufacturing amounts are distinct components; unknown loss prevents complete fate coverage.

Sharps custody example kg, original generating Q=4: onsite opening1+new2-dispatch2=onsite closing1; transit opening0+dispatch2-receipt1.5=transit closing0.5; operator opening0+receipt1.5-completed1=operator pending0.5. No other returns/transfers/losses in this synthetic case. Total1+0.5+0.5+completed1=3. A conditional completed-input supplier S=2 kg, vector8 kg CO2 for completed1 gives4 kg CO2; custody receipt1.5 is not completed input. Remaining forecast2 kg corresponds exactly to onsite1+transit0.5+operator0.5, scenario8 kg CO2 separately tagged pending. Final incremental completion2: dispatch only the onsite1; receive outstanding transit0.5+newly dispatched1=1.5; operator pending0.5+receipt1.5-completion2=0, onsite/transit0; total completed3. Replace only remaining forecast8 by actual incremental8 once; total actual12 kg CO2, not actual4+forecast8+new8. Original Q stays4, no lifetime allocation. This cycle ends at disinfected blades: downstream disposal remains unresolved, no recycling credit.

Finite internal follow-up example under original Q4: base care electricity10 MJ, technical5 MJ, advice5 MJ are disjoint, total20 MJ. Event F1 has a stated finite contract deadline and resource protocols. Initial forecast care2+report1=3 MJ. First actual examination1.2 MJ posts through cp_care_power; first actual report0.4 through cp_advice_power, total1.6, replacing matching forecast1.6; pending care0.8+report0.6=1.4. Final incremental actual care0.9+report0.5=1.4 replaces remaining forecast1.4; actual total3.0=care2.1+report0.9, pending0. Preserve versions and settlement key; no purchased session. Non-unit electricity supplier S=10 MJ with vector4 kg CO2: base20 gives8; follow-up3 gives1.2. Native-base cohort partial fossilCO2 vector=asset6+stock0.3+base power8+actual follow-up0.64+actual sharps4=18.94, with follow-up pending0.56 and sharps pending8 separately. Final demonstrated-component subtotal for the base cohort=6+0.3+8+1.2+12=27.5 kg CO2; /Q4=6.875 kg CO2 per episode. Separate actual isoflurane air0.012/Q4=0.003 kg per episode; unknown unused-loss fate0.01 remains disclosed. Carried-only, capacity-revision and immediate-retirement alternatives are excluded from that sum. Other missing real resources and downstream routes prevent claiming a complete environmental result.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `v_scope` | service equivalence | Check full-category applicability, all ten qualifiers, fixed reference1 and original finite positive Q; retain failures/idle responsibility and no clinical-outcome substitution. | `ghg-product-2011` |
| `v_rows` | all exchanges | Each actual atomic row requires exact identity, property/unit, owned complete protocol, foreground quantity evidence and actual source boundary; unresolved actual routes are incomplete, not zero. | `ghg-product-2011` |
| `v_ledgers` | all branches | Check finite physical domains and signed vectors, mutually exclusive native/carried/posted portions, all original histories, supplier S, cohort allocation before eligible-input expansion, conservation and one Q normalization. Invalid or unknown state blocks calculation even if remaining burden is zero. | `ghg-product-2011` |
| `v_settlement` | specific waste and duty | Check all three custody compartments, sample/waste distinction, original generating Q, actual specific operator technology/completion and excluded downstream gaps; finite follow-up register must link actual care and reporting resources with versions, deadline, matched forecasts and once-only keys. | `ghg-product-2011` |
| `v_status` | scope of findings | Distinguish checked fields, skipped routes and unresolved identity or evidence; scientific/translation approval and clinical or regulatory conformity are not established by arithmetic/projection checks. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Only a study whose actual pet population, service function, case mix, quality, interval and supplier boundary match |
| allowed_use | Disclosed qualified service resource inventory after actual routes and gaps are reviewed |
| excluded_use | Clinical advice, drug doses or diagnostic thresholds; automatic cross-case/provider/species comparison; unsupported health credit or complete-result claims |
| required_metadata | pet species and care population; hospital or nonhospital setting and provider scope; medical surgical dental laboratory technical or dietary function strata; episode definition animal visit specimen and method extent; actual case mix quality and acceptance without cure guarantee; original accepted Q and failure or withdrawal responsibility; service interval and finite included follow-up deadline; supplier inclusions native carried asset and stock histories; sample custody specific chemical fates and waste completion; shared drivers pending versions and unresolved routes |
| required_quality_disclosure | Source edition and role, actual measurements/supplier boundaries, all identity and route gaps, native/carried histories, custody/completion, pending obligations and synthetic-data separation |
| update_trigger | Actual species/function/method, chemistry/formulation, supplier, equipment configuration/capacity, stock loss/fate, completion evidence or finite-duty change; preserve original histories |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `unsd-cpc3-2025` | official_guidance | UNSD, CPC Version3.0 Explanatory Notes, 30 June2025, PDF pp428–429. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full pet veterinary identity and neighboring animal populations only; not LCA policy or clinical practice |
| `ghg-product-2011` | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, PDF pp30,33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional/service unit, boundary disclosure and allocation framework; detailed conserved ledgers are authored candidate policy, not source empirical veterinary parameters or full-impact certification |
| `who-waste-2024` | official_guidance | WHO, Health-care waste,24 October2024. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Hazard segregation and conditional treatment context: sharps, chemicals and pharmaceutical wastes differ; autoclave treatment is a possible technology. No veterinary generation factor, clinical recipe, operator qualification, cycle parameters or universal disposal route is adopted. |
