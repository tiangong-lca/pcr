---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.operations-management-consulting-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Operations management consulting services

## 1. Scope and Applicability

This candidate PCR covers advice, guidance and operational assistance across suppliers: improvements to systems and procedures; office and service layout, workflow and work standards; selection and installation of office automation; product development and quality assurance/management; plant safety, security and protection; services of agronomists and agricultural economists. Remote, office, plant and agricultural field delivery are included when actually undertaken. The functional strata below are coverage prompts, not an exhaustive product menu. [un-cpc3-2025]

Separate supply-chain consulting (83116), actual bundled business-process management (83117), head-office strategic services, independent IT technical advice/design/support, and standalone research, engineering, testing or agricultural production according to the contracted function. Procurement, training, installation assistance, experiments and follow-up actually needed to fulfil the consulting acceptance belong in its inventory; advice alone does not own the client’s complete redesigned factory, farm, crop cycle or forecast gains. Consultant hours, recommendations, client revenue and agricultural yield are not the service reference. [un-cpc3-2025]

| Functional stratum | Required collection path |
| --- | --- |
| Systems, office/service operations | Signed issue register, workflow observations, layout visits, acceptance tests and actual automation selection/installation logs. |
| Product development and quality | Versioned specifications, samples/prototype bills, quality tests, instrument use and rejected/reworked trial records. |
| Plant safety/security/protection | Site access, survey route, sensors, required protective equipment, incident exercises and acceptance responsibility; add concrete materials individually. |
| Agronomy/agricultural economics | Farm/plot/season and soil sampling map; actual agronomy trial inputs and species measurements; farm visits, survey sample frame and economic modelling records. Economic advice need not entail a physical field trial. |


Detailed collection, allocation, stock and future-duty rules here are authored candidate methods requiring independent methodological review. No industry intensity, lifetime, treatment route, recipe or emission factor is prescribed. GHG Protocol supports general service definition, boundary disclosure and allocation principles only; its GHG scope does not validate this all-impact inventory. [ghg-product-2011]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.operations-management-consulting-services |
| classification_refs | CPC 3.0 83115; scope evidence, not accepted mapping authority |
| covered_products | All functional strata in section 1, any supplier and delivery location |
| excluded_products | 83116 supply-chain consulting; 83117 actual BPM; distinct standalone functions identified in section 1 |
| representative_product | Accepted operations improvement engagement with declared field/site and follow-up obligations |
| production_route | Scope and diagnose → analyse/design → actual assistance/test → acceptance and finite follow-up |
| market_state | Completed qualified consulting service; confidential client data excluded from public disclosure |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fulfil one defined operations-management consulting engagement and its accepted responsibility package |
| How much | 1 accepted engagement; batch denominator Q is the positive count of equivalent accepted engagements |
| How well | Client acceptance against signed deliverables, site/plot coverage, functional tests, quality and support criteria; unresolved acceptance remains incomplete |
| How long or cycle | Declared start/end dates, actual operating/field season, acceptance date and finite contracted follow-up end date |
| reference_flow_link | accepted_engagement |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted operations management consulting engagement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Functional strata; supplier/client responsibility; deliverables and acceptance; sites/plots/season; automation/prototype/training/trial duties; dates and finite follow-up; Q and equivalence; exclusions; upstream source references; allocation/asset/stock/waste event versions |


Count support does not confirm the consulting product identity; the reference-product UUID remains unresolved. Required qualifiers must be declared in dataset metadata, process notes, reference-flow comments or equivalent fields. Do not pool materially different engagements; disaggregate or justify an explicit equivalence model. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | reference product | Number of items | Item(s) | Q > 0 accepted equivalent engagements; every attributed native quantity x gives x/Q once. Working hours and plot hectares are drivers, not automatic output conversions. |
| energy_conversion | electricity | Net calorific value | MJ | Metered kWh × 3.6 = MJ before native allocation and one Q normalization; no conversion from cost without a disclosed tariff model. |
| supplier_reference | compatible purchased input | Declared supplier reference property | Declared supplier reference unit | Match function, property, unit, geography, technology and period. Under c_expand use only eligible new-input x or exclusive N-state manufacture-equivalent x_N, never physical_only or F/U trace; expand (eligible_native/R_s)V_s, then divide by Q once. R_s is positive and never assumed 1. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Signed responsibility package, opening resource/asset/stock and waste histories; not a burden-free office or farm |
| starting_condition_role | Foreground collection origin with disclosed upstream carried burdens |
| product_classification_scope | Complete 83115 functional scope with field and site duties; separate adjacent functions |
| recursive_input_rule | Purchased same-category advice requires a distinct supplier boundary and reference; prevent loops and duplicate foreground work |
| upstream_dataset_requirement | Compatible supplier data and original event histories; disclose absent background coverage rather than zero |
| disclosure | Delivery/acceptance and finite follow-up scope; actual versus scenario; owner/period; exclusions and all unresolved identities |


| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_responsibility | all processes | Include attributable consulting resources, subcontractors, office/site/field work, experiments, rework, training, installation assistance and contracted finite follow-up. Map each actual duty to its owner and inventory; add atomic rows for real unlisted inputs. Client operations enter only when actually undertaken within this responsibility. | un-cpc3-2025 |
| b_upstream | p_advice; p_field; p_assistance; p_asset; p_close | Keep native exchanges distinct from environmental vectors. Include upstream burdens once; match supplier scope and subtract no hypothetical benefits. Preserve capital and overhead completeness by declared causal allocation and sensitivity, without claiming GHG Protocol mandates all-impact capital inclusion. | ghg-product-2011 |
| b_waste | p_field; p_assistance; p_close | Generation, producer storage, dispatch, transit, operator receipt and actual treatment completion are separate events. Original generating cohorts and Q persist across periods. Pending treatment stays pending or explicitly modelled scenario, never inferred complete from receipt. Current treatment is an event duty, not a lifetime asset share. | ghg-product-2011 |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_advice | Diagnosis, analysis, design and acceptance | required | Every engagement | foreground | Q accepted engagements |
| p_field | Site, plant and agricultural field assistance | conditional | Actual site/field travel, sampling, tests or trial duties | foreground | Q accepted engagements |
| p_assistance | Prototype, commissioning and hands-on training assistance | conditional | Actual physical prototype, installation acceptance or training duties | foreground | Q accepted engagements |
| p_asset | Reusable delivery equipment | conditional | Owned/shared laptops, probes or other actual reusable equipment | foreground | Q accepted engagements |
| p_close | Waste settlement and finite follow-up | conditional | Actual generated waste or finite contractual duty | foreground | Q accepted engagements |


