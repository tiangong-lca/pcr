---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-chemical-sciences
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Laboratory research on surface photo-oxidation of low-density polyethylene

## 1. Scope and Applicability

This PCR covers a commissioned or grant-scoped laboratory research service investigating an unresolved relationship between controlled light weathering and surface chemical change in known low-density polyethylene (LDPE) film. The service uses infrared spectroscopy to interpret a documented surface-oxidation endpoint, such as changes in carbonyl-associated absorbance, against documented controls. Identify the recipient, agreed research scope, original question, novelty, uncertainty, planned investigation and transferable evidence package (oecd-frascati-2015). A documented null or inconclusive result can satisfy the agreed delivery criteria.

The WEATHER-MIC Joint Call and consortium final report document funded laboratory investigation of weathering, including LDPE surface oxidation characterized by infrared spectroscopy (weather-mic-joint-call; weather-mic-final-report-2019). Zvekic et al. independently studied photochemical changes in LDPE and other polymers using time-resolved infrared spectra (zvekic-ldpe-infrared-2022). Martínez-Romo et al. specifically examined photo-oxidation of LDPE film using infrared indices (martinez-ldpe-film-2015). This PCR covers the LDPE solid-surface chemistry task. Use the modelled project's own activity and acceptance records to determine quantities and delivery.

CPC 3.0 distinguishes R&D by subject matter. The focus on polymer surface chemistry supports a narrower mapping to 81112 across eligible research stages (unsd-cpc3-2025; unsd-cpc3-rd-2026). Exclude routine composition or purity testing and conformity work (8344), earth and environmental sciences as the main research objective (81114), chemical process development or scale-up (81122), materials engineering for product performance (81126), independently delivered interdisciplinary R&D (81300), field fate or ecotoxicology research, commercial manufacture, own-account R&D originals intended for sale (81400) and licensing (73330). Applicability depends on the question and agreed deliverable.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-chemical-sciences |
| classification_refs | CPC 3.0 81112; narrower |
| covered_products | Specified laboratory research service on the surface photo-oxidation of known LDPE film |
| excluded_products | Routine assay or certification; field fate or ecotoxicology; process scale-up; materials engineering; commercial manufacture; R&D originals for sale; licensing |
| representative_product | One accepted LDPE surface photo-oxidation research service package |
| production_route | Research planning, specimen preparation, controlled laboratory weathering, spectroscopy, interpretation and first accepted handoff |
| market_state | One complete package accepted by the commissioner or designated grant deliverable recipient under the agreed scope |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Investigate one documented LDPE surface photo-oxidation question and deliver the agreed research package |
| How much | One complete accepted research service package |
| How well | Agreed question and scope; sample and control traceability; spectra and interpretation; uncertainty and limitations; recorded acceptance |
| How long or cycle | Attributable research from the documented project start through first accepted handoff, including repeats before acceptance |
| reference_flow_link | research_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted LDPE surface photo-oxidation research service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | project and recipient; commissioned or grant work scope; chemistry question and knowledge gap; LDPE grade, film form, additive disclosure and sample origin; weathering and control scope; surface-oxidation endpoint; spectroscopy and interpretation scope; replicates, invalid runs and repeats; report and data version; acceptance evidence and date; period and sites; owned and outsourced interfaces; allocation and inventory limits |

