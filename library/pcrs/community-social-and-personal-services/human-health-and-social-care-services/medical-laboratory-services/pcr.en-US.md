---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.medical-laboratory-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Medical laboratory services

## 1. Scope and Applicability

This category covers human medical-laboratory analysis and testing across clinical purposes, specimen matrices and analytical technologies, institutions and brands. It includes actual clinical chemistry, haematology, immunology, microbiology, molecular/genetic, cytology/histology and other medical testing when provided as laboratory services; it is not a rule for only one PCR assay, analyte, platform or manufacturer. Each study selects a homogeneous analytical-service F, including actual preanalytical handling, analysis/technical validation and declared laboratory report scope. Exclude pet-animal and livestock laboratory services (83510/83520), other veterinary/nonhuman testing, nonmedical industrial/environmental testing, diagnostic imaging (93196) and image interpretation, standalone specimen collection without analysis, independent physician diagnostic consultation and the complete patient diagnosis/treatment pathway. Collection, transport and clinical consultation can be attributable input stages if explicitly included, but are not additional laboratory outputs. Necessary laboratory technical interpretation/validation is retained; an independently supplied physician clinical consultation remains a distinct function. [unsd-cpc3-2025]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.medical-laboratory-services |
| classification_refs | CPC 3.0: 9 Community, social and personal services > 93 Human health and social care services > 931 Human health services > 9319 Other human health services > 93195 Medical laboratory services |
| covered_products | All qualified human medical-laboratory analytical profiles with declared matrix/method/scope |
| excluded_products | 83510/83520 veterinary; nonmedical tests; standalone sampling/imaging/clinical consultation; whole diagnosis/treatment |
| representative_product | One specified assay or fixed-panel medical laboratory service F |
| production_route | Request/specimen acceptance > actual preparation and analysis with QC > authorized technical report and declared retention/disposal |
| market_state | Delivered qualified laboratory result, not guaranteed clinical benefit or a treatment unit |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | F: exact analytical target(s)/fixed panel, human matrix, method/technology, pre-treatment and report/delivery scope |
| How much | 1 Item(s): one completed authorized F service; not an unspecified sample, tube, run, analyte-result count or report page |
| How well | Required/delivered analytical quality and report scope, matrix suitability, detection/quantitation/uncertainty where relevant, time-temperature/turnaround, QC acceptance and method equivalence |
| How long or cycle | Actual request/specimen/run/report interval and declared retention; W and cross-window responsibility explicit; no assumed tests per batch or retention duration |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified human medical-laboratory testing service unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | F target/panel and matrix; actual method/preparation; requested/delivered/report authorization scope; sample/aliquot/run/result/panel mapping; analytical quality/turnaround; W/N_F; acceptance/rejection/retests; QC/calibration/blank/setup/expiry allocation; transport/cold chain/retention; specimen/chemical fates; suppliers/native R/stages; assets and uncertainty |

All applicable qualifiers accompany each foreground package. The reference product flow is unresolved and remains blank; verified count property/group quantify the defined F only, never supply its product identity. Fixed panel composition and actual complete analyte coverage must be declared; multiple reported values or report versions do not automatically create more services. Distinct methods/matrices/clinical functions remain separate F datasets or explicit justified comparisons.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_service | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | N_F>0 counts unique completed requested F services meeting actual technical QC and authorized-delivery endpoint, independent of positive/negative/abnormal clinical result. An insufficient/rejected/invalid sample or partial panel is not a completed full requested panel; disclose partial work separately. |
| count_bridges | reference_service | Count identities remain distinct | Item(s) | Keep patient/order/specimen/aliquot/run/analyte/panel/report keys and actual mappings. Technical repeat, QC or reissued report is not another output. A separately ordered new clinically intended service requires its own service key; no fixed generic sample-to-result or panel-to-test multiplier. |
| energy_unit | lab_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Actual measured AC kWh*3.6=MJ once; generic flow does not define supply geography/voltage/provider/mix. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared human test request and specimen acceptance/collection responsibility; prior preparation and supplied materials identified |
| starting_condition_role | Analytical service entry, not justification to zero upstream collection, procurement, cold-chain or capital |
| product_classification_scope | CPC 3.0 93195 |
| recursive_input_rule | Bound referral/purchased lab modules by exact F/matrix/method/native unit/quality and covered stages; retain upstream inventory and stop recursion at the verified module without duplicate lab outputs |
| upstream_dataset_requirement | Actual formulation/material/energy/water, equipment/building, transport/cold-chain, data and waste datasets with matched finite positive native R |
| disclosure | Sampling/report/physician split; QC/failure burdens; purchased versus internal water; transport/cold/retention scope; supplier/stage overlaps; specimen fates; additional actual gases/materials |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_process | all inventory rows | Include actual collection supplies when in scope, receipt/identification/rejection, transport, aliquoting/preparation, analysis, QC/calibration/corrective repeat, technical review/reporting, required retention and final specimen/reagent/container treatment. Record boundary owners for subcontracted stages, hospital ward collection and independent clinical interpretation. | `who-lqms-2011`; `unsd-cpc3-2025` |
| sb_examples | all inventory rows | Cards are minimal concrete conditional examples, not a glucose-only category or a universal reagent/assay recipe. Each actual other analyte/formulation/control/matrix, molecular reagent, culture/stain/fixative, consumable/packaging, energy, device, waste and elementary substance is individually added with a specific protocol and direct identity evidence; never use a plural medical-supply/reagent/waste selector. | `unsd-cpc3-2025`; `who-lqms-2011` |
| sb_cold_routes | refrigerator, courier, purchased_water | Actual cold-chain temperature, holding time, load and energy are recorded, not presumed for every specimen. If an actual appliance/vehicle uses refrigerant, identify each gas and add separate external-origin refrigerant consumption, atmospheric release and actual recovery/treatment streams with a complete stored+installed charge ledger, equipment incoming/outgoing charge, internal recovery, external transfers and inside destruction. Topups are not leakage; preserve negative/unexplained residuals, remove initial-fill overlap with asset modules and never invent a gas identity/factor. Unknown applicable cooling data remains a gap. On-site water purification similarly uses actual feed/power/filter/reject resources; internal product water is not duplicate external production. | `who-lqms-2011`; `ghg-product-2011` |
| sb_missing | all inventory rows | Only evidenced physical absence permits not_applicable. Applicable missing activity, unknown sample/reagent composition, supplier mismatch or identity gap is never zero. Safety/quality requirements remain explicit even when measured intensity is lower; do not credit rejected tests, skipped QC or reduced analytical quality as environmental improvement. | `who-lqms-2011`; `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| support | Laboratory support | required | Actual route for the selected F | foreground | 1 Item(s) |
| preanalytical | Specimen preparation | conditional | Actual route for the selected F | foreground | 1 Item(s) |
| analysis | Analysis and quality control | required | Actual route for the selected F | foreground | 1 Item(s) |
| cold_chain | Transport and cold chain | conditional | Actual route for the selected F | foreground | 1 Item(s) |
| reporting | Reporting and data | required | Actual route for the selected F | foreground | 1 Item(s) |
| waste | Specimen and chemical fates | required | Actual route for the selected F | foreground | 1 Item(s) |

### Process: Laboratory support (`support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`lab_power`)

