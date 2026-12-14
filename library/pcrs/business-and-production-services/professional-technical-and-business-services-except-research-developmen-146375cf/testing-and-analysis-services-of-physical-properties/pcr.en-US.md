---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.testing-and-analysis-services-of-physical-properties
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Testing and analysis services of physical properties

## 1. Scope and Applicability

Provider-independent physical-property testing of metals, plastics, textiles, wood, glass, concrete and other materials, including strength, ductility, electrical conductivity, radioactivity, tension, hardness, impact, fatigue and high-temperature effects. Preserve mechanical/electrical/thermal/radiometric strata and destructive/nondestructive specimen fates. A service may combine strata but its actual contract and comparable reference must be stated. UN classification defines identity only (`un-cpc3-2025`).

Distinguish chemical/biological composition or purity testing (83441), integrated complete machinery/mechanical-electrical system performance (83443), periodic roadworthiness inspection (83444), and residual testing/defect inspection (83449). Do not remove explicitly included material physical properties simply because a measurement is nondestructive or radiometric. Clinical testing is excluded. Client production/use decisions and avoided failures are outside this service inventory.

Detailed ledgers, protocols, conservation formulas and synthetic examples below are explicitly authored candidate policy for review. `ghg-product-2011` supports general service reference, boundary and allocation disclosure principles only; it is a GHG standard, not a complete multi-impact physical-testing PCR. `nist-metal-mechanical-2012` is a historical review confined to bulk metal mechanical properties; it illustrates distinct test/geometry/temperature contexts, excludes nonmetals, and establishes neither current method compliance nor an empirical recipe for this category. Actual nonmetal, electrical, thermal and radiometric method evidence must be supplied in the study.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.testing-and-analysis-services-of-physical-properties |
| classification_refs | CPC 3.0 83442 |
| covered_products | Contracted material physical-property testing across all named material strata |
| excluded_products | Composition/purity, complete integrated-system tests, roadworthiness, residual defect inspection and clinical analysis |
| representative_product | One qualified accepted physical-property service package; no universal test mix |
| production_route | Receipt, preparation/conditioning, applicable test strata, quality, reporting, finite duties and evidenced waste handling |
| market_state | Delivered qualified testing service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver measured material physical-property results for the declared specimen and property/method matrix |
| How much | One accepted service package with explicit specimen-set extent and contracted deliverables |
| How well | Actual method/version, conditioning/geometry, calibration, uncertainty and contract acceptance evidence; no universal pass threshold |
| How long or cycle | Actual testing period and bounded report/archive/clarification end; not an invented asset life |
| reference_flow_link | output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract-qualified physical-property testing service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | contracted specimen set and material grade; measured physical properties and functional stratum; actual method and version with evidence; specimen geometry orientation and preparation; conditioning temperature humidity and duration; loading rate force waveform cycles and thermal profile as applicable; electrical or radiometric geometry and instrument settings as applicable; uncertainty calibration and acceptance criteria; destructive or nondestructive fate and custody; laboratory field location and period; accepted original cohort Q and failed idle responsibility; finite reporting archive and clarification end; upstream specimen manufacture and asset starting states; included supplier boundaries and unresolved routes |

Declare each qualifier in the actual data package. Count support does not establish the unresolved service flow identity. Original accepted Q is finite positive and represents comparable reference packages; test runs, specimen mass and instrument hours are separate drivers.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_reference | output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is exactly1 Item(s); collect original Q and qualifiers with cp_output; do not infer service mass from a machine. |
| measure_energy | prepare_electricity, mechanical_electricity, electrical_electricity, thermal_electricity, radiometric_electricity, report_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Energy input remains MJ: kWh*3.6; W*h/1000 is kWh before multiplying3.6. Energy is not service count. |
| measure_mass | steel_coupon, pmma_coupon, cotton_specimen, pine_specimen, glass_specimen, concrete_specimen, sic_paper, ethanol, distilled_water, argon, liquid_nitrogen, steel_coupon_waste, pmma_coupon_waste, cotton_specimen_waste, pine_specimen_waste, glass_specimen_waste, concrete_specimen_waste, ethanol_waste, steel_sort_shear, ethanol_air | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated net weighing by actual material/grade; volume conversion requires measured density at stated conditions. Keep gross mixture, component and waste quantities distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Client specimen custody and acquired stock/asset original manufacture state, opening burdens and capacities disclosed |
| starting_condition_role | Explicit service foreground boundary and upstream ledger starting state, not a burden-free assertion |
| product_classification_scope | CPC 3.0 83442 |
| recursive_input_rule | Subcontracted same-category tests are separate qualified inputs with compatible supplier reference; exclude overlapping internal resources and never expand this service output into itself |
| upstream_dataset_requirement | Compatible actual provider, reference S, property/unit, geography/period, inclusions and exclusions; unsupported identities remain blank |
| disclosure | Full included/excluded boundary, original burdens, pending duties, route and identity gaps; no automatic full-life or approval claim |

- `b_scope`: Include actual receipt/preparation/conditioning, applicable mechanical, electrical, high-temperature and radiometric operations, calibrations, quality/repeats, reporting and finite duties plus their attributable upstream inputs and evidenced waste treatment. Each route is conditional on the contract; no universal equipment, material mass, recipe, duration or standard compliance follows from the category.

- `b_identity`: Radioactivity measurement does not imply source consumption, specimen activation, radionuclide release or an ionizing-radiation exchange. Track actual encapsulated reference assembly custody/asset use if present; add a distinct actual isotope/species/compartment card only with evidence. Property measurement of a material can be nondestructive; residual defect inspection and weld radiography remain distinct from the explicitly included physical properties.

- `b_complete`: Inventory cards are concrete candidate paths, not a category limit. Add exact actual materials, specimen grades, hydraulic oil, cutting media, cooling/refrigerant, gases, transport/field travel, purchased heat, cloud/network, packaging, calibration services, emissions and treatment cards with process-owned protocols when present. An absent card or unresolved identity is a gap, not zero. No default emission factor, lifetime, disposal, recycling yield or credit is supplied.

- `b_custody`: Separate nonwaste sample custody from newly waste-designated quantity. For each actual waste species/grade and original Q, onsite closing = onsite opening + new generation - dispatch; transit closing = transit opening + dispatch - receipt; operator pending closing = operator opening + receipt - completed treatment. Record actual returns/transfers/losses separately with paired counterparts and known fates. Receipt is not completion. Previously stored waste retains its original generating Q; do not generate opening stock again or redispatch waste already received. Actual treatment is a separate eligible route input.