Record all qualifiers with the foreground dataset. Count the versioned report, indexed data and spectra, interpretation and uncertainty disclosure together. Individual measurements, papers, files, time, grant value and sample mass do not provide the reference count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | research_service | Number of items | item | Use cp_acceptance to count one accepted package. Count interim versions and pre-acceptance corrections in the same package. |
| same_reference | all inventory rows | Declared service package count | item | Aggregate quantities per reference flow. Retain each exchange numerator in its declared unit. |
| meter_unit | electricity rows | Energy | MJ | Preserve meter readings in kWh and convert once to MJ for the same supply interface using 1 kWh = 3.6 MJ. Retain meter and time identifiers. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented work scope and identified recipient at the start of attributable research on known LDPE film; record prior knowledge and pre-existing samples |
| starting_condition_role | Foreground laboratory research service with linked upstream supplies and treatment |
| product_classification_scope | Laboratory surface photo-oxidation chemistry investigation within CPC 3.0 81112 |
| recursive_input_rule | Use the bounded supplier inventory for a separately procured service. Direct expansion replaces the purchased service inventory with its disaggregated production inventory. |
| upstream_dataset_requirement | Match specimen form and grade, site and electricity interface, utility and consumable quality, equipment and supplier scope, freight route, and treatment destination |
| disclosure | Declare actual controls and repeats, sites and time cutoff, retained samples, supplier boundaries, exclusions and unexplained residuals. Identify missing upstream and treatment links. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| study_route | all processes | Include planning, preparation, controlled weathering and controls, spectroscopy, interpretation, quality review and first accepted handoff. Include attributable calibration, background measurements, invalid or cancelled runs, and repeats before acceptance. Link each run to its sample or control and project. | weather-mic-final-report-2019; zvekic-ldpe-infrared-2022; oecd-frascati-2015 |
| supply_route | foreground and suppliers | Link upstream materials and utility supply, relevant equipment and facilities, actual freight, and documented waste treatment for a cradle-to-delivery result. Match each actual carrier, grade and supply interface. End service delivery at first acceptance. Later customer use, publication activity and licensing fall outside that cutoff. | eu-pef-2021; unsd-cpc3-2025 |
| waste_route | retained specimens and waste | Reconcile prepared, split, consumed, transferred, retained and discarded LDPE. Record separate quantities and treatment for each stream and link treated waste through the technosphere. Add each direct elementary release only when its substance, compartment and quantity are supported at the release point. Spectral changes alone do not quantify releases. | eu-pef-2021; weather-mic-final-report-2019 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| preparation | Research planning and specimen preparation | required | All services; define scope and trace LDPE specimens | foreground research | per reference flow |
| exposure | Controlled weathering and controls | required | Actual study campaign, with internal or provider interfaces | foreground research | per reference flow |
| spectroscopy | Spectroscopy and measurement review | required | Actual laboratory measurements; distinguish internal and procured work | foreground research | per reference flow |
| delivery | Interpretation and accepted handoff | required | One completed package, including attributable computation and review | foreground research | per reference flow |
| closeout | Material reconciliation and waste handling | required | All services; document actual disposal and retention | foreground research | per reference flow |

### Process: Research planning and specimen preparation (`preparation`)

#### Inputs

##### Product flows

###### Unweathered low-density polyethylene film (`ldpe_film`)

Issued film becomes study specimens or controls. Match the actual film grade, supplier and batch and reconcile net stock withdrawal.

- Selected flow: Unweathered low-density polyethylene film
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measure attributable net film withdrawal using cp_material.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_material`
- Sources: weather-mic-final-report-2019; martinez-ldpe-film-2015

###### Laboratory alternating-current electricity (`preparation_power`)

Include attributable planning, specimen preparation and shared support loads at the declared interface.

- Selected flow: Laboratory alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use the reconciled meter and phase log through cp_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: eu-pef-2021

###### Deionized water for specimen-contact tool rinsing (`rinse_water`)

Include if this specific supplied grade is used. Identify separately any upstream feed water already included in on-site water preparation.

- Selected flow: Deionized water for specimen-contact tool rinsing
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record issued mass or convert measured volume using documented density and conditions using cp_material.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_material`
- Sources: eu-pef-2021

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Controlled weathering and controls (`exposure`)

#### Inputs

##### Product flows

###### Laboratory alternating-current electricity (`weathering_power`)

Include chamber and attributable environmental control loads. Reconcile shared or concurrent runs using a metered batch and a justified loading share.

- Selected flow: Laboratory alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Measure attributable operating, startup and standby intervals using cp_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: eu-pef-2021; weather-mic-final-report-2019

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Spectroscopy and measurement review (`spectroscopy`)

#### Inputs

##### Product flows

###### Laboratory alternating-current electricity (`spectroscopy_power`)

Include internal instrument and directly related workstation loads, including backgrounds, checks, unusable scans and repeats.

- Selected flow: Laboratory alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Measure and reconcile instrument session electricity using cp_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: zvekic-ldpe-infrared-2022; eu-pef-2021

###### Purchased ATR-FTIR measurement service for LDPE specimens (`external_atr_measurement`)