Each card below is an atomic candidate exchange and is active only for the stated actual duty. Absence needs evidence; missing data is not zero. The cards are not a universal recipe. Native amounts retain units per Q. Supplier expansion under section 8 uses only eligible new inputs or exclusive N-state manufacture-equivalents; physical_only quantities and F/U traces are not expanded; direct emissions, wastes and accepted output never use a supplier multiplier. Exact additional chemicals, protective items, prototypes, transport modes and treatment routes require separate cards and collection records. [un-cpc3-2025; ghg-product-2011]

### Process: Diagnosis, analysis, design and acceptance (`p_advice`)

#### Inputs

##### Product flows

###### Alternating current (`office_electricity`)

Allocated metered office electricity × 3.6 from kWh, divided by Q.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated metered office electricity × 3.6 from kWh, divided by Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office_electricity`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_electricity)
  - Upper: max(H_office_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated office printing paper (`paper`)

Actual paper consumed/lost per Q, with stock/manufacture-posting ledger.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Actual paper consumed/lost per Q, with stock/manufacture-posting ledger. This card is physical_only x_phys_i/Q and cannot be generically supplier-expanded; The stock recognition ledger separately retains exclusive N manufacture-equivalents, U carried-unassigned vector and F historical-final trace without adding another physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

###### Virtual CPU computation service (`cloud_compute`)

On one declared reservation/provisioning basis, sum allocated virtual CPU count n_alloc,j × interval hours Δt_j, then divide by original Q. Retain CPU class; include failed/reworked jobs and responsible reserved idle capacity. Wall-clock hours, utilized CPU time and billable vCPU-hours are distinct; reconcile billing floors/reservation rules and match the supplier basis. Different CPU classes do not imply comparable performance.

- Selected flow: Virtual CPU computation service
- Flow property / unit: Allocated virtual CPU capacity × duration / vCPU-hour
- Amount rule: On one declared reservation/provisioning basis, sum allocated virtual CPU count n_alloc,j × interval hours Δt_j, then divide by original Q. Retain CPU class; include failed/reworked jobs and responsible reserved idle capacity. Wall-clock hours, utilized CPU time and billable vCPU-hours are distinct; reconcile billing floors/reservation rules and match the supplier basis. Different CPU classes do not imply comparable performance.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cloud_compute`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

###### Subcontracted operations-management consulting engagement (`specialist_advice`)

Accepted compatible subcontracted package count per Q; do not duplicate its covered staff/resources.

- Selected flow: Subcontracted operations-management consulting engagement
- Flow property / unit: Number of items / Item(s)
- Amount rule: Accepted compatible subcontracted package count per Q; do not duplicate its covered staff/resources.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_specialist_advice`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_specialist_advice)
  - Upper: max(H_specialist_advice)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for specialist_advice
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Accepted operations management consulting engagement (`accepted_engagement`)

Q accepted equivalent engagements / Q = 1; outstanding finite duties stay with original cohort.

- Selected flow: Accepted operations management consulting engagement
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_accepted_engagement`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Site, plant and agricultural field assistance (`p_field`)

#### Inputs

##### Product flows

###### Passenger transport by electric intercity rail (`rail_travel`)

Actual consulting passengers × route km per Q; allocate mixed-purpose travel causally.

- Selected flow: Passenger transport by electric intercity rail
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Actual consulting passengers × route km per Q; allocate mixed-purpose travel causally.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail_travel`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

###### Diesel fuel at point of use (`diesel`)

Owned site-vehicle/trial equipment fuel consumed per Q; no separate fuel for supplier-covered travel.

- Selected flow: Diesel fuel at point of use
- Flow property / unit: Mass / kg
- Amount rule: Owned site-vehicle/trial equipment fuel consumed per Q; no separate fuel for supplier-covered travel. This card is physical_only x_phys_i/Q and cannot be generically supplier-expanded; The stock recognition ledger separately retains exclusive N manufacture-equivalents, U carried-unassigned vector and F historical-final trace without adding another physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_diesel`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polyethylene soil sampling bag (`sampling_bag`)

Actual bag withdrawals consumed/lost per Q; count-to-mass only with measured lot mean and sample size.

- Selected flow: Polyethylene soil sampling bag
- Flow property / unit: Mass / kg
- Amount rule: Actual bag withdrawals consumed/lost per Q; count-to-mass only with measured lot mean and sample size. This card is physical_only x_phys_i/Q and cannot be generically supplier-expanded; The stock recognition ledger separately retains exclusive N manufacture-equivalents, U carried-unassigned vector and F historical-final trace without adding another physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sampling_bag`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sampling_bag)
  - Upper: max(H_sampling_bag)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sampling_bag
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ethanol cleaning solvent (`ethanol`)

Actual ethanol constituent mass per Q; solution mass × measured mass fraction, water separately.

- Selected flow: Ethanol cleaning solvent
- Flow property / unit: Mass / kg
- Amount rule: Actual ethanol constituent mass per Q; solution mass × measured mass fraction, water separately. This card is physical_only x_phys_i/Q and cannot be generically supplier-expanded; The stock recognition ledger separately retains exclusive N manufacture-equivalents, U carried-unassigned vector and F historical-final trace without adding another physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ethanol`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol)
  - Upper: max(H_ethanol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cleaning solution water (`cleaning_water`)

Actual water constituent of cleaning solution and separately metered rinse water per original Q; separate potable/process qualities if present.

- Selected flow: Water for cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Actual water constituent of cleaning solution and separately metered rinse water per original Q; separate potable/process qualities if present. This card is physical_only x_phys_i/Q and cannot be generically supplier-expanded; The stock recognition ledger separately retains exclusive N manufacture-equivalents, U carried-unassigned vector and F historical-final trace without adding another physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cleaning_water`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cleaning_water)
  - Upper: max(H_cleaning_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cleaning_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ammonium nitrate fertilizer (`trial_fertilizer`)

Only actual contract-responsible agronomy trial: product kg/Q; record N assay separately, no general farm allocation.

- Selected flow: Ammonium nitrate fertilizer
- Flow property / unit: Mass / kg
- Amount rule: Only actual contract-responsible agronomy trial: product kg/Q; record N assay separately, no general farm allocation. This card is physical_only x_phys_i/Q and cannot be generically supplier-expanded; The stock recognition ledger separately retains exclusive N manufacture-equivalents, U carried-unassigned vector and F historical-final trace without adding another physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trial_fertilizer`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_trial_fertilizer)
  - Upper: max(H_trial_fertilizer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for trial_fertilizer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Laboratory soil nitrate analysis service (`soil_test`)

Actual completed nitrate tests per Q; sample preparation and instruments only if outside laboratory supplier scope.

- Selected flow: Laboratory soil nitrate analysis service
- Flow property / unit: Number of items / test
- Amount rule: Actual completed nitrate tests per Q; sample preparation and instruments only if outside laboratory supplier scope.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_soil_test`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

#### Outputs

##### Waste flows

###### Waste polyethylene soil sampling bag (`pe_waste`)

Actual generated dry PE waste per original Q; contaminated adhering soil/solvent characterized separately. Generation is not dispatched or treated mass.

- Selected flow: Waste polyethylene soil sampling bag
- Flow property / unit: Mass / kg
- Amount rule: Actual generated dry PE waste per original Q; contaminated adhering soil/solvent characterized separately. Generation is not dispatched or treated mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pe_waste`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pe_waste)
  - Upper: max(H_pe_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pe_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded contaminated soil sample (`soil_waste`)

Actual discarded characterized soil sample per original Q; wet/dry basis and moisture measured. No default hazardous classification or route.

- Selected flow: Discarded contaminated soil sample
- Flow property / unit: Mass / kg
- Amount rule: Actual discarded characterized soil sample per original Q; wet/dry basis and moisture measured. No default hazardous classification or route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_soil_waste`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_soil_waste)
  - Upper: max(H_soil_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for soil_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste aqueous ethanol cleaning solution (`ethanol_liquid_waste`)

Actual discarded aqueous ethanol solution per original Q, water/ethanol/contaminant mass fractions measured; retain separate evaporated ethanol and held/recovered solution so neither water nor solvent loss vanishes.

- Selected flow: Waste aqueous ethanol cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Actual discarded aqueous ethanol solution per original Q, water/ethanol/contaminant mass fractions measured; retain separate evaporated ethanol and held/recovered solution so neither water nor solvent loss vanishes.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ethanol_liquid_waste`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol_liquid_waste)
  - Upper: max(H_ethanol_liquid_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol_liquid_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`carbon_dioxide`)