Actual analytical, preparation, cold-storage, safety ventilation and information/support loads; meters and supplier-covered loads must not overlap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_lab_power`
- Sources: `ghg-product-2011`

###### Deionized laboratory water (`purchased_water`)

External purchased-water route only. Internally purified water is physical transfer, not another external deionized-water production background.

- Selected flow: Deionized laboratory water
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_purchased_water`
- Sources: `who-lqms-2011`

###### Sodium hypochlorite aqueous disinfectant (`disinfectant`)

Only actual formulation/route; other cleaning agents each separate. No prescribed clinical concentration.

- Selected flow: Sodium hypochlorite aqueous disinfectant
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_disinfectant`
- Sources: `who-waste-2024`

###### Nitrile examination glove (`glove`)

Actual laboratory PPE only; each other protective material/fate individually added.

- Selected flow: Nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_glove`
- Sources: `who-waste-2024`

###### Medical laboratory building service (`building`)

Actual laboratory, safety and support space; declare ventilation, cleaning and life-stage supplier overlaps.

- Selected flow: Medical laboratory building service
- Flow property / unit: Area-time / m2*year
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

### Process: Specimen preparation (`preanalytical`)

#### Inputs

##### Product flows

###### K2EDTA-coated PET blood-collection tube (`collection_tube`)

Only actual integrated collection/supplied tube route; tube/additive specification is not a clinical default and not suitable for every assay.

- Selected flow: K2EDTA-coated PET blood-collection tube
- Flow property / unit: Tube count / Item(s)
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_collection_tube`
- Sources: `who-lqms-2011`

###### Benchtop centrifuge service (`centrifuge`)

Only actual device route; other analytical technologies/instruments have separate atomic identities.

- Selected flow: Benchtop centrifuge service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_centrifuge`
- Sources: `ghg-product-2011`

### Process: Analysis and quality control (`analysis`)

#### Inputs

##### Product flows

###### Ethanol aqueous laboratory reagent (`ethanol`)

Only actual sample preparation/staining/cleaning route with declared composition; no default protocol.

- Selected flow: Ethanol aqueous laboratory reagent
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ethanol`
- Sources: `who-lqms-2011`

###### Glucose oxidase-peroxidase assay reagent (`glucose_reagent`)

Concrete conditional clinical-chemistry example only; every other assay-specific formulation is independently added.

- Selected flow: Glucose oxidase-peroxidase assay reagent
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_glucose_reagent`
- Sources: `who-lqms-2011`

###### Aqueous D-glucose calibration solution (`glucose_calibrator`)

Actual calibrator composition/concentration only; calibration activity is not another patient result.

- Selected flow: Aqueous D-glucose calibration solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_glucose_calibrator`
- Sources: `who-lqms-2011`

###### Lyophilized human-serum glucose control material (`serum_control`)

Actual dry control product with lot/matrix/target range; not an undifferentiated QC-material family.

- Selected flow: Lyophilized human-serum glucose control material
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_serum_control`
- Sources: `who-lqms-2011`

###### Tryptic soy agar medium (`agar`)

Actual microbiology medium only; each other medium, stain or organism control is individually represented.

- Selected flow: Tryptic soy agar medium
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_agar`
- Sources: `who-lqms-2011`

###### Neutral-buffered formalin solution (`formalin`)

Actual histology fixation route only, with exact commercial composition; not a category-wide recipe.

- Selected flow: Neutral-buffered formalin solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_formalin`
- Sources: `who-lqms-2011`

###### Polypropylene pipette tip (`pipette_tip`)

