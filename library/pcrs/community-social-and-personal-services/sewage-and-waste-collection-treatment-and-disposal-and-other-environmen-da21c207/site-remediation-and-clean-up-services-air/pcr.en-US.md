---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-air
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-site outdoor particulate air remediation by operation of a stationary filtration system

## 1. Scope and Applicability

Use this method for fee-based operation and maintenance of an existing, stationary dry-filtration system treating already contaminated outdoor ambient air at a named site. Require a dated site-specific remediation plan approved by the competent authority, a mapped contaminated site, a documented relationship of the target airborne particulate contamination to an identified facility or incident at the site, and the legal or regulatory requirements applicable to the work. Mixed background air may reach the intake. An urban pollution designation, air-quality programme or routine device use alone cannot establish this site relationship. The commissioning party specifies delivery criteria and accepts the measured operating cohort. The operator is responsible for the work and holds spent media in operational custody until verified transfer or approved retention. Ambient air remains an environmental medium. Only eligible device throughput counts toward the contracted service.

CPC 3.0 includes implementing approved air remediation plans for contaminated sites that meet applicable legal or regulatory requirements. This PCR covers one narrower operating route. Exclude indoor or building air remediation, source or exhaust treatment before release, dust suppression or emergency containment alone, monitoring alone, mobile or personal exposure protection, installation or construction alone, soil and water remediation, and standalone off-site waste treatment. Track separately contracted excluded activities apart from the scoped service.