- `b_duties`: Archive/clarification/retest and treatment follow-up are finite nonexchange event obligations tied to original contract/cohort Q, named performing process, actual resource rows, responsible end, scenario/actual version and settlement key. Internal work uses actual electricity, instrument/computer use and exact other materials; purchased support sessions cannot substitute for internal work. Keep pending/scenario separately; replace matched estimates once or post a versioned delta once. Completion of a contract does not create a generic durable lifetime waste obligation or transfer responsibility to an unbounded future service.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare | Specimen receipt, preparation and conditioning | required | Actual specimen preparation and conditioning | foreground service stage | original cohort Q qualified packages |
| mechanical | Mechanical-property testing | conditional | Strength/ductility, tension, hardness, impact, fatigue as contracted | foreground service stage | original cohort Q qualified packages |
| electrical | Electrical-property testing | conditional | Actual electrical conductivity measurement | foreground service stage | original cohort Q qualified packages |
| thermal | High-temperature-property testing | conditional | Actual high-temperature exposure or coupled test | foreground service stage | original cohort Q qualified packages |
| radiometric | Radioactivity measurement | conditional | Actual material radioactivity measurement | foreground service stage | original cohort Q qualified packages |
| report | Quality review, reporting and finite follow-up | required | Accepted report and actual bounded archive/clarification duties | foreground service stage | original cohort Q qualified packages |
| waste | Waste custody and evidenced treatment | conditional | Only actual newly waste-designated material and evidenced treatment | foreground service stage | original cohort Q qualified packages |

### Process: Specimen receipt, preparation and conditioning (`prepare`)

#### Inputs

##### Product flows