Actual selected tip material; filter/other polymer/additives/packaging separate where present.

- Selected flow: Polypropylene pipette tip
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pipette_tip`
- Sources: `who-lqms-2011`

###### Polypropylene microcentrifuge tube (`microtube`)

Actual tube body only; caps/labels/other materials and sample residue remain distinct.

- Selected flow: Polypropylene microcentrifuge tube
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_microtube`
- Sources: `who-lqms-2011`

###### Glass microscope slide (`slide`)

Actual microscopy slide only; coverslip, stains and embedding media separately added.

- Selected flow: Glass microscope slide
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_slide`
- Sources: `who-lqms-2011`

###### Automated clinical-chemistry analyzer service (`analyzer`)

Only actual device route; other analytical technologies/instruments have separate atomic identities.

- Selected flow: Automated clinical-chemistry analyzer service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_analyzer`
- Sources: `ghg-product-2011`

###### Optical laboratory microscope service (`microscope`)

Only actual device route; other analytical technologies/instruments have separate atomic identities.

- Selected flow: Optical laboratory microscope service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_microscope`
- Sources: `ghg-product-2011`

### Process: Transport and cold chain (`cold_chain`)

#### Inputs

##### Product flows

###### Laboratory specimen refrigerator service (`refrigerator`)

Only actual device route; other analytical technologies/instruments have separate atomic identities.

- Selected flow: Laboratory specimen refrigerator service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerator`
- Sources: `ghg-product-2011`

###### Refrigerated specimen road-transport service (`courier`)

Actual temperature-controlled road legs only; ambient/air/other modes are separate actual routes.

- Selected flow: Refrigerated specimen road-transport service
- Flow property / unit: Mass-distance / t*km
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_courier`
- Sources: `who-lqms-2011`

### Process: Reporting and data (`reporting`)

#### Inputs

##### Product flows

###### Laboratory data-storage service (`data_storage`)

Actual hosted storage/retention only, not all computation/reporting services in one inferred bundle.

- Selected flow: Laboratory data-storage service
- Flow property / unit: Storage-time / GB*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_data_storage`
- Sources: `who-lqms-2011`

#### Outputs

##### Product flows

###### Qualified human medical-laboratory testing service unit (`reference_service`)

One defined assay or fixed panel F with specified human matrix, method, preparation and authorized report scope. Raw completed output N_F becomes N_F/N_F=1 Item(s).

- Selected flow: Qualified human medical-laboratory testing service unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reference_service`
- Sources: `unsd-cpc3-2025`

### Process: Specimen and chemical fates (`waste`)

#### Outputs

##### Waste flows

###### Infectious waste polypropylene pipette tip (`tip_waste`)

Only actual classified infectious tips; chemical/noninfectious routes separate.

- Selected flow: Infectious waste polypropylene pipette tip
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_tip_waste`
- Sources: `who-waste-2024`

###### Spent ethanol aqueous reagent (`ethanol_waste`)

Actual waste solution route/composition only; ethanol evaporation is not inferred from purchase/waste difference.

- Selected flow: Spent ethanol aqueous reagent
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ethanol_waste`
- Sources: `who-waste-2024`

###### Spent neutral-buffered formalin solution (`formalin_waste`)

Actual chemical waste solution, separate from fixed tissue, container and any independently evidenced emission.

- Selected flow: Spent neutral-buffered formalin solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_formalin_waste`
- Sources: `who-waste-2024`

###### Residual human whole-blood specimen (`blood_residue`)

Actual whole-blood residue only; other serum/plasma/tissue/swab/culture matrices each require separate physical identities.

- Selected flow: Residual human whole-blood specimen
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_blood_residue`
- Sources: `who-waste-2024`

###### Used PET blood-collection tube (`tube_waste`)

Actual retired PET body; cap/additive and blood residue separate composition/identities rather than a generic clinical waste stream.

- Selected flow: Used PET blood-collection tube
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_tube_waste`
- Sources: `who-waste-2024`

###### Laboratory washing wastewater (`wastewater`)

Actual drain stream only; chemically/biohazardous collected liquids are not silently relabelled sewer water.

