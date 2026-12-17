---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.other-services-for-inpatients
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Other services for inpatients

## 1. Scope and Applicability

This PCR covers the full category of other hospital services delivered under medical-doctor direction to in-house patients to cure, restore or maintain health: medical, pharmaceutical, paramedical, rehabilitation, nursing, laboratory and technical services, including radiological and anaesthesiological services. It is not restricted to one diagnosis, therapy, institution, brand, device or national care pathway. Select the actual function and route, not a universal hospital recipe. [un-cpc-2025]

Exclude outpatient clinic services (93121/93122), dental services including inpatient dental/oral surgery (93123), independent physiotherapy by qualified practitioners other than medical doctors (93193), and ambulance services (93194). Whole surgical (93111), gynaecological/obstetrical (93112) and psychiatric (93113) admissions keep their own category identities. Their related nursing, imaging, pharmacy or anaesthesia may be supplied as a separately bounded component, but must not create a second whole-admission output or duplicate resources already included in the parent episode. [un-cpc-2025]

Every dataset fixes exactly one scope_mode: episode for a complete other-medical inpatient admission, or component for one specified doctor-directed inpatient service function. For episode, declare diagnosis/indication, severity/comorbidity, age, urgency, actual treatment routes, ward/ICU use, admission and discharge/transfer/death endpoint, duration and outcomes. For component, declare service_family, exact clinical task/protocol, patient/specimen/body-region/medicine or rehabilitation extent, actual native quantity and unit, duration, quality/accepted deliverable, start/end interfaces, recipient/parent episode and excluded parent resources. Whole admissions and components are not interchangeable and cannot share a combined count denominator. Completion records delivery of the declared task, not cure or universal clinical success.

| service_family | Measured component extent | Required stratum |
| --- | --- | --- |
| medical | One inpatient medical task with fixed indication and treatment extent | diagnosis, severity, treatment route and actual time |
| pharmaceutical | One specified prescription/supply task with formulation, dose/course extent and actual mass | formulation, concentration, administration/dispensing gate and returns |
| paramedical | One specifically named doctor-directed paramedical task | actual work, recipient, practitioner qualification and extent |
| rehabilitation | One inpatient rehabilitation session with fixed purpose/tasks, actual minutes and functional/exercise extent | patient functional stratum, modality, supervision and device use |
| nursing | One nursing-care block with fixed tasks and served-patient extent | care intensity, actual care time and observation interval |
| laboratory | One completed test/report for a specified specimen and analyte/panel | specimen type, analytical method, test count, QC and repeats |
| radiological | One exam/technical task with fixed modality, body region and sequences/acquisition phases | indication, patient size, contrast, acquisition/reporting boundary |
| anaesthesiological | One defined anaesthesia/sedation block and actual duration | technique, individual agents, airway/respiratory support and recovery scope |
| other_technical | One specifically defined inpatient technical service not replaced by the above, such as an actual dialysis route | native treatment extent, duration, equipment, supply quality and acceptance |

A named component is usable only with its measured native extent: a laboratory test is not a scanner-hour, a nursing block is not a bed-day, and a pharmacy task is not a complete course of inpatient medical care. Preserve all native quantities and separate modality/case strata before aggregation. Repeat attempts, quality-control operations and consumed cancelled work remain in attributable totals or an explicit reconciled residual account; they do not automatically create another accepted complete unit.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.other-services-for-inpatients |
| classification_refs | CPC 3.0 93119; exact |
| covered_products | Complete other-medical inpatient care and defined doctor-directed inpatient service components across all section 1 families |
| excluded_products | Outpatient, dental, independent non-doctor physiotherapy, ambulance; separately classified whole admissions and duplicate already-covered parent components |
| representative_product | One complete other-medical admission in a fixed case stratum, or one fixed-function/native-extent inpatient component; modes modelled separately |
| production_route | Select mode/stratum → receive patient or defined task → actual care and required support → recorded deliverable or admission endpoint |
| market_state | Delivered documented service; fee is not functional quantity |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver doctor-directed other inpatient care in one fixed mode and functional stratum |
| How much | One completed defined service unit: a full episode or a specified component with native extent defined in section 1 |
| How well | Declare actual clinical/quality requirements, deliverable, outcome and safety scope; no assumed clinical equivalence across modes, technologies or diagnoses |
| How long or cycle | episode: admission to discharge, transfer or death; component: actual time between declared task interfaces plus attributable waiting/recovery |
| reference_flow_link | `service_unit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed defined other inpatient service unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | scope_mode; service_family and exact function; indication/case or task stratum; native quantity and unit; patient/specimen/body-region/medicine or care extent; quality/deliverable; start/end, phase durations and outcome; institution/geography/period; parent episode and supplier boundary; devices/technology/agents; support, asset and treatment scope; evidence gaps |

Count support establishes dimension only. The reference-service product UUID remains absent until a compatible service flow is directly verified. Declare every qualifier in dataset metadata. No generic conversion maps one component, occupied bed-day, procedure-hour, prescription or charge to a full inpatient episode. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_service; cp_service_technical to verify unique completed units with matching mode/function/native-extent stratum; N is positive, raw output N and normalized output 1, without repeated division. |
| extent_separation | service_unit | Native extent | declared native unit | Preserve test count, patient count, medicine mass, care minutes, bed-hours and equipment time separately. Define a bed-day as 24 occupied bed-hours only for the same duration quantity; it does not convert episodes/components. |
| unit_conversion | care_power; technical_power; reprocess_power | Energy | kWh | Preserve meter kWh; multiply once by 3.6 if MJ is needed; retain steam and fuel separately. |
| formulation_basis | ceftriaxone; saline; assay_reagent; iohexol; propofol | Mass | kg | Separate formulation from active-ingredient/solute mass; volume-to-mass needs matching positive batch density and units; usable returns differ from waste. |
| radionuclide_time | iodine131; iodine131_water; iodine131_pad | Radioactivity | Bq | Declare isotope, compartment and reference time for every activity; compare only after conversion to a common time with a supported half-life. Bq, mass, patient dose and device electricity are not equivalent quantities. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | episode starts with admission to the specified other-medical care; component starts at the defined task-input interface; patient is not a manufactured product |
| starting_condition_role | foreground_start |
| product_classification_scope | Full other-inpatient category of section 1; each dataset implements one declared mode and stratum |
| recursive_input_rule | Count subcontracted same-function components once with actual scope; a parent episode using them removes covered resources and never recursively adds another whole admission |
| upstream_dataset_requirement | Individual utilities, medicines, consumables, technical assets/building, laundry/reprocessing, actual transport and waste-treatment inventories |
| disclosure | Mode/function/native extent, parent-child interfaces, all stages and supply boundaries, exclusions, allocation, lifetime assets and evidence gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_mode | A complete other-medical episode includes its actual medical, pharmacy, nursing, rehabilitation and required technical support. A component includes only its defined task and attributable support, never the entire parent admission. | un-cpc-2025 |
| boundary_physical | Include actual medicine/consumable upstream supply, attributed utilities, standby, cleaning, laundry, device reprocessing and relevant building/device lifetime manufacturing shares. Capital inclusion is an authored PCR choice, not a universal GHG mandate. | ghg-product-2011; cdc-sterilization-2023 |
| boundary_technical | Declare laboratory, imaging, dialysis, anaesthesia and other actual technical routes separately. Imaging retains modality/protocol, equipment settings, quality and applicable dose indices; patient dose is not energy use. Dialysis declares product water, purification, reject water and disinfection scope, without adopting published weekly water quantities. | fda-xray-imaging; cdc-dialysis-water |
| boundary_waste | Record waste and actual environmental releases by specific chemical/material, contamination and recipient/treatment. Radioactive waste requires actual radioactive material; not every radiological exam produces radionuclide waste. Separate sewer transfers, treatment-facility emissions and onsite releases. | who-healthcare-waste-2024; fda-xray-imaging |
| boundary_transport | Declare actual supply, subcontract and waste transport at handoffs; treat patient/staff travel as explicit study modules with exclusions/sensitivity disclosed. Do not claim a complete lifetime treatment pathway. | ghg-product-2011 |

## 6. Process Inventory Structure

Each card is one conditional atomic exchange. Specific medicine, assay, radionuclide and device examples are author-initialized candidates requiring actual clinical records and direct Tiangong identity verification; source methods do not prove their use, identity, dose, safety or universal applicability. Only physically absent routes evidenced as absent are not applicable; an applicable unmeasured flow is missing, never zero. Add each other actual medicine, reagent, device, packaging component, energy carrier, refrigerant, pollutant and waste as its own card. Each actual component service is linked with exact upstream coverage or decomposed resources, never both.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| care | Medical, pharmacy, nursing and rehabilitation care | required | Actual function and individual row conditions in selected mode; component receives only its attributable scope | foreground_production | per reference flow |
| technical | Defined laboratory, radiological and technical care | conditional | Actual function and individual row conditions in selected mode; component receives only its attributable scope | foreground_production | per reference flow |
| reprocess | Device reprocessing and laundry | conditional | Actual function and individual row conditions in selected mode; component receives only its attributable scope | foreground_production | per reference flow |
| facility | Shared assets, utilities and waste handoff | required | Actual function and individual row conditions in selected mode; component receives only its attributable scope | foreground_production | per reference flow |

### Process: Medical, pharmacy, nursing and rehabilitation care (`care`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`care_power`)

Meter actual ward, nursing, rehabilitation and care-support electricity including assigned standby; exclude separately metered technical and reprocessing power.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / kWh
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`

