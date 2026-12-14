---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-veterinary-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Other veterinary services

## 1. Scope and Applicability

Environmental accounting for veterinary services delivered to animals other than pets or livestock, across species, brands and public/private, hospital/nonhospital, mobile and laboratory providers. Includes zoo animals and animals raised for fur or other products; neither example limits the category. Medical, surgical, dental, hospital support, laboratory/technical services and dietary recommendations remain complete functional strata. Excludes pet-animal and livestock veterinary services and husbandry such as artificial insemination. A population/use ambiguity requires explicit classification review rather than guessing from species alone. UN defines identity only.

| Function stratum | Required scope declaration |
| --- | --- |
| Hospital/nonhospital medical, surgical and dental | Actual case/type, accepted intervention extent, care interval, resource sites and failed/rework responsibility; no universal clinical recipe |
| Hospital support, laboratory and technical | Actual diagnostic/technical panel, sample custody, internal/purchased boundary and cold-chain resources |
| Dietary recommendations | Accepted advisory scope/report, actual analysis resources, quality and finite follow-up; actual feed supply is separately identified if included |

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-veterinary-services |
| classification_refs | CPC 3.0 83590 |
| covered_products | All other-animal veterinary functions in section1 |
| excluded_products | Pet/livestock veterinary services; husbandry including artificial insemination; unrelated zoo/display/animal-product production |
| representative_product | One accepted other-animal veterinary service episode of a declared homogeneous function |
| production_route | Actual examination/intervention/testing/advice plus attributable reporting and finite duties, internally delivered or explicitly outsourced |
| market_state | Accepted service episode with declared quality, interval and remaining duty status |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Declared accepted nonpet/nonlivestock veterinary function; not guaranteed cure |
| How much | One homogeneous accepted service episode, reference amount 1 Item(s) |
| How well | Declared scope and actual acceptance/quality records; no prescribed clinical thresholds |
| How long or cycle | Contracted care/advice interval and finite included duty deadlines, not animal lifetime |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted other-animal veterinary service episode |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | animal species and nonpet/nonlivestock use; functional stratum; hospital/nonhospital and delivery mode; accepted service extent and quality; original cohort Q; geography and provider; care/report interval; sample custody; internal/purchased split; asset/stock histories; finite duties and deadlines; actual/pending status and route gaps |

Declare every qualifier in the foreground package. Count-property/unit support does not establish veterinary service identity. Service-flow UUID remains unresolved; no mass-based or species-restricted flow is substituted.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is fixed1; original Q is finite positive; cohort allocation/expansion precedes once-only division by Q. |
| energy_basis | care_power; lab_power; advice_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh*3.6=MJ; sum(W*h)/1000 yields kWh then multiply3.6. Meter intervals and provider inclusions cannot overlap. |
| material_basis | isoflurane; ethanol_solution; tube; gauze; needle; glove | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | g/1000=kg. Keep complete-product, gross-solution, active-component and waste gross masses distinct; measured concentration and density only, no default composition. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual service order, opening physical stocks and immutable original asset/manufacture histories |
| starting_condition_role | Foreground cut, not proof of zero upstream burden |
| product_classification_scope | Full nonpet/nonlivestock veterinary category and functional strata |
| recursive_input_rule | A purchased same-category service remains one explicit compatible upstream service input; do not recreate its internal resources |
| upstream_dataset_requirement | Function/species-use scope, grade/configuration, S, unit, technology, geography, time and included stages must match |
| disclosure | Original Q, cut, ordinary versus clinical animal care, capital/overhead, internal/purchased boundaries, histories, pending duties/treatment and unresolved routes |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_category | all | Cover every nonpet/nonlivestock animal and all declared hospital/nonhospital medical, surgical, dental, hospital-support, laboratory/technical and dietary-advice strata across providers. Zoo and fur/other-product animals are included examples, never a closed species/location list. | un-cpc-2025 |
| boundary_actual | all | Collect attributable actual service resources, including mobile visits, clinical housing, surgery, dentistry, testing and advice where performed. Entire zoo operation, routine feeding/housing, breeding, production of animal products, animal lifetime and unrelated husbandry are not automatic service burdens. Include only explicitly attributable clinical care interval/resources; document separable ordinary care. Add missing route-specific atomic cards before completeness. | ghg-product-2011 |
| boundary_internal | all | Purchased complete tests must not overlap own laboratory electricity, consumables or specimen logistics already included by provider. Actual own clinical and reporting follow-up are nonexchange finite event records linked respectively to care/laboratory/advice resource protocols, original Q and a contract deadline. Purchased support cannot stand in for internal work. |  |
| boundary_waste | all | Specimen custody, retained archive, animal return and newly designated waste are distinct. Record new generation, storage, dispatch, receipt and actual treatment completion separately. Historical stored waste retains its original generating cohort/Q and is not generated again. Completion supersedes the matched forecast once or posts one versioned delta; no durable asset-lifetime waste-obligation fraction. |  |
| boundary_claims | all | This PCR accounts for environmental resources and responsibility, not clinical advice, drug doses, diagnostic thresholds or treatment recommendations. Do not count disease avoided, animal productivity or survival as automatic credits. Client animal-care studies need their own goal/scope-appropriate assessment; intervention claims need independently justified counterfactuals. |  |