- Selected flow: Laboratory washing wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantities are not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_wastewater`
- Sources: `who-waste-2024`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_batch | all inventory rows | Prefer patient/run/item direct attribution, then physically assign shared QC/calibration/batch/facility support once. Match batch/support interval and all beneficiaries, including failures, standby and corrective work; preserve cumulative support and asset history. A count fraction alone cannot establish equal load across different analyses. | `who-lqms-2011`; `ghg-product-2011` |
| alloc_supplier | all inventory rows | Use actual supplier modules OR split resources for the same stage; never both. Referral labs, collection providers, report versions and panel constituents share a stage/function map to prevent double outputs. Economic fallback requires justification and sensitivity. No credits for an abnormal/normal diagnosis, skipped quality control, fewer repeats or shorter turnaround without matched analytical function/quality and full boundary evidence. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lab_power | support | lab_power | Measured native quantity and stage ledger | AC meter start/end kWh; device/support/standby components; direct-F or all-user pool; d/H; voltage/mix; charging boundary; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Calibrated AC meter and run logs; calc_power; DC measurements require evidenced charging bridge | MJ | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_purchased_water | support | purchased_water | Measured native quantity and stage ledger | external received/stock/returns kg or m3/rho; purity; delivered boundary; onsite-versus-external origin; actual preparation/rinse use; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock; measure actual external consumption. Onsite production requires separate feed-water/power/filter/reject rows with measured balance, not this same external background | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_disinfectant | support | disinfectant | Measured native quantity and stage ledger | product concentration; stock; receipts/returns/transfers; solution V/rho; use/discard; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Stock and finished-formulation mass balance; calc_stock, not active chlorine mass | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_ethanol | analysis | ethanol | Measured native quantity and stage ledger | lot; concentration convention; stock; opened/used/discard V; rho; batch/aliquot links; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock/calc_batch; finished solution distinct from pure ethanol | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_glucose_reagent | analysis | glucose_reagent | Measured native quantity and stage ledger | formulation/lot; stock; actual patient/QC/calibration/blank/setup volumes; discarded/dead volume; rho; instrument/run; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Lot stock and instrument dispenses; calc_stock/calc_batch; no fixed reagent per report | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_glucose_calibrator | analysis | glucose_calibrator | Measured native quantity and stage ledger | reference lot; concentration/uncertainty; opened/used/discard volumes; rho; calibration validity interval; benefited runs; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock/calc_batch; trace shared calibration support across all benefited cohorts without reusing its whole burden each period | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_serum_control | analysis | serum_control | Measured native quantity and stage ledger | dry product mass; lot; reconstitution water; aliquots; use/expiry/discard; control run and support cohort keys; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock/calc_batch; dry product, reconstitution water and retained liquid are separate; no assumed controls per batch | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_agar | analysis | agar | Measured native quantity and stage ledger | formulation; dry-versus-ready medium basis; stock; prepared plates; used/QC/discard mass; sterilization stages; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock/calc_batch; purchased ready medium versus separate dry components/water/preparation is exclusive | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_formalin | analysis | formalin | Measured native quantity and stage ledger | formulation; formaldehyde fraction/convention; stock; used/discarded solution V/rho; tissue/run links; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock; actual solution mass not pure formaldehyde; spent solution and tissue separate | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_pipette_tip | analysis | pipette_tip | Measured native quantity and stage ledger | used count; dry PP mass/tip; stock/returns; QC/calibration/repeat/patient run labels; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Measured unit mass and stock/count reconciliation; calc_stock/calc_batch | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_microtube | analysis | microtube | Measured native quantity and stage ledger | new used count; dry tube mass; stock/returns; specimen/aliquot/run link; reuse status; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock; actual new consumption, not one per report assumed | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_slide | analysis | slide | Measured native quantity and stage ledger | used/retired slide count; glass mass; stock; reusable versus single-use; preparation/staining link; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock with declared disposable route; reusable slide life uses and cleaning require separate evidenced ledger | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_collection_tube | preanalytical | collection_tube | Measured native quantity and stage ledger | tube specification/lot; counts; stock/returns; collection owner; sample/recollection keys; supplier cap/additive/package scope; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock; finished tube supplied once versus separated components exclusive; no new tube per analyte in the same physical sample | Item(s) | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_glove | support | glove | Measured native quantity and stage ledger | used count; dry unit mass; stock/returns; task/contamination class; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock; actual count and mass, no universal pairs per test | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_analyzer | analysis | analyzer | Measured native quantity and stage ledger | asset; active/assigned idle h; direct-F versus full-user pool; H_life; opening in-use; maintenance/retirement; cumulative ledger; patient/QC/calibration/setup run time; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Use/event and asset-life ledger; calc_device; cold-storage sharing uses actual compartment-volume-time and reserved-capacity responsibility | device*h | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_centrifuge | preanalytical | centrifuge | Measured native quantity and stage ledger | asset; active/assigned idle h; direct-F versus full-user pool; H_life; opening in-use; maintenance/retirement; cumulative ledger; rotor loads; sample batch/aliquot time; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Use/event and asset-life ledger; calc_device; cold-storage sharing uses actual compartment-volume-time and reserved-capacity responsibility | device*h | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_microscope | analysis | microscope | Measured native quantity and stage ledger | asset; active/assigned idle h; direct-F versus full-user pool; H_life; opening in-use; maintenance/retirement; cumulative ledger; slide/field/reading workload and active time; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Use/event and asset-life ledger; calc_device; cold-storage sharing uses actual compartment-volume-time and reserved-capacity responsibility | device*h | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_refrigerator | cold_chain | refrigerator | Measured native quantity and stage ledger | asset; active/assigned idle h; direct-F versus full-user pool; H_life; opening in-use; maintenance/retirement; cumulative ledger; compartment capacity; sample volume*time; retention; temperature log; actual refrigerant ID/charge status; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Use/event and asset-life ledger; calc_device; cold-storage sharing uses actual compartment-volume-time and reserved-capacity responsibility | device*h | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_courier | cold_chain | courier | Measured native quantity and stage ledger | Consignment/specimen-to-legl IDs; per-leg loading/unloading/carriedscope, distance_km_l and gross_carried_mass_kg_l under actual payload convention including specimen/packaging; direct-F mass OR full-load pool and d_l/H_l per leg; nativeunit/R/full-load supplier-service coverage and prior attribution; temperature/time, failed/rejected/referred, return/empty-leg responsibility and actual native service; supplier cooling/packaging coverage; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Use calc_transport per-leg products, then sum; F-consignment payload already attributed gets no secondshare, full-load pool one attribution per leg, retain quantity_state; match actual supplier R/nativeunit/stages then existing supplier_scale/normalization once, not specimen grams asvehiclekm; completecourier versus same ownstages exclusive, no invented empty-leg payload/zero burden | t*km | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_data_storage | reporting | data_storage | Measured native quantity and stage ledger | stored bytes by time; GB/GiB; logical/physical copies; retention; report/assay linkage; supplier R/stages; failures/revisions; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_data; actual bytes*retention, no assumed storage per test; other compute/transmission/device resources individually added | GB*h | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_building | support | building | Measured native quantity and stage ledger | A_all; evidenced life L; W overlap y; direct-F area-time or all-user pool; d/H; reserved/idle; life-stage/history ledger; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_building; native service versus expanded whole-life vector exclusive | m2*year | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_tip_waste | waste | tip_waste | Measured native quantity and stage ledger | tip net kg; container tare; retained sample/reagent; contamination; treatment manifest; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Segregated actual weighing; calc_waste; reconcile retained liquid composition | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_ethanol_waste | waste | ethanol_waste | Measured native quantity and stage ledger | net solution mass; ethanol/water/contaminant composition; storage/transfer; retained-in-solids amount; destination; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_waste; each measured airborne substance requires separate elementary row and evidenced balance | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_formalin_waste | waste | formalin_waste | Measured native quantity and stage ledger | net solution kg; actual concentration/contamination; tissue/solid retention; disposal/return; treatment; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_waste; no double counting formalin retained with tissue | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_blood_residue | waste | blood_residue | Measured native quantity and stage ledger | Specimen/aliquotIDs and cp_specimen same-boundary/W; opening/closing wholeblood stocks; actual boundary-crossing wholebloodwaste netmass, time/contamination/fate; analysis/aliquot as intermediate events only; no duplicate tube-retained blood/separate liquids/other mixtures; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Reconcile actual terminal wholebloodwaste via cp_specimen/calc_specimen/calc_waste, not an extra waste amount from analysedmass orsamplecount; other matrices/reagentmixtures separately identified. Human specimen is the tested subject, not invented manufactured blood-product supply | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_tube_waste | waste | tube_waste | Measured native quantity and stage ledger | retired count; PET-only unit mass; contamination; residual blood/additive; container tare; fate; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_waste; tube body and sample residual not weighed twice | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_wastewater | waste | wastewater | Measured native quantity and stage ledger | supplied/internal task water; measured drain; densities; nonsewer collection; retained liquid; storage delta; treatment; quantity_state; direct-F/all-user mode and d/H; supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_liquid; disposal route and any substance-specific fate model explicit | kg | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | per reference flow | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_reference_service | reporting | reference_service | Measured native quantity and stage ledger | order/specimen/aliquot/assay/panel/report keys; requested versus delivered scope; authorization; patient duplicates; QC linkage; report versions; W | cp_service endpoint deduplication; QC, calibration, technical replicates and invalid/rejected samples are not additional completed patient outputs | Item(s) | Each lot/run/event/meter interval; reconcile W | W=[t0,t1) | Declared human F and provider/system stages | Raw output N_F Item(s); normalized N_F/N_F=1 Item(s) | Identity/unit/state; original run/stock trace; quality; stage overlap; uncertain residuals |
| cp_service | reporting | analytical_endpoint | Authorized service identity ledger | F targets/panel/matrix/method/preparation; patient-order/specimen/aliquot/run/result/report keys; completion/authorization/scope; rejected/partial/invalid/amended statuses; W | Deduplicate clinical laboratory orders and authorized delivery; preserve actual one-to-many mappings and report versions | Item(s) | Each service endpoint | W=[t0,t1) | One homogeneous human F | N_F=count completed authorized patient F services, not every run/value/page | Requested/delivered scope; QC linkage; pseudonymous keys; failed service list |
| cp_batch | analysis | QC_calibration_allocation | Run/support ledger | batch and calibration-support interval; reagent/control lot; patient/QC/calibration/blank/setup/repeat counts and native dispenses/time/slots; pass/fail; corrective work; all beneficiary d/H and cumulative shares | Reconcile machine logs, control release and stock; link every support run once across beneficiary cohorts/periods | native kg/MJ/h/slot, distinct | Each run/support event | actual batch/support interval | All human F cohorts and other actual beneficiaries | Producer support quantities precede native_state/calc_batch then one N_F normalization | Positive driver denominator; QC outcomes; shares/history and failure trace |
| cp_specimen | preanalytical | matrix_and_fate | Specimen/aliquot custody ledger | Fixed physical boundary and W; matrix/mixture, parent-child specimenIDs; physical openingM_open and closingM_close stocks including pre-W retained, analysed-but-retained and in-process material; externalreceiptsM_external_in, actual reagentadditionsM_reagents_added/lots; disjoint actual externaltransfersM_external_out, solidwasteM_solid_waste, separate liquidwasteM_liquid_waste, other evidenced physicaloutflowsM_verified_other_out; analysis/aliquot/internal-transfer events and parent-child mass links as intermediate trace only; retained-in-solid liquid versus separate liquidwaste deduplication; dates/temperature/measured mass or matchedcompositiondensity; rejection/recall, final fateowner, residual/uncertainty | Use calc_specimen same-boundary/W opening-to-closing terminal ledger; weigh or convert each stream with its own state/composition density, not additivevolume; analysis, aliquoting and internal transfers create neither new incoming patient specimens nor terminal sinks; retain custody across W through actual final responsibility | kg | Each transfer/aliquot/disposal event | complete actual custody including W boundaries | Declared human matrices and lab/referral stages | Physical specimen ledger separate from N_F service count | Opening/closing and actual external-fate mass conservation; no intermediate-state extra sink; disjoint solid/liquid components; evidenced other physical outflows/transformation massaccount; specimen identity/cross-W responsibility; unresolved residual staysgap |

### Calculation Rules

These are PCR-authored foreground operational methods pending scientific review. The WHO handbook supports specimen, inventory and QC/reporting context; GHG guidance supplies general functional-unit/boundary/allocation principles. Sources do not prescribe these LCA equations, a particular assay recipe or any industry resource range. All inputs are finite; native amounts/time are nonnegative; densities, unit mass, life and driver/supplier denominators are positive with matched F/matrix/formulation/site/system/period. A negative/unexplained balance or missing applicable route is a review gap, not zero. Physical sample custody is distinct from the economic supply inventory.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| native_state | all inventory rows | Declare pool_unallocated (raw all-user native pool), cohort_attributed (already F), or per_F (already normalized). For disjoint native quantities only X_attr=X_direct_F+(d/H)*X_shared_all, H>0; all-user shares sum to 1. Direct-F or previously attributed outputs are not multiplied by another share; remaining shared pool=0. per_F retains prior attribution/normalization proof and is not divided by N_F again. Use measured causal drivers specific to reagent/run/equipment/load/stage, including standby and failed workload, not one unqualified test count across unlike methods. | all quantity protocols; cp_service | X_attr | `ghg-product-2011`; `who-lqms-2011` |
| calc_power | lab_power | E=(meter_end_kWh-meter_start_kWh)*3.6 MJ/kWh with reset/import/export reconciled; direct-F or disjoint shared pool assigned once. Include attributable preparation, instrument/QC/repeat runs, refrigerator, ventilation and IT standby. Battery/DC data require actual charging/loss bridge to AC. Do not add energy already inside supplier modules. | cp_lab_power | E_attr MJ | `ghg-product-2011`; `who-lqms-2011` |
| calc_stock | purchased_water, disinfectant, ethanol, glucose_reagent, glucose_calibrator, serum_control, agar, formalin, pipette_tip, microtube, slide, collection_tube, glove | Per exact formulation/material/lot, Q_cons=opening_unused+external_receipts-closing_unused-unused_returns-external_transfers. Reconcile Q_cons with patient use+QC/calibration/blank/setup use+attributable expired/discarded material+evidenced loss. Purchases remaining unused are not consumption. Convert count/length by measured positive unit mass, or m_solution=V_mL/1000*rho_kg_per_L, rho>0; native tube counts remain Item(s). Concentration records retain mass/volume convention; active analyte/solvent mass is not automatically finished formulation mass. Dry control/medium versus ready/reconstituted mixture representations are exclusive for supplier-covered ingredients/water/preparation. Consumable input includes discarded material manufacture once; waste adds treatment, not another manufacture. Reusable glassware requires actual life/use/cleaning ledger, not one new item per test. | each stock/formulation protocol | native consumed kg OR native Item(s) | `ghg-product-2011`; `who-lqms-2011` |
| calc_batch | glucose_reagent, glucose_calibrator, serum_control, agar, ethanol, pipette_tip | Trace direct patient aliquot use/retests to their originating intended F case, regardless of final success; technical repeat does not create another reference output. Shared QC/calibration/blank/setup/failed-shared-run burden in batch/support interval b is X_shared_ib. Assign a_iFb=d_iFb/sum_g d_igb with positive all-beneficiary denominator and evidenced physical assay-time/dispensed-volume/slot-load driver; X_iF=sum_b(X_direct_iFb+a_iFb*X_shared_ib). Include all beneficiary patient/assay cohorts and their failed attempts, not only successful reports. Calibration/control support valid across future batches/windows keeps one support ledger with cumulative shares<=1 and closure to 1; do not charge its whole burden independently to each batch/year. Unknown beneficiaries/driver remain a gap. Once X_iF is cohort_attributed, do not reapply native_state share. | cp_batch; assay-specific consumable/run records | X_iF native cohort amount | `ghg-product-2011`; `who-lqms-2011` |
| calc_device | analyzer, centrifuge, microscope, refrigerator | All-user route Q_device=(h_active_all+h_idle_all)*(d/H), H>0; direct-F route Q_device=h_active_F+h_idle_F with no additional share; mixed time pools are disjoint and assigned once. Refrigerators use actual compartment-volume*time/temperature/reserved-capacity drivers to allocate full-device hours; specimen residence time alone is not full-device time. Opening in-use assets contribute shares. Alternative expansion B_attr=B_life*Q_device/H_life with evidenced H_life>0 and identical driver/idle convention. Native service q/R and expanded lifecycle are exclusive; cumulative all-user/all-period sum(Q_device/H_life)<=1 and full-life closure=1 including assigned idle/early retirement. Preserve old shares and uncertain-life scenarios; reassess remaining shares on revisions, no invented default life. | each device protocol; cp_batch | Q_device device*h OR B_attr | `ghg-product-2011`; `who-lqms-2011` |
| calc_building | building | Pool Q_area=A_all*y_W*(d/H), H>0; direct-F Q_area=sum A_F*y_F without another share. With full-asset A_all>0 and evidenced life L>0, native Q_area service OR B_attr=B_life*Q_area/(A_all*L), not both or another life division. Cumulative all-user/all-period shares<=1 with closure at 1, idle/safety-capacity/early-retirement responsibilities and preserved revision ledger. Actual biosafety/ventilation requirements are recorded; no universal m2 per test. | cp_building | Q_area m2*year OR B_attr | `ghg-product-2011`; `who-lqms-2011` |
| calc_transport | courier | For a matched mass-distance supplier reference, q_tkm=sum_l[(gross_carried_mass_kg_l/1000)*distance_km_l],each leg mass in kg and distance in km from its actual carried consignments/packaging and payload convention. Update loads after loading/unloading; never sum masses first then multiply a chosen leg distance. Full-load-pool route: q_l_all=(m_l_all/1000)*distance_km_l then one actual causal load/route responsibility s_l=d_l/H_l, H_l>0,to q_l_F. Direct-F-consignment route:q_l_F=(m_l_F/1000)*distance_km_l, without another s_l; mixed routes have disjoint direct/shared pools, q_attr=sum_l q_l_F, retain quantity_state and no second allocation under native_state. Supplier full-load reference R is its actual positive native reference matched in function/unit/quality/capacity/stages, not a second payload-allocation fraction; existing supplier_scale uses q_attr/R and N_F once, alreadyper_F no further normalization. Include attributable failed/rejected/referred samples, returns and declared empty-leg responsibility; empty legs have zero physical payload tonne-kilometres but not zero burden, covered supplier return/empty stages or separately matched native trip/vehicle resources must carry it, never invent payload. IfR isparcel/trip/vehiclekm rather thant*km, use actual evidenced native quantity/bridge, not service equivalence inferred from specimen mass. Complete courier/coldchain versus same own vehicle/fuel/cooling/capital split stages exclusive. Record temperature/time deviations, packaging and specimen versus payloadmass separately; no default payload/occupancy/distance/coldfactor. | cp_courier; cp_specimen | q_attr t*km or evidenced matching native unit | `ghg-product-2011`; `who-lqms-2011` |
| calc_data | data_storage | q_GBh = sum_interval[(bytes_stored_interval / 10^9) × elapsed_hours_interval]; GiB uses actual byte conversion and elapsed calendar intervals. Logical/physical copies and supplier replication/retention conventions must match native R; no assumed copies, bytes per result or retention. Map sample/run/QC/report versions and failures once; data-storage q/R does not cover undeclared compute/transmission/device stages. Result is attributed once; already per_F storage is not divided again. | cp_data_storage | q_attr GB*h | `ghg-product-2011`; `who-lqms-2011` |
| calc_specimen | blood_residue | For one fixed physical boundary and W, track same-scope matrix/mixture masskg for each specimen/aliquot: M_open+M_external_in+M_reagents_added=M_close+M_external_out+M_solid_waste+M_liquid_waste+M_verified_other_out. Opening/closing include unprocessed, analysed-but-retained and in-process physical stocks; pre-W retention entersM_open, post-W retained material isM_close and next-windowM_open, not also current disposal. The RHS comprises closing in-boundary stock M_close plus mutually exclusive actual boundary-crossing terminal outflows; analysis, aliquoting and internal transfers are intermediate states/events, not additional sinks or new patient specimens; internal flows cancel. Add actual reagentmass once, with reagent background separate from this physical ledger. Assign retained-in-solid liquid versus separate liquidwaste once; container polymer mass is outside specimen/reagent balance unless the physical boundary explicitly includes its matching input; document selected specimen/mixture component basis. Evidencedloss/transformation entersM_verified_other_out only as verified actual material outflow; mere analysis/internalchemicalconversion does not destroy mass. Record species, outlet, conditions, evidence; unknown residual is not default release/sink, never negativeclipping orzero. Residual wholebloodwaste is the measured exact wholeblood stream, not inferred from analysedmass/submittedcount; other matrices/reagentmixtures are separately identified actual atomic rows. Patient specimen is the tested subject, not invented manufactured blood-product supply; collection materials/transport/actual treatment retain burdens. Retain temperature/time, rejection/recall, cross-W custody and final disposal owner; this physical ledger never changesF/N_F or turns aliquots/QC into extra services. | cp_specimen; cp_blood_residue; relevant reagent/waste logs | actual matrix/mixture balance and residual kg | `ghg-product-2011`; `who-lqms-2011` |
| calc_waste | tip_waste, ethanol_waste, formalin_waste, blood_residue, tube_waste | Waste_i=gross_i-container_tare_i-nonselected_components_i, or verified count*unit mass with contamination/moisture/composition matched to treatment. Retained sample/reagent liquid is assigned once between solid and liquid streams; do not count tube PET and blood residue twice. Chemical/infectious/ordinary routes are actual, not inferred by a blanket factor. Physical current retirement differs from cohort lifecycle disposal for reusable assets/containers; complete supplier lifecycle disposal and split disposal cannot both be added. Each additional matrix/polymer/chemical/sharp has its own atomic stream and protocol. | each exact waste protocol; cp_specimen | specific waste kg | `ghg-product-2011`; `who-lqms-2011` |
| calc_liquid | wastewater | Measured drain kg or sum actual input liquid masses minus separately collected waste, retained-in-solids liquid, transfers, storage change and evidenced loss. Use each volume*matched density at its own state/composition; do not assume different solutions have additive volumes or rho=water. Include actual specimen-origin fluid in the physical ledger, not purchased water. Negative/unexplained balances remain gaps. Substance-specific air/water elementary emissions need independent quantity/fate/compartment evidence and separate rows; waste treatment background must not be duplicated. | cp_wastewater; cp_specimen; liquid/chemical protocols | drain kg | `ghg-product-2011`; `who-lqms-2011` |
| supplier_scale | all inventory rows | Record finite positive supplier native R and unit U, exact function/matrix/formulation, quality/capacity and covered stages. Quantity must match semantics and dimension; cross-dimension conversion requires actual evidence. Raw cohort route: B_cohort=B_R*(X_attr/R), then B_perF=B_cohort/N_F once. Already per_F route: B_perF=B_R*(x_perF/R) with no further N_F division. The routes are exclusive for the same stage; do not assume R=1 or interchange assay/report/kit, kg, instrument-hour, parcel or data unit. Native service scaling and expanded lifecycle representation are alternative, not additive; remove overlaps before scaling. | each actual supplier protocol; quantity_state; N_F | B_perF | `ghg-product-2011`; `who-lqms-2011` |
| normalize_service | all inventory rows | N_F>0 is the deduplicated count of completed authorized patient F services with requested assay/panel scope delivered. Rejected/invalid/cancelled samples, technical replicates, QC/calibration/blank runs and report copies/amendments do not create extra completed F units; their attributable resources remain. For each nonreference raw cohort X_attr, amount_per_F=X_attr/N_F once; already per_F is not divided again. Raw reference output=N_F Item(s), normalized=N_F/N_F=1 Item(s); never literal 1/N_F. Specimen, aliquot, analytical run, analyte result, fixed panel and report are different counts; any conversion uses explicit actual one-to-many mapping and complete delivered panel definition, not a generic ratio. | cp_service; cp_batch; all quantity protocols | native quantities per one qualified F | `ghg-product-2011`; `who-lqms-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | reference_service | Preserve exact F, matrix, preparation, technology, requested/report scope, analytical quality and turnaround. No clinical equivalence from same count or similar assay title. Record specimen rejection, invalid results, repeat/QC/calibration burden and failed batches rather than excluding resource use. Protect patient privacy with traceable deidentified keys. | `who-lqms-2011` |
| dq_trace | all inventory rows | Representative actual sampling across workload/season/batch conditions; disclose short windows, missing meters/identities/stages, life/driver assumptions and uncertainty. No universal reagent volume, controls per run, cold-chain temperature/time, capacity, batch size or device life is assumed. | `ghg-product-2011`; `who-lqms-2011` |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_service | reference_service | Require human F and positive N_F, complete target/panel/matrix/method/report qualifiers, actual technical authorization and count mapping; incomplete panels, invalid samples and QC are not additional completed patient tests. | `unsd-cpc3-2025`; `who-lqms-2011` |
| validate_quantities | all inventory rows | Audit native quantity state, stock/formulation/density, batch/support allocation, cold/transport payload, sample fate and asset cumulative ledgers. Same-stage supplier q/R and single N_F normalization must be explicit and nonduplicative. Any unknown applicable route or unexplained/negative balance remains a study blocker; never clip or label not_applicable. For specimens verify same-boundary/W opening+externalin+reagents=closing+disjoint externalout/solidwaste/liquidwaste/evidenced other materialout; analysis/aliquot/internal transfer not extra sinks, retained liquid not duplicated, unknown transformation/loss remainsgap. For transport verify eachlegmass timesits owndistance then sum, loading/unloading, direct F versus full-load attribution once, R as supplier scaling not second allocation, and empty-leg responsibility retained despite zero payload; preserve soleN_F normalization. | `ghg-product-2011` |
| validate_identity | all inventory rows | Verify every atomic flow/type/official localized name and property/unit chain before UUID-bound handoff. Reference product and unverified rows remain manifest-tracked, never replaced by count/time properties. Machine pass is not complete identities, scientific approval, assay validity or clinical efficacy. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional homogeneous human medical-laboratory service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched F laboratory models after study/identity review |
| excluded_use | Clinical diagnosis/prescribing; veterinary substitution; universal per-sample/panel/result factors; quality-unmatched platform rankings |
| required_metadata | All reference qualifiers; F/N_F/W; count maps; actual QC/failure support; supplier R/native state/stages; stock/cold/asset/sample-fate ledgers |
| required_quality_disclosure | Missing identities/resources/stages; rejected/invalid and repeated workloads; analytical comparability; scenarios/uncertainty; privacy/representativeness |
| update_trigger | Assay/panel/matrix/method/preparation, QC policy, supplier/formulation, device life, cold chain, retention or disposal route changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF 508, adjacent 507–510. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Human medical laboratory category and explicit pet/livestock exclusions |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), PDF 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service reference, boundary and physical allocation only; laboratory equations and capital/data/travel choices are authored extensions |
| who-waste-2024 | official_guidance | WHO Health-care waste, 24 October 2024, Types of waste/Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Specific infectious/chemical and other actual waste fates; no universal hospital/laboratory waste intensity imported |
| who-lqms-2011 | handbook | WHO Laboratory quality management system: handbook, 2011 Version 1.1, chapter 4 inventory, 5 sample management, 6–8 QC; original PDF 49–76, 89–102. https://www.who.int/publications/i/item/9789241548274 | Original inventory/sample collection/rejection/retention/transport/disposal and QC/repeat/reporting context. Concrete reagent/material examples are conditional actual-route candidates, not WHO assay recipes. This historical handbook does not establish current accreditation or reproduce a current ISO standard. |