Use for a provider-delivered measurement package only when procured. Identify the actual delivery and included provider resources.

- Selected flow: Purchased ATR-FTIR measurement service for LDPE specimens
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count accepted scoped provider measurement packages using cp_supplier.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplier`
- Sources: zvekic-ldpe-infrared-2022; eu-pef-2021

###### Cellulose laboratory instrument wipe (`cellulose_wipe`)

Include only this wipe material if actually consumed in instrument care. Record distinct consumables separately.

- Selected flow: Cellulose laboratory instrument wipe
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record attributable net dry issued mass using cp_material.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_material`
- Sources: eu-pef-2021

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Interpretation and accepted handoff (`delivery`)

#### Inputs

##### Product flows

###### Laboratory alternating-current electricity (`delivery_power`)

Include electricity attributable to interpretation, review, packaging of data and first handoff; partition any shared instrument workstation interval once.

- Selected flow: Laboratory alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use attributable workstation and support meter records through cp_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: eu-pef-2021

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted LDPE surface photo-oxidation research service package (`research_service`)

This product flow comprises the agreed version of the report and evidence set accepted by the named recipient.

- Selected flow: Accepted LDPE surface photo-oxidation research service package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: oecd-frascati-2015; unsd-cpc3-2025

##### Waste flows

##### Elementary flows

### Process: Material reconciliation and waste handling (`closeout`)

#### Inputs

##### Product flows

###### Laboratory alternating-current electricity (`closeout_power`)

Account for electricity used for attributable specimen and waste handling at closeout when it occurs. Distinguish earlier operating intervals already assigned to the study and energy included by the waste receiver.

