---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-industrial-and-manufacturing-projects
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Engineering services for industrial and manufacturing projects

## 1. Scope and Applicability

This cross-provider category covers engineering designs, plans and studies applying physical laws to BOTH industrial facilities/processes and industrial/manufactured product design. Facility/process strata include mining/metallurgy, petroleum/petrochemicals, microelectronics, textiles/clothing, iron/steel and other manufacturing. Product strata include industrial machinery (including agricultural, construction, mining, metalworking, commercial/service, HVAC and power-transmission machinery), electronic equipment (computers/peripherals, communications, audio/video and semiconductors), electrical equipment (lighting, appliances and components), transportation equipment (motor vehicles, aircraft, trains, marine vessels and space vehicles), and other manufactured products. UN classification supports this category scope only [un-cpc3-2025].

Engineering R&D (81124) and industrial design (83912) are excluded. Standalone engineering advice (83310), building engineering (83321), transport infrastructure (83323), power infrastructure (83324) and separately classified project services need their own applicability review. Engineering an aircraft product is included; engineering an airport infrastructure is not. A mixed contract must separate service functions or disclose unresolved subdivision. No one prototype route, brand or technology limits category coverage.

The service inventory describes resources actually used to deliver the engineering service. Client facility construction, serial product manufacture, feedstocks, lifetime operation and avoided impacts are separately scoped studies. The conditional PA6 prototype, cleaning and tensile-test cards below are an explicit collection path, not a universal recipe. Other actually performed laboratory, pilot, prototype, site or commissioning activities require chemically/physically specific new cards and measured protocols before completeness can be claimed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-industrial-and-manufacturing-projects |
| classification_refs | CPC 3.0 83322 |
| covered_products | Project-linked industrial facilities/process engineering and manufactured-product engineering, all strata in section 1 |
| excluded_products | Engineering R&D; industrial design; unrelated infrastructure/standalone advice; client asset lifecycle |
| representative_product | One contractually defined industrial-machine design deliverable with stated verification scope; illustrative only |
| production_route | Brief and requirements; design/modelling; conditional verification; review, accepted handover and finite contracted corrections |
| market_state | Accepted engineering service deliverable with configuration and duty register |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide a qualified engineering design, plan or study for one declared industrial/manufacturing project or manufactured product |
| How much | One accepted, uniquely identified contract deliverable; original accepted cohort Q must be finite and positive |
| How well | Meet explicitly documented design requirements, technical standards, deliverable completeness and acceptance tests; no invented universal performance |
| How long or cycle | From declared brief/start date to acceptance plus the finite contractual correction/test/commissioning duty window and versioned settlement date; no client asset lifetime denominator |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Industrial and manufacturing project engineering deliverable |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Facility/process or manufactured-product stratum; project/product function and configuration; design stage and included disciplines; deliverable/version; standards/quality and acceptance; geography/site; time window; Q and cohort; internal versus purchased verification; finite follow-up duties; supplier and stock/asset boundary; pending scope |

