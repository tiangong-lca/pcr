---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.testing-and-analysis-services-of-integrated-mechanical-and-electrical-systems
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Testing and analysis services of integrated mechanical and electrical systems

## 1. Scope and Applicability

Assess performance and behaviour of complete integrated mechanical and electrical systems across providers and brands: machinery, motors, automobiles, tools, appliances, communication equipment and other integrated equipment, including physical models/mock-ups of ships, aircraft and dams. Separate functional strata (mechanical loading, electrical duty, coupled operation and model-scale simulation) by object/configuration, test programme and measurement quality. A route inventory is illustrative, never a category limit. UN classification establishes scope only [un-cpc-2025].

Exclude separately supplied composition/purity testing, material physical-property testing, periodic road-vehicle inspection, generic nonaltering defect testing/certification, insurance damage appraisal and repair. A vehicle performance assessment belongs here only when its delivered function is integrated-system analysis, not periodic inspection. A failed object can yield a valid assessment; only an accepted complete service counts in Q. An incomplete run has resources but no automatic output.

This candidate method implements general service functional-unit, boundary disclosure and physical allocation principles [ghg-product-2011]. Specific ledgers, event settlement and capacity conservation below are explicit authored policies, not claims that the source prescribes this testing method. No test threshold, accreditation, environmental factor, default lifetime or universal recipe is established.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.testing-and-analysis-services-of-integrated-mechanical-and-electrical-systems |
| classification_refs | CPC 3.0 83443; classification context only |
| covered_products | All integrated-system performance and behaviour assessment strata specified in section 1 |
| excluded_products | Neighbouring testing, certification, inspection, appraisal and repair services in section 1 |
| representative_product | One documented completed testing-and-analysis service with an accepted assessment report |
| production_route | Scope agreement; object receipt/setup; testing and monitoring; analysis/report; finite contractual follow-up and actual waste settlement |
| market_state | Delivered professional service; no equipment or tested-object transfer implied |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Documented integrated-system assessment |
| How much | 1 completed accepted service |
| How well | Contracted programme, configuration, calibrated methods and report acceptance |
| How long or cycle | Declared test schedule and finite contractual follow-up period |
| reference_flow_link | assessment_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Integrated mechanical and electrical system testing and analysis service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | object identity and configuration; functional test programme and strata; test duration and duty schedule; measurement quality and acceptance criteria; site and reporting period; original service cohort Q and responsible failures; client-object and reusable-rig ownership; finite follow-up duties and settlement deadline |

Declare each qualifier in dataset metadata or equivalent fields. Count support does not identify the service flow; the service UUID remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | assessment_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount is fixed 1 Item(s). Original Q must be finite positive; allocate cohort quantities then normalize once. |
| electricity_energy | test_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh = 3.6 MJ; W*h/1000 gives kWh, then multiply by 3.6. |

## 5. System Boundary

- Include actual setup, test, analysis, shared-resource responsibility, finite contractual follow-up and waste settlement for the original cohort; disclose upstream history, route exclusions and pending obligations. Client test-object manufacture is included only with evidenced service responsibility; no assumed lifetime, intensity or treatment route. This specific boundary is authored policy guided by general disclosure principles [ghg-product-2011].

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original accepted service cohort, actual object custody and asset/stock histories at service opening |
| starting_condition_role | Explicit foreground observation boundary; not zero-burden upstream |
| product_classification_scope | Full category in section 1, with each functional stratum documented |
| recursive_input_rule | A genuinely purchased assessment is separate only with nonoverlapping deliverable and supplier boundary; internal work is actual resources, never recursively the reference service |
| upstream_dataset_requirement | Match actual product/service unit, reference S, geography/time/technology and inclusions; unresolved supplier identities remain gaps |
| disclosure | Include setup, test, standby/failure responsibility, report, shared facility resources and finite duties; client product manufacture/use study is a distinct goal/scope. Screen site travel, fuels, heat, compressed gas, hydraulic oil, refrigerants, consumables, replacement parts, specimens and every actual waste/emission; add atomic route cards/protocols before claiming coverage. No blanket cut-off or default disposal. |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| test | Testing and resources | required | Actual programme | foreground | Original cohort Q |
| report | Analysis and report | required | Completed acceptance | reference | 1 Item(s) |
| settlement | Obligation settlement | conditional | Actual finite duties or waste | foreground | Original Q |

### Process: test (`test`)

#### Inputs

##### Product flows