###### Tap water for inpatient care (`care_water`)

Measure care, hygiene and cleaning water; keep dialysis purified water, reprocessing water and purchased-steam supply boundaries separate.

- Selected flow: Tap water for inpatient care
- Flow property / unit: Volume / m3
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Prepared inpatient meal (`meal`)

If provided, count the actual specified menu/portion and dietary requirements; trace preparation, trays and uneaten food separately. A technical-only unit receives only its attributable meal scope, if any.

- Selected flow: Prepared inpatient meal
- Flow property / unit: Number of items / Item(s)
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Medical oxygen (`oxygen`)

Only for actual oxygen supply; reconcile delivered and retained quantities, cylinder/pipeline losses, temperature, pressure and density without assuming a universal flow rate.

- Selected flow: Medical oxygen
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`

###### Ceftriaxone injectable preparation (`ceftriaxone`)

Author-initialized candidate only when actually used; record formulation, concentration, issued, administered, usable returns and waste. Other medicines are separate exchanges.

- Selected flow: Ceftriaxone injectable preparation
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_medicine`

###### Sodium chloride infusion solution (`saline`)

If supplied, record the exact formulation/concentration and consumed mass, separating unused returns, discarded solution, bag and tubing.

- Selected flow: Sodium chloride infusion solution
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_medicine`

###### Polyvinyl chloride infusion bag (`infusion_bag`)

Only for the actual PVC bag design; reconcile bag mass with packaging already covered by the pharmaceutical dataset, avoiding double count.

- Selected flow: Polyvinyl chloride infusion bag
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Stainless-steel hypodermic needle (`needle`)

Measure actual needles consumed; syringes, cannulas and sharps containers are distinct products, not part of an assumed combined needle mass.

- Selected flow: Stainless-steel hypodermic needle
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Cotton medical swab (`swab`)

If used, weigh opened/consumed cotton swabs and reconcile contaminated waste and opened-unused loss.

- Selected flow: Cotton medical swab
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Reusable cotton bedsheet (`linen`)

If used, attribute manufacturing and retirement over supported whole-life uses; laundering is separate unless already included in a per-use supplied dataset.

- Selected flow: Reusable cotton bedsheet
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Rehabilitation exercise ergometer (`ergometer`)

Only where this actual physician-directed inpatient rehabilitation route uses the device; preserve configuration and lifetime operating-use denominator. It is not a default device for all rehabilitation.

- Selected flow: Rehabilitation exercise ergometer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

#### Outputs

##### Product flows

###### Completed defined other inpatient service unit (`service_unit`)

One actually completed service unit in one fixed mode/function/native-extent stratum; cp_service reconciles raw service output for all N units to normalized output 1 Item(s). Whole episodes and components are not interchangeable.

- Selected flow: Completed defined other inpatient service unit
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_service`

### Process: Defined laboratory, radiological and technical care (`technical`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`technical_power`)

Submeter actual laboratory, imaging, dialysis and anaesthesia operation and assigned idle loads; separate modalities and units without adding duplicate whole-department energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / kWh
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility_technical`

###### Polypropylene specimen tube (`sample_tube`)

Only if used; record the specific tube and consumed quantity, including repeat sampling. Patient specimens have recorded custody and residual fate; no patient-manufacturing burden is invented.

- Selected flow: Polypropylene specimen tube
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material_technical`

###### Glucose oxidase assay reagent solution (`assay_reagent`)

Author-initialized single formulation candidate only for an actual matching assay; record composition, concentration, calibration/quality-control use and repeat tests. Each other reagent needs a separate flow.

- Selected flow: Glucose oxidase assay reagent solution
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_medicine_technical`

###### Iohexol contrast solution (`iohexol`)

Only where this actual contrast formulation is used; identify modality, concentration, administration, residual and patient-excreted fate. MRI or other agents never inherit this identity.

- Selected flow: Iohexol contrast solution
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_medicine_technical`

###### Propofol injectable emulsion (`propofol`)

Only for the actual intravenous anaesthetic/sedation route; record the exact emulsion, administration, unused residue and packaging. No universal dose or route equivalence is implied.

- Selected flow: Propofol injectable emulsion
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_medicine_technical`

###### Sevoflurane liquid (`sevoflurane`)

Only for the actual sevoflurane route; record bottle issues/returns, delivery and spills. Every other volatile agent is a separate product and release identity.

- Selected flow: Sevoflurane liquid
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas_technical`

###### Nitrous oxide for anaesthesia (`n2o`)

Only when actually supplied; reconcile chemical-specific stocks, machine delivery, pipeline losses, recovery and destruction.

- Selected flow: Nitrous oxide for anaesthesia
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas_technical`

###### Purified water for haemodialysis (`dialysis_water`)

Only for actual haemodialysis; record product-water quality and supplied volume plus the real purification input, reject water and sanitation boundary; no weekly patient volume is adopted.

- Selected flow: Purified water for haemodialysis
- Flow property / unit: Volume / m3
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dialysis`

###### Sodium bicarbonate dialysis concentrate (`dialysis_concentrate`)

Only where this actual concentrate is used; record concentration and consumed product separately from dilution water and other acid concentrates.

- Selected flow: Sodium bicarbonate dialysis concentrate
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dialysis`

###### Single-use polysulfone haemodialyzer (`dialyzer`)

Only for a matching single-use design; record device/blood-line configuration, mass, used and priming loss. Reprocessed designs require their own lifetime and cleaning boundary.

- Selected flow: Single-use polysulfone haemodialyzer
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material_technical`

###### Iodine-131 sodium iodide capsule (`iodine131`)

Author-initialized candidate only for an actual documented radionuclide route. Record each batch isotope, formulation, certified activity/time and actual supplier activity-reference R/time/event convention. The product-input procurement-demand account is distinct from common-time retained/waste/release activity; scale procurement by time-compatible q_proc/R, never by a decayed numerator against an unchanged supplier reference. No dose or generic half-life is prescribed.

- Selected flow: Iodine-131 sodium iodide capsule
- Flow property / unit: Radioactivity / Bq
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_radionuclide`

###### X-ray computed tomography scanner (`ct_scanner`)

Only for actual CT work; trace configuration, acquisition phases, task minutes, standby and supported whole-life workload; X-ray generation does not itself create radioactive waste.

- Selected flow: X-ray computed tomography scanner
- Flow property / unit: Number of items / Item(s)
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset_technical`

###### Magnetic resonance imaging scanner (`mri_scanner`)

Only for actual MRI work; preserve field/configuration, scan protocol, cooling and lifetime-use driver separately from CT.