###### Alternating current (`prepare_electricity`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_prepare_electricity; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Meter the actual prepare circuit, including startup, calibration, failed tests and attributable standby; reconcile shared supply without duplicate totals.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prepare_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_prepare_electricity)
  - Upper: max(H_prepare_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for prepare_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Metallographic specimen cutting saw (`saw`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: D from asset_native for this process; post carried D_V separately without a supplier; divide original Q once

Conditional configured asset; native eligible manufacture draw only. Physical movement of already-posted/carried manufacture calls no supplier; record capacity and original histories.

- Selected flow: Metallographic specimen cutting saw
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_saw`
- Sources: `ghg-product-2011`

###### Carbon-steel test coupon (`steel_coupon`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_steel_coupon; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only when acquired specifically for this service and upstream manufacture remains eligible; client-owned specimens are separately tracked custody with declared starting burden. No replacement manufacture is inferred from destruction.

- Selected flow: Carbon-steel test coupon
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steel_coupon`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_coupon)
  - Upper: max(H_steel_coupon)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_coupon
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### PMMA test coupon (`pmma_coupon`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_pmma_coupon; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only when acquired specifically for this service and upstream manufacture remains eligible; client-owned specimens are separately tracked custody with declared starting burden. No replacement manufacture is inferred from destruction.

- Selected flow: PMMA test coupon
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pmma_coupon`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pmma_coupon)
  - Upper: max(H_pmma_coupon)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pmma_coupon
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cotton fabric test specimen (`cotton_specimen`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_cotton_specimen; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only when acquired specifically for this service and upstream manufacture remains eligible; client-owned specimens are separately tracked custody with declared starting burden. No replacement manufacture is inferred from destruction.

- Selected flow: Cotton fabric test specimen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cotton_specimen`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cotton_specimen)
  - Upper: max(H_cotton_specimen)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cotton_specimen
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pine-wood test specimen (`pine_specimen`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_pine_specimen; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only when acquired specifically for this service and upstream manufacture remains eligible; client-owned specimens are separately tracked custody with declared starting burden. No replacement manufacture is inferred from destruction.

- Selected flow: Pine-wood test specimen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pine_specimen`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pine_specimen)
  - Upper: max(H_pine_specimen)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pine_specimen
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Soda-lime glass test specimen (`glass_specimen`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_glass_specimen; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only when acquired specifically for this service and upstream manufacture remains eligible; client-owned specimens are separately tracked custody with declared starting burden. No replacement manufacture is inferred from destruction.

- Selected flow: Soda-lime glass test specimen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_glass_specimen`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_glass_specimen)
  - Upper: max(H_glass_specimen)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for glass_specimen
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Concrete test specimen (`concrete_specimen`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_concrete_specimen; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only when acquired specifically for this service and upstream manufacture remains eligible; client-owned specimens are separately tracked custody with declared starting burden. No replacement manufacture is inferred from destruction.

- Selected flow: Concrete test specimen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_concrete_specimen`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_specimen)
  - Upper: max(H_concrete_specimen)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_specimen
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Silicon-carbide abrasive paper (`sic_paper`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_sic_paper; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Conditional actual preparation or thermal material; no universal recipe. Include native eligible used and irreversibly lost unused stock, without repeating finalized/carried manufacture.

- Selected flow: Silicon-carbide abrasive paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sic_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sic_paper)
  - Upper: max(H_sic_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sic_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ethanol cleaning solvent (`ethanol`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_ethanol; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Conditional actual preparation or thermal material; no universal recipe. Include native eligible used and irreversibly lost unused stock, without repeating finalized/carried manufacture.

- Selected flow: Ethanol cleaning solvent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol)
  - Upper: max(H_ethanol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Distilled water (`distilled_water`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_distilled_water; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Conditional actual preparation or thermal material; no universal recipe. Include native eligible used and irreversibly lost unused stock, without repeating finalized/carried manufacture.

- Selected flow: Distilled water
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_distilled_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_distilled_water)
  - Upper: max(H_distilled_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for distilled_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Ethanol to air (`ethanol_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_ethanol_air; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only ethanol actually emitted to the declared air compartment; no supplier call. Unknown losses are unresolved, never automatically emissions.

- Selected flow: ethanol `08a91e70-3ddc-11dd-9349-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol_air`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol_air)
  - Upper: max(H_ethanol_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Mechanical-property testing (`mechanical`)

#### Inputs

##### Product flows

###### Alternating current (`mechanical_electricity`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_mechanical_electricity; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Meter the actual mechanical circuit, including startup, calibration, failed tests and attributable standby; reconcile shared supply without duplicate totals.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mechanical_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_mechanical_electricity)
  - Upper: max(H_mechanical_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for mechanical_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Universal testing machine with configured grips and extensometer (`load_frame`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: D from asset_native for this process; post carried D_V separately without a supplier; divide original Q once

Conditional configured asset; native eligible manufacture draw only. Physical movement of already-posted/carried manufacture calls no supplier; record capacity and original histories.

- Selected flow: Universal testing machine with configured grips and extensometer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_load_frame`
- Sources: `nist-metal-mechanical-2012`

###### Configured indentation hardness tester (`hardness_tester`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: D from asset_native for this process; post carried D_V separately without a supplier; divide original Q once

Conditional configured asset; native eligible manufacture draw only. Physical movement of already-posted/carried manufacture calls no supplier; record capacity and original histories.

- Selected flow: Configured indentation hardness tester
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hardness_tester`
- Sources: `nist-metal-mechanical-2012`

###### Pendulum impact testing machine (`impact_tester`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: D from asset_native for this process; post carried D_V separately without a supplier; divide original Q once

Conditional configured asset; native eligible manufacture draw only. Physical movement of already-posted/carried manufacture calls no supplier; record capacity and original histories.

- Selected flow: Pendulum impact testing machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_impact_tester`
- Sources: `nist-metal-mechanical-2012`

###### Servo-hydraulic fatigue testing machine (`fatigue_rig`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: D from asset_native for this process; post carried D_V separately without a supplier; divide original Q once

Conditional configured asset; native eligible manufacture draw only. Physical movement of already-posted/carried manufacture calls no supplier; record capacity and original histories.

- Selected flow: Servo-hydraulic fatigue testing machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fatigue_rig`
- Sources: `nist-metal-mechanical-2012`

#### Outputs

### Process: Electrical-property testing (`electrical`)

#### Inputs

##### Product flows

###### Alternating current (`electrical_electricity`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_electrical_electricity; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Meter the actual electrical circuit, including startup, calibration, failed tests and attributable standby; reconcile shared supply without duplicate totals.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_electrical_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electrical_electricity)
  - Upper: max(H_electrical_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electrical_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Four-terminal electrical resistance measurement instrument (`conductivity_meter`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: D from asset_native for this process; post carried D_V separately without a supplier; divide original Q once

Conditional configured asset; native eligible manufacture draw only. Physical movement of already-posted/carried manufacture calls no supplier; record capacity and original histories.

- Selected flow: Four-terminal electrical resistance measurement instrument
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_conductivity_meter`
- Sources: `ghg-product-2011`

#### Outputs

### Process: High-temperature-property testing (`thermal`)

#### Inputs

##### Product flows

###### Alternating current (`thermal_electricity`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_thermal_electricity; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Meter the actual thermal circuit, including startup, calibration, failed tests and attributable standby; reconcile shared supply without duplicate totals.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_thermal_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_thermal_electricity)
  - Upper: max(H_thermal_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for thermal_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric high-temperature test furnace (`furnace`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: D from asset_native for this process; post carried D_V separately without a supplier; divide original Q once

Conditional configured asset; native eligible manufacture draw only. Physical movement of already-posted/carried manufacture calls no supplier; record capacity and original histories.

- Selected flow: Electric high-temperature test furnace
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_furnace`
- Sources: `ghg-product-2011`

###### Argon gas (`argon`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_argon; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Conditional actual preparation or thermal material; no universal recipe. Include native eligible used and irreversibly lost unused stock, without repeating finalized/carried manufacture.

- Selected flow: Argon gas
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_argon`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_argon)
  - Upper: max(H_argon)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for argon
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Liquid nitrogen (`liquid_nitrogen`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_liquid_nitrogen; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Conditional actual preparation or thermal material; no universal recipe. Include native eligible used and irreversibly lost unused stock, without repeating finalized/carried manufacture.

- Selected flow: Liquid nitrogen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_liquid_nitrogen`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_liquid_nitrogen)
  - Upper: max(H_liquid_nitrogen)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for liquid_nitrogen
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

### Process: Radioactivity measurement (`radiometric`)

#### Inputs

##### Product flows

###### Alternating current (`radiometric_electricity`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_radiometric_electricity; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Meter the actual radiometric circuit, including startup, calibration, failed tests and attributable standby; reconcile shared supply without duplicate totals.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_radiometric_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_radiometric_electricity)
  - Upper: max(H_radiometric_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for radiometric_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Shielded gamma-ray spectrometer (`gamma_spectrometer`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: D from asset_native for this process; post carried D_V separately without a supplier; divide original Q once

Conditional configured asset; native eligible manufacture draw only. Physical movement of already-posted/carried manufacture calls no supplier; record capacity and original histories.

- Selected flow: Shielded gamma-ray spectrometer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gamma_spectrometer`
- Sources: `ghg-product-2011`

###### Encapsulated caesium-137 calibration reference assembly (`cs137_reference`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: D from asset_native for this process; post carried D_V separately without a supplier; divide original Q once

Conditional configured asset; native eligible manufacture draw only. Physical movement of already-posted/carried manufacture calls no supplier; record capacity and original histories.

- Selected flow: Encapsulated caesium-137 calibration reference assembly
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cs137_reference`
- Sources: `ghg-product-2011`

#### Outputs

### Process: Quality review, reporting and finite follow-up (`report`)

#### Inputs

##### Product flows

###### Alternating current (`report_electricity`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_report_electricity; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Meter the actual report circuit, including startup, calibration, failed tests and attributable standby; reconcile shared supply without duplicate totals.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_report_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_report_electricity)
  - Upper: max(H_report_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for report_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer with monitor (`desktop`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: D from asset_native for this process; post carried D_V separately without a supplier; divide original Q once

Conditional configured asset; native eligible manufacture draw only. Physical movement of already-posted/carried manufacture calls no supplier; record capacity and original histories.

- Selected flow: Desktop computer with monitor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Contract-qualified physical-property testing service (`output`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: 1 Item(s); fixed reference output, never supplier expansion

One accepted service reference, including the declared specimen set, test properties and finite contractual duties. Neither one specimen nor one tensile run defines the entire category.

- Selected flow: Contract-qualified physical-property testing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_output`
- Sources: `un-cpc3-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste custody and evidenced treatment (`waste`)

#### Inputs

##### Product flows

###### Dry sorting and cold shearing of uncontaminated carbon-steel test waste (`steel_sort_shear`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Measured completed input from treatment_actual and cp_steel_sort_shear; divide original generating Q once

Only if operator evidence confirms dry sorting and cold shearing, excluding melting, transport, other materials and contaminated/radioactive waste. Compatible supplier S is completed steel input, not mere received input. No assumed yield or avoided-steel credit.

- Selected flow: Dry sorting and cold shearing of uncontaminated carbon-steel test waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steel_sort_shear`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_sort_shear)
  - Upper: max(H_steel_sort_shear)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_sort_shear
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Carbon-steel test coupon newly designated waste (`steel_coupon_waste`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_steel_coupon_waste; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only measured material newly designated as waste; retained or returned nonwaste samples are custody, not waste generation. Preserve original generator and Q.

- Selected flow: Carbon-steel test coupon newly designated waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steel_coupon_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_coupon_waste)
  - Upper: max(H_steel_coupon_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_coupon_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### PMMA test coupon newly designated waste (`pmma_coupon_waste`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_pmma_coupon_waste; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only measured material newly designated as waste; retained or returned nonwaste samples are custody, not waste generation. Preserve original generator and Q.

- Selected flow: PMMA test coupon newly designated waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pmma_coupon_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pmma_coupon_waste)
  - Upper: max(H_pmma_coupon_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pmma_coupon_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cotton fabric test specimen newly designated waste (`cotton_specimen_waste`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_cotton_specimen_waste; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only measured material newly designated as waste; retained or returned nonwaste samples are custody, not waste generation. Preserve original generator and Q.

- Selected flow: Cotton fabric test specimen newly designated waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cotton_specimen_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cotton_specimen_waste)
  - Upper: max(H_cotton_specimen_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cotton_specimen_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pine-wood test specimen newly designated waste (`pine_specimen_waste`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_pine_specimen_waste; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only measured material newly designated as waste; retained or returned nonwaste samples are custody, not waste generation. Preserve original generator and Q.

- Selected flow: Pine-wood test specimen newly designated waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pine_specimen_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pine_specimen_waste)
  - Upper: max(H_pine_specimen_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pine_specimen_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Soda-lime glass test specimen newly designated waste (`glass_specimen_waste`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_glass_specimen_waste; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only measured material newly designated as waste; retained or returned nonwaste samples are custody, not waste generation. Preserve original generator and Q.

- Selected flow: Soda-lime glass test specimen newly designated waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_glass_specimen_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_glass_specimen_waste)
  - Upper: max(H_glass_specimen_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for glass_specimen_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Concrete test specimen newly designated waste (`concrete_specimen_waste`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_concrete_specimen_waste; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Only measured material newly designated as waste; retained or returned nonwaste samples are custody, not waste generation. Preserve original generator and Q.

- Selected flow: Concrete test specimen newly designated waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_concrete_specimen_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_specimen_waste)
  - Upper: max(H_concrete_specimen_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_specimen_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent aqueous ethanol cleaning solution (`ethanol_waste`)

Normalization applicability: per reference flow; actual original cohort Q

Mandatory quantity determination: Actual amount from cp_ethanol_waste; apply cohort_once including eligible irreversible unused losses for native stock inputs; no supplier call for waste or elementary outputs

Gross-mixture waste mass with measured ethanol fraction and contaminant identity; ethanol component mass cannot substitute for gross waste.

- Selected flow: Spent aqueous ethanol cleaning solution
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol_waste)
  - Upper: max(H_ethanol_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

- `a_pools`: Subdivide actual process records first. For any positive shared pool use finite nonnegative causal drivers over all beneficiaries, including failed, rework and attributable standby/idle activity; denominator must be finite positive. Known zero bypasses division after domain checks; unknown is not zero. Explain allocation when subdivision is infeasible, its units and sensitivity. Failed or zero-output intermediate accounts must reach the actual responsible accepted output cohorts or remain an explicit unresolved gap, never a final zero-output sink. GHG guidance supports general hierarchy/disclosure, not these exact candidate algorithms.

- `a_asset`: For each original asset stage, native eligible remaining manufacture R and already-expanded signed vector V are mutually exclusive accounts; finalized history is separate. Validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C and reconciled original-stage histories before every branch; V components must be finite signed quantities with identified units. For valid d=0 preserve R,V,C/history without division even when C=0 and burden remains. Positive d requires C>0. Native branch D=R*d/C, R_next=R-D; carried branch D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known zero burden/vector bypasses division after validation while valid positive use reduces C. Never mix accounts or copy R from a later stage. Prospective evidenced capacity revision changes C only and conserves N0, finalized history, R and every V component. No positive draw beyond capacity; C=0 with remaining burden needs evidenced revision before positive draw or responsible retirement settlement. Retirement assigns residual R or V to original responsible cohorts, never deletes it.

- `a_stock`: Physical stock and manufacture ledgers are separate. Reconcile opening + new receipt + recovered return = used + returned outside + irreversibly lost unused + closing with actual measured fates and paired internal transfers. Each lot portion is finalized manufacture, unexpanded native eligible, or already-expanded carried vector, exclusively. Native upstream draw covers eligible used plus eligible irreversible unused loss; finalized physical movement makes zero new supplier calls, and carried portions post their compatible vector once, not manufacture again. Recovered material receives no new virgin manufacture. Whole consumable assemblies require a matched whole-product basis and residual responsibility; component loss alone cannot establish whole-product draw. Keep gross-mixture and component balances distinct; unknown loss fate is not air.

- `a_once`: Allocate native quantities to responsible cohorts first. Only eligible unexpanded upstream product/service INPUTS may expand as q_native/S, with compatible finite positive supplier reference S in the same property/unit and matching boundary. Add direct elementary and carried cohort vectors, then divide by finite positive original accepted Q exactly once. Supplier S is distinct from carried V. Direct emissions, waste-generation outputs, nonexchange obligations, custody movements and fixed reference output make zero supplier calls; actual completed treatment is a separate route input. Per-reference arithmetic is equivalent reporting, not a second normalization. No avoided-impact credit or client product improvement follows from test results; such claims need a separately justified counterfactual study.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_prepare_electricity | prepare | Alternating current | foreground log | meter serial; opening kWh; closing kWh; interval; circuit; standby; failed runs; cohort drivers; Q; supplier S | Use calibrated circuit/submeter readings; if power logging is used integrate W*h/1000 to kWh, then multiply 3.6 to MJ; reconcile the billed meter and disjoint circuits. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | MJ | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_mechanical_electricity | mechanical | Alternating current | foreground log | meter serial; opening kWh; closing kWh; interval; circuit; standby; failed runs; cohort drivers; Q; supplier S | Use calibrated circuit/submeter readings; if power logging is used integrate W*h/1000 to kWh, then multiply 3.6 to MJ; reconcile the billed meter and disjoint circuits. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | MJ | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_electrical_electricity | electrical | Alternating current | foreground log | meter serial; opening kWh; closing kWh; interval; circuit; standby; failed runs; cohort drivers; Q; supplier S | Use calibrated circuit/submeter readings; if power logging is used integrate W*h/1000 to kWh, then multiply 3.6 to MJ; reconcile the billed meter and disjoint circuits. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | MJ | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_thermal_electricity | thermal | Alternating current | foreground log | meter serial; opening kWh; closing kWh; interval; circuit; standby; failed runs; cohort drivers; Q; supplier S | Use calibrated circuit/submeter readings; if power logging is used integrate W*h/1000 to kWh, then multiply 3.6 to MJ; reconcile the billed meter and disjoint circuits. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | MJ | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_radiometric_electricity | radiometric | Alternating current | foreground log | meter serial; opening kWh; closing kWh; interval; circuit; standby; failed runs; cohort drivers; Q; supplier S | Use calibrated circuit/submeter readings; if power logging is used integrate W*h/1000 to kWh, then multiply 3.6 to MJ; reconcile the billed meter and disjoint circuits. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | MJ | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_report_electricity | report | Alternating current | foreground log | meter serial; opening kWh; closing kWh; interval; circuit; standby; failed runs; cohort drivers; Q; supplier S | Use calibrated circuit/submeter readings; if power logging is used integrate W*h/1000 to kWh, then multiply 3.6 to MJ; reconcile the billed meter and disjoint circuits. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | MJ | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_saw | prepare | Metallographic specimen cutting saw | foreground log | cutting sessions; blade configuration; cooled/dry route; original stage N0; finalized history; remaining native R or signed vector V; remaining capacity C; actual draw d; revision; retirement responsibility | Read supplier bill of materials/configuration and fixed-asset register; record process-specific actual duty from instrument logs and reconcile all past draws, unsuccessful/idle use and original beneficiary cohorts. No assumed lifetime or per-machine mass. Mandatory aggregation calculation: Native D for this process assigned to original cohort; carried D_V posted separately; divide original Q once | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_load_frame | mechanical | Universal testing machine with configured grips and extensometer | foreground log | load range; grips; extensometer; specimen geometry; force/time history; original stage N0; finalized history; remaining native R or signed vector V; remaining capacity C; actual draw d; revision; retirement responsibility | Read supplier bill of materials/configuration and fixed-asset register; record process-specific actual duty from instrument logs and reconcile all past draws, unsuccessful/idle use and original beneficiary cohorts. No assumed lifetime or per-machine mass. Mandatory aggregation calculation: Native D for this process assigned to original cohort; carried D_V posted separately; divide original Q once | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_hardness_tester | mechanical | Configured indentation hardness tester | foreground log | indenter identity; force; dwell; measured indentation; scale; original stage N0; finalized history; remaining native R or signed vector V; remaining capacity C; actual draw d; revision; retirement responsibility | Read supplier bill of materials/configuration and fixed-asset register; record process-specific actual duty from instrument logs and reconcile all past draws, unsuccessful/idle use and original beneficiary cohorts. No assumed lifetime or per-machine mass. Mandatory aggregation calculation: Native D for this process assigned to original cohort; carried D_V posted separately; divide original Q once | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_impact_tester | mechanical | Pendulum impact testing machine | foreground log | notch geometry; support geometry; impact energy; temperature; fragments; original stage N0; finalized history; remaining native R or signed vector V; remaining capacity C; actual draw d; revision; retirement responsibility | Read supplier bill of materials/configuration and fixed-asset register; record process-specific actual duty from instrument logs and reconcile all past draws, unsuccessful/idle use and original beneficiary cohorts. No assumed lifetime or per-machine mass. Mandatory aggregation calculation: Native D for this process assigned to original cohort; carried D_V posted separately; divide original Q once | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_fatigue_rig | mechanical | Servo-hydraulic fatigue testing machine | foreground log | waveform; frequency; load/strain limits; cycles; run duration; runout; original stage N0; finalized history; remaining native R or signed vector V; remaining capacity C; actual draw d; revision; retirement responsibility | Read supplier bill of materials/configuration and fixed-asset register; record process-specific actual duty from instrument logs and reconcile all past draws, unsuccessful/idle use and original beneficiary cohorts. No assumed lifetime or per-machine mass. Mandatory aggregation calculation: Native D for this process assigned to original cohort; carried D_V posted separately; divide original Q once | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_conductivity_meter | electrical | Four-terminal electrical resistance measurement instrument | foreground log | probe spacing; specimen section; current; potential; temperature; calibration; original stage N0; finalized history; remaining native R or signed vector V; remaining capacity C; actual draw d; revision; retirement responsibility | Read supplier bill of materials/configuration and fixed-asset register; record process-specific actual duty from instrument logs and reconcile all past draws, unsuccessful/idle use and original beneficiary cohorts. No assumed lifetime or per-machine mass. Mandatory aggregation calculation: Native D for this process assigned to original cohort; carried D_V posted separately; divide original Q once | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_furnace | thermal | Electric high-temperature test furnace | foreground log | temperature profile; ramp; hold; atmosphere; load; cooling; sample fate; original stage N0; finalized history; remaining native R or signed vector V; remaining capacity C; actual draw d; revision; retirement responsibility | Read supplier bill of materials/configuration and fixed-asset register; record process-specific actual duty from instrument logs and reconcile all past draws, unsuccessful/idle use and original beneficiary cohorts. No assumed lifetime or per-machine mass. Mandatory aggregation calculation: Native D for this process assigned to original cohort; carried D_V posted separately; divide original Q once | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_gamma_spectrometer | radiometric | Shielded gamma-ray spectrometer | foreground log | detector; geometry; counting time; background; efficiency; activity basis; uncertainty; original stage N0; finalized history; remaining native R or signed vector V; remaining capacity C; actual draw d; revision; retirement responsibility | Read supplier bill of materials/configuration and fixed-asset register; record process-specific actual duty from instrument logs and reconcile all past draws, unsuccessful/idle use and original beneficiary cohorts. No assumed lifetime or per-machine mass. Mandatory aggregation calculation: Native D for this process assigned to original cohort; carried D_V posted separately; divide original Q once | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_cs137_reference | radiometric | Encapsulated caesium-137 calibration reference assembly | foreground log | sealed assembly ID; certified activity date; decay correction; custody; leak-check status; return; original stage N0; finalized history; remaining native R or signed vector V; remaining capacity C; actual draw d; revision; retirement responsibility | Read supplier bill of materials/configuration and fixed-asset register; record process-specific actual duty from instrument logs and reconcile all past draws, unsuccessful/idle use and original beneficiary cohorts. No assumed lifetime or per-machine mass. Mandatory aggregation calculation: Native D for this process assigned to original cohort; carried D_V posted separately; divide original Q once | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_desktop | report | Desktop computer with monitor | foreground log | processor; memory; storage capacity; monitor; included components; active hours; original stage N0; finalized history; remaining native R or signed vector V; remaining capacity C; actual draw d; revision; retirement responsibility | Read supplier bill of materials/configuration and fixed-asset register; record process-specific actual duty from instrument logs and reconcile all past draws, unsuccessful/idle use and original beneficiary cohorts. No assumed lifetime or per-machine mass. Mandatory aggregation calculation: Native D for this process assigned to original cohort; carried D_V posted separately; divide original Q once | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_steel_coupon | prepare | Carbon-steel test coupon | foreground log | specimen ID; material grade; supplier lot; receipt net mass; cut pieces; client/supplier ownership; opening stock; used; unused discard; returned; closing stock; manufacture state; cohort Q | Weigh each identified grade/lot with a calibrated balance before and after preparation; reconcile retained/returned pieces, cuttings and measured losses. Separate physical stock from native, carried and finalized manufacture portions. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_pmma_coupon | prepare | PMMA test coupon | foreground log | specimen ID; material grade; supplier lot; receipt net mass; cut pieces; client/supplier ownership; opening stock; used; unused discard; returned; closing stock; manufacture state; cohort Q | Weigh each identified grade/lot with a calibrated balance before and after preparation; reconcile retained/returned pieces, cuttings and measured losses. Separate physical stock from native, carried and finalized manufacture portions. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_cotton_specimen | prepare | Cotton fabric test specimen | foreground log | specimen ID; material grade; supplier lot; receipt net mass; cut pieces; client/supplier ownership; opening stock; used; unused discard; returned; closing stock; manufacture state; cohort Q | Weigh each identified grade/lot with a calibrated balance before and after preparation; reconcile retained/returned pieces, cuttings and measured losses. Separate physical stock from native, carried and finalized manufacture portions. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_pine_specimen | prepare | Pine-wood test specimen | foreground log | specimen ID; material grade; supplier lot; receipt net mass; cut pieces; client/supplier ownership; opening stock; used; unused discard; returned; closing stock; manufacture state; cohort Q | Weigh each identified grade/lot with a calibrated balance before and after preparation; reconcile retained/returned pieces, cuttings and measured losses. Separate physical stock from native, carried and finalized manufacture portions. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_glass_specimen | prepare | Soda-lime glass test specimen | foreground log | specimen ID; material grade; supplier lot; receipt net mass; cut pieces; client/supplier ownership; opening stock; used; unused discard; returned; closing stock; manufacture state; cohort Q | Weigh each identified grade/lot with a calibrated balance before and after preparation; reconcile retained/returned pieces, cuttings and measured losses. Separate physical stock from native, carried and finalized manufacture portions. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_concrete_specimen | prepare | Concrete test specimen | foreground log | specimen ID; material grade; supplier lot; receipt net mass; cut pieces; client/supplier ownership; opening stock; used; unused discard; returned; closing stock; manufacture state; cohort Q | Weigh each identified grade/lot with a calibrated balance before and after preparation; reconcile retained/returned pieces, cuttings and measured losses. Separate physical stock from native, carried and finalized manufacture portions. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_sic_paper | prepare | Silicon-carbide abrasive paper | foreground log | sheet identity; abrasive/backing composition; opening; issue; return; unused loss; discarded whole sheet mass | Measure whole-sheet issued/returned/discarded mass by lot; do not infer whole product manufacture from abrasive grit loss alone. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_ethanol | prepare | Ethanol cleaning solvent | foreground log | grade; purity; gross solution mass; ethanol fraction; opening; fresh issue; recovered transfer; unused loss; evaporation; liquid waste; unknown fate | Weigh identified solvent mixture; reconcile gross-mixture and ethanol-component balances separately using measured fractions; distinguish paired recovery and actual atmospheric measurement. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_distilled_water | prepare | Distilled water | foreground log | water grade; supplier lot; calibrated water-meter opening; closing; cleaning; retained water; discharge; Q | Use calibrated water meter or gravimetric batch weighing; record measured density only if converting volume to kg; preserve supplied grade. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_argon | thermal | Argon gas | foreground log | cylinder serial; gas purity; opening; new supply; return; purge flow; duration; retained; exhaust; unknown losses | Use calibrated cylinder weighing or calibrated gas-flow integration with actual pressure/temperature conversion; no default purge rate. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_liquid_nitrogen | thermal | Liquid nitrogen | foreground log | dewar serial; received mass; opening; cooling use; unused boil-off; closing; nitrogen fate | Weigh dewar tare and gross before/after each attributed operation; upstream quantity includes eligible used plus irreversibly lost unused stock; fate is not automatically air. Mandatory aggregation calculation: Native eligible quantity assigned to cohort; carried vector separately; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_output | report | Contract-qualified physical-property testing service | foreground log | contract ID; specimen set; property/method matrix; deliverables; actual quality; acceptance; Q; archive end; follow-up obligation versions | Read signed scope, original acceptance register and actual reports; count only comparable completed reference services with the same qualifiers. Preserve original cohort Q in later versions. | Item(s) | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | Record original finite positive accepted Q; output1 Item(s) per reference | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_steel_coupon_waste | waste | Carbon-steel test coupon newly designated waste | foreground log | material/grade; specimen ID; waste-designation date; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completion; returns; closing compartments; original Q | Weigh chemically identified new waste separately; reconcile all three custody compartments and completion evidence by original cohort, including opening old waste without generating it again. Mandatory aggregation calculation: Actual generation/emission quantity assigned to original cohort; no supplier expansion; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_pmma_coupon_waste | waste | PMMA test coupon newly designated waste | foreground log | material/grade; specimen ID; waste-designation date; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completion; returns; closing compartments; original Q | Weigh chemically identified new waste separately; reconcile all three custody compartments and completion evidence by original cohort, including opening old waste without generating it again. Mandatory aggregation calculation: Actual generation/emission quantity assigned to original cohort; no supplier expansion; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_cotton_specimen_waste | waste | Cotton fabric test specimen newly designated waste | foreground log | material/grade; specimen ID; waste-designation date; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completion; returns; closing compartments; original Q | Weigh chemically identified new waste separately; reconcile all three custody compartments and completion evidence by original cohort, including opening old waste without generating it again. Mandatory aggregation calculation: Actual generation/emission quantity assigned to original cohort; no supplier expansion; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_pine_specimen_waste | waste | Pine-wood test specimen newly designated waste | foreground log | material/grade; specimen ID; waste-designation date; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completion; returns; closing compartments; original Q | Weigh chemically identified new waste separately; reconcile all three custody compartments and completion evidence by original cohort, including opening old waste without generating it again. Mandatory aggregation calculation: Actual generation/emission quantity assigned to original cohort; no supplier expansion; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_glass_specimen_waste | waste | Soda-lime glass test specimen newly designated waste | foreground log | material/grade; specimen ID; waste-designation date; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completion; returns; closing compartments; original Q | Weigh chemically identified new waste separately; reconcile all three custody compartments and completion evidence by original cohort, including opening old waste without generating it again. Mandatory aggregation calculation: Actual generation/emission quantity assigned to original cohort; no supplier expansion; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_concrete_specimen_waste | waste | Concrete test specimen newly designated waste | foreground log | material/grade; specimen ID; waste-designation date; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completion; returns; closing compartments; original Q | Weigh chemically identified new waste separately; reconcile all three custody compartments and completion evidence by original cohort, including opening old waste without generating it again. Mandatory aggregation calculation: Actual generation/emission quantity assigned to original cohort; no supplier expansion; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_ethanol_waste | waste | Spent aqueous ethanol cleaning solution | foreground log | container tare; gross mass; ethanol fraction; contaminants; new generation; three custody openings; dispatch; receipt; completion; original Q | Weigh closed labelled waste containers and sample composition using actual method; reconcile separate solvent component balance and custody compartments; unknown downstream treatment remains a gap. Mandatory aggregation calculation: Actual generation/emission quantity assigned to original cohort; no supplier expansion; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_steel_sort_shear | waste | Dry sorting and cold shearing of uncontaminated carbon-steel test waste | foreground log | operator; technology; completed steel input; completion date; original generator Q; sorted outputs; fines; pending; supplier S; actual/scenario match key | Read completion certificate and weighbridge/treatment mass balance; reconcile eligible carbon steel by cohort. Record downstream melting/fines fate as unresolved until evidenced, with no default route. Mandatory aggregation calculation: Completed compatible input assigned to original generating cohort; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_ethanol_air | prepare | Ethanol to air | foreground log | ethanol species; air compartment; measured concentration; sampled gas volume; recovery; liquid residue; opening; closing; uncertainty; original Q | Use validated species-specific air measurement or a separately justified compartment model with measured mixture fractions; reconcile solvent balance and disclose any unknown physical fate. Mandatory aggregation calculation: Actual generation/emission quantity assigned to original cohort; no supplier expansion; divide original Q once | kg | each actual event/interval | contract and bounded duty period with opening histories | actual laboratory/field site and performing process | per declared reference flow | traceable raw records; calibrated measurement; identity/configuration; reconciled ledger; uncertainty; signed contract and supplier boundaries |
| cp_duties | report | finite internal duty register | nonexchange event record | original contract; original Q; event ID; finite end T; actual performing process; resource row IDs; meter interval; asset stage N0/R/V/C/d; actual/scenario version; match key; pending resources; final settlement | Read contract and event work logs, join actual report_electricity and desktop protocols plus every other actual resource; reconcile finite pending/actual replacement at original Q | event; native resource units | each duty event/version | original contract through finite end | actual internal performing process | no exchange quantity; original cohort resource/vector settlement once | signed obligation and event logs; linked resource meters and history; version closure |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cohort_once | all inventory rows | Allocate native quantities to responsible cohorts first. Only eligible unexpanded upstream product/service INPUTS may expand as q_native/S, with compatible finite positive supplier reference S in the same property/unit and matching boundary. Add direct elementary and carried cohort vectors, then divide by finite positive original accepted Q exactly once. Supplier S is distinct from carried V. Direct emissions, waste-generation outputs, nonexchange obligations, custody movements and fixed reference output make zero supplier calls; actual completed treatment is a separate route input. Per-reference arithmetic is equivalent reporting, not a second normalization. No avoided-impact credit or client product improvement follows from test results; such claims need a separately justified counterfactual study. | cohort native quantities; compatible supplier S; supplier vector; direct elementary vector; carried V; original Q | one normalized vector per qualified reference | ghg-product-2011 |
| asset_native | saw, load_frame, hardness_tester, impact_tester, fatigue_rig, conductivity_meter, furnace, gamma_spectrometer, cs137_reference, desktop | For each original asset stage, native eligible remaining manufacture R and already-expanded signed vector V are mutually exclusive accounts; finalized history is separate. Validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C and reconciled original-stage histories before every branch; V components must be finite signed quantities with identified units. For valid d=0 preserve R,V,C/history without division even when C=0 and burden remains. Positive d requires C>0. Native branch D=R*d/C, R_next=R-D; carried branch D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known zero burden/vector bypasses division after validation while valid positive use reduces C. Never mix accounts or copy R from a later stage. Prospective evidenced capacity revision changes C only and conserves N0, finalized history, R and every V component. No positive draw beyond capacity; C=0 with remaining burden needs evidenced revision before positive draw or responsible retirement settlement. Retirement assigns residual R or V to original responsible cohorts, never deletes it. | N0; finalized original history; R or V; C; d; prospective revision; original beneficiaries | D or D_V; conserved remaining state | ghg-product-2011 |
| stock_native | steel_coupon, pmma_coupon, cotton_specimen, pine_specimen, glass_specimen, concrete_specimen, sic_paper, ethanol, distilled_water, argon, liquid_nitrogen | Physical stock and manufacture ledgers are separate. Reconcile opening + new receipt + recovered return = used + returned outside + irreversibly lost unused + closing with actual measured fates and paired internal transfers. Each lot portion is finalized manufacture, unexpanded native eligible, or already-expanded carried vector, exclusively. Native upstream draw covers eligible used plus eligible irreversible unused loss; finalized physical movement makes zero new supplier calls, and carried portions post their compatible vector once, not manufacture again. Recovered material receives no new virgin manufacture. Whole consumable assemblies require a matched whole-product basis and residual responsibility; component loss alone cannot establish whole-product draw. Keep gross-mixture and component balances distinct; unknown loss fate is not air. | opening stock; new receipt; recovered return; used; outside return; unused loss; closing; native/carried/finalized portions; measured component fractions | eligible native used plus unused irreversible loss and separate carried vector | ghg-product-2011 |
| energy_units | prepare_electricity, mechanical_electricity, electrical_electricity, thermal_electricity, radiometric_electricity, report_electricity | MJ=3.6*kWh; kWh=integral(W*hours)/1000; preserve disjoint meter intervals and pool allocation before expansion | opening kWh; closing kWh; calibrated W; actual hours; shared causal drivers | native attributable MJ | ghg-product-2011 |
| waste_custody | steel_coupon_waste, pmma_coupon_waste, cotton_specimen_waste, pine_specimen_waste, glass_specimen_waste, concrete_specimen_waste, ethanol_waste | Separate nonwaste sample custody from newly waste-designated quantity. For each actual waste species/grade and original Q, onsite closing = onsite opening + new generation - dispatch; transit closing = transit opening + dispatch - receipt; operator pending closing = operator opening + receipt - completed treatment. Record actual returns/transfers/losses separately with paired counterparts and known fates. Receipt is not completion. Previously stored waste retains its original generating Q; do not generate opening stock again or redispatch waste already received. Actual treatment is a separate eligible route input. | onsite opening; new generation; dispatch; transit opening; receipt; operator opening; completion; other actual transfers; original Q | three separate physical closing compartments | ghg-product-2011 |
| treatment_actual | steel_sort_shear | Use evidenced completed compatible carbon-steel input only; divide by matched completed-input S once for supplier expansion and original Q once for reporting. Keep pending/scenario separate and replace its matched version once; actual historical waste retains original generating Q. | completed steel input; compatible completed-input S; operator technology; original generating Q; matched scenario version | actual treatment vector and separately pending scenario | ghg-product-2011 |
| duty_settlement | report_electricity, desktop | Archive/clarification/retest and treatment follow-up are finite nonexchange event obligations tied to original contract/cohort Q, named performing process, actual resource rows, responsible end, scenario/actual version and settlement key. Internal work uses actual electricity, instrument/computer use and exact other materials; purchased support sessions cannot substitute for internal work. Keep pending/scenario separately; replace matched estimates once or post a versioned delta once. Completion of a contract does not create a generic durable lifetime waste obligation or transfer responsibility to an unbounded future service. | cp_duties; original Q; performing resource rows; actual native quantities; compatible S; carried vectors; pending/scenario match key; finite T | once-only actual duty vector and finite remaining scope | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_method | output | Actual specimen, property, method/version, geometry/conditioning, quality and acceptance must match the reference; applicability across materials is demonstrated, not inferred from the metal review | signed contract, test records, actual method original and calibration/uncertainty files |
| dq_history | all inventory rows | Reconcile original histories, every finite operand and all actual supplier boundaries and units; blank UUIDs remain unsupported | stock/asset/event ledger, original burden receipts, full identity objects and compatible suppliers |
| dq_fates | all inventory rows | Separate measured air/non-air/unknown, new waste and three custody compartments; no default source consumption or emission from radioactivity measurement | species-specific measurements, specimen custody and operator completion records |

### Synthetic ledger examples

Synthetic examples are arithmetic tests, not empirical inventory/defaults. U_a and U_b are explicitly abstract environmental component units, finite signed, with no claimed species/compartment; an actual dataset must identify them.

Example A: accepted cohort Q=4 comparable service packages. Shared mechanical electricity is 60 MJ; finite drivers are A=6, B=3, failed/rework=2, idle=1. Pool denominator12 gives A30, B15, failure10, idle5 MJ. Recorded responsibility assigns failure6+idle3 to A and failure4+idle2 to B, so final A39 and B21 MJ, total60. A uses a compatible electricity supplier S=5 MJ with vector (10 U_a,-5 U_b): 39/5=7.8 calls gives (78,-39). A per-reference vector is (19.5,-9.75) after dividing Q=4 once. No zero-output account keeps the failed/idle residue.

Example B native asset stage: N0=2 Item(s), finalized native history0.5, R=1.5, C=30 h, d=6 h; all valid. D=0.3 Item(s), R_next=1.2, C_next=24 h, finalized history0.8. Matched manufacture supplier S=2 Item(s), vector (80,-8), yields0.15 calls and (12,-1.2); Q=4 yields(3,-0.3). The alternative carried stage has the same original N0=2 but all2 already expanded; eligible native R=0, finalized allocated vector history(20,-2), remaining V=(60,-6), C=30 h. d=6 gives D_V=(12,-1.2), V_next=(48,-4.8), C_next=24, zero supplier calls. Do not copy native R from the alternative. A subsequent evidenced C-only revision24→12 preserves R=0, V=(48,-4.8), history(32,-3.2); next d=3 gives(12,-1.2), C_next9 and V_next(36,-3.6), history(44,-4.4). Retirement assigns residual(36,-3.6) to original beneficiaries with Q=4, i.e.(9,-0.9), and total history closes(80,-8). Valid d=0,C=0,V=(3,-1) preserves all without division; positive d with C=0 is blocked. Known-zero V=(0,0),C=2,d=1 leaves C_next1 and zero vector; invalid negative/nonfinite state is blocked before either bypass.

Example C ethanol stock, pure-ethanol compatible mass basis: opening10 kg consists of4 kg historically physically unused with manufacture finalized,3 kg carried V=(6,-3),3 kg eligible native; no new receipt/recovery. Withdrawals per each portion are used(1,1,1) kg, irreversible unused loss(1,0.5,0.5), closing(2,1.5,1.5), so10=3+2+5. Finalized2 kg movement makes zero calls; carried1.5/3 of V posts(3,-1.5), leaving(3,-1.5); native eligible1.5 kg uses supplier S=5 kg, vector(20,-5),0.3 calls and(6,-1.5). Manufacture total new/cohort vector(9,-3), per Q=4 (2.25,-0.75), never reexpands the finalized portion. Fate evidence for3 kg used records1 kg ethanol air,1.5 kg ethanol in liquid waste and0.5 kg unknown; unused2 kg loss records0.5 kg measured air,1 kg liquid waste,0.5 kg unknown. Thus actual air1.5 kg, waste ethanol component2.5 kg, unknown1 kg;5=1.5+2.5+1. Separately metered distilled-water input1.5 kg enters that waste; compatible supplier S=3 kg, vector(6,-3), gives0.5 calls and(3,-1.5), so native/carried upstream total including water is(12,-4.5), per Q=4 (3,-1.125). Gross fate balance is ethanol5+water1.5=air1.5+liquid waste4+unknown1=6.5 kg. Actual liquid waste gross mass is4 kg with measured ethanol fraction0.625; its2.5 kg component is not its gross treatment reference. Unknown1 kg is an explicit fate gap, not a false closed emission balance.

Example D carbon-steel waste original Q=4: onsite opening2 kg, transit opening1, operator opening3; new generation6, dispatch5, receipt4, completed2. Partial closings are onsite3, transit2, operator5; total10=initial6+new6-completed2. Actual dry-sort/cold-shear supplier S=4 kg completed-input has vector(8,-4); completed2 gives0.5 calls,(4,-2), per Q (1,-0.5). No calls for generation or receipt. Remaining10 kg retains a separate scenario0.25 U_a/kg, total2.5 U_a. Later final state dispatches only onsite3 (not already received material), receipts5 (transit2+new dispatch3), completes10 (operator opening5+receipt5); closings all0 and total completed12. This final10 gives2.5 additional calls,(20,-10), per Q(5,-2.5); cumulative actual(24,-12), per Q(6,-3). The matched2.5 U_a scenario is removed once, never added to final actual. Sorted steel and fines amounts/yields and downstream melting or fines fate remain evidence gaps; custody completion is not downstream environmental closure.

Example E finite internal report-clarification duty for original Q=4 ends on contractual date T. Actual event1 uses report_electricity6 MJ, supplier S=3 MJ with vector(9,-3), yielding(18,-6), and desktop native stage N0=1 Item(s), finalized history0.68, R=0.32,C=16 h,d=1 h, hence D=0.02 Item(s), R_next0.30,C_next15 h and finalized history0.70; supplier S=2 Item(s) with vector(100,-20), yielding(1,-0.2). Actual partial vector(19,-6.2), per Q(4.75,-1.55). A separately identified pending event2 scenario predicts report_electricity3 MJ and desktop D=0.01, vector(9.5,-3.1), per Q(2.375,-0.775), kept separate. Before event2, evidenced prospective capacity revision15→20 h conserves N0=1, finalized history0.70 and R=0.30. Final event2 actual is electricity4 MJ and desktop0.015, with recorded asset state N0=1,R=0.30,C=20 h,d=1 h so D=0.015,R_next0.285,C_next19; electricity gives(12,-4), desktop(0.75,-0.15), final event2(12.75,-4.15). Replace its scenario once; total actual(31.75,-10.35), per Q(7.9375,-2.5875), and pending0 at T. No new service-output Q, invented purchased support session or asset-lifetime share is used.

## 9. Validation Rules

- `v_reference`: Require all ordered qualifiers, comparable accepted Q>0, actual test method/geometry/conditioning/quality evidence and the unique output reference; never substitute specimen count or test-hour total for a qualified service without explicit conversion. No claim of standard compliance from a title or historic review.

- `v_ledgers`: Reconcile each native/carried/finalized history, capacities before all branches, stock/component balances, failed/idle final responsibility, three waste openings/closings, completed-input treatment reference and once-only pending/actual settlement. Unknown physical fates, absent cards, identities, original Q or supplier boundaries remain explicit blockers.

- `v_coverage`: Report included and excluded processes, data gaps, uncertainty and scenario sensitivity. Cards are conditional exemplars requiring actual route evidence; do not claim full-category, multi-impact, scientific, translation, regulatory or methodology approval from structural checks.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Qualified service input to a declared material/product study with compatible boundary |
| allowed_use | Use only the disclosed contract/property/method/quality/duration scope |
| excluded_use | Unqualified service averages, automatic compliance, whole machine-system tests, avoided-failure credits or full-impact completeness claims |
| required_metadata | All reference qualifiers, original Q, original stock/asset states, supplier references and finite duties |
| required_quality_disclosure | Route/identity gaps, uncertainty, source roles, unresolved fates, scenarios and boundaries |
| update_trigger | Contract/method/configuration/boundary change, actual completion replacing scenario, capacity revision or new evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Identity/parent/neighbours only, full PDF426-429; no quantities or LCA formulas |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General principles: PDF30,33 functional service;38-40,44 boundary/exclusions;64-66 allocation/disclosure. Exact conservation/obligation algorithms are authored candidate policy; no full GHG or all-impact compliance claim |
| nist-metal-mechanical-2012 | official_guidance | Slotwinski, Cooke and Moylan. NISTIR 7847 (March 2012), Mechanical Properties Testing for Metal Parts Made via Additive Manufacturing: A Review of the State of the Art of Mechanical Property Testing. https://nvlpubs.nist.gov/nistpubs/ir/2012/NIST.IR.7847.pdf | Historical bulk-metal method context: PDF1,3,5-15 scope/deformation/failure limits. Supports limited distinction among tests and specimen contexts, not nonmetals, current standards, instrument life, default recipes or intensities |