Detailed ledger algorithms are authored candidate policy. GHG2011 supports general service function, boundary disclosure and allocation principles, not veterinary recipes, universal capital inclusion or empirical lifetimes. PHAC2017 is Canadian guidance for veterinary diagnostic activities involving RG2 human/zoonotic pathogens, with distinct reasonable-precaution and additional-recommendation levels; it supports sample/waste distinctions and conditional decontamination, not worldwide current law or a universal treatment route. The chemical/consumable examples are conditional candidates requiring actual records.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| care | Clinical service delivery | required | Declared hospital or nonhospital medical, surgical or dental stratum; actual activities only | Attributable actual service resources | Original cohort Q, report per reference flow |
| diagnostics | Laboratory and technical work | conditional | Internal or separately purchased actual tests/technical work | Attributable actual service resources | Original cohort Q, report per reference flow |
| advice | Dietary advice, reporting and finite settlement | required | Actual advice/report and included finite internal follow-up | Attributable actual service resources | Original cohort Q, report per reference flow |
| treatment | Specific completed waste treatment | conditional | Compatible waste chemistry, actual technology and completed-input supplier evidence | Attributable actual service resources | Original cohort Q, report per reference flow |

### Process: Clinical service delivery (`care`)

#### Inputs

##### Product flows

###### Alternating current (`care_power`)

Mandatory quantity determination: Allocated measured electricity for examination, surgery, dental equipment, attributable clinical housing and own clinical follow-up; calc_energy and calc_total.

Allocated measured electricity for examination, surgery, dental equipment, attributable clinical housing and own clinical follow-up; calc_energy and calc_total.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_care_power`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_care_power)
  - Upper: max(H_care_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for care_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Complete veterinary ultrasound scanner including transducer and console (`scanner_draw`)

Mandatory quantity determination: Conditional on actual scanner use. Only eligible unexpanded manufacture draw D can call matching whole-equipment supplier; carried vectors post directly and physical movement has zero new manufacture. Apply asset rule and calc_total.

Conditional on actual scanner use. Only eligible unexpanded manufacture draw D can call matching whole-equipment supplier; carried vectors post directly and physical movement has zero new manufacture. Apply asset rule and calc_total.

- Selected flow: Complete veterinary ultrasound scanner including transducer and console
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_scanner_draw`
- Sources: ghg-product-2011

###### Sterile cotton gauze swab (`gauze`)

Mandatory quantity determination: Actual consumed plus irreversible unused-loss eligible native manufacture only; weigh complete product, excluding separately inventoried packaging; preserve posted/carried history under stock rule. Apply calc_total.

Actual consumed plus irreversible unused-loss eligible native manufacture only; weigh complete product, excluding separately inventoried packaging; preserve posted/carried history under stock rule. Apply calc_total.

- Selected flow: Sterile cotton gauze swab
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gauze`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gauze)
  - Upper: max(H_gauze)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for gauze
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sterile stainless-steel hypodermic needle with polypropylene hub (`needle`)

Mandatory quantity determination: Actual consumed plus irreversible unused-loss eligible native manufacture only; weigh complete product, excluding separately inventoried packaging; preserve posted/carried history under stock rule. Apply calc_total.

Actual consumed plus irreversible unused-loss eligible native manufacture only; weigh complete product, excluding separately inventoried packaging; preserve posted/carried history under stock rule. Apply calc_total.

- Selected flow: Sterile stainless-steel hypodermic needle with polypropylene hub
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_needle`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_needle)
  - Upper: max(H_needle)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for needle
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pharmaceutical-grade liquid isoflurane (`isoflurane`)

Mandatory quantity determination: Conditional actual pure isoflurane route only, not a prescribed anesthetic choice or dose. Weighed fresh eligible consumed/irreversibly lost amount; recovered charge makes zero new manufacture. Mixtures or other agents need distinct cards. calc_chemical and calc_total.

Conditional actual pure isoflurane route only, not a prescribed anesthetic choice or dose. Weighed fresh eligible consumed/irreversibly lost amount; recovered charge makes zero new manufacture. Mixtures or other agents need distinct cards. calc_chemical and calc_total.