All qualifiers must appear in dataset metadata or linked process/reference notes. Count support establishes the counting dimension only; service identity remains unverified without a directly compatible product-flow record. Heterogeneous deliverables must not be pooled as interchangeable units.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is exactly 1. All native quantities and signed carried vectors are allocated within original finite cohort and divided by original Q once. |
| energy_conversion | design_electricity; test_electricity; handover_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh × 3.6 = MJ; power-time integration sum(W × h)/1000 yields kWh, then ×3.6. Separate meters and supplier inclusions. |
| material_basis | paper; pa6; ipa; pa6_waste; ipa_waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Convert g/1000 to kg; use measured moisture/purity where relevant. A solvent component balance and gross waste-mixture balance must both close or disclose specific missing fates. |
| capacity_guard | workstation_draw; test_machine_draw | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Before every native, carried, zero-use or zero-burden branch require finite nonnegative N0,R,C,d, 0<=R<=N0 and 0<=d<=C, with reconciled original histories and finite signed carried-vector components. Valid d=0 draws zero without division and preserves R,B,C and history, including C=0 with remaining burden; no no-use revision or retirement is required. Only positive use requires C>0. Positive use with zero burden bypasses burden division but still records C-d. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted project brief, opening physical stocks and immutable original-stage asset histories; identify previously posted and carried manufacture |
| starting_condition_role | Declared foreground collection cut; not a zero-upstream-impact assumption |
| product_classification_scope | Full industrial/manufacturing engineering category in sections 1–2 |
| recursive_input_rule | Purchased same-category engineering remains one specific upstream input with independent compatible supplier scope/S; do not recursively reproduce its internal resources |
| upstream_dataset_requirement | Verify function/configuration, reference quantity S, units, geography, technology, time and inclusions for each eligible native input |
| disclosure | State original Q, time/cut, internal/purchased split, capital/overhead policy, stock histories, pending treatment/duties, route gaps and incomplete UUIDs |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_service | all | Collect actual design, computation, verification, travel, delivery and attributable finite contracted duties. Client process simulations describe designs; they are not automatically actual client fuel, facility construction or lifetime operating exchanges. | ghg-product-2011 |
| boundary_conditional | all | Screen each contract stratum and actual route. Include attributable testing/prototype/site/commissioning resources with new atomic cards where missing. Purchased provider inclusions and internal resources are mutually exclusive for the same stage; unknown scope remains a gap. | ghg-product-2011 |
| boundary_client | all | Do not credit client energy savings, reduced material use or avoided manufacture in service results. Client construction/operation studies need their own goal/scope-appropriate method; counterfactual or intervention claims require separately justified assessment. |  |
| boundary_events | all | Generate, store, dispatch, receive and complete waste treatment as distinct records. Actual old-stock waste treatment retains original generating cohort/Q. Custody receipt is not completion; actual/pending versions replace matched events once. No durable asset-lifetime waste-obligation fraction is permitted. |  |
| boundary_followup | all | Finite internal correction/test/commissioning obligations are nonexchange event records linked to performing resource cards/protocols and original Q. Scenario status is disclosed; actual work supersedes matched forecasts or posts one versioned delta. External services cannot substitute for internal work. |  |

The detailed stock, asset, event-conservation and supplier-expansion algorithms here are authored candidate policy, not quoted UN or GHG mandates. GHG source support is limited to functional service definition, transparent boundary/overhead disclosure and general allocation principles.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| design | Requirements and engineering design | required | Actual defined contract activities; absent routes require evidenced absence | Service production and responsibility attribution | Original accepted Q Item(s); normalize once to 1 Item(s) |
| verification | Contracted engineering verification | conditional | Actual defined contract activities; absent routes require evidenced absence | Service production and responsibility attribution | Original accepted Q Item(s); normalize once to 1 Item(s) |
| settlement | Handover and finite responsibility settlement | required | Actual defined contract activities; absent routes require evidenced absence | Service production and responsibility attribution | Original accepted Q Item(s); normalize once to 1 Item(s) |

### Process: Requirements and engineering design (`design`)

#### Inputs

##### Product flows

###### Alternating current (`design_electricity`)

Metered office/CAD electricity allocated to the original engineering cohort; exclude electricity already inside purchased computing or laboratory services.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × allocated measured office kWh / original Q; purchased-service inclusions removed
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_design_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_design_electricity)
  - Upper: max(H_design_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for design_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Engineering desktop workstation (`workstation_draw`)

Eligible unexpanded manufacturing draw only, by asset-stage ledger; already-posted manufacture and carried-vector physical movements make zero new supplier calls.

- Selected flow: Engineering desktop workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Eligible unexpanded native draw R*d/C / Q; carried-vector and posted physical movements are nonexpandable
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_workstation_draw`
- Sources: `ghg-product-2011`

###### Uncoated chemical-pulp-based woodfree office paper (`paper`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Actual paper consumed or irreversibly lost; stock movements already carrying manufacture do not call a manufacturer again. No pulp composition fraction is assumed.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured consumed kg plus irreversible unused loss kg, assigned to original Q; manufacture status controls eligible native supplier quantity
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper)
  - Upper: max(H_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Subcontract industrial machinery mechanical engineering design service (`subdesign`)

Conditional purchased defined mechanical-design deliverable for an industrial machine; no generic advisory-hour substitution. Other actual engineering specialisms require their own specific card and compatible provider boundary.

- Selected flow: Subcontract industrial machinery mechanical engineering design service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Accepted compatible subcontract deliverable quantity / original Q, with provider reference S verified
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subdesign`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subdesign)
  - Upper: max(H_subdesign)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subdesign
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Contracted engineering verification (`verification`)