The Indian Supreme Court directed pilots at Connaught Place and Anand Vihar. Delhi's Economic Survey identifies the Anand Vihar bus-terminal site. The national ministry confirms pilot expenditure, and DPCC records Connaught Place operation and maintenance spending and agency operation. IIT Bombay's field report shows that measured flow and paired particulate observations can be collected for the device. DPCC reported unsatisfactory or ineffective ambient improvement. These sources establish the observed work and measurement route. Qualifying site linkage, legal approval, efficacy and acceptance require records for the foreground site and period. The pilots establish no qualifying output or default operation, capture, consumption or exposure factors for this method. (india-supreme-court-hotspot-order-2020, delhi-economic-survey-environment-2025-26, india-moeffcc-outdoor-air-pilots-2024, delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-air |
| classification_refs | Narrower than the air site remediation subclass recorded in the manifest (unsd-cpc3-air-site-2025) |
| covered_products | Contracted operation and maintenance of existing stationary dry particulate filtration treating contaminated outdoor ambient air at an approved facility-linked or incident-linked site |
| excluded_products | Indoor remediation, source and exhaust control, standalone suppression, containment or monitoring, mobile exposure control, construction and standalone waste treatment |
| representative_product | Accepted stationary outdoor particulate air remediation service from a measured site operating cohort |
| production_route | Authorized handover, metered treatment and matched particulate verification, attributable upkeep and residual custody, signed service acceptance |
| market_state | Accepted operation service for the documented reporting cohort |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Accepted on-site stationary outdoor particulate air remediation service under an approved plan |
| How much | Service for 1 m3 of qualifying ambient air measured at the declared treatment boundary and on one common stated air-volume basis |
| How well | The signed cohort meets the approved plan and contractual criterion for the same target size fraction. Matched inlet and outlet observations demonstrate positive net device-boundary capture after uncertainty and show that credited air passed through the verified treatment path. |
| How long or cycle | One identified reporting cohort for the same site, installed configuration, criteria and measurement basis, from authorized operation to signed acceptance and known residual status, with linked corrections |
| reference_flow_link | `accepted_air_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted stationary outdoor particulate air remediation service |
| Reference flow property | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` |
| Reference unit group | Units of volume `93a60a57-a3c8-12da-a746-0800200c9a66` |
| Reference unit | m3 |
| Required qualifiers | approved plan and authority and applicable legal requirements; mapped site and documented facility or incident relationship; client and operator roles and service contract; installed system and control-volume ID; target particle fraction and signed criterion; cohort interval IDs and time basis; meter boundary and volume conditions including temperature and pressure and wet/dry basis; paired recordings and calibration and uncertainty; excluded volume or coverage and reasons; signed acceptance and residual class and custody or authorized retained stock and recorded fate; separate area-scale outcome when required or measured |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_qualified_volume | Reference product | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | Integrate calibrated actual through-treatment air flow over disjoint eligible intervals. Declare meter position, duration, temperature, pressure and wet/dry basis. Match flow and concentration on the same declared air conditions before calculation. Retain raw readings, conversions and uncertainty. Rated flow, run-hours or site geometry alone cannot establish volume. |
| verify_particle_capture | Treatment gate | Mass concentration | mg/m3 | Match target size fraction, inlet and outlet sampling windows, flow and concentration basis for each credited interval or validated measured stratum of equivalent operating conditions. Establish positive net particulate mass difference after uncertainty and meet the plan and contract criterion. Resolve leaks, missing pairs and confounding entrainment before crediting. Keep overlapping size fractions separate. |
| preserve_metered_energy | Actual electrical use | Energy | kWh, MJ | Preserve metered kWh and reconcile parent and subordinate meters. Where the downstream energy basis requires it, use 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Approved site plan with mapped outdoor contamination, documented facility or incident link and an existing released stationary dry-filtration system |
| starting_condition_role | Physical, regulatory and contractual starting state at authorized O&M handover |
| product_classification_scope | Contracted treatment of already contaminated outdoor ambient air through signed acceptance of the measured service cohort |
| recursive_input_rule | Repeated or corrective passes are internal work. Retain their burdens and count qualifying first-pass through-flow once at a distinct boundary. Do not buy back or credit the same service at another meter or stage. The boundary defines distinct device passages, without claiming identifiable unique air parcels across the surrounding airshed. |
| upstream_dataset_requirement | Link actual electricity, supplies, attributable transport and allocated asset burdens through matched records. Link documented downstream waste treatment once where covered by the study. |
| disclosure | Disclose approvals and parties, site and meter perimeter, dates, target and criteria, accepted and rejected coverage, measurement and allocation, custody and fate gaps, and any distinct area-scale finding. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_approval_and_start | Site and authorized start | Start at documented handover of an existing system with an authority-approved plan defining the named contamination boundary, documented facility or incident link, target particulate fraction and legal requirements. Admit already released outdoor ambient air within that scope. Separate operation for other sources, media or regional background from the eligible contract scope. | unsd-cpc3-air-site-2025, india-supreme-court-hotspot-order-2020, delhi-economic-survey-environment-2025-26 |
| boundary_operation_and_gate | O&M and acceptance | Include inspection, filtration, metering and acceptance testing, attributable idle, startup and failed work, upkeep, consumables, allocated asset use and residual management through approved retained storage or first verified custody. Close the cohort only when the authorized client signs for the applicable conditions and the operator supplies matched treatment and residual records. If the plan requires a site-scale endpoint for acceptance, obtain and meet it separately. | unsd-cpc3-air-site-2025, delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |
| boundary_air_and_residual_fate | Air interface and waste handoff | Use ambient inlet and outlet measurements as performance evidence. Record attributable incremental fugitive release independently where supported. Keep retained particulate with the corresponding residual or in measured stock. Document carrier, receiver, first custody and actual fate, and link the subsequent treatment burden once. Mark unknown subsequent fate incomplete. | delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| outdoor_filtration_operation | Stationary ambient particulate filtration and O&M | required | Existing system, approved site scope, measured cohort and signed acceptance | Filtration, acceptance measurements, upkeep and residual custody | 1 m3 reference flow |

Use separate atomic exchange rows for each actual other consumable, replacement part, packaging, purchased transport service, waste stream or direct emission. Distinguish measured zero, documented absence and unknown quantity. Maintenance, downtime and trip records support attribution. Collect corresponding physical exchanges. Support the capital inventory with documented components, installation materials and equipment, including actual civil foundation and utilities where attributable. Disclose cutoffs, gaps and unmeasured activities. Public case reports provide no compatible quantity ranges.

### Process: Stationary ambient particulate filtration and O&M (`outdoor_filtration_operation`)

#### Inputs

##### Product flows

###### Metered site grid electricity (`filtration_grid_electricity`)

Include electricity drawn by treatment, attributable acceptance measurements, standby and maintenance.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Reconcile parent and subordinate meters, support use and bills. Record grid geography, voltage and productive and non-producing intervals allocated to the cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `delhi-dpcc-tower-outcomes-2023`

###### Replacement dry filter element (`filtration_dry_element_in`)

Record the dry particulate filter element used, separating distinct actual physical specifications.

- Selected flow: Dry particulate filter element
- Flow property / unit: Mass / kg
- Amount rule: Reconcile issues, unused returns, installed stock and measured lot-specific dry element mass. For a wear cycle spanning cohorts, use supported stock or service-life records and carry forward the remaining balance.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iitb-outdoor-air-field-report-2023`

###### Installed fan use (`filtration_fan_capital`)

Account for the attributable share of the installed primary air-moving fan. Account separately for distinct asset components where supported.

- Selected flow: Stationary filtration fan
- Flow property / unit: Number of items / item
- Amount rule: Record the attributable fractional asset unit from asset ID, usage driver and total usable service life on the same driver. Account for replacements at their actual boundaries. Prevent overlap with a whole-system dataset.
- Value mode: Foreground calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iitb-outdoor-air-field-report-2023`, `delhi-dpcc-tower-outcomes-2023`

#### Outputs

##### Product flows

###### Accepted air remediation service (`accepted_air_service`)

One reference is credited for one measured cubic metre of qualifying treated ambient air under the site plan and acceptance gate.

- Selected flow: Accepted stationary outdoor particulate air remediation service
- Flow property / unit: Volume / m3
- Amount rule: 1 m3
- Value mode: Foreground calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-air-site-2025`, `iitb-outdoor-air-field-report-2023`

##### Waste flows

###### Spent dry filter element (`filtration_spent_dry_element`)

Record discarded filters by actual specification, waste class and custody. Keep housed or stored elements in closing stock until dispatched.

- Selected flow: Spent dry particulate filter element
- Flow property / unit: Mass / kg
- Amount rule: Obtain manifested or measured mass minus matched packaging tare. Retain moisture basis and opening/closing stock. Use independent rows for loose residue, each distinct classified waste stream, transport and treatment.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iitb-outdoor-air-field-report-2023`

##### Elementary flows

###### Incremental fugitive PM2.5 to outdoor air (`filtration_fugitive_pm25`)

Record incremental PM2.5 released to outdoor air from media handling or another attributable operation where demonstrated and not already recorded in another release.

- Selected flow: Particulate matter, PM2.5, to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Record incremental emitted mass with its source, fraction, receiving compartment, period, method and uncertainty. Record ambient signals and pass-through in the treatment QA ledger. Use separate rows for other actual releases and avoid particle-size overlap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iitb-outdoor-air-field-report-2023`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| direct_site_attribution | Operation burdens | First subdivide by equipment, meter, work package or custody. Assign attributable off-specification, bypass, idle and correction burdens to the responsible service, including failed attempts of an otherwise delivered cohort. A wholly unaccepted cohort retains a separate burden record and has no normalized output. | delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |
| allocate_actual_shared_use | Shared operation and assets | Use direct metering or a measured causal physical driver for common burdens, such as documented duty-specific equipment time where loads are comparable. For durable assets divide cohort-attributed operation or wear by the supported total usable service life on the same basis. Record the usage, denominator, source, standby and replacement treatment and uncertainty. Reconcile shares. Flag incomplete coverage when a material share is unresolved. | delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |
| no_ambient_credit | Service, residuals and site outcomes | Assign burdens to the accepted service. Treated ambient air and spent filters are outside saleable co-product scope. Report captured mass, actual disposal and separate site outcomes in their own records. Assign no credit for repeated or bypassed flow, avoided emissions, substituted air supply or health benefit. | unsd-cpc3-air-site-2025, delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Join evidence by site, system, configuration, contract, cohort and disjoint interval or work order. Preserve raw values, rejects, corrections, signatures and traceability. The exchange rows cite methodological evidence and the protocols below specify the actual site records to collect. Verify native exchange identity and property before linking the protocol to a native exchange.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_air_plan_acceptance | outdoor_filtration_operation | Site eligibility and buyer acceptance | Approved plan and signed closeout | Site ID and map revision; approval and legal provisions; facility or incident evidence; target and criterion; party roles and service order; cohort IDs; sign-off and exceptions | Link dated approval, baseline and site attribution to signed operator and commissioning-party records. Compare achieved results against approval and contract. | document, timestamp | At entry, change and close | Approval through closed corrections and acceptance | Named contaminated site, system and parties | Retain one applicable approval version and resolved signed acceptance per cohort. Preserve superseded versions. | Competent authority record, accountable signatories, mapped boundary and traceable clauses |
| cp_air_flow_and_path | outdoor_filtration_operation | Measured throughput and exclusions | Calibrated flow and state records | Timestamp, duration, inlet and outlet flow, meter ID, physical path, air conditions, bypass, repeat-path evidence, downtime, uncertainty and exclusions | Measure actual flow at the declared device boundary. Reconcile inlet, outlet, off-path and repeat flow across equipment positions. Record gaps without using rated capacity. | m3/h, h, m3 and air conditions | Each metered interval and state change | All cohort intervals including rejected and unobserved periods | Declared device boundary and verified flow path | Sum distinct qualified first-pass volumes only. Retain denied volume and evidence coverage. | Calibrations, synchronized clocks, path and reading reconciliation and coverage check |
| cp_air_particle_pairs | outdoor_filtration_operation | Particle fraction and treatment gate | Paired primary observations | Sample IDs and time windows; configuration; target size fraction; inlet and outlet concentrations and flows; basis, limits, invalidations, uncertainty and signed criterion | Sample at representative inlet and outlet positions with comparable calibrated methods. Extend measured strata only where equivalent conditions and coverage are documented in the approved plan. | mg/m3, m3/h, h | Concurrent with credited intervals or validated representative measured strata | Submitted cohort and actual covered operating conditions | Linked inlet and outlet device positions | Evaluate each interval or justified stratum on a common basis. Flag partial coverage and exclude uncertain outcomes. | Paired original observations, method and calibration, detection and uncertainty treatment, signed criterion |
| cp_air_utilities_assets | outdoor_filtration_operation | Power, parts, assets and transport | Meter, invoice and duty records | Disjoint energy intervals; supply and voltage; parts, issue and return; stocks; asset ID, materials, age, lifetime and duty; attributable trips and basis | Reconcile main and submetered electricity, physical issues and returns, installed and replaced assets and documented trips with shift and work records. | kWh, kg, item, h and actual transport units | Each meter interval, issue, trip or work order | Full cohort and relevant asset or consumable lifetime | Named system and defined shared support boundary | Total direct and support burdens, including failed or standby work. Allocate supported common shares. | Meters, invoices, work, stock and asset registers and allocation evidence |
| cp_air_residual_custody | outdoor_filtration_operation | Loaded media, stocks, custody and actual releases | Weighing, stock, manifests and release records | Element or residual ID and class; gross, tare and moisture; source periods; opening, incoming, outgoing and closing stocks; releases; operator, carrier, receiver and confirmed treatment | Weigh streams by class or verify load weights. Track custody or approved retention and separately document incremental releases and uncertainty. Obtain treatment confirmation or flag pending fate. | kg and custody evidence | Each media change, release, stocktake or transfer | Opening stock through closing stock and linked receipt or follow-up | Site custody boundary, first receiver and linked destination | Reconcile distinct masses and custody per stream. Retain unclosed masses and downstream fates. | Calibrated weights, characterization, dated custody/stock records, treatment receipt and release evidence |
| cp_air_site_outcome | outdoor_filtration_operation | Separate area-scale outcome | Authorized site assessment | Area and period; monitoring positions; baseline or control; confounders, uncertainty and assessment decision | Retain a distinct assessment when measured or required by the approved plan. Record its area-scale endpoint and authority or customer decision independently. | documented concentration or approved endpoint | At assessment and decision | Plan assessment window linked to actual cohort | Designated assessment area | Report independently by assessment period without converting findings to device volume, capture or LCIA credit. | Primary monitoring evidence, interpretation including adverse or inconclusive findings and governing plan |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| air_check_net_capture | accepted_air_service | Calculate the time-integrated inlet minus outlet particulate mass from paired target-fraction concentration times corresponding flow using common declared air conditions and consistent mass units. Resolve bypass, leakage, entrainment and uncertainty. Require positive net capture after uncertainty and conformance with the criterion per interval or justified stratum. Keep the device balance as evidence and reconcile retained loading and losses separately. | cp_air_flow_and_path, cp_air_particle_pairs, cp_air_plan_acceptance, cp_air_residual_custody | Device treatment gate and uncertainty by measured interval or justified stratum | iitb-outdoor-air-field-report-2023, unsd-cpc3-air-site-2025 |
| air_sum_accepted_volume | accepted_air_service | V = sum of actual through-treatment flow multiplied by duration in distinct verified first-pass intervals meeting the treatment gate and signed service acceptance. Exclude bypass, known internal recirculation and repeated passes. Exclude the affected share where traceable, or the whole interval where it cannot be separated. Retain the exclusions and unknown coverage with reasons. | cp_air_flow_and_path, cp_air_particle_pairs, cp_air_plan_acceptance | V in m3 at declared common air conditions | unsd-cpc3-air-site-2025, iitb-outdoor-air-field-report-2023 |
| air_reconcile_media_balance | filtration_dry_element_in, filtration_spent_dry_element, filtration_fugitive_pm25 | Reconcile opening stock plus receipts and measured additions against transfers, releases and closing stock. Count installed and stored quantities as distinct portions of closing stock. Preserve comparable moisture and particle class. Separate element substrate, retained loading, loose residues and releases where observed. Link each final disposition once and record balance gaps. | cp_air_residual_custody, cp_air_utilities_assets, cp_air_particle_pairs | Stream-specific inventory, fugitive release and custody ledger | iitb-outdoor-air-field-report-2023, delhi-dpcc-tower-outcomes-2023 |
| air_normalize_exchange | All inventory rows | Divide attributable cohort physical exchange totals in the recorded units by V. The result is the exchange quantity per 1 m3 of accepted service. Join the same site, cohort, acceptance and coverage for numerator and denominator and include attributable failed work and shared burdens. Withhold normalized output when V is zero, unknown or unqualified. | cp_air_plan_acceptance, cp_air_flow_and_path, cp_air_utilities_assets, cp_air_residual_custody | Exchange quantity per 1 m3 reference flow | iitb-outdoor-air-field-report-2023, delhi-dpcc-tower-outcomes-2023 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| air_approval_traceability | Eligibility and gate | Establish facility or incident relationship, legal and site scope and applicable acceptance criteria for the same client and cohort. | Approved plan and map, contamination attribution, service contract and verifiable signatures |
| air_time_and_conditions | Flow and matched particles | Establish calibration, alignment, matched size fraction, common air conditions and uncertainty. Preserve repeat path, bypass, missing and adverse records. | Synchronized raw flow, paired observations, calibration and exclusions |
| air_custody_completeness | Physical inventory | Confirm material electricity, supplies, allocated assets, residual class and custody, stock and the destination evidence. Mark uncovered exchanges and unknown fate. | Bills, work and asset registers, calibrated weights and carrier, consignee and treatment documentation |
| air_site_outcome_separation | Claims and acceptance | Keep area-scale attainment, limitations and adverse findings distinct from device performance. Relate them to acceptance where applicable. | Site assessment or documented availability and approval and contract |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_air_eligibility | Applicability and qualifiers | Withhold service output when the approved on-site plan, documented facility or incident connection, outdoor ambient path, target fraction or legal and contractual acceptance evidence is missing or unresolved. Confirm that the authorized sign-off covers the same site, system and cohort. | unsd-cpc3-air-site-2025, india-supreme-court-hotspot-order-2020, delhi-dpcc-tower-outcomes-2023 |
| validate_air_volume_and_performance | Cohort and measurement | Exclude duplicate intervals, known repeat and bypass, unresolved paths or particle classes, nonpositive or uncertain treatments, unsigned or off-specification intervals and missing paired observations from V. Reconcile volume, units and coverage. Withhold output when no qualified V remains or when the cohort gate fails. | iitb-outdoor-air-field-report-2023, delhi-dpcc-tower-outcomes-2023 |
| validate_air_custody_and_coverage | Residuals and inventory | Require resolved waste class and qualifying custody at approved retention or first verified receipt. Missing class or custody prevents the affected service output. Flag incomplete subsequent fate or uncovered material input and asset shares, disclose unmeasured releases and prevent complete-dataset claims. Verify identity and compatible property for every native exchange. | iitb-outdoor-air-field-report-2023, delhi-dpcc-tower-outcomes-2023 |
| validate_air_no_benefit_equivalence | Claims and reuse | Do not use ambient AQI, treated volume, modelled radius, runtime, concentration difference alone or purchased capacity as pollutant removal mass, site restoration, avoided emissions or population benefit. Report separate area-scale results including failure or inconclusiveness. An unmet site-scale gate prevents acceptance where the plan requires it. | delhi-dpcc-tower-outcomes-2023, iitb-outdoor-air-field-report-2023 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset for a qualified site O&M cohort after independent methodology and dataset review |
| downstream_use | Service exchange per 1 m3 on the declared air basis for the named site, target fraction and acceptance conditions |
| allowed_use | LCA of comparable contracted stationary ambient particulate filtration with explicit comparison of plan, site, acceptance, electricity, assets and waste boundary |
| excluded_use | Emission-removal or avoided-burden credits, ambient concentration or exposure modelling, site restoration claims, source-control substitution, indoor remediation or regional performance |
| required_metadata | Reference qualifiers, plan and contract evidence, time and path boundaries, metering and paired sampling basis, scope, burdens, allocation and destination links |
| required_quality_disclosure | Accepted and excluded coverage, uncertainty, unmeasured work and release, allocation and gaps, custody and fate, separate site outcome and transferability limits |
| update_trigger | Changes in site linkage, plan, target, criterion, equipment, meter path or conversion basis, supply and allocation, residual classification or destination, or acceptance and reported site outcomes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-air-site-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, p. 516](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516) | Scope of approved on-site air remediation and neighboring site remediation services. |
| india-supreme-court-hotspot-order-2020 | official_guidance | [Supreme Court of India, M.C. Mehta v. Union of India, 13 January 2020 order, p. 4, directions (iv)–(v)](https://api.sci.gov.in/supremecourt/1985/63998/63998_1985_3_1501_19445_Order_13-Jan-2020.pdf#page=4) | Official hotspot context and separate site pilot directives. |
| delhi-economic-survey-environment-2025-26 | official_guidance | [Delhi Planning Department, Economic Survey of Delhi 2025–26, Environmental Concerns, §2.11](https://delhiplanning.delhi.gov.in/sites/default/files/Planning/8_chapter_8_environment_concerns.pdf) | Anand Vihar bus-terminal siting and limited demonstrated area-scale effectiveness. |
| india-moeffcc-outdoor-air-pilots-2024 | official_guidance | [India Ministry of Environment, Forest and Climate Change, Lok Sabha reply Innovative Methods to Control Air Pollution, 29 July 2024, Annex I](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2038298&lang=2&reg=48) | Official pilot route, contracting participants and incurred project expenditure. |
| delhi-dpcc-tower-outcomes-2023 | official_guidance | [Delhi Pollution Control Committee, report to National Green Tribunal in OA No. 663 of 2023, 8 November 2023, folios 387–391, §§5 and 7](https://www.greentribunal.gov.in/sites/default/files/news_updates/REPORT%20BY%20DPCC%20IN%20OA%20NO.663%20of%202023%20In%20re%20News%20item%20published%20in%20Indian%20Express%20dated%2007.10.2023%20titled%20GRAP%20Stage%201%20kicks%20in%20as%20air%20quality%20dips%20to%20poor%2C%20condition%20likely%20....pdf) | Actual Connaught Place O&M and power expenditures, operating agency and inadequate or ineffective improvement in outdoor ambient air. |
| iitb-outdoor-air-field-report-2023 | literature | [IIT Bombay, final outdoor air cleaning field report for Connaught Place, 5 October 2023, GNCTD submission in OA No. 663 of 2023, preamble and §§4.1–4.2, report pp. 72–87](https://www.greentribunal.gov.in/sites/default/files/news_updates/REPORT%20BY%20GNCTD%20IN%20OA%20NO.663%20of%202023%20In%20re%20%20News%20item%20published%20in%20Indian%20Express%20dated%2007.10.2023%20titled%20GRAP%20Stage%201%20kicks%20in%20as%20air%20quality%20dips%20to%20poor%2C%20condition%20likely%20....pdf) | Actual agreement, air-flow and paired particulate observations and media loading as foreground evidence fields. |