- Selected flow: Laboratory alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Record attributable closeout load using cp_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy`
- Sources: eu-pef-2021

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded LDPE film specimens (`discarded_ldpe`)

Record the actual segregated specimen waste; reconcile unexposed and exposed material against tested, retained and discarded specimens.

- Selected flow: Discarded LDPE film specimens
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use net dispatch mass and documented treatment using cp_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: weather-mic-final-report-2019; eu-pef-2021

###### Spent cellulose instrument wipes (`discarded_wipes`)

Include when the wipe stream leaves for treatment. Identify the contamination state and receiving waste classification.

- Selected flow: Spent cellulose instrument wipes
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use attributable net as-discarded mass and treatment evidence through cp_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: eu-pef-2021

###### Collected aqueous tool-rinse wastewater containing LDPE residue (`collected_rinse_wastewater`)

Applies only to this actually collected stream when sent for treatment. Record an actual sewer connection or another liquid waste route according to evidence.

- Selected flow: Collected aqueous tool-rinse wastewater containing LDPE residue
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record net transferred mass, or convert measured volume at documented density and conditions using cp_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: eu-pef-2021

##### Elementary flows

For the actual route, add one separately identified row per additional sourced flow or waste, with its own protocol and basis. Screen project freight, packaging, cleaning materials, instrument replacement parts, ventilation and other facility loads where applicable. Record whether each item occurred, the measured quantity or a documented zero, and any missing record. Use actual routes and measured or documented quantities. Flag missing inventory records as gaps.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_and_shared | project and shared equipment | Subdivide by project or batch using observed meter and material records first. Allocate inseparable shared resources by a measured causal driver such as the integrated load of an instrument session, or occupied capacity and duration for simultaneous exposure only when tests justify the relationship. Reconcile assigned and residual amounts to the meter or material total. For relevant capital equipment use documented service life and project use with sensitivity for shared assets. | eu-pef-2021 |
| research_iterations | rejected trials, controls and acceptance | Attribute repeat work, controls, invalid measurements and correction work that serve the accepted study, including work that produced no usable data. Keep an independently abandoned study with no accepted output in a separately disclosed inventory and distinguish its resources from those of the accepted service. | oecd-frascati-2015; weather-mic-final-report-2019 |
| additional_deliverables | mixed scopes and retained material | Assign directly traceable inputs to their own deliverable first. Independently accepted work requires a separate declared output and physically justified attribution. If attribution cannot be justified, disclose the indivisible joint inventory as incomplete for this stand-alone service. Reserve no separate output share for the indexed spectra and report within the package. Record retained samples as stock and actual waste treatment without automatic recycling credits. | eu-pef-2021; oecd-frascati-2015 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | delivery | reference output | acceptance_record | agreement or award; project; question; recipient; document and dataset version; acceptance criteria; sign-off date; limitations | Match the agreed scope to the versioned report and evidence set. Confirm first acceptance in a signed completion or recipient acknowledgement record. | item | At first acceptance | Complete declared work period | Commissioning or grant recipient and project sites | per reference flow | Agreed deliverables, version inventory and signed or equivalent acceptance evidence |
| cp_energy | preparation; exposure; spectroscopy; delivery; closeout | dedicated or shared electricity | meter_record | site; supply interface and voltage; meter and equipment IDs; interval; kWh; operating state; run, phase and project; allocation share; uncertainty | Read a calibrated plug meter or submeter over each interval. Reconcile to campaign logs, controlled run schedules and the parent meter. For shared loads document the measured causal driver and unresolved residual. | kWh | Each recorded interval and run | From actual project start through acceptance and attributable closeout | All actual controlled sites and owned supply interfaces | per reference flow | Calibration, timestamp coverage and reconciliation against the meter total |
| cp_material | preparation; spectroscopy | individual issued material | weighing_record | material and grade; batch; input origin; sample or use ID; net weight or volume and density; opening and closing stock; receipt and return | Weigh issued material net of its container or use verified transfer records. Reconcile supplier and customer-supplied material, controls, repeats, specimen transfers and remaining stock. | kg | Each lot, issue and return | Entire study including failed work | Actual laboratory or material supplier site | per reference flow | Calibrated balance or verified documented quantity, supplier evidence and stock ledger |
| cp_supplier | spectroscopy | procured ATR-FTIR measurement service | delivery_record | provider; deliverable and version; sample and run identifiers; scope; acceptance; provider data; included supplies and wastes | Inspect the accepted provider measurement package and its attributable inventory. Identify which utilities, freight, material and treatment it already includes. | item | Each scoped delivery | Actual provider work dates | Actual provider facility and service interface | per reference flow | Provider records, acceptance and inventory scope reconciliation |
| cp_waste | closeout | individual waste transfer | receiver_record | stream; material or contamination state; date; weights and tare or volume and measured density; storage change; receiver and treatment | Weigh each segregated waste lot net of container or use receiver records. Confirm actual treatment and reconcile waste, retained specimens and stock using sample or waste identifiers. Record disposal generated by the study even if the scheduled pickup occurs after acceptance. | kg | Each lot and transfer | Attributable generated waste through documented closeout | Actual project lab and downstream receiver | per reference flow | Balance reconciliation, dispatch proof, receiver receipt, treatment evidence and measured or documented quantities |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| convert_electricity | preparation_power; weathering_power; spectroscopy_power; delivery_power; closeout_power | Multiply the attributed measured electricity in kWh by 3.6 for MJ at the identical supply interface. Apply the conversion once. | cp_energy; measured kWh | MJ | eu-pef-2021 |
| sum_attributed_inventory | all inventory rows | Sum recorded quantities for each distinct exchange after resolving measured allocations, configuration, stock and actual transfers. Express the sum per reference flow with one accepted package and preserve the original numerator unit or one documented conversion. | cp_acceptance; cp_energy; cp_material; cp_supplier; cp_waste | per reference flow | eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| study_trace | laboratory research work | Bind the project and question to every experimental series, control, failed run, repeat, spectra set and interpretation. Record which work supports the delivered package. | research plan; sample and run register; cp_acceptance |
| quantity_trace | actual resource and waste totals | Disclose meter coverage, calibration, missing periods, shared load drivers, allocation residuals, supplier coverage, and estimated or missing amounts separately. Treat unknown as a gap. | cp_energy; cp_material; cp_waste; cp_supplier |
| comparability | service description | Restrict comparison to equivalent chemistry questions, material form, control and repeat scope, deliverables, scientific evidence completeness and inventory boundaries. Package count alone does not establish equivalence. | cp_acceptance; oecd-frascati-2015 |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_scope | research_service | Verify original laboratory LDPE surface-chemistry inquiry, an identified recipient, agreed scope, and an accepted versioned report and evidence set. Reject counts based on runs, samples, files or publications. | unsd-cpc3-2025; unsd-cpc3-rd-2026; oecd-frascati-2015 |
| check_units | all inventory rows | Verify one counted reference product, matching reference basis and linked protocols, exchange units and traceable one-time conversions. | eu-pef-2021 |
| check_runs | laboratory work and meters | Reconcile specimen, session and meter ledgers, including controlled runs, invalid work, repeats and allocated idle or supporting loads. Reconcile internal and provider inventories to avoid duplicate exchanges. | weather-mic-final-report-2019; zvekic-ldpe-infrared-2022; eu-pef-2021 |
| check_completeness | suppliers, waste and releases | Keep a dataset incomplete if applicable measured exchanges, treatment routes, provider layers or flow identities remain unresolved. Distinguish verified absence, recorded zero and unknown. Link each release to specific environmental evidence. | eu-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | Inventory of the declared bounded chemistry research service, with matching upstream and treatment links |
| excluded_use | Routine assay template; general chemical R&D benchmark; environmental fate result; product compliance or superiority claim |
| required_metadata | Project and recipient; question, material and case scope; controls and actual study period; report and data version; acceptance; sites; boundary and suppliers; allocation and waste destinations |
| required_quality_disclosure | Missing records, meter coverage, supplier and treatment gaps, unresolved identities, representativeness, and attribution uncertainty |
| update_trigger | Change in scope, sample state, actual route, run or supplier coverage, resource allocation, acceptance, or treatment |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, p. 404 and entries 81114, 81122, 81126, 81300, 81400, 8344 and 73330. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=404 | Official chemical sciences classification and adjacent scope boundaries; no inventory factors |
| unsd-cpc3-rd-2026 | official_guidance | UNSD, Introduction to the CPC Version 3.0, workshop presentation, p. 27. https://unstats.un.org/unsd/classifications/Workshops/AddisAbaba2026/Session4-Introduction-to-the-CPC-Ver-3-0.pdf#page=27 | Evidence of CPC 3.0's shift from the earlier R&D stage split to subject matter |
| weather-mic-joint-call | official_guidance | JPI Oceans, WEATHER-MIC (2016–2018), approved Joint Call project. https://jpi-oceans.eu/en/weather-mic-2016-2018 | Primary funding and consortium scope evidence; does not establish purchaser acceptance, service inventory or category average |
| weather-mic-final-report-2019 | literature | WEATHER-MIC consortium, project final report, pp. 2–3 and WP1, JPI Oceans. https://jpi-oceans.eu/sites/jpi-oceans.eu/files/managed/Publications%20files/weather-mic-how-microplastic-weathering-changes-its-transport-fate-and-toxicity-in-the-marine-environment.pdf#page=2 | Documents funded research, including BMBF grants 03F0733A/B and FTIR characterization of UV-related LDPE surface oxidation; evidence for the chemical task only |
| zvekic-ldpe-infrared-2022 | literature | Zvekic, Richards, Tong and Krogh (2022), Environmental Science: Processes & Impacts 24, 52–61. https://doi.org/10.1039/D1EM00392E | Independent primary time-resolved ATR-FTIR study of photochemical change in LDPE and other polymers; supports the scope and evidence linkage, with no transferred quantities or experimental settings |
| martinez-ldpe-film-2015 | literature | Martínez-Romo et al. (2015), Journal of Spectroscopy, 586514, and corrected figure labels (2017). https://doi.org/10.1155/2015/586514 and https://doi.org/10.1155/2017/3878546 | Primary evidence that photo-oxidation of LDPE film can be investigated by infrared analysis. No reported experimental quantities, figure values or process conditions are adopted. |
| oecd-frascati-2015 | handbook | OECD, Frascati Manual 2015, chapter 2, §§ 2.5–2.8. https://doi.org/10.1787/9789264239012-en | Criteria to distinguish systematic original research from routine tests and to retain evidence of uncertain outcomes |
| eu-pef-2021 | official_guidance | Commission Recommendation (EU) 2021/2279, Annex I, §§ 3.2.1–3.2.2, 4.4.2–4.4.4, 4.5 and 4.6. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Boundary, primary quantities, electricity interface, subdivision, physical allocation and data quality principles |