#### Inputs

##### Product flows

###### Alternating current (`test_electricity`)

Conditional directly performed prototype/test electricity including attributable setup, failed runs and idle load; exclude purchased-test inclusions.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × assigned measured test/setup/failed/idle kWh / original Q; exclude outsourced inclusions
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

###### Electromechanical universal tensile testing machine (`test_machine_draw`)

Conditional own-machine eligible unexpanded manufacturing share with measured configuration and phase capacity; no assumed machine weight or service life.

- Selected flow: Electromechanical universal tensile testing machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Eligible unexpanded native manufacturing draw R*d/C / Q after valid phase/capacity check; carried vector posts separately once
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_test_machine_draw`
- Sources: `ghg-product-2011`

###### Unfilled polyamide 6 granulate (`pa6`)

Only if this exact material is consumed for a contracted physical prototype; record actual conditioning and printing energy separately; other chemistries and routes need new cards.

- Selected flow: Unfilled polyamide 6 granulate
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured dry/as-received-compatible consumed and irreversibly lost PA6 kg / original Q, with stock manufacturing status
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pa6`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pa6)
  - Upper: max(H_pa6)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pa6
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Propan-2-ol (`ipa`)

Conditional new propan-2-ol for actual test-fixture cleaning; recovered solvent is a physical transfer with no new manufacture. Record purity and mixture basis.

- Selected flow: Propan-2-ol
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured newly supplied IPA component kg / original Q with measured purity conversion; recovered physical transfers have zero new manufacture
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ipa`
- Sources: `ghg-product-2011`

###### Passenger transport by intercity electric railway (`rail`)

Conditional actual engineering site visit by this mode; distance times actual passengers, matched route/geography and provider reference. Other modes get separate cards.

- Selected flow: Passenger transport by intercity electric railway
- Flow property / unit: Transport service / passenger-km
- Amount rule: Sum(actual passengers × evidenced route km) assigned to original cohort / original Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rail`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Uncontaminated polyamide 6 prototype scrap (`pa6_waste`)

Actual separately weighed PA6 generation, including failed specimens, linked to original responsible service Q; storage/dispatch/receipt/completion are separate events.