- Selected flow: Magnetic resonance imaging scanner
- Flow property / unit: Number of items / Item(s)
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset_technical`

###### Liquid helium for MRI cooling (`helium`)

Only for the actual helium-cooled configuration. Keep external unused-batch first-use consumption and all U/H/C physical masses intact. For the reported upstream supply equivalent, circuit_native separates actual initial-fill manufacture from operational replenishment/loss:initial-fill stages already in the asset package are removed; uncovered initial-fill manufacture uses the same asset whole-life cohort fraction/history/remaining ledger once, not the first-period service count. Actual operating supply and physical emissions retain their own real-period attribution. Internal recovery/recharge creates no fresh upstream manufacture; unused purchases await future use.

- Selected flow: Liquid helium for MRI cooling
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

#### Outputs

##### Elementary flows

###### Sevoflurane, to air (`sevo_air`)

Only actual sevoflurane released to air, including outside-vented scavenged gas; use its own supported raw-cohort balance, with no generic emitted fraction.

- Selected flow: Sevoflurane, to air
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`

###### Dinitrogen monoxide, to air (`n2o_air`)

Only actual nitrous-oxide-specific release; total NOx is not dinitrogen monoxide. Separate leakage, delivered gas, recovery and actual destruction.

- Selected flow: Dinitrogen monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`

###### Helium, to air (`helium_air`)

Only actual helium release from the included stored-plus-installed cooling boundary, supported by the reviewed complete U/H/C balance and disjoint inflow/outflow/destruction records. Recovery/recharge is internal; top-ups do not establish release. A negative or unexplained residual remains unresolved and is never set to zero.

- Selected flow: Helium, to air
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

###### Iodine-131, to water (`iodine131_water`)

Only a supported actual environmental release after declared holding/treatment; retain isotope, compartment and activity-reference time. A transfer to sewer treatment is not automatically an elementary water release.

- Selected flow: Iodine-131, to water
- Flow property / unit: Radioactivity / Bq
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_radionuclide`

### Process: Device reprocessing and laundry (`reprocess`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`reprocess_power`)

Meter actual washer/sterilizer and laundry electricity and assign complete successful/failed batches to the service cohort without double-counting departmental meters.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / kWh
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reprocess`

###### Purchased saturated steam (`steam`)

Only actual purchased steam; record delivery energy/quality. If generated onsite, use actual boiler fuel, water and emissions instead of a duplicate purchased-steam upstream inventory.

- Selected flow: Purchased saturated steam
- Flow property / unit: Energy / MJ
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reprocess`

###### Purified water for device reprocessing (`wash_water`)

Measure actual washing/rinsing supply and its purification; distinguish supplied water from steam condensate and internally recirculated water.

- Selected flow: Purified water for device reprocessing
- Flow property / unit: Volume / m3
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reprocess`

###### Protease-based device cleaning detergent (`enzyme_cleaner`)

Only for the actual named single detergent formulation and device-compatible route; record concentration and measured batch use.

- Selected flow: Protease-based device cleaning detergent
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reprocess`

###### Hydrogen peroxide aqueous sterilant (`h2o2`)

Only for the actual compatible peroxide route; record concentration, consumed mass, residuals and actual controls. Other sterilants require separate cards.

- Selected flow: Hydrogen peroxide aqueous sterilant
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reprocess`

### Process: Shared assets, utilities and waste handoff (`facility`)

#### Inputs

##### Product flows

###### Healthcare inpatient building (`building`)

Attribute actual construction, maintenance and retirement by supported whole-life occupied area-time for the represented service; do not reallocate the whole building every year.

- Selected flow: Healthcare inpatient building
- Flow property / unit: Area / m2
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset_facility`

###### Natural gas for onsite boiler (`natural_gas`)

Only actual onsite combustion serving the declared scope; use metered consumption and supported calorific value, separating steam already covered upstream. Keep the full net supply in this row. Use only burner input for combustion calculations.

- Selected flow: Natural gas for onsite boiler
- Flow property / unit: Energy / MJ
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility_facility`

###### 1,1,1,2-Tetrafluoroethane refrigerant (`hfc134a`)

Only if the real circuit uses HFC-134a. Keep the complete external-batch and stored/installed physical ledgers. Under circuit_native, uncovered initial-fill manufacture is a component of the matching asset whole-life allocation; remove stages already covered by the asset package. Actual operational replenishment/loss and physical releases use their actual period responsibilities, not lifetime-weighted physical emissions. Internal recovery/recharge is not newly manufactured supply and unused purchases remain future consumption.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit_facility`

###### Sodium hypochlorite disinfectant solution (`hypochlorite`)

Only the actually used surface disinfectant formulation; record supplied concentration, dilution water and consumed mass without prescribing clinical instructions.

- Selected flow: Sodium hypochlorite disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material_facility`

#### Outputs

##### Waste flows

###### Used polyvinyl chloride infusion bag (`used_bag`)

Weigh actual used PVC bags and identify contamination, recipient and treatment; separate residual pharmaceutical liquid.

- Selected flow: Used polyvinyl chloride infusion bag
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Used stainless-steel hypodermic needle (`used_needle`)

Weigh the actual sharps stream with container tare and trace treatment; do not merge plastic syringes or containers into the selected needle flow.

- Selected flow: Used stainless-steel hypodermic needle
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Blood-contaminated cotton medical swab (`used_swab`)

If generated, weigh this specific contaminated material and trace infectious-waste treatment and any treatment-dataset coverage.

- Selected flow: Blood-contaminated cotton medical swab
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Biologically contaminated polypropylene specimen tube (`used_tube`)

Only actual discarded tubes; retain specimen residue, contamination and recipient/treatment evidence.

- Selected flow: Biologically contaminated polypropylene specimen tube
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Spent glucose oxidase assay reagent solution (`reagent_waste`)

Only this segregated actual assay-waste formulation; retain composition, biological contamination and treatment. Other spent reagents require distinct rows.

- Selected flow: Spent glucose oxidase assay reagent solution
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Unused ceftriaxone injectable preparation (`ceftriaxone_waste`)

Only discarded unrecoverable formulation; record concentration and pharmaceutical-waste recipient, not a presumed sewer destination.

- Selected flow: Unused ceftriaxone injectable preparation
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Iodine-131 contaminated absorbent pad (`iodine131_pad`)

Only for actual radionuclide contamination; record mass separately, activity at a declared transfer time, holding/decay and licensed recipient. No activity-to-mass equivalence is assumed.

- Selected flow: Iodine-131 contaminated absorbent pad
- Flow property / unit: Radioactivity / Bq
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_radionuclide_facility`

###### Hospital wastewater for treatment (`wastewater`)

Meter the actual mixed wastewater stream and actual contamination/treatment; distinguish segregated pharmaceutical, reagent and radioactive liquids to avoid duplicate discharge.

- Selected flow: Hospital wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Reverse-osmosis reject water from dialysis supply (`dialysis_reject`)

Only actual purification reject; record measured volume, source-water quality, recipient and reuse or treatment; do not confuse it with spent dialysate.

- Selected flow: Reverse-osmosis reject water from dialysis supply
- Flow property / unit: Volume / m3
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dialysis_facility`

###### Used polysulfone haemodialyzer (`used_dialyzer`)

Only the actual used single-use design; keep contained blood, other blood-line components and infectious treatment scope explicit.

- Selected flow: Used polysulfone haemodialyzer
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2_air`)