- Selected flow: Pharmaceutical-grade liquid isoflurane
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_isoflurane`
- Sources: ghg-product-2011

#### Outputs

##### Waste flows

###### Contaminated stainless-steel needle waste with polypropylene hub (`needle_waste`)

Mandatory quantity determination: Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

- Selected flow: Contaminated stainless-steel needle waste with polypropylene hub
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_needle_waste`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_needle_waste)
  - Upper: max(H_needle_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for needle_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Blood-contaminated cotton gauze waste (`gauze_waste`)

Mandatory quantity determination: Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

- Selected flow: Blood-contaminated cotton gauze waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gauze_waste`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gauze_waste)
  - Upper: max(H_gauze_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for gauze_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded liquid isoflurane (`isoflurane_waste`)

Mandatory quantity determination: Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

- Selected flow: Discarded liquid isoflurane
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_isoflurane_waste`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_isoflurane_waste)
  - Upper: max(H_isoflurane_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for isoflurane_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Isoflurane to air (`isoflurane_air`)

Mandatory quantity determination: Only actual species-specific measured or validated-model emission, with named air compartment. Unknown material-balance residual is not air; no CO2 formula or default release fraction. Zero supplier calls. calc_chemical and calc_total.

Only actual species-specific measured or validated-model emission, with named air compartment. Unknown material-balance residual is not air; no CO2 formula or default release fraction. Zero supplier calls. calc_chemical and calc_total.

- Selected flow: Isoflurane to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_isoflurane_air`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_isoflurane_air)
  - Upper: max(H_isoflurane_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for isoflurane_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Laboratory and technical work (`diagnostics`)

#### Inputs

##### Product flows

###### Alternating current (`lab_power`)

Mandatory quantity determination: Allocated measured electricity for actual internal laboratory instruments and specimen cold storage, excluding purchased-test inclusions; calc_energy and calc_total.

Allocated measured electricity for actual internal laboratory instruments and specimen cold storage, excluding purchased-test inclusions; calc_energy and calc_total.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lab_power`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lab_power)
  - Upper: max(H_lab_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for lab_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polypropylene specimen tube with polypropylene screw cap (`tube`)

Mandatory quantity determination: Actual consumed plus irreversible unused-loss eligible native manufacture only; weigh complete product, excluding separately inventoried packaging; preserve posted/carried history under stock rule. Apply calc_total.

Actual consumed plus irreversible unused-loss eligible native manufacture only; weigh complete product, excluding separately inventoried packaging; preserve posted/carried history under stock rule. Apply calc_total.

- Selected flow: Polypropylene specimen tube with polypropylene screw cap
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_tube`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tube)
  - Upper: max(H_tube)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tube
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Powder-free nitrile examination glove (`glove`)

Mandatory quantity determination: Actual consumed plus irreversible unused-loss eligible native manufacture only; weigh complete product, excluding separately inventoried packaging; preserve posted/carried history under stock rule. Apply calc_total.

Actual consumed plus irreversible unused-loss eligible native manufacture only; weigh complete product, excluding separately inventoried packaging; preserve posted/carried history under stock rule. Apply calc_total.

- Selected flow: Powder-free nitrile examination glove
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_glove`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_glove)
  - Upper: max(H_glove)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for glove
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aqueous ethanol surface-disinfection solution (`ethanol_solution`)

Mandatory quantity determination: Actual solution at recorded ethanol mass fraction, not an invented recipe. Match supplier concentration and gross solution basis; separate component fate ledger. No prescribed concentration/contact time. calc_chemical and calc_total.

Actual solution at recorded ethanol mass fraction, not an invented recipe. Match supplier concentration and gross solution basis; separate component fate ledger. No prescribed concentration/contact time. calc_chemical and calc_total.