###### Alternating current (`test_electricity`)

Actual electrical energy crosses the foreground test/analysis boundary, including identified shared and event resources.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Meter testing, setup, standby, failed runs, analysis and actual internal follow-up separately; E_kWh times 3.6, allocate responsible cohort share before normalization. Regenerated electricity has a separate metered balance and matched boundary, no default export credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_test_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_test_electricity)
  - Upper: max(H_test_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for test_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electromechanical test bench (`rig_manufacture`)

This row represents a matched whole-bench manufacturing input only when its unexpanded native share is eligible.

- Selected flow: Electromechanical test bench
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only the eligible unexpanded native manufacture draw D for a matched whole test bench calls a supplier. Physical use of a previously posted bench is nonexpandable; a carried environmental vector is posted directly once, not as native manufacture. No assumed bench mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rig_manufacture`
- Sources: `ghg-product-2011`

###### Deionized water (`di_water`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. It applies to supplied deionised water, not automatically to distilled water or an unverified reagent-water grade; no default mass/volume conversion is adopted.

Supplied deionized water enters the actual test route; returned/recirculated water is tracked separately.

- Selected flow: Deionised water `5b3acbab-2518-4406-8736-d21f222d757a`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual supplied deionized-water make-up for an evidenced cooling/cleaning/test route, including irreversible unused loss, not recirculated volume. Other water grades require separate cards.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_di_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_di_water)
  - Upper: max(H_di_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for di_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Isopropanol, supplied pure solvent (`ipa_supply`)

Fresh pure isopropanol enters the evidenced contact-cleaning route; physical stock and manufacture histories are separate.

- Selected flow: Isopropanol, supplied pure solvent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional contact-cleaning route: native eligible consumed plus irreversibly lost unused supply; preserve previously finalized manufacture and already-expanded carried vectors. Recovered solvent transfer acquires no new manufacture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ipa_supply`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Spent aqueous isopropanol cleaning liquid (`spent_ipa`)

Newly designated spent aqueous isopropanol leaves the generating process for the tracked waste custody account.

- Selected flow: Spent aqueous isopropanol cleaning liquid
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly waste-designated gross liquid only, excluding opening stored waste and nonwaste retained samples; no supplier expansion. Keep generated, stored, dispatched, received and completed masses distinct.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_spent_ipa`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_ipa)
  - Upper: max(H_spent_ipa)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_ipa
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Isopropanol to air (`ipa_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Species-specific measured isopropanol is released to the declared air compartment.

- Selected flow: isopropanol `fe0acd60-3ddc-11dd-a843-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only measured or species-specific modelled IPA actually emitted to the declared air compartment; stock loss is not automatically air. No supplier call. Unknown fate stays an explicit gap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ipa_air`
- Sources: `ghg-product-2011`

### Process: report (`report`)

#### Outputs

##### Product flows

###### Integrated mechanical and electrical system testing and analysis service (`assessment_output`)

The delivered accepted assessment is the sole service reference output. fixed reference output is one accepted service; Q is original finite positive count of compatible completed services. An adverse test conclusion can be accepted. Do not count partial reports, retests or follow-up twice.

- Selected flow: Integrated mechanical and electrical system testing and analysis service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_assessment_output`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: settlement (`settlement`)

#### Inputs

##### Product flows

###### Vacuum distillation treatment of spent aqueous isopropanol (`ipa_treatment`)

The operator delivers actual completed vacuum-distillation treatment of identified spent aqueous isopropanol feed.

- Selected flow: Vacuum distillation treatment of spent aqueous isopropanol
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual operator route: completed gross aqueous-IPA input through receipt, distillation and separation at operator gate. Match supplier reference S in kg completed feed, including actual internal energy and separated outputs. Dispatch or receipt alone cannot establish completion. Residue treatment and recovered-solvent downstream use remain separate actual routes without default credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ipa_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ipa_treatment)
  - Upper: max(H_ipa_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ipa_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

Collect native quantities by original cohort before expansion. Subdivide directly measured resources first. For a positive shared pool, finite nonnegative drivers for every beneficiary must sum to a finite positive denominator. Include setup, idle, failed and rework burdens; trace their final responsible accepted cohorts through actual contracts/causes or disclose unresolved responsibility. A zero-output intermediate account is not a final sink. Known zero pools bypass division; unknown is not zero. [ghg-product-2011]

Each manufacture stage is mutually exclusively finalized, eligible unexpanded native, or already-expanded carried vector. Physical transfers/consumption of finalized or carried stock make zero new manufacture calls. For every reusable asset validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C and reconciled original histories; carried V has finite signed environmental components. Do this before every branch. d=0 preserves R,V,C/history without division, even C=0. Positive d requires C>0: native D=R*d/C with R_next=R-D; or carried D_V=V*d/C with V_next=V-D_V; C_next=C-d. Known zero burden avoids division but valid positive use still decrements capacity. Prospective evidenced capacity revisions change C only, preserving histories, R and every V component. Retire actual residual R/V to responsible beneficiaries, not an invented future output.

Only eligible upstream product/service INPUT q_native may call a compatible supplier q_native/S where S is finite positive and matched in unit, quality, technology and boundary. S is distinct from environmental vector V. Direct emissions, waste generation and reference output make zero supplier calls. Actual specific treatment is a separate input. Sum cohort expanded input vectors plus direct emissions and directly posted carried vectors, then divide original Q exactly once. Report native amounts/Q for activity transparency, not a second environmental normalization. No default avoided product, repair benefit or recycling credit.

Onsite closing=opening+new generation-dispatch; transit closing=opening+dispatch-receipt; operator pending closing=opening+receipt-completion. Record actual returns/transfers/losses separately. Preserve historical original generating Q for old stored waste; never generate opening waste again. Receipt is custody, not completion. Pending treatment has a disclosed conditional scenario or explicit gap; actual completed records replace matched forecast or post one versioned delta, never both. Current operational waste does not acquire lifetime asset shares.

Internal finite retests/report corrections are nonexchange events in cp_followup, not purchased sessions. Link actual performing test/report resources, original service Q, contract deadline, pending scope and unique settlement key. Actual replaces its forecast once, including duties performed later. Client-owned test articles have custody/configuration histories; include only actual resources/consumption attributable to service and evidenced responsibility for damage, disposal or dedicated specimens, not their entire prior manufacture by default.

### Synthetic conservation illustration

Synthetic illustration, not factors or defaults. Original Q=2 accepted services A,B. Initially accounted electricity is 100 kWh: 96 actually metered (10 setup, 10 failed/idle and 76 tests/report) plus 4 forecast internal follow-up; responsible log assigns all 100 to A,B, so 360 MJ total, 180 MJ/service. A compatible supplier S=10 MJ requires 36 calls total, not 180 calls. An unexpanded bench has N0=1 Item(s), finalized 0.2, R=0.8, C=80 rig-hours; cohort d=20 yields D=0.2 Item(s), R_next=0.6,C_next=60. Supplier S=2 Item(s) requires 0.1 calls. Alternative carried account (not this native account): all manufacture already expanded, eligible R=0, finalized/carried history reconciles N0=1; V=(8,-2) in two declared abstract environmental-component units a,b, C=80,d=20 yields D_V=(2,-0.5), V_next=(6,-1.5),C_next=60; post D_V directly and preserve prior expanded history. Revision C=120 at that remaining state leaves V=(6,-1.5),R=0/history unchanged; it is not retirement. Alternative immediate retirement instead settles remaining (6,-1.5) to A,B and cannot then be reused. Pure IPA stock opening 5 kg (2 physically consumed historically are outside this opening), fresh eligible 1, use 2, irreversible unused loss 0.2, closing 3.8: 5+1-2-0.2=3.8. Opening manufacture was finalized, zero new calls on its 1.2 kg draw; fresh 1 kg supports 1 kg eligible supplier input. Independent fate records establish air 0.1 from use plus 0.05 from loss=0.15 kg IPA, waste component 1.9 from use plus 0.15 from loss=2.05 kg; no inferred air loss. Measured deionized-water supply is 2.05 kg, with zero opening/closing, returns, recirculation or losses; all 2.05 kg enters this waste, giving a matched water balance. Eligible water supplier S=10 kg requires 0.205 calls. Measured waste is 4.1 kg gross at 50% IPA, with the other 2.05 kg being that water and no other constituents in this synthetic case. All 4.1 newly generated has original Q=2. First state with zero openings: dispatch 3, receipt 2.5, completion 1 kg: onsite=1.1,transit=0.5,operator=1.5; completed 1 plus all compartments=4.1. Pending=3.1 kg has explicit scenario gap, not zero. Final actual state dispatch extra 1.1, receipt extra 1.6, completion extra 3.1: all compartments zero, total completion 4.1; do not redispatch 2.5 already received. Supplier S=10 kg completed feed requires 0.1 calls initially then matched final replacement 0.41 calls, not 0.51. Operator distillation outputs and residue downstream routes require actual certificates and remain route gaps in this illustration. Internal event F1 due by contract deadline has forecast 4 kWh included in the 100 total; partial actual 1 and pending 3, final actual 5 replaces forecast 4 once: final electricity becomes 101 kWh=363.6 MJ, or 181.8 MJ/service; no purchased support call and no 4+1+5 addition. Follow-up is linked to cp_test_electricity and cp_assessment_output, original Q=2 and unique F1/version settlement. Bench capacity and IPA quantities remain unchanged because this event uses only the separately recorded electricity. Before actual completion disclose pending duty; final event closes only when its report correction is accepted.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_test_electricity | test | test_electricity | foreground_record | meter start/end; interval; W; h; test ID; setup/idle/failure/follow-up tags; common-pool beneficiaries and drivers | Calibrated submeter differences; if power-time is used integrate W*h/1000 to kWh; reconcile interval totals to facility bill without overlap. | MJ | Each event and period end | Original cohort opening through actual settlement; preserve history | Test sites and named operator | per reference flow | Calibration, contracts, original logs and version hashes |
| cp_rig_manufacture | test | rig_manufacture | foreground_record | asset ID; included controller/actuator/frame; N0; finalized manufacture history; eligible R or carried V; C; d; prior draws; cohort beneficiaries; revision evidence; retirement | Whole-asset procurement/configuration and serial-number history; measured test-capacity register in rig-hours, including setup/failure/idle responsibility and retirement settlement. | Item(s) | Each event and period end | Original cohort opening through actual settlement; preserve history | Test sites and named operator | per reference flow | Calibration, contracts, original logs and version hashes |
| cp_di_water | test | di_water | foreground_record | grade; make-up opening/closing; supply; returns; consumption; unused loss; calibrated volume; measured density; leak fate | Calibrated water meter and tank weights; volume times actual density to kg; reconcile stock and route discharge, not an electricity meter. | kg | Each event and period end | Original cohort opening through actual settlement; preserve history | Test sites and named operator | per reference flow | Calibration, contracts, original logs and version hashes |
| cp_ipa_supply | test | ipa_supply | foreground_record | purity; stock opening; fresh supply; recovered returns; used; unused loss; stock closing; upstream posting class; component and gross mass; measured fate | Weigh containers and reconcile a pure-IPA component balance; separately weigh waste mixture and measure IPA fraction; never equate component kg with gross waste kg. | kg | Each event and period end | Original cohort opening through actual settlement; preserve history | Test sites and named operator | per reference flow | Calibration, contracts, original logs and version hashes |
| cp_ipa_treatment | settlement | ipa_treatment | foreground_record | waste ID; original cohort/Q; opening onsite/transit/operator; new generation; dispatch; receipt; completed gross feed; IPA fraction; recovered/residue outputs; supplier S; completion certificate; forecast/version/key | Weighbridge/consignment/custody chain plus operator completed-batch mass and technology record; match original waste IDs and once-only versioned settlement. | kg | Each event and period end | Original cohort opening through actual settlement; preserve history | Test sites and named operator | per reference flow | Calibration, contracts, original logs and version hashes |
| cp_assessment_output | report | assessment_output | foreground_record | contract; object/configuration; programme; accepted report ID/date; original cohort Q; failures; follow-up deadlines | Reconcile signed report acceptance register with contracts and test logs; retain rejected runs and identify their final responsible output cohorts. | Item(s) | Each event and period end | Original cohort opening through actual settlement; preserve history | Test sites and named operator | per reference flow | Calibration, contracts, original logs and version hashes |
| cp_spent_ipa | test | spent_ipa | foreground_record | waste ID; gross mass; IPA fraction; designation date; original Q; compartment opening/closing; dispatch/receipt/completion; unknown fates | Tared container weights and measured composition, chain of custody and operator records; do not infer completion from receipts. | kg | Each event and period end | Original cohort opening through actual settlement; preserve history | Test sites and named operator | per reference flow | Calibration, contracts, original logs and version hashes |
| cp_ipa_air | test | ipa_air | foreground_record | IPA concentration; exhaust flow; time; capture efficiency evidence; air compartment; stock/component reconciliation; nonair fates; uncertainty | Integrate calibrated IPA concentration times matched exhaust volume or validated species mass balance with evidenced fates; no CO2 equation substitution. | kg | Each event and period end | Original cohort opening through actual settlement; preserve history | Test sites and named operator | per reference flow | Calibration, contracts, original logs and version hashes |
| cp_followup | settlement | internal_event_nonexchange | event_register | event F1; original Q; contract deadline; version; matched forecast; pending scope; actual performing process test/report; cp_test_electricity/cp_assessment_output; completion acceptance; unique settlement key | Reconcile contract and actual resource logs; retain pending/unsettled duties without inventing purchased service | event | Every version | Contract opening to finite deadline settlement | Internal test/report performers | Actual replaces matched forecast once; preserve original Q, no extra output | Contract, correction acceptance, resource logs and unique key |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize | all | Allocate cohort-native quantities first; expand eligible inputs q_native/S; add direct/carried vectors; divide original Q once. | cohort native quantity; supplier reference S; direct vector; carried vector V; original Q | Inventory per 1 accepted service | ghg-product-2011 |
| convert_electricity_mj | test_electricity | E_MJ = E_kWh * 3.6 | meter kWh; matched interval | MJ | ghg-product-2011 |
| asset | rig_manufacture | Each manufacture stage is mutually exclusively finalized, eligible unexpanded native, or already-expanded carried vector. Physical transfers/consumption of finalized or carried stock make zero new manufacture calls. For every reusable asset validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C and reconciled original histories; carried V has finite signed environmental components. Do this before every branch. d=0 preserves R,V,C/history without division, even C=0. Positive d requires C>0: native D=R*d/C with R_next=R-D; or carried D_V=V*d/C with V_next=V-D_V; C_next=C-d. Known zero burden avoids division but valid positive use still decrements capacity. Prospective evidenced capacity revisions change C only, preserving histories, R and every V component. Retire actual residual R/V to responsible beneficiaries, not an invented future output. | N0; R; C; d; V; reconciled original histories | D or D_V and updated remaining accounts | ghg-product-2011 |
| custody | spent_ipa; ipa_treatment | Onsite closing=opening+new generation-dispatch; transit closing=opening+dispatch-receipt; operator pending closing=opening+receipt-completion. Record actual returns/transfers/losses separately. Preserve historical original generating Q for old stored waste; never generate opening waste again. Receipt is custody, not completion. Pending treatment has a disclosed conditional scenario or explicit gap; actual completed records replace matched forecast or post one versioned delta, never both. Current operational waste does not acquire lifetime asset shares. | opening compartments; generation; dispatch; receipt; completion; other actual transfers | Separate onsite/transit/operator closings and completed treatment | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| complete | all | No unknown resource/fate/responsibility is zero; route additions require atomic cards, owning protocols, unit conversion and actual chemistry/technology. | Programme, stock/asset/custody reconciliation and gaps |
| quality | assessment_output | Do not equate different test schedules/configurations or quality merely because both count as one. | Acceptance specification and sensitivity strata |
| source_limit | all | UN supports identity only; GHG supports general principles only. All numerical examples are synthetic and incomplete route evidence remains explicit. | Original source scope and foreground records |

## 9. Validation Rules

Reject missing qualifiers, Q<=0/nonfinite, overlapping intervals, nonfinite/negative physical operands, invalid remaining-capacity histories, double expansion, duplicate forecast/actual posting, missing final responsibility and unexplained mass/custody gaps. Direct emissions and waste outputs must have zero supplier calls. Validate service acceptance independently of object pass/fail; disclose any unsupported supplier identity, route, fate or completion. No whole-category completeness claim is permitted from this illustrative route alone.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Service production inventory |
| downstream_use | Goal/scope-compatible service procurement studies |
| allowed_use | Declared programme/configuration, original cohort and observed routes only |
| excluded_use | Universal test intensity, accreditation, legal threshold, avoided failures or automatic product LCA approval |
| required_metadata | All required qualifiers, original Q, source/supplier references, allocation and event versions |
| required_quality_disclosure | Identity/route/fate gaps, pending duties/treatment, time/site scope and uncertainty |
| update_trigger | Changed programme, asset capacity, actual duty settlement, operator technology or corrected records |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp.427–428. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 8344 parent, 83443 and neighboring identities only; no accounting rules |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp.28,31,36,42,62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service unit, boundary disclosure and allocation principles; detailed ledger policies are authored, no sector factors or compliance claim |