- Selected flow: Uncontaminated polyamide 6 prototype scrap
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Weighed generated PA6 waste kg / original generating Q; generation output makes zero supplier calls
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pa6_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pa6_waste)
  - Upper: max(H_pa6_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pa6_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent propan-2-ol cleaning solution (`ipa_waste`)

Gross waste solution mass, with independently measured propan-2-ol mass fraction; component mass cannot substitute for gross waste treatment mass.

- Selected flow: Spent propan-2-ol cleaning solution
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured gross spent-solution kg / original generating Q; retain IPA component assay separately; zero supplier calls
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ipa_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ipa_waste)
  - Upper: max(H_ipa_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ipa_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Propan-2-ol, air emission (`ipa_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Only species-specific measured/modelled air fate; stock or solvent balance residual alone never proves air emissions. No supplier expansion.

- Selected flow: isopropanol `fe0acd60-3ddc-11dd-a843-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Species-specific measured/modelled IPA air kg / original generating Q; unknown fates excluded and disclosed; zero supplier calls
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ipa_air`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ipa_air)
  - Upper: max(H_ipa_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ipa_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Handover and finite responsibility settlement (`settlement`)

#### Inputs

##### Product flows

###### Alternating current (`handover_electricity`)

Actual delivery/finite contracted internal correction electricity, charged to original service cohort and Q; pending events remain versioned scenarios, never purchased support sessions.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × actual performing-resource kWh / original service Q; pending duty remains separate version
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_handover_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_handover_electricity)
  - Upper: max(H_handover_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for handover_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Completed mechanical recycling of uncontaminated polyamide 6 scrap (`pa6_recycling`)

Conditional actual operator route: reception, sorting, shredding and remelting/pelletizing to operator gate; compatible S is completed-input gross PA6 kg. Transport outside operator scope is separate. Rejects and downstream pellet use remain explicitly unresolved unless evidenced; no assumed yield or credit.

- Selected flow: Completed mechanical recycling of uncontaminated polyamide 6 scrap
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual completed-input gross PA6 kg / original generating Q, eligible for one compatible completed-treatment supplier expansion
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pa6_recycling`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pa6_recycling)
  - Upper: max(H_pa6_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pa6_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Completed distillation recovery of spent propan-2-ol cleaning solution (`ipa_recovery`)

Only evidenced distillation operator: reception, separation/distillation and recovered-solvent/residue separation to operator gate. S is completed-input gross solution kg of compatible chemistry/concentration, not received-only or recovered IPA kg. Residue downstream fate remains gap unless separately evidenced.

- Selected flow: Completed distillation recovery of spent propan-2-ol cleaning solution
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual completed-input gross spent-solution kg / original generating Q, chemistry/concentration-compatible treatment S; never IPA component kg
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ipa_recovery`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ipa_recovery)
  - Upper: max(H_ipa_recovery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ipa_recovery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Industrial and manufacturing project engineering deliverable (`reference_service`)

Exactly 1 qualified accepted service deliverable after original finite cohort total Q is normalized once; failed/idle/rework responsibility reaches accepted beneficiaries or remains an explicit allocation gap.

- Selected flow: Industrial and manufacturing project engineering deliverable
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_drivers | all | First subdivide direct activities. For a positive shared pool use finite nonnegative drivers across ALL beneficiaries including successful, failed, idle, cancelled and rework responsibility; denominator sum drivers must be finite positive. Known zero pool bypasses division; unknown is not zero. Final failed/idle responsibility must reach actual accepted output cohorts by evidenced causal relationship or remain an explicit gap; zero-output accounts are not final sinks. | ghg-product-2011 |
| allocation_asset | all | Before every branch require finite nonnegative physical N0,R,C,d, 0<=R<=N0 and 0<=d<=C, and reconciled original histories N0=posted+remaining; distinguish physical quantities from separately conserved finite signed environmental-vector histories. Stage representation is exclusively finalized, eligible unexpanded native, or already-expanded carried vector. Valid d=0 gives zero native/vector draw without division and preserves R,B,C and all history, even C=0 with remaining burden. Only for positive use with C>0 may the eligible native stage draw R*d/C and set R_next=R-draw, C_next=C-d, or the carried stage draw B*d/C and set B_next=B-draw, C_next=C-d. Positive use with known zero burden bypasses burden division but still records C-d. Physical movement of finalized/carried manufacture makes zero new calls. Environmental vector B has finite signed components conserved separately; no count/vector substitution. |  |
| allocation_revision | all | Before ALL native/carried/zero-use/zero-burden branches validate finite nonnegative N0,R,C,d, 0<=R<=N0 and 0<=d<=C with reconciled original histories; carried environmental components must be finite and may be signed. Valid d=0 is zero draw without division and preserves R,B,C and history, including C=0 with remaining burden, without requiring revision or retirement merely for no use. Only positive use requires C>0; with known zero burden it still records C-d without burden division. Zero capacity with remaining burden blocks positive use until an evidenced prospective capacity revision or retirement settlement. Revisions conserve remaining native quantities/vectors and all finalized histories; at retirement allocate irrecoverable residual to evidenced responsible beneficiaries or disclose gap. No automatic default life or mass. |  |
| allocation_stock | all | Opening physical stock excludes historically consumed/lost portions, not merely finalized manufacture. For each consumed or irreversibly lost portion select exactly one manufacturing status: eligible unexpanded native q (compatible supplier once), previously posted manufacture (zero new manufacture), or carried vector (post vector directly once; physical transfer nonexpandable). Unknown status blocks completeness. Unused irreversible losses retain original cohort responsibility; do not omit them. |  |
| allocation_no_credit | all | Keep delivered service output, retained prototype property and recovered solvent ownership distinct. No assumed co-product yield, recycling credit or client savings. If another valuable function exists, subdivide or document justified consistent allocation with sensitivity before comparing services. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_design_electricity | design | design_electricity | Primary records | meter IDs; start/end kWh; CAD workstation interval; cohort IDs; all-beneficiary activity drivers; provider/voltage/region; purchased-service exclusions | calibrated electricity meters and interval reconciliation | MJ | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_workstation_draw | design | workstation_draw | Primary records | asset ID; CPU; GPU; memory; storage; included monitor/peripherals; original N0; R; stage history; C; d; burden representation; supplier S | configuration audit and original asset register with metered busy hours | Item(s) | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_paper | design | paper | Primary records | lot/grade; opening stock; receipts; physically consumed historical stock; issues; unused irreversible losses; closing mass; manufacture posted/carried/unexpanded status | weighed stock reconciliation and printing issue records | kg | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_subdesign | design | subdesign | Primary records | contract; machine/function; deliverable ID/version; accepted scope; amount; provider geography; supplier S; inclusions; overlap exclusions | signed scope, acceptance and supplier dataset review | Item(s) | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_test_electricity | verification | test_electricity | Primary records | meter ID; interval kWh; test/run IDs; successful/failed/idle intervals; prototype type; responsible original cohort; supplier exclusions | submeter and test log reconciliation | MJ | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_test_machine_draw | verification | test_machine_draw | Primary records | asset serial; frame/load cell/grips/controller scope; original N0; R; prior finalized draws; C; occupied d; all runs/idle beneficiaries; representation; supplier S | asset configuration, usage counter and immutable phase register | Item(s) | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_pa6 | verification | pa6 | Primary records | lot; PA6 grade; additive declaration; dry/as-received basis; opening/receipt/issue/closing masses; retained prototype mass; waste mass; historical manufacture status | calibrated balance and material/prototype reconciliation | kg | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_ipa | verification | ipa | Primary records | lot; purity mass fraction; new/recovered source; opening and closing component masses; gross mixture masses; cleaning issues; measured fate fractions; unknown fate | weighing, assay and compartment transfer ledger | kg | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_rail | verification | rail | Primary records | journey/date; passengers; route distance; purpose/cohort; class; geography; operator boundary; supplier S | tickets plus evidenced route distance | passenger-km | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_pa6_waste | verification | pa6_waste | Primary records | waste lot; original generating cohort/Q; generation mass/date; storage opening/closing; dispatch; receiver receipt; completed mass; pending mass; destination | balance tickets and chain-of-custody register | kg | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_ipa_waste | verification | ipa_waste | Primary records | waste lot; gross solution mass; measured IPA fraction; water/other component records; original cohort/Q; storage/dispatch/receipt/completion dates/masses; unknown components | weighing, laboratory assay and custody evidence | kg | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_ipa_air | verification | ipa_air | Primary records | chemical species; air compartment; sampled concentrations; air flow; duration; control recovery; model version; uncertainty; unknown nonair fates | validated species-specific sampling/model separate from mass residual | kg | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_handover_electricity | settlement | handover_electricity | Primary records | original service/cohort Q; duty event ID; deliverable version; deadline; performing resource interval; measured kWh; actual/pending/cancelled status; superseded record | event register joined to meters and original acceptance | MJ | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_pa6_recycling | settlement | pa6_recycling | Primary records | operator/process technology; original waste lot/Q; custody receipt; completion certificate; completed-input gross kg; operator stages; rejects/outputs; supplier S; duplicate-posting key | operator mass records and specific completed-treatment dataset audit | kg | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_ipa_recovery | settlement | ipa_recovery | Primary records | operator chemistry/concentration acceptance; gross input; original waste cohort/Q; assay; receipt versus completion dates/masses; distillate/residue outputs; supplier S; scenario version replacement | completion certificate, component/gross balances and specific supplier audit | kg | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |
| cp_reference_service | settlement | reference_service | Primary records | contract ID; original cohort; accepted Q; project/product class; deliverable versions; function/quality; dates; signoff; finite duties; failures/idle/rework assignment | contract, acceptance and versioned finite-duty register | Item(s) | Each event/interval and cohort close | Original contract window plus attributable finite duty/treatment settlement | Actual office/site/lab/operator and original responsible cohort | per declared reference flow | Raw signed records, calibration/assay/configuration, provider scope, unresolved fields and original histories |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_native | all | Only eligible unexpanded upstream PRODUCT/SERVICE INPUTS may call a compatible supplier: allocated q_native/S, S finite positive with compatible unit/function/boundary. Normalize total by original Q once. Direct emissions, waste generation outputs, reference output and posted/carried physical movements make ZERO supplier calls. Carried signed vectors post directly once; they are not S. | q_native; S; Q; representation | per-service inventory |  |
| calc_energy | electricity | E_MJ=3.6*(end_kWh-start_kWh), or 3.6*sum(W*h)/1000 with actual interval load, not nameplate by default. Reconcile office/test/follow-up and outsourced exclusions. | kWh; W; h | MJ |  |
| calc_solvent | ipa; ipa_waste; ipa_air | Use one IPA-component basis: opening+new+recovered_in=closing+recovered_out+IPA_in_waste+evidenced_air+evidenced_other+unknown. IPA_in_waste=gross_solution_kg*measured_fraction. Independently reconcile water/other components and gross mixture. No unknown-to-air assumption; recovered charge has no new manufacture. | component and gross masses; fractions; species/fates | kg |  |
| calc_events | settlement | On-site physical stock W_site_end=W_site_open+generation-dispatch-other_evidenced_site_out; in-transit stock T_end=T_open+dispatch-receipt; operator stock O_end=O_open+receipt-completed-other_evidenced_operator_out. Outstanding responsibility is the sum of these compartments; supplier treatment q uses actual completed eligible input only. Pending scenarios are separate versions. Actual matched completion replaces scenario or posts one documented delta; it does not add an additional scenario. Preserve original generating Q for historical waste. | generation/storage/dispatch/receipt/completion; original Q | actual and pending inventory |  |
| calc_duty | handover_electricity | Join each finite internal duty ID to actual performing resources. Retain pending scenario and status; update original-cohort inventory by version replacement or delta once. Cancellation removes matched forecast, not actual consumed resources. | event IDs; actual resource quantities; original Q | original-cohort inventory |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all | Unverified UUIDs/support fields remain absent. Do not infer matching engineering service from count or compatible units. | Official direct objects and intact response/receipt hashes; explicit unresolved list |
| dq_completeness | all | Screen actual stratum, chemistry, travel, utilities, capital, retained prototypes and finite duties. Add missing atomic rows before claiming complete; evidence absence, never equate unknown to zero. | Contract-route checklist and row/protocol reconciliation |
| dq_sources | all | No universal default amounts, machine weights/lives, chemistry fractions, yields or client savings. Explicitly label examples synthetic and disclose applicable source limits. | Actual measurements, versioned calculations and source-role audit |

### Synthetic conservation examples (not defaults)

All values below are synthetic. Original homogeneous accepted cohort Q=2 deliverables. A 36 MJ shared office pool has direct design driver 6 h, failed test 2 h and idle 2 h; evidenced causal responsibility assigns all three to this accepted cohort (10 h), so 36/2=18 MJ per service. No zero-output sink remains. With compatible electricity supplier S=9 MJ, 36/9=4 supplier units per cohort and 2 per service. An independently evidenced internal finite correction consumes 4 MJ while a second duty forecast is 6 MJ: partial actual electricity=(36+4)/2=20 MJ; pending=6/2=3 MJ. When that second event actually uses 8 MJ, replace 6 with 8 (or add delta 2 once to scenario-inclusive view); final actual=(36+4+8)/2=24 MJ and pending=0. Each duty links to cp_handover_electricity. Direct generation/emission outputs never call suppliers.

Synthetic native asset stage: N0=1 workstation, historically finalized 0.4, remaining unexpanded R=0.6, C=120 occupied hours. Valid d=30 h gives draw=0.15 Item(s), R_next=0.45 and C_next=90 h. Compatible manufacturer S=3 Item(s) gives 0.15/3=0.05 supplier units per cohort, 0.025 per service. History 0.4+0.15+0.45=1 is conserved. A separately already-expanded tensile-machine stage has original abstract environmental component 10 u (u is an explicitly abstract component unit), historically posted 4 u, B=6 u and C=120 h. The same valid d=30 draws 1.5 u, leaves 4.5 u/C=90 h, posts 0.75 u per service and makes zero new manufacturer calls. These are alternative stage representations, not double entries for one stage. A prospective revision of remaining C from 90 to 180 h preserves native R=0.45 or carried B=4.5 u and prior histories. If next d=60 h, native draw=0.15 and R=0.30, or carried draw=1.5 u and B=3 u, leaving C=120 h. Retirement then settles native 0.30 or carried 3 u to evidenced responsible cohorts (otherwise explicit gap), conserving original-stage totals. Never divide positive residual by zero C; exhausted zero burden still records the valid remaining capacity.

Synthetic paper history: original 10 kg manufactured and already posted; 4 kg physically consumed historically, so opening physical stock is 6 kg, not zero. Current accepted cohort consumes 2 kg and irreversibly loses 1 kg unused; closing stock=3 kg. Original manufacturing history stays posted; those 3 kg current movements make zero new manufacturer calls. Their actual waste destinations must be separately evidenced; no false air or treatment closure is claimed. Alternative unexpanded stock would call its compatible supplier once for consumed/lost portions; carried stock would post its bound vector once.

Synthetic conditional solvent route on one IPA-component basis: 1.0 kg new pure IPA plus 0.2 kg recovered IPA enters; closing 0.1, recovered-out 0.2, measured IPA in waste 0.6, independently evidenced IPA-to-air 0.2 and unknown fate 0.1 kg sum to 1.2. Only new 1.0 kg acquires manufacture. Waste gross mass is 1.0 kg comprising measured 0.6 kg IPA plus 0.4 kg water; the 0.4 kg water addition must have its own actual water-grade input card/protocol before completeness. At partial settlement all 1.0 kg is received, only 0.5 kg gross completed, and 0.5 kg pending; compatible completed-input S=2 kg calls 0.25 supplier units per cohort, 0.125 per service. Later remaining 0.5 kg actually completes: final 1/2=0.5 supplier units per cohort, 0.25 per service, pending=0; replace pending matched version once. IPA 0.1 kg fate, operator residues/downstream route and water-card identity remain explicit gaps, so this example is arithmetically reconciled with unknown compartments, not environmentally complete. Old stored lots retain their historical generating Q, never this current Q by convenience.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validation_reference | all | Reject missing qualifiers, incompatible mixed Q, nonfinite/nonpositive original Q, output other than exactly 1 or repeated normalization. |  |
| validation_inventory | all | Every actual resource/waste/species has one atomic card, process-owned collection protocol, correct native unit and compatible supplier boundary or explicit unresolved gap. Purchased/internal overlaps, species inferred from residual and missing actual material/water routes prevent completeness. |  |
| validation_ledgers | all | Before every native/carried/zero-use/zero-burden branch require finite nonnegative N0,R,C,d, 0<=R<=N0 and 0<=d<=C, and reconciled original histories; reject invalid states before applying any bypass. Valid d=0 must draw zero without division and preserve R,B,C and history, even C=0 with remaining burden, without forcing no-use revision or retirement. Only positive use requires C>0; positive use with zero burden still records C-d. Reject draws beyond burden/capacity, rewritten finalized history, duplicate manufacture/vector expansion, missing irreversible losses or failed/idle final responsibility. Preserve exclusive native/carried representation. Signed finite environmental vectors are not nonnegative physical counts. |  |
| validation_events | all | Require generation/custody/completion distinction, exact original cohort/Q, compatible completed-input treatment S and once-only matched event/version settlement. Pending/scenario and unresolved fates stay explicit; never claim actual complete inventory from receipts or forecast alone. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Compatible engineering-service input with declared design/function/stage and supplier S |
| allowed_use | Service resource-footprint studies and compatible downstream inventories with explicit uncertainty |
| excluded_use | Universal service average; client asset/product lifecycle proxy; engineering R&D; industrial aesthetics; unqualified avoided-impact claim |
| required_metadata | Reference qualifiers, original Q, source/supplier pins, route/asset/stock/event histories and settlement version |
| required_quality_disclosure | UUID and route gaps, pending duties/treatment, unknown fates, overhead/capital policy, allocation sensitivity and measurement uncertainty |
| update_trigger | Scope/technology/configuration/acceptance change, new actual duty or completion, supplier change, capacity revision, corrected measurement |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes (30 June 2025), PDF pp.422–424; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Engineering parent/leaf and adjacent exclusions only; no LCA formulas, default inventory or legal/current technology claim |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.30,33,38,44,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional service definition, boundary/overhead disclosure and allocation principles only; greenhouse-gas accounting scope, not a complete engineering LCA PCR or empirical default. Detailed conservation algorithms and example routes are authored candidate policy. |