- Selected flow: Aqueous ethanol surface-disinfection solution
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol_solution`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011

###### Supplied purified water produced by reverse osmosis (`purified_water`)

Mandatory quantity determination: Conditional actual purchased grade for laboratory or sterilization use, with supplier inclusions; onsite production needs its own actual input/process cards and no simultaneous purchased-water expansion. calc_total.

Conditional actual purchased grade for laboratory or sterilization use, with supplier inclusions; onsite production needs its own actual input/process cards and no simultaneous purchased-water expansion. calc_total.

- Selected flow: Supplied purified water produced by reverse osmosis
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_purified_water`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purified_water)
  - Upper: max(H_purified_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for purified_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Outsourced animal serum biochemistry test with report (`purchased_test`)

Mandatory quantity determination: Actual accepted declared analyte-panel test, supplier reference S and specimen transport/storage inclusions required; do not duplicate internal laboratory resources for same work. Other panels need distinct identity. calc_total.

Actual accepted declared analyte-panel test, supplier reference S and specimen transport/storage inclusions required; do not duplicate internal laboratory resources for same work. Other panels need distinct identity. calc_total.

- Selected flow: Outsourced animal serum biochemistry test with report
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_purchased_test`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purchased_test)
  - Upper: max(H_purchased_test)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for purchased_test
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Infectious polypropylene specimen-tube waste with polypropylene cap (`tube_waste`)

Mandatory quantity determination: Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

- Selected flow: Infectious polypropylene specimen-tube waste with polypropylene cap
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_tube_waste`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tube_waste)
  - Upper: max(H_tube_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tube_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Contaminated nitrile examination-glove waste (`glove_waste`)

Mandatory quantity determination: Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

- Selected flow: Contaminated nitrile examination-glove waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_glove_waste`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_glove_waste)
  - Upper: max(H_glove_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for glove_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent aqueous ethanol cleaning solution (`ethanol_waste`)

Mandatory quantity determination: Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

Newly waste-designated actual gross mass only, retained/returned nonwaste specimens excluded. Generation makes zero supplier calls. Track custody and actual specific completion separately under calc_custody; unsupported route remains gap.

- Selected flow: Spent aqueous ethanol cleaning solution
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol_waste`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol_waste)
  - Upper: max(H_ethanol_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Ethanol to air (`ethanol_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Mandatory quantity determination: Only actual species-specific measured or validated-model emission, with named air compartment. Unknown material-balance residual is not air; no CO2 formula or default release fraction. Zero supplier calls. calc_chemical and calc_total.

Only actual species-specific measured or validated-model emission, with named air compartment. Unknown material-balance residual is not air; no CO2 formula or default release fraction. Zero supplier calls. calc_chemical and calc_total.

- Selected flow: ethanol `08a91e70-3ddc-11dd-9349-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol_air`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol_air)
  - Upper: max(H_ethanol_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Dietary advice, reporting and finite settlement (`advice`)

#### Inputs

##### Product flows

###### Alternating current (`advice_power`)

Mandatory quantity determination: Allocated measured electricity for actual dietary-analysis workstation, reporting and own reporting follow-up, without overlap with clinical or laboratory meters; calc_energy and calc_total.

Allocated measured electricity for actual dietary-analysis workstation, reporting and own reporting follow-up, without overlap with clinical or laboratory meters; calc_energy and calc_total.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_advice_power`
- Sources: ghg-product-2011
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

###### Accepted other-animal veterinary service episode (`reference_service`)

Mandatory quantity determination: Exactly 1 Item(s) per reference flow after allocating original-cohort resources and dividing by original Q once; not one animal lifetime or a claim of cure.

Exactly 1 Item(s) per reference flow after allocating original-cohort resources and dividing by original Q once; not one animal lifetime or a claim of cure.

- Selected flow: Accepted other-animal veterinary service episode
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reference_service`
- Sources: un-cpc-2025; ghg-product-2011
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Specific completed waste treatment (`treatment`)

#### Inputs

##### Product flows

###### Saturated-steam autoclave decontamination of infectious polypropylene specimen-tube waste (`tube_steam_treatment`)

Mandatory quantity determination: Conditional on operator acceptance of this exact waste and actual validated saturated-steam cycle completion. Includes receiving, handling and autoclave cycle; excludes transport and post-decontamination residue disposal unless explicitly evidenced. Use completed gross input/S, never received mass/S; S finite positive on same completed-input basis. No automatic landfill, credit or assumed yield. calc_custody and calc_total.

Conditional on operator acceptance of this exact waste and actual validated saturated-steam cycle completion. Includes receiving, handling and autoclave cycle; excludes transport and post-decontamination residue disposal unless explicitly evidenced. Use completed gross input/S, never received mass/S; S finite positive on same completed-input basis. No automatic landfill, credit or assumed yield. calc_custody and calc_total.

- Selected flow: Saturated-steam autoclave decontamination of infectious polypropylene specimen-tube waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_tube_steam_treatment`
- Sources: phac-veterinary-diagnostics-2017; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tube_steam_treatment)
  - Upper: max(H_tube_steam_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tube_steam_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_pool | all | Subdivide first. Positive shared pools use finite nonnegative drivers across all beneficiaries, including failed, idle, aborted and rework activity; denominator is finite positive. Known zero pool bypasses division; unknown is not zero. Final failed/idle responsibility must reach actual responsible accepted output cohorts via evidenced causal assignment, or remain an explicit gap. A zero-output intermediate account is never a final sink. | ghg-product-2011 |
| allocation_asset | all | Before EVERY branch validate finite nonnegative physical N0,R,C,d, 0<=R<=N0, 0<=d<=C and reconciled original-stage histories. Finite signed environmental vector V is separately conserved. Each manufacturing portion is exclusively historically finalized, eligible unexpanded native, or already-expanded carried. Carried stage has no eligible native R. Valid d=0 is zero draw without division, preserving R,V,C and history even C=0 with residual; no revision/retirement is forced merely by no use. Positive d requires C>0. Native D=R*d/C; R_next=R-D. Carried D_V=V*d/C; V_next=V-D_V. Both set C_next=C-d. Known-zero burden/vector bypasses burden division after validation, while positive use still decrements C. Posted/carried physical movements make zero new manufacturer calls. |  |
| allocation_revision | all | An evidenced prospective capacity revision changes C only: conserve original N0, all finalized histories, eligible native R and every signed V component. No borrowing R from another asset/stage. Positive use at C=0 with residual blocks until such revision or actual retirement. At retirement settle residual R/V to evidenced responsible beneficiaries or disclose gap; do not erase it or invent a default useful life, weight or production capacity. Continued use and immediate retirement are alternative branches. |  |
| allocation_stock | all | Physical opening stock excludes historically consumed/lost portions, not merely finalized manufacture. For each current consumed or irreversibly unused-lost portion choose exactly one upstream manufacture status: eligible native q calls compatible supplier once; previously posted manufacture makes zero new calls; carried signed vector posts directly once with nonexpandable physical movements. Preserve separate stock/manufacture histories and original cohort responsibility. Unknown loss fate is not an air emission and unknown status blocks completeness. |  |
| allocation_credit | all | No assumed recovery yield, recycling benefit, avoided veterinary intervention or animal-product co-product credit. Other valuable outputs require explicit subdivision or justified consistent allocation and sensitivity. Keep treatment outputs and downstream routes separate. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_care_power | care | care_power | Primary event and measurement records | meter ID; interval start/end kWh; actual load W; duration h; examination, surgery, dental equipment, attributable clinical housing and own clinical follow-up; service/duty IDs; original Q; all beneficiaries and idle/failure assignment; provider/voltage/region; supplier S; scope overlaps | Calibrated electricity submeter plus event/time logs and provider boundary reconciliation | MJ | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_lab_power | diagnostics | lab_power | Primary event and measurement records | meter ID; interval start/end kWh; actual load W; duration h; actual internal laboratory instruments and specimen cold storage, excluding purchased-test inclusions; service/duty IDs; original Q; all beneficiaries and idle/failure assignment; provider/voltage/region; supplier S; scope overlaps | Calibrated electricity submeter plus event/time logs and provider boundary reconciliation | MJ | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_advice_power | advice | advice_power | Primary event and measurement records | meter ID; interval start/end kWh; actual load W; duration h; actual dietary-analysis workstation, reporting and own reporting follow-up, without overlap with clinical or laboratory meters; service/duty IDs; original Q; all beneficiaries and idle/failure assignment; provider/voltage/region; supplier S; scope overlaps | Calibrated electricity submeter plus event/time logs and provider boundary reconciliation | MJ | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_scanner_draw | care | scanner_draw | Primary event and measurement records | serial/configuration; transducer/console/software and included components; original N0; prior finalized native draws; R; original capacity and all prospective revisions; remaining C; actual occupied d; all beneficiaries; signed vector V and histories; representation; compatible supplier S; retirement responsibility | Reconcile original asset register, configuration, occupied-hour meter and original-stage manufacturing postings | Item(s) | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_tube | diagnostics | tube | Primary event and measurement records | lot; tube/cap resin and additives; capacity; tare unit mass; actual consumed count; unused irreversible losses; opening/receipt/return/closing physical stock; historical manufacture status; supplier S | Calibrated whole-product weighing and lot-specific issue/stock records; reconcile retained items separately | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_gauze | care | gauze | Primary event and measurement records | lot; cotton specification and sterile presentation; swab unit mass; consumed count; unused irreversible loss; physical stock movements; prior manufacture status; supplier S | Calibrated whole-product weighing and lot-specific issue/stock records; reconcile retained items separately | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_needle | care | needle | Primary event and measurement records | lot; needle/hub configuration; stainless steel grade; single-product unit mass; issue count; unused irreversible loss; closing stock; prior manufacture status; supplier S | Calibrated whole-product weighing and lot-specific issue/stock records; reconcile retained items separately | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_glove | diagnostics | glove | Primary event and measurement records | lot; nitrile grade and additives; single glove mass; individual not pair count; used and unused lost quantities; physical stock; prior manufacture status; supplier S | Calibrated whole-product weighing and lot-specific issue/stock records; reconcile retained items separately | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_isoflurane | care | isoflurane | Primary event and measurement records | lot; chemical identity/purity and formulation; density only if measured volumetric conversion; unused stock opening/receipt/issue/loss/closing; circuit opening/new charge/recovered-in/recovered-out/closing; recovery/waste/air/other/unknown compartment masses; manufacture histories; supplier S | Independent stock/circuit weighing, lot certificate and paired recovery-transfer ledger; clinical records only identify actual activity | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_ethanol_solution | diagnostics | ethanol_solution | Primary event and measurement records | lot; actual ethanol mass fraction; water/other constituents; gross opening/new/used/lost/closing masses; recovered transfers; ethanol-specific air/waste/other/unknown; supplier grade and S | Calibrated weighing and assay/lot certificate; separate gross mixture and ethanol-component balances | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_purified_water | diagnostics | purified_water | Primary event and measurement records | water grade/certificate; reverse-osmosis supplier scope; calibrated water-meter start/end m3; process/event IDs; allocation drivers; supplier S; onsite versus purchased split | Calibrated water meter or weighed delivered volume with measured density, linked to actual batches | m3 | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_purchased_test | diagnostics | purchased_test | Primary event and measurement records | order/test and specimen IDs; analyte panel; animal population; acceptance/report; actual count; provider geography/time; supplier S; transport/cold-chain inclusions; internal overlaps | Signed laboratory order/accepted report and compatible supplier dataset boundary audit | Item(s) | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_tube_waste | diagnostics | tube_waste | Primary event and measurement records | waste identity/lot; original generating cohort and Q; newly discarded gross kg; chemical/biohazard composition; packaging tare; on-site/transit/operator opening and closing masses; generation/dispatch/receipt/completion IDs/dates/masses; actual transfers/returns/losses; pending; destination; scenario version | Calibrated batch weighing, sample-to-waste designation and chain-of-custody/completion records specific to this waste | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_needle_waste | care | needle_waste | Primary event and measurement records | waste identity/lot; original generating cohort and Q; newly discarded gross kg; chemical/biohazard composition; packaging tare; on-site/transit/operator opening and closing masses; generation/dispatch/receipt/completion IDs/dates/masses; actual transfers/returns/losses; pending; destination; scenario version | Calibrated batch weighing, sample-to-waste designation and chain-of-custody/completion records specific to this waste | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_gauze_waste | care | gauze_waste | Primary event and measurement records | waste identity/lot; original generating cohort and Q; newly discarded gross kg; chemical/biohazard composition; packaging tare; on-site/transit/operator opening and closing masses; generation/dispatch/receipt/completion IDs/dates/masses; actual transfers/returns/losses; pending; destination; scenario version | Calibrated batch weighing, sample-to-waste designation and chain-of-custody/completion records specific to this waste | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_glove_waste | diagnostics | glove_waste | Primary event and measurement records | waste identity/lot; original generating cohort and Q; newly discarded gross kg; chemical/biohazard composition; packaging tare; on-site/transit/operator opening and closing masses; generation/dispatch/receipt/completion IDs/dates/masses; actual transfers/returns/losses; pending; destination; scenario version | Calibrated batch weighing, sample-to-waste designation and chain-of-custody/completion records specific to this waste | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_isoflurane_waste | care | isoflurane_waste | Primary event and measurement records | waste identity/lot; original generating cohort and Q; newly discarded gross kg; chemical/biohazard composition; packaging tare; on-site/transit/operator opening and closing masses; generation/dispatch/receipt/completion IDs/dates/masses; actual transfers/returns/losses; pending; destination; scenario version | Calibrated batch weighing, sample-to-waste designation and chain-of-custody/completion records specific to this waste | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_ethanol_waste | diagnostics | ethanol_waste | Primary event and measurement records | waste identity/lot; original generating cohort and Q; newly discarded gross kg; chemical/biohazard composition; packaging tare; on-site/transit/operator opening and closing masses; generation/dispatch/receipt/completion IDs/dates/masses; actual transfers/returns/losses; pending; destination; scenario version | Calibrated batch weighing, sample-to-waste designation and chain-of-custody/completion records specific to this waste | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_isoflurane_air | care | isoflurane_air | Primary event and measurement records | species; air compartment; concentration; sampled gas volume/flow; integration duration; validated species-specific model/version; capture/recovery; control performance; uncertainty; linked stock/circuit source compartments; other/unknown fates | Species-specific concentration-flow integration or independently validated mass-fate model with separate recovery and nonair records | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_ethanol_air | diagnostics | ethanol_air | Primary event and measurement records | species; air compartment; concentration; sampled gas volume/flow; integration duration; validated species-specific model/version; capture/recovery; control performance; uncertainty; linked stock/circuit source compartments; other/unknown fates | Species-specific concentration-flow integration or independently validated mass-fate model with separate recovery and nonair records | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_tube_steam_treatment | treatment | tube_steam_treatment | Primary event and measurement records | operator; exact waste/contaminant acceptance; original generating Q; lot; received versus completed gross kg; cycle ID; validated technology boundary; process/energy inclusions; completion evidence; output residue mass; downstream destination/gap; compatible completed-input supplier S; once-only settlement key; matched forecast version | Operator completion certificate and cycle/batch mass records, separate from custody receipt; audit supplier entry/exit stages | kg | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_reference_service | advice | reference_service | Primary event and measurement records | service ID; contract; species and nonpet/nonlivestock use; hospital/nonhospital stratum; medical/surgical/dental/laboratory/technical/dietary function; actual accepted scope and quality; interval; original homogeneous Q; failures/rework/idle responsibility; finite included duties/deadlines; provider/location; acceptance version | Reconcile service order, actual delivery and signed acceptance; count each homogeneous episode once | Item(s) | Each event/batch and close | Original service interval plus actual finite settlement | Actual performing site/provider and responsible original cohort | per reference flow | Calibration, assay/configuration, original histories, supplier scope and signed event evidence |
| cp_finite_duties | advice | nonexchange_events | Finite internal duty register, NOT exchange | duty ID; original service/cohort ID; original Q; contract scope/deadline; clinical/lab/report function; performing process and actual resource row/protocol; resource interval IDs; prior actuals; remaining forecast/version; pending scope; completion/cancellation; matched scenario; unique once-only settlement key | Join signed finite contract/event versions to cp_care_power, cp_lab_power or cp_advice_power and any actual additional resource protocols; own activity cannot become purchased support | nonexchange register; resource native units retained | Every event/version and final close | Original contract deadline and versioned finite extension, no animal lifetime | advice register owner; care/diagnostics/advice actual performer retained | Link original Q and post actual resources once, matched remaining forecast replacement | Contract, performing-resource logs, pending list and unique settlement keys |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_total | all inventory rows | Allocate eligible cohort-native upstream PRODUCT/SERVICE INPUT quantities first; expand only those by q_native/S with finite positive, function/unit/grade/boundary-compatible supplier S. Add direct elementary, direct waste-generation and carried environmental cohort vectors; divide original finite positive Q once. Fixed reference output stays 1. Waste outputs, elementary emissions, reference output and already-posted/carried physical transfers make ZERO supplier calls. V is not S. | q_native; S; Q; direct vectors; carried V; manufacturing status | per-reference inventory | ghg-product-2011 |
| calc_energy | care_power; lab_power; advice_power | E_MJ=3.6*(end_kWh-start_kWh); alternatively 3.6*sum(W*h)/1000 using actual interval load. Keep own clinical, laboratory and report/follow-up intervals disjoint and exclude provider inclusions; allocate before expansion. | start_kWh; end_kWh; W; h; interval assignment | MJ |  |
| calc_chemical | isoflurane; ethanol_solution; isoflurane_waste; ethanol_waste; isoflurane_air; ethanol_air | On one chemical-component basis: opening+new+recovered_in=closing+recovered_out+component_in_waste+evidenced_air+evidenced_other+unknown. Pair unused-stock/circuit/recovery transfers; no new manufacture for recovered charge. Component_in_waste=gross_waste_mass*measured_component_fraction, never a substitute for gross treatment input. Reconcile each other component and gross mixture separately; species-specific air needs independent measurement/model, not balance residual. | component masses; gross masses; measured fractions; paired transfers; fate evidence | kg with known and unknown compartments |  |
| calc_custody | tube_waste; needle_waste; gauze_waste; glove_waste; isoflurane_waste; ethanol_waste; tube_steam_treatment | Site_end=Site_open+new_generation-dispatch; Transit_end=Transit_open+dispatch-receipt; Operator_end=Operator_open+receipt-completion. Separately add/subtract any evidenced return, transfer or loss in its actual compartment; do not infer it. Each intermediate compartment must reconcile. Completed input only enters actual treatment q_native; old waste keeps original generating Q. At later final completion never redispatch already-received waste. Actual event replaces only its matched remaining forecast/increment once, not cumulative completion while retaining earlier actuals. | opening stocks; generation; dispatch; receipt; completion; actual other movements; original Q; matched version | separate actual/pending custody and treatment |  |
| calc_duty | care_power; lab_power; advice_power | Join cp_finite_duties to actual performing row/protocol by event, original cohort and nonoverlapping interval. Keep pending scope and actual resource draws distinct. Actual work replaces matched scenario once or one recorded delta; cancellation removes only remaining forecast and retains actual consumed resources. | duty ID; resource interval IDs; actual quantities; matched pending version; original Q; settlement key | original-cohort actual and pending inventory |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all | Absent UUIDs and unsupported property/unit-group fields stay blank until verified; record exact missing fields. | Official full objects, original receipt/hash chains and supplier boundary evidence |
| dq_routes | all | Screen every actual function/animal-use/chemistry stratum; no default drug dose, machine life, mass, recipe, release fraction or disposal route. | Actual route checklist and row/protocol coverage; quantified unknowns and limits |
| dq_completeness | all | Every physical compartment, shared pool, original-stage vector and original-Q version must reconcile, with missing fates explicit; arithmetic closure alone does not establish environmental completeness. | Versioned original ledgers, calibration and independent balance review |

### Synthetic conservation examples (not defaults)

All numbers are synthetic arithmetic examples, not clinical or inventory defaults. Original homogeneous accepted cohort Q=2 service episodes. A 54 MJ clinical electricity pool comprises direct activity driver6h, failed activity2h and idle1h. Evidence assigns all9h to this cohort; no zero-output sink remains. Cohort electricity54 MJ/compatible supplier S=9 MJ gives6 supplier units, then /Q gives3 supplier units per service (27 MJ). Own finite clinical duty A uses actual6 MJ through cp_care_power; own report duty B has a forecast4 MJ through cp_advice_power. Partial actual=(54+6)/2=30 MJ/service, pending=4/2=2. B later actually uses8 MJ: replace only B forecast4 by incremental actual8 once, final actual=(54+6+8)/2=34 MJ/service, pending0. Care and report intervals do not overlap. Native electricity expansion is68/9 supplier units per cohort,34/9 per service; these are equivalent reporting of one normalization.

Synthetic scanner N0=1 Item(s), historical finalized manufacture0.25, eligible native R=0.75, C=150 occupied hours, d=30h. Native draw D=0.15, R_next=0.60, C_next=120h; compatible supplier S=2 Item(s) receives0.075 supplier units per cohort and0.0375 per service. Original history0.25+0.15+0.60=1. Alternative already-expanded representation of that same original stage has original abstract environmental component20u, historical finalized5u, remaining signed vector component V=15u, no eligible native R; draw3u leaves12u and120h, posts1.5u per service, zero manufacturer calls. u is an expressly abstract environmental component unit, not an item or emission species. These alternatives must not be added together. A prospective C revision120→240h preserves native R0.60 or carried V12u and all histories. Next d=60h draws native0.15 or carried3u, leaving R0.45 or V9u and C180h. Alternative immediate retirement after this second draw settles native0.45 or carried9u to evidenced responsible beneficiaries; continued use cannot reuse a settled retirement residual. Base-cohort totals include ONLY first draw0.15 native (0.075 Item(s)/service) OR3u carried (1.5u/service), not the hypothetical later branch. Valid d=0 with C=0 and remaining burden gives zero draw preserving state; positive d blocks pending evidenced capacity revision or retirement.

Synthetic gauze original stock10 kg had its manufacture historically posted;4 kg was physically consumed before opening, leaving6 kg. Current cohort consumes2 kg and irreversibly discards1 kg unused; physical close3 kg. Current3 kg movements make zero new manufacture calls. Their waste is recorded once; actual route remains unverified. An alternative eligible unexpanded stock would expand current3 kg once with a compatible supplier; alternative carried stock posts its conserved vector once. These statuses cannot be combined.

Synthetic pure-isoflurane accounting, not a dose: new receipt1.1 kg divides into unused close0.1, circuit new charge0.9 and unused irreversible liquid loss0.1. Circuit recovered-in0.2 kg gives1.1 kg circuit input: circuit close0.1, recovered-out0.2, circuit liquid waste0.3, independently evidenced species-specific air0.3 and unknown fate0.2 kg. Total1.1+0.2=unused close0.1+circuit close0.1+recovered-out0.2+discarded liquid0.4+air0.3+unknown0.2=1.3 kg. Eligible new manufacture is0.9+0.1=1.0 kg; unopened closing0.1 remains unexpanded stock. Recovered charge has manufacture already posted, zero new calls; current circuit-close0.1 belongs to the current original cohort by explicit custody/responsibility evidence, not a free new charge later. Supplier S=2 kg yields0.5 supplier units per cohort,0.25 per service; emitted isoflurane0.15 kg/service makes no supplier call. Unknown0.2 kg is not air. Liquid-waste treatment, unknown fate and later circuit-close fate remain explicit gaps; there is no false environmental closure.

Synthetic infectious tube waste has historical on-site opening0.2 kg with historical Q_old=4 and new generation0.4 kg with Q=2. Dispatch0.3 consists of old0.1+new0.2; receipt0.25 consists of old0.1+new0.15; completed0.2 consists of old0.1+new0.1. Site close=0.2+0.4-0.3=0.3 (old0.1,new0.2); transit close=0+0.3-0.25=0.05 (new only); operator close=0+0.25-0.2=0.05 (new only). With compatible completed-input S=2 kg, partial old treatment0.1/2/4=0.0125 supplier units per old service and new0.1/2/2=0.025 per new service. Later dispatch the remaining on-site old0.1/new0.2, receive those and prior in-transit new0.05, then complete only remaining operator amount old0.1/new0.3. Final total completion old0.2/new0.4 gives old0.2/2/4=0.025 and new0.4/2/2=0.1 supplier units/service; site, transit and operator all close0. Already received waste is never redispatched. Incremental remaining completion replaces matched pending versions, without adding cumulative totals to earlier actuals. Post-autoclave residue and its final destination remain separately unresolved; decontamination does not prove downstream disposal.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validation_scope | all | Check nonpet/nonlivestock population, every applicable function stratum, provider mode, acceptance, interval, homogeneous original Q and finite duty boundary. Do not merge materially different services into interchangeable units. | un-cpc-2025; ghg-product-2011 |
| validation_atomic | all | Every actual resource/medicine/formulation/cleaning agent, packaging component, utility, refrigerant, fuel, travel mode, waste or emission requires its own atomic identity, row and process-owned measurement protocol. Missing routes/identities remain named gaps, never generic medicines/disinfectants/waste rows or zeros. |  |
| validation_ledgers | all | Independently verify pool denominator, all asset branches, immutable manufacture history, unused irreversible loss, signed carried-vector conservation, chemical species fates, original Q and once-only normalization/settlement. Validate actual/pending versions and every custody compartment; receipts do not prove completion. |  |
| validation_limits | all | Resolve UUIDs and supplier compatibility from original records; count support is not service identity. Disclose source editions and limits, unverified route/quality fields, scenarios, uncertainty, exclusions and missing downstream treatment. Environmental completeness is unavailable until actual material gaps are resolved; no clinical effectiveness or regulatory approval is established. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground veterinary service inventory |
| downstream_use | secondary_dataset; background_dataset after applicability/identity and boundary review |
| allowed_use | Declared same-function, same-quality, same-interval other-animal service environmental accounting |
| excluded_use | Clinical advice, cure guarantee, animal lifetime, automatic animal-product allocation or current-law certification |
| required_metadata | All reference qualifiers; original Q; actual/pending versions; supplier S; stock/asset histories; source editions; exact included/excluded stages |
| required_quality_disclosure | Unverified identities, actual route/data gaps, uncertainty, pending duties/treatment and downstream residues; no false completeness |
| update_trigger | Function/animal-use scope, clinical interval, provider/technology, chemistry, duty status, supplier boundary or conserved asset capacity changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC3.0 Explanatory Notes, 30 June2025, pp428–429 and463. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category identity and neighbouring exclusions only, no LCA quantities or allocation mandates |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard,2011, printed pp28,31,36,42,62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional service definition, transparent boundaries and allocation; detailed ledgers are authored candidate policy, examples not empirical factors |
| phac-veterinary-diagnostics-2017 | official_guidance | PHAC/CFIA, Veterinary Practices: Physical Design and Operational Practices for Diagnostic Activities,2017-10-02, sections3.4–3.4.2. https://www.canada.ca/en/public-health/services/canadian-biosafety-standards-guidelines/guidance/veterinary-practices-physical-design-operational-practices-diagnostic-activities.html | Diagnostic sample/waste distinctions, conditional decontamination and downstream disposal distinction; Canadian context, not global legal/clinical guidance or default doses |