Only actual onsite fossil-fuel combustion; input energy is not emitted carbon mass. Use measured release or supported fuel-carbon balance, not purchased-heat duplication.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release_facility`

###### 1,1,1,2-Tetrafluoroethane, to air (`hfc134a_air`)

Only actual HFC-134a release from its own stored-plus-installed boundary using the reviewed complete physical balance. Do not treat internal recovery, external recovery/destruction transfer or equipment charge export as air release, and never infer leakage from additions. Negative or unexplained residuals require review; other refrigerants remain separate identities.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Aggregate actual same-stratum originals into raw cohort native totals, attribute them, then divide once by matching completed-unit count; retain this card condition and the corresponding native rule of section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit_facility`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocate_scope | First subdivide mode, function, native extent and case/task stratum; use submetering and actual case-specific issues. For inseparable shared loads use supported occupied area-time, measured equipment load-time, actual batch loading or workload drivers; never pool unlike assays, scans and nursing counts. | ghg-product-2011 |
| allocate_parent | Do not add a complete component burden when already in a parent episode. A linked component dataset replaces its covered duplicate resources. It never receives other parent-process scope or a second whole-admission output; retain traceable parent-child IDs, coverage and removal records. | un-cpc-2025 |
| allocate_lifetime | Use non-overlapping relevant building/device manufacture, repair, reprocessing and retirement inventories; allocate with supported whole-life utilization denominators, conserving cumulative shares across users/periods <=1 without annual resets. Unknown lifetime needs disclosure and supported sensitivity scenarios. | ghg-product-2011 |
| allocate_residual | Retain failed/QC/consumed-cancelled work, idle and reserved-capacity responsibility; allocated shares plus residuals reconcile to measured totals. Fees are not default drivers. Patients/specimens are not commercial co-products with automatic credits; waste credits need an explicit method and actual destination. | ghg-product-2011; who-healthcare-waste-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_supplier | care | supplier-backed exchanges in care | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage for activity-based references:batch/isotope/formulation, actual R calibration timestamp/reference-event convention, supplier reference-time unit, certified procurement activity/time, positive supported physical half-life/model and time-compatible q_proc/R record; common balance time recorded separately; | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. For radionuclide procurement, validate each batch demand and R at the same supplier calibration basis under activity_native; missing R time or a verifiable time bridge blocks numerical linkage. Never substitute common-time activity balance A_bal for procurement q_proc against an unconverted R. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_technical | technical | supplier-backed exchanges in technical | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage for activity-based references:batch/isotope/formulation, actual R calibration timestamp/reference-event convention, supplier reference-time unit, certified procurement activity/time, positive supported physical half-life/model and time-compatible q_proc/R record; common balance time recorded separately; | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. For radionuclide procurement, validate each batch demand and R at the same supplier calibration basis under activity_native; missing R time or a verifiable time bridge blocks numerical linkage. Never substitute common-time activity balance A_bal for procurement q_proc against an unconverted R. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_reprocess | reprocess | supplier-backed exchanges in reprocess | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage for activity-based references:batch/isotope/formulation, actual R calibration timestamp/reference-event convention, supplier reference-time unit, certified procurement activity/time, positive supported physical half-life/model and time-compatible q_proc/R record; common balance time recorded separately; | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. For radionuclide procurement, validate each batch demand and R at the same supplier calibration basis under activity_native; missing R time or a verifiable time bridge blocks numerical linkage. Never substitute common-time activity balance A_bal for procurement q_proc against an unconverted R. Use only applicable fields for reprocess. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_facility | facility | supplier-backed exchanges in facility | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage for activity-based references:batch/isotope/formulation, actual R calibration timestamp/reference-event convention, supplier reference-time unit, certified procurement activity/time, positive supported physical half-life/model and time-compatible q_proc/R record; common balance time recorded separately; | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. For radionuclide procurement, validate each batch demand and R at the same supplier calibration basis under activity_native; missing R time or a verifiable time bridge blocks numerical linkage. Never substitute common-time activity balance A_bal for procurement q_proc against an unconverted R. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_service | care | service_unit | Defined service/cohort ledger | scope_mode; service_family; unique service/task ID; parent episode; indication; case/task stratum; native extent and unit; admission/task start; phase/end timestamps; ward/ICU bed-hours; quality/deliverable; acceptance/outcome; repeats/cancellations; N | Verify actual administrative/clinical delivery and physician-directed inpatient scope; keep episode and component ledgers distinct, with anonymous patient/specimen IDs and measured section 1 extents. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | Item(s); declared native units; h | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_service_technical | technical | technical stages linked to service_unit | Defined service/cohort ledger | scope_mode; service_family; unique service/task ID; parent episode; indication; case/task stratum; native extent and unit; admission/task start; phase/end timestamps; ward/ICU bed-hours; quality/deliverable; acceptance/outcome; repeats/cancellations; N | Verify actual administrative/clinical delivery and physician-directed inpatient scope; keep episode and component ledgers distinct, with anonymous patient/specimen IDs and measured section 1 extents. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | Item(s); declared native units; h | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_utility | care | care_power | Meter and native-unit ledger | meter; native kWh/MJ; voltage/mix/region; device/zone; measured load-time; all-user driver; cohort driver; standby; outsourced coverage; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Submeter actual scopes, reconcile supply/stock/consumption and all users; record gas/heat and power separately with no universal area-only proxy. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | kWh; MJ; kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_utility_technical | technical | technical_power | Meter and native-unit ledger | meter; native kWh/MJ; voltage/mix/region; device/zone; measured load-time; all-user driver; cohort driver; standby; outsourced coverage; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Submeter actual scopes, reconcile supply/stock/consumption and all users; record gas/heat and power separately with no universal area-only proxy. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | kWh; MJ; kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_utility_facility | facility | natural_gas | Meter and native-unit ledger | meter; native kWh/MJ; fuel stocks/consumption; calorific value; voltage/mix/region; device/zone; measured load-time; all-user driver; cohort driver; standby; outsourced coverage; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native. Record meter location, fuel grade, same-period opening and closing stocks, external receipts and unused transfers, burner readings, losses and non-fuel uses by destination, density, net calorific value and evidence. | Submeter actual scopes, reconcile supply/stock/consumption and all users; record gas/heat and power separately with no universal area-only proxy. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | kWh; MJ; kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_material | care | care_water; meal; infusion_bag; needle; swab | Specific material consumption ledger | individual product/composition; actual kg/m3/items; issues; usable returns; opening/closing stock; opened-unused waste; concentration/density; packaging coverage; cohort/route; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Observe and weigh/count actual specific products; reconcile consumption rather than treating purchases as use, preserving parent/component scope. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | kg; m3; Item(s) | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_material_technical | technical | sample_tube; dialyzer | Specific material consumption ledger | individual product/composition; actual kg/m3/items; issues; usable returns; opening/closing stock; opened-unused waste; concentration/density; packaging coverage; cohort/route; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Observe and weigh/count actual specific products; reconcile consumption rather than treating purchases as use, preserving parent/component scope. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | kg; m3; Item(s) | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_material_facility | facility | hypochlorite | Specific material consumption ledger | individual product/composition; actual kg/m3/items; issues; usable returns; opening/closing stock; opened-unused waste; concentration/density; packaging coverage; cohort/route; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Observe and weigh/count actual specific products; reconcile consumption rather than treating purchases as use, preserving parent/component scope. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | kg; m3; Item(s) | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_medicine | care | ceftriaxone; saline | Formulation-specific product ledger | formulation; concentration/basis; mass/volume/density; issued/returned/administered/wasted; calibration/QC/repeat assay use; patient/excreted fate; packaging; cohort; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Reconcile pharmacy/lab stock and administration or analytical-use records; separate every formulation and residual route, never equating active ingredient with entire product. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_medicine_technical | technical | assay_reagent; iohexol; propofol | Formulation-specific product ledger | formulation; concentration/basis; mass/volume/density; issued/returned/administered/wasted; calibration/QC/repeat assay use; patient/excreted fate; packaging; cohort; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Reconcile pharmacy/lab stock and administration or analytical-use records; separate every formulation and residual route, never equating active ingredient with entire product. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_gas | care | oxygen | Chemical-specific gas/liquid ledger | chemical; raw volume/mass; temperature; absolute pressure; density; bottle/cylinder stocks; machine delivery; pipeline loss; returns; spill; recovery/destruction; cohort; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Reconcile each gas/agent using matched actual conditions and same-cohort records; no blanket gas flow rate or emitted fraction. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_gas_technical | technical | sevoflurane; n2o | Chemical-specific gas/liquid ledger | chemical; raw volume/mass; temperature; absolute pressure; density; bottle/cylinder stocks; machine delivery; pipeline loss; returns; spill; recovery/destruction; cohort; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Reconcile each gas/agent using matched actual conditions and same-cohort records; no blanket gas flow rate or emitted fraction. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_dialysis | technical | dialysis_water; dialysis_concentrate | Dialysis-specific water/product ledger | actual route/session protocol; minutes; supplied product-water m3 and quality; feed/product/reject meters; recirculation; concentrate kg/concentration; sanitation batch; spent dialysate destination; cohort; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Record actual purified-water supply and purification/treatment boundaries; reconcile feed, product, reject and recirculation and keep dialysate drainage separate. Clinical quality records establish the specified input state, not this PCR as a treatment instruction. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | m3; kg; h | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_dialysis_facility | facility | dialysis_reject | Dialysis-specific water/product ledger | actual route/session protocol; minutes; supplied product-water m3 and quality; feed/product/reject meters; recirculation; concentrate kg/concentration; sanitation batch; spent dialysate destination; cohort; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Record actual purified-water supply and purification/treatment boundaries; reconcile feed, product, reject and recirculation and keep dialysate drainage separate. Clinical quality records establish the specified input state, not this PCR as a treatment instruction. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | m3; kg; h | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset | care | linen; ergometer | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial helium/HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_technical | technical | ct_scanner; mri_scanner | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial helium/HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_facility | facility | building | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial helium/HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_reprocess | reprocess | reprocess_power; steam; wash_water; enzyme_cleaner; h2o2 | Batch/device-specific reprocessing ledger | actual device/laundry route; compatibility/instructions; batch fill; successful/failed cycles; kWh; steam MJ; water m3; each chemical kg/concentration; all-user and cohort load; outsourced coverage; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Read actual cycle, water/energy and stock records; allocate complete cycles to the raw cohort with physically supported loading drivers and retain failed work. | kWh; MJ; m3; kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_circuit | technical | helium; helium_air | Single-substance stock and equipment-charge ledger | substance/circuit; external-origin unused-batch lineage/opening/receipts/closing and disjoint external returns/exports; first equipment use, handling loss and unused disposal; unused U, onsite recovered H and installed C; initial fill, fresh additions, internal recovery/recharge/removal; charged-device in/out, external bulk in/out, actual onsite destruction and external-destruction recipient; disjoint channel originals; reviewed residual; user/period drivers; actual supplier R/unit/function/quality/stages and initial-charge coverage separate initial-fill supply/manufacturing component by asset and stage, including actual commissioning scope and any separately evidenced commissioning loss; asset-package overlap/uncovered supply-stage mass; matched asset whole-life driver L, all users/periods, booked/remaining fractions, dated revisions; operational replenishment/handling/disposal by actual period; | Independently reconcile external-origin batch first-use consumption and stored-plus-installed physical balance with the installed sub-ledger. Internal recovery/recharge is not fresh supply; unused purchases await future use. Device/external transfer/destruction channels are disjoint; negative/unexplained residuals remain unresolved, never emissions inferred from top-ups. Reconcile helium and HFC-134a separately. For each substance, book uncovered initial-fill manufacturing demand by the same asset lifetime ledger under circuit_native/lifetime_close, not entirely at first use. Preserve the complete physical first-use and U/H/C ledger without lifetime weighting; operating supply and actual emissions keep period attribution. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_circuit_facility | facility | hfc134a; hfc134a_air | Single-substance stock and equipment-charge ledger | substance/circuit; external-origin unused-batch lineage/opening/receipts/closing and disjoint external returns/exports; first equipment use, handling loss and unused disposal; unused U, onsite recovered H and installed C; initial fill, fresh additions, internal recovery/recharge/removal; charged-device in/out, external bulk in/out, actual onsite destruction and external-destruction recipient; disjoint channel originals; reviewed residual; user/period drivers; actual supplier R/unit/function/quality/stages and initial-charge coverage separate initial-fill supply/manufacturing component by asset and stage, including actual commissioning scope and any separately evidenced commissioning loss; asset-package overlap/uncovered supply-stage mass; matched asset whole-life driver L, all users/periods, booked/remaining fractions, dated revisions; operational replenishment/handling/disposal by actual period; | Independently reconcile external-origin batch first-use consumption and stored-plus-installed physical balance with the installed sub-ledger. Internal recovery/recharge is not fresh supply; unused purchases await future use. Device/external transfer/destruction channels are disjoint; negative/unexplained residuals remain unresolved, never emissions inferred from top-ups. Reconcile helium and HFC-134a separately. For each substance, book uncovered initial-fill manufacturing demand by the same asset lifetime ledger under circuit_native/lifetime_close, not entirely at first use. Preserve the complete physical first-use and U/H/C ledger without lifetime weighting; operating supply and actual emissions keep period attribution. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_release | technical | sevo_air; n2o_air | Species/compartment release ledger | species; raw same-cohort input; beginning/ending process retention; metabolism/transformation evidence; recovered/destroyed/non-air-transfer mass; compartment; actual control; fuel carbon/oxidation basis; uncertainty | Measure or use a supported substance/route-specific raw mass balance, retaining outdoor-vented scavenging and avoiding upstream treatment duplication. Total NOx cannot substitute for N2O. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_release_facility | facility | co2_air | Species/compartment release ledger | species; raw same-cohort input; beginning/ending process retention; metabolism/transformation evidence; recovered/destroyed/non-air-transfer mass; compartment; actual control; fuel carbon/oxidation basis; uncertainty. Record meter location, fuel grade, same-period opening and closing stocks, external receipts and unused transfers, burner readings, losses and non-fuel uses by destination, density, net calorific value and evidence. | Measure or use a supported substance/route-specific raw mass balance, retaining outdoor-vented scavenging and avoiding upstream treatment duplication. Total NOx cannot substitute for N2O. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | kg | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_radionuclide | technical | iodine131; iodine131_water | Isotope/time-specific activity ledger | isotope; certified activity and reference time; unit; supported physical half-life/source; received/administered/residual/contained/held/released activity with times; pad/waste mass separately; compartment; recipient; actual holding/treatment; authorization; cohort; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native separate batch procurement-demand and common-time conservation accounts; q_proc at actual supplier R calibration timestamp/reference-event convention; batch-specific R and isotope/formulation/function/quality/stage; original certified activity/time and supported positive physical half-life/time units; time-conversion lineage and invariant batch multiplier; common balance time t_bal separate from procurement basis; | Read actual supplier and clinical/contamination records; move activities to a common time using a supported isotope-specific physical model; separately trace administered patient activity and actual hospital-managed waste/environment transfers. No default release fraction, dose or activity-to-mass factor. Keep the product procurement-input account at its matched supplier calibration basis and scale each batch q_proc/R before summing compatible upstream vectors. Use common-time activity only for physical retention/transfer/waste/release balances; do not take procurement demand as release. Unsupported reference time/conversion remains a blocking supplier gap. Use only applicable fields for technical. Link shared records by source ID and count each quantity once across processes. | Bq; declared time; kg separately | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_radionuclide_facility | facility | iodine131_pad | Isotope/time-specific activity ledger | isotope; certified activity and reference time; unit; supported physical half-life/source; received/administered/residual/contained/held/released activity with times; pad/waste mass separately; compartment; recipient; actual holding/treatment; authorization; cohort; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native separate batch procurement-demand and common-time conservation accounts; q_proc at actual supplier R calibration timestamp/reference-event convention; batch-specific R and isotope/formulation/function/quality/stage; original certified activity/time and supported positive physical half-life/time units; time-conversion lineage and invariant batch multiplier; common balance time t_bal separate from procurement basis; | Read actual supplier and clinical/contamination records; move activities to a common time using a supported isotope-specific physical model; separately trace administered patient activity and actual hospital-managed waste/environment transfers. No default release fraction, dose or activity-to-mass factor. Keep the product procurement-input account at its matched supplier calibration basis and scale each batch q_proc/R before summing compatible upstream vectors. Use common-time activity only for physical retention/transfer/waste/release balances; do not take procurement demand as release. Unsupported reference time/conversion remains a blocking supplier gap. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | Bq; declared time; kg separately | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_waste | facility | used_bag; used_needle; used_swab; used_tube; reagent_waste; ceftriaxone_waste; wastewater; used_dialyzer | Segregated waste/recipient ledger | specific composition/contamination; actual kg/m3; container tare; origin phase; pharmaceutical/biological residues; recipient; transport; treatment; recovered or disposal fraction; treatment-dataset coverage; for supplier inventory imports: actual R/unit/property, native function/extent, reference flow/configuration, quality/state, covered stages, complete-or-split lifecycle choice, native_service-or-expanded_lifetime choice, source/version and q_native | Weigh/meter each actual waste and reconcile recipient tickets, retaining hazardous/pharmaceutical/specimen identities and actual downstream boundaries; missing destinations are not zero. | kg; m3 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |

### Calculation Rules

These are authored foreground methods, not literature-derived clinical parameters. Every non-service_unit card first produces raw native totals for all N completed same-mode/function/extent units in one stratum. Native gas/formulation, dialysis, batch, asset, circuit, release and radionuclide rules below produce raw cohort totals only; coolant supply uses circuit_native and coolant releases use circuit_physical. native_pool first attributes/reconciles native A; supplier_native uses the compatible attributed supply-demand account q_native and scales by actual q_native/R; for iodine131 procurement use activity_native q_proc at the matching supplier calibration basis, not common-time physical-balance A_bal. Uncovered initial-fill manufacturing uses circuit_native life-allocated demand, not first-period physical fill. Only service_normalization divides native A and the expanded raw supplier vector, each once, by N. Never multiply an already scaled vector by demand again; retain a linked supply exchange or expand its covered inventory, not duplicate upstream burdens. Directly measured originals remain inspectable. A previously normalized per-unit external value is multiplied by its matching number of units to restore a raw cohort total, or modelled separately with N=1; never divide it by cohort N again. No episode/component or unlike-family pooling is allowed.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_normalization | all inventory rows | For every non-reference row normalized exchange = A / N with finite A >=0 and positive actual completed-unit count N in one fixed mode/function/native-extent stratum. Raw service output is N Item(s), normalized output 1 Item(s); never divide literal 1 again. This is the sole division by N. | cp_service; cp_service_technical; A; N | exchange per reference flow | ghg-product-2011 |
| native_pool | all inventory rows except service_unit | A = raw direct cohort total + pool P × cohort driver D / all-user driver T when a shared pool is allocated. D sums matched workload over all N units, T covers all users plus assigned idle/QC/failed/cancelled work in the same place/period. Remove direct assignments from P first; require finite nonnegative terms, T >0 and 0 <= D <= T. If no overlapping pool exists, set P=0 and A=direct total without evaluating D/T. Allocations plus residuals conserve each pool; no normalization here. | cp_service; cp_service_technical; each native protocol; P; D; T | attributed raw cohort total A | ghg-product-2011 |
| supplier_native | all inventory rows | Whenever importing a supplier inventory vector V_R, record its actual finite positive reference amount R, unit/property, reference flow/function, native extent, quality/state, technology/configuration, geography/period/version and covered life stages. Match these to raw cohort native demand q_native, finite and nonnegative; q_native is the attributed raw supply-demand A from native_pool in its matching supplier reference basis (for iodine131 procurement, q_proc rather than common-time physical-balance A_bal); after a documented compatible unit conversion, raw cohort inventory = (q_native / R) × V_R. No assumption R=1 and no fee/function substitution is allowed. This is upstream vector scaling, not division by service count N; service_normalization alone divides the resulting raw cohort inventory by N. Choose either a complete-lifecycle supplier inventory for its declared scope or disjoint stage inventories whose combined coverage is documented; omit duplicate explicit stages/flows. Choose either native_service representation with its true supplier service flow/quantity and already allocated lifetime coverage, or expanded_lifetime physical-asset representation from asset_native. These are exclusive for the same scope: do not divide a per-use service inventory by lifetime again, or apply a service reference to a physical asset card. A native service replacement needs its own exact service exchange and removes covered asset/resources. Unknown R, unit/function/quality or stage coverage is an unresolved supplier input. For the iodine131 procurement input, the applicable native demand is the activity_native procurement account q_proc at the actual matching supplier calibration basis, not common-time conservation A_bal. Record R activity-time/isotope/batch and a verifiable time bridge; calculate q_proc/R per batch before summing compatible vectors. Any common-time representation must correct both demand and its matching R by the same factor, keeping the multiplier invariant; unknown reference time blocks the link. Activity-based treatment inputs likewise require an actual compatible transfer/reference-time basis, not a procurement-to-release substitution. | cp_supplier; cp_supplier_technical; cp_supplier_reprocess; cp_supplier_facility; applicable native protocols; q_native; R; V_R | raw cohort supplier inventory vector |  |
| stock_formulation | ceftriaxone; saline; assay_reagent; iohexol; propofol; oxygen; sevoflurane; n2o; care_water; meal; infusion_bag; needle; swab; sample_tube; dialyzer; hypochlorite | For each specific product raw cohort consumption = opening attributable stock + external receipts - closing usable stock - usable external returns/transfers out. Internal returns already in closing stock are not subtracted again. Alternatively use reconciled issues - usable returns to the same stock; never add both methods. Reconcile consumption to administered/analytical use, opened-unused loss, waste and other evidenced destinations. Volume × positive matching density gives mass. Active ingredient/solute mass = formulation mass × supported mass fraction, or volume × mass-per-volume concentration with compatible units; fractions within 0–1. Do not duplicate full-formulation packaging with explicit bag/packaging rows. | cp_medicine; cp_medicine_technical; cp_material; cp_material_technical; cp_material_facility; cp_gas; cp_gas_technical; stock/issue/destination records | raw cohort product consumption and separate ingredient quantity |  |
| gas_native | oxygen; sevoflurane; n2o | Gas mass = measured volume × supported density at matching temperature/absolute pressure; liquid mass = volume × batch density. Units match, density/absolute temperature/pressure are positive and quantities finite nonnegative. Preserve actual delivered, stocked, lost, recovered and transformed boundaries by substance and sum matching records over the raw cohort; no generic flow or emitted fraction. | cp_gas; cp_gas_technical; volume; density; temperature; pressure | raw cohort chemical mass |  |
| dialysis_native | dialysis_water; dialysis_concentrate; dialysis_reject | Reconcile metered raw-cohort feed water = product water + reject + separately evidenced loss/change in storage, retaining internal recirculation without recounting it as new supply. Concentrate consumption follows its own stock balance and concentration, not product-water mass. Record spent dialysate separately with its actual treatment, without counting reject twice in mixed wastewater. Add only attributable upstream purification not already supplied in a product-water dataset. | cp_dialysis; cp_dialysis_facility; feed/product/reject/storage records | raw cohort water and concentrate totals | cdc-dialysis-water |
| batch_native | reprocess_power; steam; wash_water; enzyme_cleaner; h2o2 | For mixed batches, split the shared remainder over all actual beneficiaries, including cases outside the target cohort, and sum only the target cohort shares. Reconcile the batch total and keep directly assigned materials out of the shared remainder. Retain sanitation/QC and idle responsibility. Bought-steam and onsite-boiler routes are mutually non-overlapping for the same steam; retain physical kWh, MJ, m3 and kg separately. | cp_reprocess; actual batch/load/energy records | raw cohort reprocessing totals | cdc-sterilization-2023 |
| asset_native | linen; ergometer; ct_scanner; mri_scanner; building | Only for expanded_lifetime representation, raw cohort physical asset quantity q_asset = actual asset quantity Q_asset × sum of matched lifetime-use drivers over all N units / supported whole-life driver L. Q_asset is the actual asset quantity and is distinct from supplier reference R. Require finite nonnegative quantities, L >0, matching configuration/driver units and cross-beneficiary fractions <=1. Use occupied area-time for buildings and supported operating-use/cycle drivers for devices, with idle/reserved responsibility and uncertain future use recorded. Pass q_asset first to native_pool as a direct native quantity without an overlapping asset pool; after attribution, supplier_native scales a matching physical-asset supplier vector by resulting A / R, never by asset quantity alone unless documented R=1. Choose complete lifecycle or non-overlapping stage coverage; never combine with an already lifetime-allocated native service for the same scope. This rule produces only unnormalized physical q_asset, not an already scaled supplier vector. After attribution and supplier-vector scaling, service_normalization divides each respective raw quantity by N once. | cp_asset; cp_asset_technical; cp_asset_facility; cp_supplier; cp_supplier_technical; cp_supplier_reprocess; cp_supplier_facility; Q_asset; all cohort drivers; L; R; V_R | raw cohort physical-asset quantity and matched scaled inventory |  |
| lifetime_close | linen; ergometer; ct_scanner; mri_scanner; building; helium; hfc134a | For each asset and inventory-scope ledger, reconcile sum of all booked beneficiary fractions plus explicit remaining fraction =1 at each revision. Include all users, periods, idle/reserved-capacity responsibility and early-retirement/unfulfilled-use responsibility; a fraction is not erased because no completed service received it. Preserve original denominators, assumptions, dated revisions, previously booked fractions and linked adjustments; never silently overwrite history or restart the asset. At actual lifetime closure, remaining fraction must be zero only after a documented consistent assignment to actual responsible beneficiaries/residual accounts, with no overlap and a closed total of 1. Until then retain the explicit remaining fraction and do not claim complete lifetime allocation. Revised life estimates must reconcile prior booking and future/residual responsibility rather than rescale history invisibly. For helium/HFC-134a this ledger applies only to the linked asset initial-fill manufacturing component under circuit_native; period-operating supply and physical release are not lifetime-reallocated. | cp_asset; cp_asset_technical; cp_asset_facility; original/revised lifetime ledgers; all beneficiaries; residual accounts | auditable lifetime closure or explicit remaining share |  |
| circuit_native | helium; hfc134a | For each actual helium or HFC-134a circuit and external-origin unused batch, physical first-use supply consumed = opening still-unused batch mass + external batch receipts - closing still-unused mass - disjoint unused external returns/exports. Reconcile to actual first equipment use, handling loss and unused disposal; unused purchases and internal stock transfers are not new consumption. Onsite recovered gas/internal recharge is not fresh external manufacture; external reclaimed material uses its actual source/treatment inventory. Keep that complete physical ledger and circuit_physical unchanged by manufacturing allocation. Separately identify actual initial-fill supply/manufacturing mass M_init for each matching asset and declared supply-stage/commissioning scope, including commissioning loss only where actually evidenced as part of that scope; keep operating replenishment/handling/disposal quantities disjoint. For each initial-fill stage already covered by the matching asset/lifecycle supplier package, omit the overlapping separate manufacturing inventory while retaining all physical charge. For an uncovered initial-fill stage, raw cohort manufacturing-equivalent demand q_init = actual M_init × f_asset, where f_asset = sum of actual matched-cohort lifetime drivers / the same asset supported whole-life driver L. Require L >0,matching asset/configuration and driver units, finite nonnegative quantities and all-user/all-period historical fractions plus explicit remaining fraction conserved under lifetime_close. Book initial-fill manufacture once across those beneficiaries/periods, including idle/reserved/early-retirement responsibility; never assign the whole initial fill only to first-period services or apply another shared/lifetime fraction. Operational replenishment and actual handling/disposal supply follow real-period all-beneficiary responsibility. The supply-row upstream equivalent is disjoint life-allocated q_init plus attributed operational demand; keep both components and physical first-use totals separately labelled. Pass already-attributed component totals to native_pool as direct amounts with no overlapping pool, scale each actual supplier/stage inventory once by compatible q_native/R, and normalize once by service_normalization. Missing initial-fill mass/asset life/coverage evidence remains unresolved; no default fill, lifetime or R. Physical stock, installed charge, recovery and actual releases are never multiplied by f_asset. | cp_circuit; cp_circuit_facility; cp_asset; cp_asset_technical; cp_asset_facility; cp_supplier; cp_supplier_technical; cp_supplier_reprocess; cp_supplier_facility; lifetime_close; M_init; matched asset cohort drivers; L; actual operational supply; physical first-use lineage | raw cohort life-allocated initial-fill and period-operating upstream supply equivalents, distinct from physical mass balance |  |
| circuit_physical | helium; helium_air; hfc134a; hfc134a_air | For each substance and physical boundary, total retained mass T = unused stock U + onsite recovered stock H + installed charge C. All mass terms must be finite nonnegative and match boundary/substance/period. Independently reconcile release = T_open + external bulk inflow + charged-equipment inflow - T_close - disjoint external outflows - actual inside-boundary destruction. Charged-equipment initial fill entering the boundary is counted once, never also as the same bulk inflow. External outflows have mutually exclusive records for unused return/export, bulk recovery/waste transfer and charged-equipment export/removal; destruction after external transfer belongs to the recipient and is not subtracted again as onsite destruction. Retain equipment initial charge, fresh and internally recovered additions, internal recovery/removal, direct external removal and device-in/device-out charge separately. Installed-charge sub-balance is C_close = C_open + device-in charge + fresh additions + recovered recharge - internal recovery - direct external bulk removal - device-out charge - installed release - actual installed destruction, using disjoint channels. Internal recovery/recharge transfers between U/H/C cancel in the total balance and are not external supply or release. Both helium and HFC-134a use actual applicable records, no assumed destruction/default loss. A negative or unexplained residual requires investigation/review and remains unresolved; never clamp to zero, call it absence or infer release from replenishment. Attribute reviewed physical releases to matching users/period; their raw cohort totals receive one final normalization. | cp_circuit; cp_circuit_facility; U; H; C; disjoint boundary inflow/outflow/destruction records; cohort drivers | reviewed raw cohort physical species release, or unresolved residual |  |
| release_native | sevo_air; n2o_air; co2_air | For the onsite boiler reconcile each grade before allocation. Net fuel supply = unused opening stock + external receipts - unused closing stock - disjoint unused returns and transfers out. Internal transfers cancel. On the same mass basis, consumed_kg = burned_kg + precombustion_loss_kg + other_nonburn_use_kg. Retain all net supply burdens. Measure burner input directly without another loss deduction, or subtract evidenced disjoint losses and other uses from net supply. Record leaks, spills and vents by actual species and fate separately from stack emissions. Convert volume with matched density and energy with the matching positive net calorific value, including moisture basis. Require finite nonnegative terms and review missing or unbalanced data without assuming zero loss. Apply the following species balance to non-combustion flows only. Every term uses the same raw cohort, chemical and boundary before normalization: release = attributed input + beginning retention - ending retention - supported metabolism/transformation - recovered transfer - actual destruction - other non-air transfers. Require finite nonnegative terms and a checked nonnegative result; unsupported balance terms remain gaps requiring measurement. Outdoor scavenging is still air release. For onsite fossil CO2 only, measure or use burned_kg × supported fossil carbon mass fraction × supported oxidation fraction ×44/12; fractions within 0–1, positive supported calorific value for energy-to-fuel mass conversion. Do not add purchased-heat boiler emissions again. | cp_gas_technical; cp_release; cp_release_facility; cp_utility_facility; raw cohort balances; species/fuel evidence; fuel balance and burner data | raw cohort species release mass |  |
| activity_native | iodine131; iodine131_water; iodine131_pad | Keep two linked but distinct accounts per actual batch. The iodine131 procurement-input account uses demand q_proc at the supplier actual reference-activity calibration time t_R and reference-event convention. Source it from actual purchased/received batch records with the declared stock/return/unused-loss responsibility, not from administered or released activity alone; post-receipt decay does not erase purchased supply. Convert certified batch demand from its recorded time to t_R using the documented isotope-specific physical model and positive supported half-life; R_b(t_R) must describe the same isotope, formulation, function/quality and supplier-stage scope. Attribute only unassigned procurement quantities once using actual all-beneficiary responsibility, then scale each batch inventory by m_b = q_proc_b(t_R) / R_b(t_R),with R_b finite positive, before summing the raw upstream vectors. Do not sum incompatible calibration/event bases into one unlabeled Bq exchange; use a verified compatible product-input reference basis or retain separate batch links/strata. Common-time conservation activity A_bal is a separate account and must not replace q_proc while R remains at t_R. The invariance check is q_proc_b(t_bal)=q_proc_b(t_R)×g and R_b(t_bal)=R_b(t_R)×g, with the same verified batch/isotope decay factor g>0,so q_proc_b(t_bal)/R_b(t_bal)=m_b; V_R itself still represents the same purchased inventory. Never decay only the numerator or reduce already purchased production burdens because the balance time moves. Missing actual R calibration time, event convention or verifiable conversion blocks numerical upstream linking. Procurement activity is not actual environmental release. Keep isotope activity separate from material mass. To compare inventories at a common time t, use activity(t) = certified activity(t0) × exp(-ln(2) × (t-t0) / supported physical half-life) with matching time units and a positive documented isotope half-life; this is an authored decay identity, not a default half-life. Decay-correct each received/administered/retained/waste/release activity to one declared time before a same-isotope cohort balance. Within a full episode or component retaining patient management, administration is an internal transfer: trace actual patient retention, hospital-managed excretion, waste and release, without counting administration as a terminal output and its later excretion again. Only when a component ends at administration delivery is administration an external transfer to the parent episode, whose subsequent management is excluded from that component. At a common time, the external balance is opening retained activity plus external receipts equals ending in-boundary retention, activity retained by departing patients, external recovery/treatment transfers and actual environmental releases; each activity portion has exactly one terminal destination. Track radionuclide daughters and actual holding/treatment separately when relevant; no undocumented disposal or assumed zero release. Preserve timestamps for final recipients and normalize cohort activities once. | cp_radionuclide; cp_radionuclide_facility; cp_supplier; cp_supplier_technical; cp_supplier_reprocess; cp_supplier_facility; batch q_proc/R and calibration times; certified activities/times; supported half-life; actual destinations | separate procurement-reference demand and common-time physical isotope balance |  |
| waste_native | used_bag; used_needle; used_swab; used_tube; reagent_waste; ceftriaxone_waste; wastewater; used_dialyzer | Use actual segregated raw cohort mass/volume after container tare; reconcile issues, returns, residues and recipient tickets. Waste transferred for treatment remains a waste input to the recipient, not an automatic onsite elementary release. Retain transport and actual treatment scope; avoid duplicating downstream emissions or putting segregated liquids into mixed wastewater again. | cp_waste; actual transfer/contamination records | raw cohort waste totals | who-healthcare-waste-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | service_unit | Fix mode, family, exact function/native extent; record anonymous patient/specimen identities, medical-doctor direction, endpoints, quality/outcomes and a complete positive denominator. | cp_service; cp_service_technical; un-cpc-2025 |
| quality_technical | technical | Preserve actual analytical/imaging protocol, QC/repeats, contrast/anaesthetic route, dialysis product-water state and actual device use. Quality metrics and patient dose do not infer material/energy inventory. | fda-xray-imaging; cdc-dialysis-water; actual records |
| quality_boundaries | all inventory rows | Audit parent-child coverage, stock/consumption, lifetime fractions, raw/normalized amounts, waste destinations and treatment coverage. Trace every calculation input; unknown is not zero. | cp_service; cp_service_technical; cp_asset; cp_asset_technical; cp_asset_facility; cp_waste |
| quality_gaps | all inventory rows | Disclose UUID/property/unit support, supply geography/period/technology, measured sample coverage, ranges/factors, medicine/device upstream, lifetime, release and isotope-time gaps. Do not generalize one institution into industry ranges. | actual source and foreground evidence |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Verify medical-doctor-directed other inpatient scope, excluding outpatient, dental, independent non-doctor physiotherapy and ambulance. A whole episode does not substitute for another admission category; a component never adds another complete admission. | un-cpc-2025 |
| validate_reference | Require all qualifiers, one unique service_unit product output of 1 Item(s), fixed mode/function/measured native extent and complete positive N. Reject episode/component or unstratified technical/care-intensity pooling and fee conversions. | ghg-product-2011 |
| validate_once | Native rules produce same-service-cohort raw totals only; native_pool attributes A and only service_normalization divides by N. Never normalize assets/releases per unit and again by cohort N. Pool allocations plus residuals conserve totals and booked lifetime fractions plus explicit remaining share equal 1, with all responsible beneficiaries and revisions retained at closure. Supplier vectors require positive R and q_native / R scaling, exclusive complete/split stage and native-service/expanded-lifetime representations, and no second lifetime division. Verify independent initial-fill manufacturing shares use the same matching asset whole-life driver/history/remaining ledger exactly once for all beneficiaries/periods, with covered package stages removed and operational supply kept separate. For each radionuclide procurement batch, verify actual R calibration time/event convention and time-compatible q_proc/R invariance; unknown time/bridge blocks upstream numerical linkage. | ghg-product-2011 |
| validate_balances | Reconcile each formulation/gas stock, consumption and destination; N2O is not total NOx. Cooling external-batch consumption and stored/installed physical release are separate ledgers; internal recovery/recharge is not fresh supply, purchases are not leakage, external transfers and onsite destruction are disjoint, and negative/unexplained residuals are never zeroed. Radionuclide activities require matching isotope/time; patient dose is not electricity and administration/waste transfer is not automatically environmental release. Preserve unweighted physical initial fill, stocks/recovery/installed charge and actual emissions while allocating initial-fill manufacture across asset life; do not reallocate actual period emissions by lifetime fractions. Keep procurement-reference q_proc and common-time activity A_bal separate; decay is not a production credit and procurement demand is not a measured release. | fda-xray-imaging; actual supplier and clinical records |
| validate_completeness | Verify actual conditions, identity/unit, patient/specimen association, waste destination and upstream coverage for every atomic exchange. Applicable unmeasured flows and unverified identities remain gaps, preventing completeness, methodology-approval or publication claims. | who-healthcare-waste-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground other-inpatient service inventory for a fixed mode/function/native-extent stratum |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Use as a full episode or defined component only where function/mode/extent/quality/period/geography and parent-child coverage match |
| excluded_use | Unqualified proxy for all admissions, component-to-episode conversion, clinical treatment ranking, duplicate parent scope or unreviewed publication |
| required_metadata | All qualifiers, mode/native extent, anonymous case/task stratum, process/supply coverage, actual devices/agents, allocation drivers and upstream versions/scope |
| required_quality_disclosure | Measured coverage, gaps/exclusions, UUID/unit status, collection/calculation, lifetime cumulative fractions, isotope times, actual treatment and sensitivity/uncertainty |
| update_trigger | Material change in mode/function/extent, clinical pathway, devices/agents, water/energy supply, quality, asset use or waste destination |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 506–508. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category/exclusions; mode/strata are authored PCR methods, not UN-prescribed LCA units |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service functional-unit/shared-attribution principles; GHG method only, not all-impact LCA factors; capital inclusion and detailed equations are author choices |
| cdc-sterilization-2023 | official_guidance | CDC Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), recommendations 2, 3, 14–16. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html (retrieved 2026-12-09) | Actual device cleaning/reprocessing route and batch evidence; no default clinical cycles, concentrations or consumption |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste; Environmental and climate impact. https://www.who.int/news-room/fact-sheets/detail/health-care-waste (retrieved 2026-12-09) | Waste contamination identity, separation and actual destinations; no transfer of waste percentages or isotope parameters |
| fda-xray-imaging | official_guidance | FDA Medical X-ray Imaging, Description; Information for the imaging team/QA dose monitoring. https://www.fda.gov/radiation-emitting-products/medical-imaging/medical-x-ray-imaging (retrieved 2026-12-09) | Modality, actual task/protocol, quality and dose records as technical context; not verification of specific formulations/devices or LCA quantities |
| cdc-dialysis-water | official_guidance | CDC Considerations for Water Use in Dialysis (17 November 2026), Water use in dialysis; AAMI water standards; Infection control guidelines; Boil water advisory procedures. https://www.cdc.gov/dialysis-safety/hcp/infection-control/water-use.html (retrieved 2026-12-09) | Purification/distribution/product-water/sanitation scope and original quality records; no published patient water quantity or historical standard threshold adopted |