Own diesel combustion measured CO2 or documented carbon-balance model/Q; covered supplier combustion excluded.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Own diesel combustion measured CO2 or documented carbon-balance model/Q; covered supplier combustion excluded.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_carbon_dioxide`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_carbon_dioxide)
  - Upper: max(H_carbon_dioxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for carbon_dioxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dinitrogen monoxide to air (`nitrous_oxide`)

Actual responsible trial N2O flux integrated over declared plot/time per Q, or qualified species-specific model; no CO2 carbon formula.

- Selected flow: Dinitrogen monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual responsible trial N2O flux integrated over declared plot/time per Q, or qualified species-specific model; no CO2 carbon formula.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nitrous_oxide`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nitrous_oxide)
  - Upper: max(H_nitrous_oxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nitrous_oxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrate to groundwater (`nitrate_water`)

Measured attributable nitrate concentration × drainage volume integrated per Q; distinguish nitrate from nitrate-N and background/control.

- Selected flow: Nitrate to groundwater
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable nitrate concentration × drainage volume integrated per Q; distinguish nitrate from nitrate-N and background/control.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nitrate_water`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

###### Ethanol to air (`ethanol_air`)

Actual released ethanol/Q from measured capture/recovery and solvent balance; not total purchased solvent.

- Selected flow: Ethanol to air
- Flow property / unit: Mass / kg
- Amount rule: Actual released ethanol/Q from measured capture/recovery and solvent balance; not total purchased solvent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ethanol_air`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

### Process: Prototype, commissioning and hands-on training assistance (`p_assistance`)

#### Inputs

##### Product flows

###### Alternating current (`assistance_electricity`)

Actual prototype fabrication/test, commissioning and hands-on training electricity per original Q, converted from kWh × 3.6; exclude amounts already in office_electricity or a supplier vector.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual prototype fabrication/test, commissioning and hands-on training electricity per original Q, converted from kWh × 3.6; exclude amounts already in office_electricity or a supplier vector.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assistance_electricity`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_assistance_electricity)
  - Upper: max(H_assistance_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for assistance_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aluminium alloy sheet for a workflow prototype (`prototype_aluminium`)

Only if an actual responsible physical workflow/product prototype uses aluminium alloy sheet: measured sheet consumption/loss per Q, alloy and thickness specified; other actual materials receive separate cards, never a standard recipe.

- Selected flow: Aluminium alloy sheet for a workflow prototype
- Flow property / unit: Mass / kg
- Amount rule: Only if an actual responsible physical workflow/product prototype uses aluminium alloy sheet: measured sheet consumption/loss per Q, alloy and thickness specified; other actual materials receive separate cards, never a standard recipe. This card is physical_only x_phys_i/Q and cannot be generically supplier-expanded; The stock recognition ledger separately retains exclusive N manufacture-equivalents, U carried-unassigned vector and F historical-final trace without adding another physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_prototype_aluminium`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

#### Outputs

##### Waste flows

###### Waste aluminium alloy prototype offcut (`prototype_scrap`)

Actual prototype offcut and rejected aluminium alloy waste per original Q, alloy/coating characterized; retain stock/custody and actual treatment, without automatic recycling credit.

- Selected flow: Waste aluminium alloy prototype offcut
- Flow property / unit: Mass / kg
- Amount rule: Actual prototype offcut and rejected aluminium alloy waste per original Q, alloy/coating characterized; retain stock/custody and actual treatment, without automatic recycling credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_prototype_scrap`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_prototype_scrap)
  - Upper: max(H_prototype_scrap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for prototype_scrap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Reusable delivery equipment (`p_asset`)

#### Inputs

##### Product flows

###### Laptop computer (`laptop`)

Expandable native amount is E_N_i/Q Item(s) only, from a_assets unexpanded source-equivalents. Installed/used physical counts and E_U/E_F equivalents are physical_only/historical trace and nonexpandable; only V_U_i/Q carries unassigned vector once, while F stays with historical original beneficiaries/Q and adds zero current burden.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Expandable native amount is E_N_i/Q Item(s) only, from a_assets unexpanded source-equivalents. Installed/used physical counts and E_U/E_F equivalents are physical_only/historical trace and nonexpandable; only V_U_i/Q carries unassigned vector once, while F stays with historical original beneficiaries/Q and adds zero current burden.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_laptop`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

###### Reusable soil moisture probe (`soil_probe`)

Expandable native amount is E_N_i/Q Item(s) only, from a_assets unexpanded source-equivalents. Installed/used physical counts and E_U/E_F equivalents are physical_only/historical trace and nonexpandable; only V_U_i/Q carries unassigned vector once, while F stays with historical original beneficiaries/Q and adds zero current burden.

- Selected flow: Reusable soil moisture probe
- Flow property / unit: Number of items / Item(s)
- Amount rule: Expandable native amount is E_N_i/Q Item(s) only, from a_assets unexpanded source-equivalents. Installed/used physical counts and E_U/E_F equivalents are physical_only/historical trace and nonexpandable; only V_U_i/Q carries unassigned vector once, while F stays with historical original beneficiaries/Q and adds zero current burden.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_soil_probe`
- Sources: `un-cpc3-2025`; `ghg-product-2011`

### Process: Waste settlement and finite follow-up (`p_close`)

#### Inputs

##### Product flows

###### Mechanical recycling service for waste polyethylene sampling bags (`pe_recycling`)

Only verified accepted chemistry and completed mechanical route: completed kg/original Q; other actual routes need separate cards.

- Selected flow: Mechanical recycling service for waste polyethylene sampling bags
- Flow property / unit: Mass of waste treated / kg
- Amount rule: Only verified accepted chemistry and completed mechanical route: completed kg/original Q; other actual routes need separate cards.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pe_recycling`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pe_recycling)
  - Upper: max(H_pe_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pe_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Thermal desorption treatment service for contaminated soil (`soil_treatment`)

Only actual characterized soil and qualified operator evidence supporting thermal desorption completion; never a generic soil disposal default. Completed kg/original Q.

- Selected flow: Thermal desorption treatment service for contaminated soil
- Flow property / unit: Mass of waste treated / kg
- Amount rule: Only actual characterized soil and qualified operator evidence supporting thermal desorption completion; never a generic soil disposal default. Completed kg/original Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_soil_treatment`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_soil_treatment)
  - Upper: max(H_soil_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for soil_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_native | all processes | First subdivide and directly assign. For an unavoidable shared event, allocate native quantity x by evidenced causal weights w_i ≥ 0 over all beneficiaries including other projects, failed work and idle capacity, with sum(w_i)=1. Preserve excluded recipients in reconciliation. Financial holdings, client revenue and forecast benefits do not measure physical input. Document fallback and sensitivity when causal allocation is unresolved. | ghg-product-2011 |
| a_assets | p_asset | Original acquisition N0 and compatible supplier R_s define a source event, independently of capacity. Preserve recognition state F (manufacture finally assigned to evidenced original beneficiaries/Q), U (expanded into stock but unassigned), and N (not expanded). F is immutable historical trace and cannot be charged or transferred to current beneficiaries again. For a phase, only unassigned residuals are eligible: E_U_i=E_U_rem*d_i/C_rem, E_N_i=E_N_rem*d_i/C_rem, V_U_i=B_U_rem*d_i/C_rem. Current manufacture contribution is V_U_i+(E_N_i/R_s)V_s, normalized once by original beneficiary Q; E_N_i alone is expandable. E_U and E_F equivalents and installed/used physical counts are nonexpandable trace quantities. Keep separate original/prior/opening/current/closing native-state and vector ledgers; state transfers require source-event receipts and final owner/Q. Prospectively revise only unused capacity and unassigned U/N balances; retirement assigns their residual once to evidenced original beneficiaries/Q and leaves F untouched. Physical retirement creates a separate waste-generation event with its responsible cohort/Q; manufacture weights do not automatically allocate current treatment. No invented lifetime or ordinary-advice IP-original amortization. | ghg-product-2011 |
| a_stocks | p_advice; p_field; p_assistance; p_close | For each lot, distinguish F finally assigned manufacture with final original beneficiary/Q and receipt; U manufacture already expanded into stock but unassigned, with carried elementary inventory vector; N manufacture not yet expanded. Physical opening+receipts=consumed+irreversible loss+external transfers+closing is reconciled within each recognition state and in total. Physical-only consumed/lost kg remain visible, including F, but are not generic supplier-expansion quantities. F retains its historical final assignment and has zero new transfer/expansion to current beneficiaries. Only U consumed/lost portions carry their unassigned vector once to current recipients; only N consumed/lost portions supply the exclusive newly expandable manufacture-equivalent x_N. Keep all closing F/U/N states and irreversible unused losses. Record recognition, quantity_role, source event, owner, prior/current final receipts and original Q; never add physical kg and manufacture-equivalent kg as two physical inputs. Apply the same distinction to source-equivalent assets. Finite future duties use actual event responsibility and original cohort/Q, never asset-lifetime fractions. | ghg-product-2011 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

Every protocol owns its process and row, including event/lot/source identity, responsible owner, site/plot, interval, raw native unit and conversions, original beneficiary cohort and Q, prior postings, opening/current/closing records, completeness and uncertainty. Collect at each use/event, reconcile monthly and at acceptance/closure over the full contract including failed/reworked/idle activity. Asset protocols additionally own the original N0/R_s/V_s/B0, every capacity phase and retirement. Treatment protocols own matched producer, transit and operator periods, separate receipt/completion and finite-duty settlement versions. Retain supplier reference amount/unit, function, coverage, period, region and technology; retain original evidence hashes. The two sources cited by each card support scope/general principles only; all row-specific operational methods are the authored candidate collection design.

cp_finite_followup is a non-waste responsibility register owned by p_close, not a new exchange. Actual work is performed by declared p_advice, p_field or p_assistance processes; atomic resources link to their existing rows/protocols by source event. Acceptance does not erase outstanding duties. Waste events retain their own custody/treatment protocols.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_office_electricity | p_advice | office_electricity | event ledger | meter start/end, kWh, site, device/room activity drivers, excluded tenants, allocation recipients; common owned fields above | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | MJ | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_paper | p_advice | paper | event ledger | paper lot, purchased/opening/issued/returned/lost/closing kg, prior-posted portions, carried vectors; common owned fields above; F final original beneficiary/Q and receipt, U expanded-unassigned vector, N unexpanded manufacture-equivalent, each state original/prior/opening/use/irreversible-loss/closing, quantity_role and exclusive eligible expansion quantity, current final-assignment receipt; physical quantities nonexpandable | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_cloud_compute | p_advice | cloud_compute | event ledger | tenant/job/allocation IDs, CPU class/region, interval start/end and hours Δt, allocated virtual CPU count n_alloc, reserved/provisioned/utilized basis, billable vCPU-hours and rounding/reservation rules, capacity ceiling and concurrent allocations, failed/rework/idle beneficiaries, supplier R_s/V_s boundary, storage/network separate; common owned fields above | Integrate n_alloc×Δt from allocation logs per nonoverlapping resource interval, reconcile concurrent job allocations to reserved capacity and bill differences; separate CPU classes. Collect and normalize under c_cpu_capacity | vCPU-hour | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_specialist_advice | p_advice | specialist_advice | event ledger | subcontract ID, deliverables, accepted count, scope overlap, supplier reference and excluded resources; common owned fields above | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | Item(s) | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_accepted_engagement | p_advice | accepted_engagement | event ledger | signed responsibility/acceptance, dates, functional strata, sites/plots/season, Q, equivalence, future duties; common owned fields above | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | Item(s) | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_rail_travel | p_field | rail_travel | event ledger | ticket, traveller, route km, purpose, shared beneficiaries, supplier included electricity; common owned fields above | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | passenger-km | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_diesel | p_field | diesel | event ledger | fuel lot kg or volume/density/temperature, tank opening/closing, transfers, vehicle/work logs, prior posting; common owned fields above; F final original beneficiary/Q and receipt, U expanded-unassigned vector, N unexpanded manufacture-equivalent, each state original/prior/opening/use/irreversible-loss/closing, quantity_role and exclusive eligible expansion quantity, current final-assignment receipt; physical quantities nonexpandable | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_sampling_bag | p_field | sampling_bag | event ledger | bag lot, resin specification, count, measured tare mass/sample size, stock movements and posting; common owned fields above; F final original beneficiary/Q and receipt, U expanded-unassigned vector, N unexpanded manufacture-equivalent, each state original/prior/opening/use/irreversible-loss/closing, quantity_role and exclusive eligible expansion quantity, current final-assignment receipt; physical quantities nonexpandable | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_ethanol | p_field | ethanol | event ledger | solvent lot, solution kg, assay mass fraction, use/return/loss, cleaning task and safety sheet; common owned fields above; F final original beneficiary/Q and receipt, U expanded-unassigned vector, N unexpanded manufacture-equivalent, each state original/prior/opening/use/irreversible-loss/closing, quantity_role and exclusive eligible expansion quantity, current final-assignment receipt; physical quantities nonexpandable | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_trial_fertilizer | p_field | trial_fertilizer | event ledger | trial/plot/season, lot/product kg, N fraction, application dates, control plots, responsibility; common owned fields above; F final original beneficiary/Q and receipt, U expanded-unassigned vector, N unexpanded manufacture-equivalent, each state original/prior/opening/use/irreversible-loss/closing, quantity_role and exclusive eligible expansion quantity, current final-assignment receipt; physical quantities nonexpandable | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_soil_test | p_field | soil_test | event ledger | sample chain, test method/matrix, laboratory acceptance, test count, R_s/V_s coverage; common owned fields above | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | test | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_carbon_dioxide | p_field | carbon_dioxide | event ledger | fuel kg, carbon fraction, oxidation fraction, retained/unburned carbon, exhaust measurement, source-specific model; common owned fields above Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Reconcile signed source records, meters/weighing or actual operator receipts/completion records Reconcile source-specific releases with the net total on the same boundary. | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_nitrous_oxide | p_field | nitrous_oxide | event ledger | plot/control area, chamber flux and time series, soil/weather/management, N2O versus N2O-N, uncertainty; common owned fields above | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_nitrate_water | p_field | nitrate_water | event ledger | plot, drainage route/volume, nitrate assay species/unit, sampling dates, background, responsibility; common owned fields above | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_ethanol_air | p_field | ethanol_air | event ledger | ethanol input/return/recovery, liquid waste, retained solvent, ventilation/capture, direct measurements; common owned fields above | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_pe_waste | p_field | pe_waste | event ledger | generator event/cohort/Q, bag dry mass, contamination, generated/opening/stored/dispatched/closing quantities; common owned fields above; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Reconcile signed source records, meters/weighing or actual operator receipts/completion records For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_soil_waste | p_field | soil_waste | event ledger | sample provenance, wet/dry mass, moisture, contaminant tests, retained/returned/discarded mass, custody; common owned fields above; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Reconcile signed source records, meters/weighing or actual operator receipts/completion records For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_laptop | p_asset | laptop | event ledger | asset/lot, original N0, supplier R_s/V_s, B0, prior postings, capacity phases/use/remaining, idle/failed beneficiaries, retirement; common owned fields above; F final original beneficiary/Q and receipt, U expanded-unassigned vector, N unexpanded manufacture-equivalent, each state original/prior/opening/use/irreversible-loss/closing, quantity_role and exclusive eligible expansion quantity, current final-assignment receipt; physical quantities nonexpandable | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | Item(s) | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_soil_probe | p_asset | soil_probe | event ledger | serial/lot, actual purchase count, calibrations, original supplier reference, prior/opening/current/closing burden and capacity, retirement; common owned fields above; F final original beneficiary/Q and receipt, U expanded-unassigned vector, N unexpanded manufacture-equivalent, each state original/prior/opening/use/irreversible-loss/closing, quantity_role and exclusive eligible expansion quantity, current final-assignment receipt; physical quantities nonexpandable | Reconcile signed source records, meters/weighing or actual operator receipts/completion records | Item(s) | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_pe_recycling | p_close | pe_recycling | event ledger | original generator/cohort/Q, producer/transit/operator intervals and stocks, receipt/completion weights, route/operator evidence, supplier R_s/V_s, pending/scenario/prior versions; common owned fields above; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Reconcile signed source records, meters/weighing or actual operator receipts/completion records For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_soil_treatment | p_close | soil_treatment | event ledger | soil chemistry/moisture, operator/permit/technology, receipt and actual completion, generating Q, transit/operator stocks, auxiliary input and transformation evidence, supplier coverage; common owned fields above; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Reconcile signed source records, meters/weighing or actual operator receipts/completion records For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit basis; responsibility and completeness review |
| cp_cleaning_water | p_field | cleaning_water | event ledger | solution lot/mass, measured water fraction, separately metered rinse input, losses, wastewater and solution stock; common owned fields above; F final original beneficiary/Q and receipt, U expanded-unassigned vector, N unexpanded manufacture-equivalent, each state original/prior/opening/use/irreversible-loss/closing, quantity_role and exclusive eligible expansion quantity, current final-assignment receipt; physical quantities nonexpandable | Weigh solution and assay fraction, meter rinse water, reconcile losses and wastewater by event | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration and stock balance |
| cp_assistance_electricity | p_assistance | assistance_electricity | event ledger | deliverable/prototype revision, exact bill of material, training attendance/sessions, equipment installation/test log, client-hosted meters, kWh, rejected/reworked runs, meter overlap and allocation; common owned fields above | Reconcile bills, weighing, submeter and signed trial/training/installation records, original event and opening/current/closing ledgers | MJ | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit; boundary completeness and custody reconciliation |
| cp_prototype_aluminium | p_assistance | prototype_aluminium | event ledger | prototype ID/revision, alloy/temper/thickness, lot, purchased/opening/issued/returned/lost/closing kg, prior manufacture posting/carried vector, test failures and rework; common owned fields above; F final original beneficiary/Q and receipt, U expanded-unassigned vector, N unexpanded manufacture-equivalent, each state original/prior/opening/use/irreversible-loss/closing, quantity_role and exclusive eligible expansion quantity, current final-assignment receipt; physical quantities nonexpandable | Reconcile bills, weighing, submeter and signed trial/training/installation records, original event and opening/current/closing ledgers | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit; boundary completeness and custody reconciliation |
| cp_prototype_scrap | p_assistance | prototype_scrap | event ledger | prototype/lot/alloy, sheet-to-product/offcut/loss balance, waste generation, producer/transit/operator stocks and intervals, dispatch/receipt/completion, original Q, route evidence; common owned fields above; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Reconcile bills, weighing, submeter and signed trial/training/installation records, original event and opening/current/closing ledgers For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit; boundary completeness and custody reconciliation |
| cp_ethanol_liquid_waste | p_field | ethanol_liquid_waste | event ledger | solution lot, ethanol/water/contaminants, input/opening/held/recovered/evaporated/discarded/closing mass, original generating event/Q, waste custody and actual route; common owned fields above; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Reconcile bills, weighing, submeter and signed trial/training/installation records, original event and opening/current/closing ledgers For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event; monthly close | full original contract and later settlement intervals | actual supplier/client sites and plots | per declared reference flow | source record hash; calibration/unit; boundary completeness and custody reconciliation |
| cp_finite_followup | p_close | finite_followup_duties | finite non-waste duty register with resource links | duty ID/unique settlement key, original contract/cohort/Q, owner, due/actual dates and interval, pending/completed status, scenario/prior version and posting, performing process ID, atomic row and protocol IDs, native resource quantity/unit and source-event ID, already-counted routine-row flag/overlap, replacement-or-delta receipt, remaining duty and evidence hash | Reconcile each contractual follow-up promise, actual work order/acceptance and performing-process meters; reference the same office/field/cloud atomic resource events without copying them; replace scenario or settle one delta by unique key | duty event | each duty/performance event; monthly and completion close | original contract and every due/performance/settlement interval | actual owners and performing sites/plots | per declared reference flow | signed duty/completion evidence, resource-event deduplication, original Q, versions and remaining-duty review |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_expand | compatible purchased inputs | For a compatible new purchased service/input, allocate native x_i=w_i*x. For stocked consumables or source-equivalent assets, use only the exclusive N-state manufacture-equivalent x_N_i, never the physical-only x_phys_i, U trace or F trace. Newly expanded elementary inventory=(eligible_native_i/R_s)*V_s; add only eligible carried-unassigned V_U_i, then divide by Q once. Match vector components by elementary species/origin, compartment and unit, componentwise; an impact indicator such as kg CO2e is not an elementary exchange. Characterization is a separate operation with disclosed method/version/time horizon. Waste/output/direct emission has no supplier multiplier; direct emissions add only to matching uncharacterized components when their supplier coverage is disjoint. | native x, weights, supplier R_s and vector V_s, Q | native exchange and separate environmental vector | ghg-product-2011 |
| c_asset | p_asset | Per phase retain E_F historical-final separately; E_U_i=E_U_rem*d_i/C_rem and E_N_i=E_N_rem*d_i/C_rem; V_U_i=B_U_rem*d_i/C_rem. Newly expanded amount=E_N_i only, carried contribution=V_U_i only; F contributes zero new current burden. Each U/N state opening equals assigned plus closing, and the native source-event E0 equals all final-assigned traces plus remaining U/N equivalents. Apply a_assets to prospective revision and residual retirement; do not expand installed counts or U/F equivalents. | N0, R_s, V_s, B0, prior burden, capacity history, d_i, original Q | conserved source-event shares | ghg-product-2011 |
| c_stock | paper; diesel; sampling_bag; ethanol; cleaning_water; trial_fertilizer; prototype_aluminium | For each consumed/lost portion reconcile x_phys=x_F+x_U+x_N. Native physical card=x_phys_i/Q and is physical_only, never automatically expanded. Separate exclusive newly expandable x_N_i/Q and carried-unassigned V_U_i/Q; current manufacture contribution=((x_N_i/R_s)*V_s+V_U_i)/Q. F manufacture stays finally assigned to historical original beneficiaries/Q and adds zero current burden. Preserve separate F/U/N opening, used/lost, closing and final-assignment receipts; no physical double input. Mixed solutions retain water/constituents separately. | lot physical and posting ledgers | physical quantity; unposted manufacture and carried vector | ghg-product-2011 |
| c_emission | carbon_dioxide; nitrous_oxide; nitrate_water; ethanol_air | CO2 carbon model: fuel mass*carbon fraction*oxidized fraction*44/12 with retained carbon reconciled. N2O uses species flux integral; N2O-N converts by 44/28 only when assay basis is N. Nitrate uses concentration*water volume; nitrate-N converts by 62/14 only when assay basis is N. Ethanol follows compound mass balance. Each result divided by Q once; no universal factor. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | species measurements, units, routes, interval, controls | species-specific elementary kg/Q | ghg-product-2011 |
| c_custody | pe_waste; soil_waste; ethanol_liquid_waste; prototype_scrap; p_close | For each original waste lot keep its generating cohort and original finite positive Q, one common interval [t0,t1) and a declared compatible material/moisture/input basis. G_store, T_transit and O_pending are mutually exclusive generator, transit and operator-pending states. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Every direct transfer, rejection, return and pre-completion loss has dated event IDs and an explicit direction: an operator return via transit is O other_out/T other_in, then T return_received_G/G return_received_G. A direct operator-to-generator return uses O other_out/G other_in instead; direct generator-to-operator delivery uses G other_out/O other_in. A dedicated dispatch, receipt or return_received_G event is never repeated in other_in/other_out. Split other_out into paired internal transfers, actual boundary exits and independently evidenced pre-completion losses with specific fate and continuing responsibility. Cancel paired internal legs only once before summing: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Gross repeated dispatch/receipt is not new generation or completion. Stocks and actual flows are finite nonnegative; retain signed unexplained residuals as blocking gaps, not inferred air, completed input or balancing quantities. completed_input is actual original input whose specifically named operation completed, not receipt, pretreatment loss or recovered-product yield. If partial processing changes physical composition, keep O_pending in evidenced original-input status equivalents including unfinished process portions, separately from measured physical stocks; an unresolved conversion blocks reconciliation. Separately reconcile the actual treatment process: physical opening stock+actual feed+auxiliary water+each other material input=physical closing stock+products+residues+species-specific releases/losses, on matched mass/constituent/moisture bases; energy retains its own units. Process feed can differ from completed input during the interval. Treatment products, residues and releases are not additional pre-completion losses or second deductions from pending status, and supplier-covered releases are not posted twice. Omitting openings requires an evidenced zero-opening lot origin over the whole cumulative interval; simple forward-only equations additionally require no reverse/other flows. Retain original Q through custody, scenario replacement and any transferred follow-on duties; successive downstream stages cannot multiply completion of the same named operation. Keep actual and pending/scenario states separate; actual evidence replaces its matched forecast or posts one delta, never adds both. Only evidenced completion calls a compatible treatment supplier using its own positive compatible reference quantity, then normalizes once by original Q. | cohort/Q, interval and stage-specific custody; auxiliary/transformation records; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | actual completed treatment versus pending mass | ghg-product-2011 |
| c_duty | p_close; accepted_engagement | p_close owns non-waste cp_finite_followup: one duty ID and settlement key bind original cohort/Q, owner, due/actual dates, performing process, linked atomic row/protocol/source-event IDs and quantities/units, pending/completed state, scenario/prior version and prior posting. A linked event already counted in a routine office/field/cloud row is reused by reference, not entered again. Actual completion replaces the prior scenario or posts one versioned actual-minus-prior delta to the original cohort; unresolved remaining duties stay pending, not zero. Waste generation/treatment retains its separate existing custody/event protocols and original Q; no generic follow-up exchange or lifetime fraction is created. | duty ID, original Q, owner, interval, version, prior/actual posting, remaining duty | unique historical settlement | ghg-product-2011 |
| c_cpu_capacity | cloud_compute | For one CPU class and compatible measurement basis x_CPU=sum(n_alloc,j*Δt_j), divided by original Q once. Avoid overlapping allocation IDs and reconcile concurrent totals to resource capacity; retain failed/reworked/responsible idle allocations. Reconcile wall-clock, reserved capacity-time, utilized CPU time and billing floors separately; neither interchangeable bases nor cross-class performance are inferred | allocated count, resource interval hours, CPU class/basis, failed/rework logs, billing rules, Q | verified vCPU-hour/Q capacity-time | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Synthetic conservation example (illustrative, not default evidence)

All values in this paragraph are synthetic. Q_A=2 and Q_B=3 accepted equivalent engagements. Supplier R_s=5 MJ and V_s illustrates one uncharacterized elementary inventory component only: 10 kg fossil CO2 to air per 5 MJ, not kg CO2e. An event consumes 30 MJ with causal weights 0.4 and 0.6. Native A=12/2=6 and B=18/3=6 MJ/engagement; supplier expansion gives A=(12/5)*10/2=12 and B=(18/5)*10/3=12 kg fossil CO2 to air/engagement, reconstructing 30 MJ and 60 kg of that elementary flow. A separate actual A-process release of the same species/compartment, disjoint from supplier coverage, is 0.2 kg and adds directly as 0.2/Q_A=0.1 kg/engagement without R_s; total A=12.1 and B=12 reconstruct 60.2 kg fossil CO2 to air. Different species/origins, compartments or units are not added together; kg CO2e, if needed, is calculated separately with a declared characterization method/version/time horizon and never placed in elementary inventory. Burden-units below are symbolic single-component ledger units, not measured elementary exchanges or CO2e.

Synthetic reusable probe source: N0=4 items, supplier R_s=2 items, V_s=100 burden-units per 2 items, B0=200, already expanded once at original acquisition; F40 is finally assigned to historical original beneficiaries/Q, U160 is expanded-unassigned opening stock and N=0. F40 is not transferred again. Initial supported C_rem=80 survey-hours. Current d_A=20, d_B=10, failed/idle=10 hours assigns 40+20+20=80, leaving 80 and 40 hours. Evidence revises only remaining capacity to 20 hours; next d_A=5, d_B=5 assigns 20+20=40, leaving 40 and 10 hours. Retirement assigns residual 40 to evidenced original A/B/failed-idle shares 20/10/10. Total 40 prior+80 first phase+40 revised phase+40 retirement=200. A receives (40+20+20)/Q_A=40, B receives (20+20+10)/Q_B=50/3 and failed/idle receives 20+10=30; 80+50+30+40 prior=200. Parallel synthetic native source-equivalents close as 4=0.8 prior+1.6 first phase+0.8 revised phase+0.8 retirement. First phase assigns A/B/failed-idle 0.8/0.4/0.4; revised phase 0.4/0.4/0; retirement 0.4/0.2/0.2. Thus the nonexpandable native trace is A=1.6/Q_A=0.8 Item(s)/engagement, B=1/Q_B=1/3, failed-idle=0.6, prior=0.8: 2*0.8+3*(1/3)+0.6+0.8=4. All these E_U/E_F equivalents trace original procurement and are nonexpandable. Current E_N=0, so new supplier expansion is zero; only U160 is finally assigned through the phases/retirement. No current Q replaces the original cohort denominators.

Synthetic paper stock: opening 10 kg is F=3 kg (manufacture burden 12 already finally assigned to historical cohort H with Q_H=4), U=3 kg (expanded but unassigned vector 12), and N=4 kg (unexpanded), with no receipts. Consume 5 kg split F/U/N=1/1.5/2.5; irreversibly lose 1 unused kg split 0.5/0.25/0.25; close 4 kg split 1.5/1.25/1.25. State closures are 3=1+0.5+1.5, 3=1.5+0.25+1.25, 4=2.5+0.25+1.25; total 10=5+1+4. Physical consumption/loss 6 kg includes F1.5, U1.75 and N2.75 kg, all physical_only; expanding all 6 kg is forbidden. Synthetic compatible supplier R_s=2 kg and V_s=8 burden-units: only N2.75 kg newly expands to 11; U used/lost carries unassigned vector 7; historical vector 6 associated with F used/lost is trace only and is not charged to current recipients. Original F12 stays finally assigned at historical Q_H=4, or 3 units/historical engagement; closing U vector=5 and N1.25 kg remains unexpanded. Recognized burden closes: opening F12+U12+new11=35=historical F12+current final assignment18+closing unassigned U5. N closing potential 5 is only an illustration assuming the same supplier, never a recognized emission posting. Current A/B causal weights 0.4/0.6 and Q_A=2/Q_B=3 give physical 1.2 kg/engagement each, split F0.3+U0.35+N0.55. Only N0.55 kg/engagement newly expands to 2.2 units; U carries 1.4 units; F adds zero, for current total 3.6 units/engagement. Reconstruct 2*1.2+3*1.2=6 kg and 2*3.6+3*3.6=18 units; do not add physical 1.2 and manufacture-equivalent 0.55 as two inputs or expand both.

Synthetic capacity-time example: one CPU class C and reservation basis, distinct allocation IDs: normal job 2 vCPU×1.5 h=3 vCPU-hours, failed job 4×0.25=1, and rework job 1×2=2; total 6 vCPU-hours, or 3 vCPU-hours/engagement at Q_A=2. The sum of per-job wall-clock hours is 1.5+0.25+2=3.75 h, which cannot replace 6; concurrency additionally needs resource-interval capacity reconciliation. Equal hours across different CPU classes do not establish equal performance.

Synthetic non-waste duty register: p_close/cp_finite_followup D1 is remote commissioning follow-up for original A (Q_A=2), owner O, due t2, performing process p_advice. Scenario v1 posted office electricity 4 MJ and cloud computation 2 vCPU-hours. Actual completed work order v2 links office_electricity/cp_office_electricity event E1=6 MJ and cloud_compute/cp_cloud_compute event C1=3 vCPU-hours (2 vCPU×1.5 h on one matched CPU class/reservation basis). The routine native rows already include E1/C1; p_close references them without copying them. Office metering is disjoint from supplier cloud data-centre coverage. Unique settlement key D1-v2 replaces scenario by actual, or posts only +2 MJ and +1 vCPU-hour, hence +1 MJ and +0.5 vCPU-hour per original A engagement; final amounts are 3 MJ and 1.5 vCPU-hours/engagement, never scenario plus actual. Separate D2 is a field follow-up visit for original A, owner P, due t3, status pending; adequate metering/scenario evidence is not yet available, so it links planned p_field and its eventual atomic resource events with quantities unknown and review required, not zero; the remaining duty persists. Separate waste event W1 uses pe_waste/cp_pe_waste and pe_recycling/cp_pe_recycling with original A/Q and the custody/treatment ledger below; W1 is neither a D1 resource nor allocated by lifetime because D2 remains pending.

Synthetic waste, original A cohort Q_A=2, interval t1: producer open 2+generation 6=dispatch 5+close 3 kg; transit open 1+dispatch 5=receipt 4+close 2; operator untreated open 2+receipt 4=completed 3+close 3. Thus opening 5+generation 6=producer 3+transit 2+operator 3+completed 3=11. A restricted dry PE mechanical sorting example assumes zero auxiliary mass, zero emissions and zero transformation stock change: completed 3=2 recovered+1 residue; these restrictions do not apply to wet/chemical/thermal treatment. At t2 no generation: producer 3=dispatch 3+close 0; transit 2+3=receipt 5+close 0; operator 3+5=complete 8+close 0. For the same dry restriction complete 8=6 recovered+2 residue. Across t1/t2 total 11=8 recovered+3 residue, no custody remains. Residue creates its own treatment event, never automatically completed. If a t2 completion scenario of 16 burden-units had already been posted to A, actual compatible supplier R_s=4 kg and V_s=10 units/4 kg gives actual (8/4)*10=20. Replace 16 by 20 or post delta +4 once to A, +4/Q_A=2 units/engagement; never post 20 on top of 16 or allocate it to current B. Under the same synthetic supplier reference, t1 actual 3/4*10=7.5 and t2 actual 8/4*10=20, total 27.5 units or 13.75 per original A engagement. Track the finite follow-up duty and residual residue treatment separately until settled.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | all processes | Reconcile accepted duty package, full functional strata and inventory; no office-only shortcut for field responsibility. | contract, acceptance, coverage/exclusion register |
| dq_identity | all rows | Unresolved product/flow/property/unit identities and incompatible suppliers remain explicit gaps, not validated models. | official objects and original receipt chain; missing identity list |
| dq_history | stock; assets; waste; duties | Keep original event, prior/opening/current/closing balances and historical Q; quantify uncertainty and scenario replacement. | versioned source-event ledger and reconciliation |


### Transfer and return arithmetic illustrations

These are synthetic bookkeeping cases, not measured defaults. For a waste period with operator opening2 kg, no generation/receipt/completion, and an operator return2 kg still in transit: O 2=0+other_out2; T other_in2=closing2. If received back by the generator, T other_in2=return_received_G2 and G return_received_G2=closing2. A direct return instead pairs O other_out2 with G other_in2 and leaves transit zero.

A separate zero-opening waste lot generates10 kg, is dispatched/received10, returns2 through transit to its generator, and is dispatched/received2 again before the same operation completes10. Gross dispatch and receipt are12, but G: 10+return2=dispatch12; T: dispatch12+return-leg-in2=receipt12+return-leg-out2; O: receipt12=completed10+return-leg-out2. Overall10=completed10, not12. An independent lot with generation10, evidenced pre-completion loss1 and completion9, all closing stocks0, closes10=9+1. A historical opening2 completed this period closes2=2 with its original Q and no new generation.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_acceptance | reference; accepted_engagement | Require positive Q, documented equivalence, complete acceptance qualifiers and explicit remaining finite duties. Hours/revenue/recommendations cannot silently replace accepted output. | un-cpc3-2025 |
| v_conservation | all processes | Verify native event allocation sums, supplier R_s compatibility, one Q normalization, every asset phase/retirement and separate physical/posting stock balances. Reconcile all custody and completed-transformation intervals. Prevent supplier/direct emission overlap and duplicate scenario settlement. | ghg-product-2011 |
| v_gaps | all rows | Missing flow UUID, support identity, primary quantity, species model, transformation evidence or responsibility boundary requires manual review. No zero substitution, universal default or methodological approval follows from parser/check success. | ghg-product-2011 |
| verify_fossil_origin | carbon_dioxide | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | ghg-product-2011 |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset after independent study qualification |
| downstream_use | Compatible qualified consulting engagements with explicit function/site/period |
| allowed_use | Attributional service inventory with transparent scenario and coverage |
| excluded_use | Claiming client-wide avoided impacts, all-provider default intensity or approved methodology from this candidate |
| required_metadata | All reference qualifiers, source versions, native/supplier/Q bases and event histories |
| required_quality_disclosure | Unresolved UUID/support fields, missing activities, scenario/actual split, sensitivity, exclusions and uncertainty |
| update_trigger | Changed contract/function/sites/technology, measurement, supplier data, asset capacity, stock loss or actual duty completion |


## 11. Data Sources

| source_id | type | reference | location | used_for |
| --- | --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp.413–416, parents 83/831/8311, full 83115 and neighbouring 83114/83116/83117/83118/8313. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification and functional strata only; not LCA quantity/recipe/treatment evidence. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.30,33,38,44,64–65; service magnitude/duration/quality, boundary disclosure and allocation. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General GHG principles only, not current law, all-impact approval, default intensities or detailed authored event/asset/stock formulas. |
