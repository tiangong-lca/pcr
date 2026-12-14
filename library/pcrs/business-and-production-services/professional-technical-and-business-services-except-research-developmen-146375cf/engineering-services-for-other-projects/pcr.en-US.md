---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-other-projects
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Engineering services for other projects

## 1. Scope and Applicability

This category covers project-specific application of physical laws and engineering principles to design, develop and utilize machines, materials, instruments, structures, processes and systems not elsewhere classified. It includes outdoor sport/recreation facilities, natural-gas and steam distribution projects, other utilities n.e.c., and other residual systems/processes/facilities/products with related designs, plans and studies. Provider size, profession, contract label, digital/paper delivery and location do not narrow this full category. [un-cpc3-engineering-2025]

Positive residual qualification must describe the actual project function and exclude: building projects 83321 (including stadium/arena buildings); industrial/manufacturing facilities/processes and manufactured-product engineering 83322; transport infrastructure including oil/gas transportation 83323; electricity generation/transmission/distribution including cogeneration 83324; telecommunications/broadcasting 83325; waste management including industrial wastewater 83326; and water/sewerage/drainage 83327. Natural-gas distribution is distinguished from gas transportation and extraction/refining by documented network function, not pipe material. Steam distribution is distinguished from electricity generation/cogeneration. Outdoor sport/recreation engineering is distinguished from building engineering, landscape architecture and site master planning by the commissioned engineering function. Partition mixed engagements into documented functions; do not route all ambiguous work to this residual card. Exclude independent advisory/testimony 83310, overall construction project management 83330, standalone testing 8344, engineering R&D 81124, industrial design 83912 and construction itself. [un-cpc3-engineering-2025]

The candidate operational choices below are authored service-accounting requirements informed by the limited general principles in the GHG standard; they are not UN rules or empirical technology defaults. A desk-design example cannot exclude field/laboratory work, actual physical intervention or finite retained engineering duties.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-other-projects |
| classification_refs | CPC 3.0 83329; semantic residual scope only, mapping acceptance separate |
| covered_products | Full residual project-specific engineering designs/plans/studies and contracted development/utilization duties stated in section 1 |
| excluded_products | Neighboring and separate activities listed in section 1; client construction/operation outside engineering duties |
| representative_product | One qualified engineering deliverable package for a documented steam-distribution network; illustrative, not category limit |
| production_route | Requirements and boundary qualification → engineering calculation/design → conditional field/lab verification → delivery → finite corrections/closeout |
| market_state | Contract-specific professional engineering service; no universal project size, material recipe or performance guarantee |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Qualified contracted engineering package for one explicitly residual project function |
| How much | 1 completed qualified engineering package |
| How well | Documented design/study function, technical deliverables, accuracy/review and acceptance criteria; acceptance of deliverables is not proof of client environmental benefit |
| How long or cycle | Declared contract period plus finite retained correction/verification duties with dates and closure evidence |
| reference_flow_link | `eng_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified engineering package for other projects |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | residual project function and neighbor exclusions; contract and deliverable scope; magnitude and technical performance; quality and acceptance criteria; contract period and finite duties; geography/site and technology; original cohort Q and resource ownership; boundary exclusions and unresolved gaps |

Declare every qualifier in package metadata, process notes or equivalent fields. Item support measures count only; it does not verify service identity. Cohort original Q is finite positive, with identical qualifiers; heterogeneous engineering deliverables are not pooled without demonstrated functional equivalence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount = 1; native activities are collected over original cohort Q and normalized once. |
| `energy_conversion` | electricity inputs | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh=sum(W*h)/1000; MJ=kWh*3.6. Keep meter interval, supplier scope and sharing records. Heat energy is not service activity. |
| `native_unit` | all other rows | Declared row property | native row unit | Use recorded native mass/count/person.km; measured density converts m3 to kg with temperature and grade, never assumed machine mass. Supplier S uses the same basis; no implied unit support identity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Qualified project brief, actual starting design/data, existing stock/asset histories and inherited event duties |
| starting_condition_role | Foreground starting records, not burden-free inputs |
| product_classification_scope | Residual engineering service function; distinguish client system |
| recursive_input_rule | Purchased same-category service is a separate compatible input; stop recursive foreground tracing at documented supplier boundary and never erase upstream burden |
| upstream_dataset_requirement | Compatible product/service, native S, geography/time, included stages, no duplicate manufacture/operation/treatment |
| disclosure | Actual service qualifiers, full residual qualification, included overhead/capital, existing histories, pending finite duties, actual/scenario versions, missing identities/routes |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_function` | all engineering delivery | Include attributable requirement definition, modelling/design/development, field/laboratory verification, communication, actual subcontracting, corrections and finite retained duties needed for the declared service. Record actual resource ownership and avoid duplicate subcontractor inclusions. This is an authored candidate service boundary informed by general GHG principles, not a universal empirical engineering recipe. | `ghg-product-standard-2011` |
| `boundary_client` | designed project | Engineering resource footprint is distinct from constructing, operating or retiring the client project. Materials, gas throughput or steam losses in the designed network are not own engineering exchanges unless actually used/tested/handled within the declared engineering work. A client project LCA needs its own goal/scope-appropriate method; avoided-impact or intervention claims need separately justified counterfactual/consequence analysis, with no automatic design-success credit. | `ghg-product-standard-2011` |
| `boundary_completeness` | conditional work | Inventory cards below illustrate actual atomic resources and do not limit the full residual category. Screen office, remote computing, field/lab tests, travel, heating/cooling, instruments, samples/prototypes, exact fuels/chemicals/refrigerants, packaging, direct species, waste and finite obligations. Add every actually present exact card and process-owned protocol before declaring completeness; missing identity, fate or treatment route is an explicit gap, never zero. No material composition, life, emission factor, disposal route or default intensity is prescribed. | `ghg-product-standard-2011` |
| `boundary_waste` | waste duties | Waste generation is not treatment. Preserve generating cohort and original finite positive Q through onsite storage, dispatch, operator receipt, actual completion and pending/scenario states. Prior stored waste may receive actual treatment charged to its historical generating Q. Operational treatment cannot acquire durable asset-lifetime shares; actual finite contractual treatment/support is an event obligation. Matched actual replaces scenario or posts a versioned delta once. Report unresolved disposal of residues separately; no presumed recycling credit. | `ghg-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `eng` | Engineering production and attributable support | required | All qualified deliveries | service resource account | Original service cohort Q; reference output 1 |
| `field` | Field/laboratory engineering verification | conditional | Actual contracted verification, not all client operations | service resource account | Original service cohort Q; reference output 1 |
| `followup` | Finite internal follow-up | conditional | Actual finite retained duties | service resource account | Original service cohort Q; reference output 1 |
| `treatment` | Actual waste treatment | conditional | Evidence of completed specific route | service resource account | Original service cohort Q; reference output 1 |

### Process: Engineering production and attributable support (`eng`)

#### Inputs

##### Product flows

###### Alternating current (`eng_electricity`)

Engineering computing, lighting or cooling actually used; separate supplier computing energy from local meters.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Metered kWh multiplied by 3.6; split shared energy before supplier expansion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eng_electricity`
- Sources: `ghg-product-standard-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_eng_electricity)
  - Upper: max(H_eng_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for eng_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Engineering desktop computer, including declared peripherals (`desktop_asset`)

Owned/shared desktop used for engineering; not an unspecified computer collection.

- Selected flow: Engineering desktop computer, including declared peripherals
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native manufacturing draw D or direct carried vector D_V under asset rule; physical use of already posted manufacture creates zero new supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_desktop_asset`
- Sources: `ghg-product-standard-2011`

###### Uncoated woodfree chemical-pulp-based office paper (`paper_input`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

This actual paper grade is used for project drawings/documents; other grades need separate exact cards. Chemical-pulp-based does not prescribe a zero mechanical-pulp fraction.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Physical issued mass with opening-stock histories; only eligible unexpanded manufacture q invokes its compatible supplier.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_input`
- Sources: `ghg-product-standard-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_input)
  - Upper: max(H_paper_input)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger transport by intercity electric railway (`rail_transport`)

Actual rail journey attributable to engineering service; other modes require distinct cards.

- Selected flow: Passenger transport by intercity electric railway
- Flow property / unit: Passenger distance / person.km
- Amount rule: Actual passenger count times route kilometres with project share; supplier boundary must match person.km.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail_transport`
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Product flows

###### Qualified engineering package (`eng_service`)

One accepted qualified package with recorded residual function and finite retained duties; no supplier call for reference output.

- Selected flow: Qualified engineering package for other projects
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_eng_service`
- Sources: `un-cpc3-engineering-2025`; `ghg-product-standard-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Discarded uncoated woodfree office paper (`paper_waste`)

This separately segregated paper waste is generated by engineering documents.

- Selected flow: Discarded uncoated woodfree office paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Weighed generated mass and custody ledger; no upstream supplier expansion of waste output.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-product-standard-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Field/laboratory engineering verification (`field`)

#### Inputs

##### Product flows

###### Alternating current (`field_electricity`)

Actual field test, measurement, simulation demonstrator or mobile equipment charging in contracted engineering scope.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Field submeter kWh times 3.6, excluding energy included in a purchased test service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_field_electricity`
- Sources: `ghg-product-standard-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_electricity)
  - Upper: max(H_field_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for field_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electronic pressure data logger (`pressure_logger`)

Actually used pressure instrumentation for gas/steam utility or other residual engineering tests; no universal category equipment.

- Selected flow: Electronic pressure data logger
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Draw native manufacture D or carried D_V with asset state; use compatible range/configuration supplier only.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pressure_logger`
- Sources: `ghg-product-standard-2011`

###### Compressed molecular nitrogen gas (`nitrogen_input`)

Actual inert-gas pressure/purge test chooses this gas and verified chemistry; not natural-gas network throughput.

- Selected flow: Compressed molecular nitrogen gas
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: New supplied nitrogen kg versus recovered reusable nitrogen kg separately; native supply eligible once and transfers do not create manufacture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_nitrogen_input`
- Sources: `ghg-product-standard-2011`

###### Municipally supplied drinking-quality water (`test_water`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This row uses only native kilograms and verified potable municipal-network supply; it adopts neither an auxiliary volume conversion nor a default density, and does not extend to native-volume rows.

Actual hydraulic test uses this supplied grade; this is neither all water nor client operating water.

- Selected flow: Tap water `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Calibrated volume times measured compatible density; distinguish new fill from recirculation and retained circuit water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_test_water`
- Sources: `ghg-product-standard-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_test_water)
  - Upper: max(H_test_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for test_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Collected hydraulic-test wastewater from drinking-quality water (`hydrotest_wastewater`)

Actually generated wastewater with measured composition and contamination status; no automatic benign discharge claim.

- Selected flow: Collected hydraulic-test wastewater from drinking-quality water
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Gross collected waste mass; component concentrations cannot replace gross mass; treatment pending until actual route card/operator evidence.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hydrotest_wastewater`
- Sources: `ghg-product-standard-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hydrotest_wastewater)
  - Upper: max(H_hydrotest_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hydrotest_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Molecular nitrogen released to air (`nitrogen_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Only evidenced molecular-nitrogen vent to air; cylinder/circuit disappearance alone is insufficient.

- Selected flow: dinitrogen `fe0acd60-3ddc-11dd-aad2-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Species-specific measured vent or validated nitrogen balance with explicit air/non-air compartments; zero supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_nitrogen_air`
- Sources: `ghg-product-standard-2011`

### Process: Finite internal follow-up (`followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Finite contracted internal correction, query response or verification after delivery; event register is not an exchange.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual follow-up meter kWh times 3.6; replace matching forecast once under original service Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_followup_electricity`
- Sources: `ghg-product-standard-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual waste treatment (`treatment`)

#### Inputs

##### Product flows

###### Completed mechanical repulping of segregated uncoated office-paper waste (`paper_pulping`)

Only where evidenced operator actually completes mechanical repulping for this paper stream. Entry is accepted segregated waste; included receiving, storage, pulping, screening and product/residue custody at operator gate. No default route/yield/credit; other technology needs its own card.

- Selected flow: Completed mechanical repulping of segregated uncoated office-paper waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual completed-input kg matched to original generating cohort; received-input supplier S is incompatible unless boundary is reconciled.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_pulping`
- Sources: `ghg-product-standard-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_pulping)
  - Upper: max(H_paper_pulping)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_pulping
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_pool` | shared resources | First subdivide and assign actual dedicated resources. For each positive shared pool use finite nonnegative causal drivers w_i for every beneficiary, including failed/reworked work and reserved idle responsibility, with finite positive sum(w_i). Allocate pool*w_i/sum(w_i) before expansion. Known zero pool bypasses division after valid state checks; unknown pool/driver is not zero. A zero-output intermediate account is not a final sink: transfer failures/idle to actual responsible output cohorts, or disclose unresolved responsibility. Explain physical driver and test alternatives; fallback economic allocation requires explicit justification and sensitivity. | `ghg-product-standard-2011` |
| `allocation_asset` | each reusable manufacturing stage | Keep original native manufacture N0, finalized original-stage histories, remaining native R OR already-expanded finite signed environmental vector V, and remaining compatible capacity C. Before EVERY branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original histories and finite signed V components. Stage states are mutually exclusive: finalized; eligible unexpanded native remainder; already-expanded carried vector. Valid d=0 preserves R,V,C/history without division even if C=0 and burden remains. Positive d requires C>0. Native D=R*d/C, R_next=R-D; carried D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known-zero burden/vector bypasses division after validation, still decrementing capacity for positive use. Native D may invoke only the compatible manufacture supplier; carried D_V posts directly with zero supplier calls. Physical movement/use of finalized or carried manufacture is nonexpandable. Revisions are evidenced prospectively and change C ONLY, preserving N0, finalized history, R and every V component. Retire by settling conserved residual R/V to evidenced responsible cohorts, never erase or rewrite past burdens. | `ghg-product-standard-2011` |
| `allocation_stock` | existing consumables | Separate prior physical consumption from finalized manufacture: opening physical stock = prior purchases minus physical use/loss, not minus previously finalized manufacture. Trace each manufacturing portion as finalized, eligible native or carried. Consumption and irreversible unused stock loss draw the appropriate remaining native/vector once; do not repeat already finalized manufacture and do not omit unused irreversible loss. Physical mass balance and environmental stage ledger are separate conserved accounts. Recovered gas/water internal transfers acquire no new manufacture; neither disappearance nor closed gross balance proves an air fate. | `ghg-product-standard-2011` |
| `allocation_expand` | supplier calls and final result | For each cohort, allocate native resources first. Only eligible upstream product/service INPUT q_native can call a compatible upstream dataset with finite positive supplier reference S in the same unit, grade, completed-input basis, place/time and included stages: contribution=(q_native/S)*supplier_vector. S is distinct from carried V and may differ from one. Direct elementary emissions, waste generation OUTPUTS and reference output make zero supplier calls; actual route treatment is a separate input. Add direct and carried cohort vectors, then divide once by original finite positive Q; reference output is fixed at one service. Per-reference displayed arithmetic is equivalent reporting, never a second normalization. Keep native, carried and expanded dimensions separate. | `ghg-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_eng_service` | `eng` | accepted service output | contract and deliverable register | contract ID; residual project function; all neighbor decisions; technical scope; size; accuracy; acceptance; dates; original Q; failures/rework responsibilities; finite event IDs | Reconcile accepted deliverables and signed brief, not invoice count alone | Item(s) | each qualified delivery and revision | contract through finite closure | all responsible provider sites | Q=sum equivalent accepted packages; allocate failed/rework/idle to responsible Q | brief, acceptance and event audit |
| `cp_eng_electricity` | `eng` | Alternating current | foreground resource/custody ledger | meter ID; opening/closing kWh; calibrated power W; duration h; workstation/project activity; idle intervals; supplier exclusions | Submeter or integrate calibrated W over logged hours; reconcile office main meter. Mandatory aggregation calculation: Sum nonoverlapping meter intervals, allocate uncovered shared pool to all responsible cohorts. | MJ | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_desktop_asset` | `eng` | Engineering desktop computer, including declared peripherals | foreground resource/custody ledger | asset serial; CPU; memory; storage capacity; GPU; monitor/peripheral inclusion; N0; finalized stages; R or V; C; d; idle/failure beneficiaries; revision and retirement records | Asset register plus configuration invoice and logged service-capacity history; no assumed mass or life. Mandatory aggregation calculation: Reconcile original stage histories and capacity for each asset before cohort draws; no book-value proxy. | Item(s) | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_paper_input` | `eng` | Uncoated woodfree chemical-pulp-based office paper | foreground resource/custody ledger | paper grade; opening purchased kg; previously consumed kg; finalized manufacture kg; eligible remainder; carried vector; new receipts; issued kg; unused stock loss kg; closing kg; dry/wet basis | Weigh issues and stock; verify invoices and historic manufacture posting separately from physical use. Mandatory aggregation calculation: Opening physical stock + receipts = consumed + irreversible loss + closing stock; settle manufacture stage once. | kg | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_rail_transport` | `eng` | Passenger transport by intercity electric railway | foreground resource/custody ledger | ticket; traveller count; actual route km; date; project purpose; other beneficiary shares; supplier boundary | Reconcile travelled tickets and itinerary; exclude refunded untravelled tickets from distance. Mandatory aggregation calculation: Sum actual person.km once across beneficiaries and projects. | person.km | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_paper_waste` | `eng` | Discarded uncoated woodfree office paper | foreground resource/custody ledger | origin cohort and original Q; opening onsite kg; generated kg; dispatched kg; operator received/completed kg; closing onsite/operator pending kg; route; document ID | Weighed segregated bins, dispatch slips and operator receipts/completion records; track compartments independently. Mandatory aggregation calculation: Separate generation, dispatch, receipt and completed treatment by event ID and original cohort. | kg | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_field_electricity` | `field` | Alternating current | foreground resource/custody ledger | test ID; location; instrument; charger meter; opening/closing kWh; local generator exclusion; supplier included energy; idle duty | Calibrated test/charging meter with event log and equipment boundary. Mandatory aggregation calculation: Sum actual events; include failed tests and retained standby in responsible original cohorts. | MJ | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_pressure_logger` | `field` | Electronic pressure data logger | foreground resource/custody ledger | serial; pressure range; accuracy; channels; sensor inclusion; calibration; original N0; finalized history; R or V; C; actual d; failed tests; capacity revision; retirement | Instrument register, calibration certificate and actual test-hours log. Mandatory aggregation calculation: Validate each asset and allocate actual service-capacity draw, including failed/idle responsibility. | Item(s) | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_nitrogen_input` | `field` | Compressed molecular nitrogen gas | foreground resource/custody ledger | cylinder ID; molecular identity; purity; tare/gross; beginning/end cylinder kg; new charge; recovered charge; circuit inventory; air vent; recovery; unknown fate; stock posting history | Calibrated cylinder balance and gas mass-flow totalizer with compartment transfer records. Mandatory aggregation calculation: Close cylinder and circuit balances separately; pair every recovered transfer; unknown fate remains a gap. | kg | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_test_water` | `field` | Municipally supplied drinking-quality water | foreground resource/custody ledger | water grade; calibrated water meter; opening/closing m3; density kg/m3 and temperature; new fill; recirculation; circuit opening/closing kg; wastewater kg; losses/fates | Water meter and weighed reservoir with density/temperature records; no electricity-meter substitution. Mandatory aggregation calculation: Count new supplied water once; reconcile new fill plus opening circuit against retained water and each documented fate. | kg | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_nitrogen_air` | `field` | Molecular nitrogen released to air | foreground resource/custody ledger | test ID; nitrogen identity; vent meter kg; recovery kg; circuit kg; verified air destination; non-air destination; unknown kg; uncertainty | Record actual vent outlet and calibrated nitrogen flow measurement; do not apply a combustion CO2 formula. Mandatory aggregation calculation: Sum evidenced air vents only and retain unknown residual separately. | kg | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_hydrotest_wastewater` | `field` | Collected hydraulic-test wastewater from drinking-quality water | foreground resource/custody ledger | original cohort Q; test-water grade; gross kg; composition; contamination; onsite opening/generated/dispatched/closing kg; received/completed/pending kg; route and permit evidence | Weigh collection tank and sample actual composition; verify each custody compartment and actual route. Mandatory aggregation calculation: Keep generating responsibility and original Q; incomplete downstream route blocks complete dataset claims. | kg | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_followup_electricity` | `followup` | Alternating current | foreground resource/custody ledger | event ID; original cohort Q; finite duty scope/dates; person-hours; actual meter kWh; linked equipment rows; forecast version; actual version; settlement ID; remaining pending | Internal work log plus actual meter readings; add actual equipment/travel/material row links, not purchased support-session proxies. Mandatory aggregation calculation: Assign every event resource to original responsible cohort; settle forecast/actual at event identity once. | MJ | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |
| `cp_paper_pulping` | `treatment` | Completed mechanical repulping of segregated uncoated office-paper waste | foreground resource/custody ledger | generating event Q; prior stored waste kg; dispatched/received/completed kg; completion certificate; included pulping/screening stages; supplier reference S; recovered pulp/residue kg; downstream routes; forecast/actual versions | Operator completion record, process technology evidence and supplier boundary verification; receipt alone is insufficient. Mandatory aggregation calculation: Post completed-input share once; keep received-not-completed pending, reconcile output/residue fates and downstream gaps. | kg | each event or metering interval | original cohort and relevant historical opening to final closure | actual provider/operator sites, asset and event IDs | per declared reference flow | calibration, invoices/primary records, reconciled histories, uncertainty and actual scope |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_native` | eligible product/service input | Allocate cohort native q first; expand q/S for finite positive compatible supplier S, then add direct/carried vector and normalize whole cohort once by original Q | q, S, supplier vector, direct/carried vectors, Q | environmental vector per 1 qualified package | `ghg-product-standard-2011` |
| `calc_power` | electricity | kWh=sum(W*h)/1000; MJ=3.6*kWh, or MJ=3.6*(closing-opening kWh); reconcile disjoint scopes | calibrated W; hours h; meter kWh; cohort shares | native allocated MJ | `ghg-product-standard-2011` |
| `calc_asset` | reusable manufacture | Keep original native manufacture N0, finalized original-stage histories, remaining native R OR already-expanded finite signed environmental vector V, and remaining compatible capacity C. Before EVERY branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original histories and finite signed V components. Stage states are mutually exclusive: finalized; eligible unexpanded native remainder; already-expanded carried vector. Valid d=0 preserves R,V,C/history without division even if C=0 and burden remains. Positive d requires C>0. Native D=R*d/C, R_next=R-D; carried D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known-zero burden/vector bypasses division after validation, still decrementing capacity for positive use. Native D may invoke only the compatible manufacture supplier; carried D_V posts directly with zero supplier calls. Physical movement/use of finalized or carried manufacture is nonexpandable. Revisions are evidenced prospectively and change C ONLY, preserving N0, finalized history, R and every V component. Retire by settling conserved residual R/V to evidenced responsible cohorts, never erase or rewrite past burdens. | N0, finalized history, R or V, C, d, documented revisions/retirement | D or D_V and conserved remaining state | `ghg-product-standard-2011` |
| `calc_stock` | consumable stock | Separate prior physical consumption from finalized manufacture: opening physical stock = prior purchases minus physical use/loss, not minus previously finalized manufacture. Trace each manufacturing portion as finalized, eligible native or carried. Consumption and irreversible unused stock loss draw the appropriate remaining native/vector once; do not repeat already finalized manufacture and do not omit unused irreversible loss. Physical mass balance and environmental stage ledger are separate conserved accounts. Recovered gas/water internal transfers acquire no new manufacture; neither disappearance nor closed gross balance proves an air fate. | physical opening/receipts/use/loss/closing; separate manufacturing stages | physical and environmental accounts | `ghg-product-standard-2011` |
| `calc_custody` | waste | onsite_next=onsite_open+generated-dispatched; operator_pending_next=operator_open+received-completed. Reconcile dispatch/receipt transit separately; completed treatment is separate native input tied to original Q. | compartment kg, event IDs, original Q, actual/scenario versions | onsite, transit, operator pending and completed | `ghg-product-standard-2011` |
| `calc_event` | finite duties | Nonexchange event register links performing row/protocol native amounts and original Q. At each version actual replaces matched forecast once; remaining unmatched forecast stays pending. Final closeout requires all actual resources and external route evidence. | event ID; performing rows/protocols; actual and forecast versions | once-only original-cohort settlement and disclosed pending scope | `ghg-product-standard-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_identity` | each actual exchange | Verify exact physical/chemical identity, property and unit support; blank UUID is unresolved, not selected by name similarity | full original official object and source chain; provider scope |
| `quality_complete` | complete study | Resolve actually present cards/routes/duties, inventory overlaps, species/fate balances, temporal/geographic and technology fit; unknown is not zero | screening register, custody/asset/stock/event ledgers, uncertainty/sensitivity and gap register |

### Synthetic conservation and event example

All values here are synthetic accounting examples, not measured performance, defaults or source-derived factors. Cohort A has original Q=2 equivalent qualified packages; B has Q=1. Abstract environmental component U is explicitly measured in demonstration units U, with no impact interpretation; negative components are allowed in signed vectors. Dedicated engineering electricity for A is 20 MJ. A shared pool is 30 MJ with finite drivers A=2 (including 0.5 failed-test responsibility), B=1; allocations are 20 and 10 MJ, fully conserving 30. Thus A has 40 MJ. Supplier reference S=10 MJ carries 5 U: A calls 40/10=4 supplier references, contributing 20 U, before final division by Q=2. Failed-test responsibility ends at A, not a zero-output test account.

Desktop original native N0=1 Item(s), finalized history=0.4, R=0.6, C=60 h. A draws d=20 h: D=0.2, R_next=0.4, C_next=40. Only eligible D calls compatible manufacture S=2 Item(s) with 100 U, giving 10 U; the 0.4 historic finalized portion is never called again. B draws 10 h next: D=0.1, R_next=0.3, C_next=30. An evidenced prospective capacity revision changes ONLY C from 30 to 60 h; N0=1, finalized cumulative 0.7 and R=0.3 remain. A later draw 30 h assigns D=0.15 leaving R=0.15,C=30; retirement assigns remaining 0.15 to evidenced responsible A. Totals 0.4+0.2+0.1+0.15+0.15=1. These later A draws belong to the applicable original A service duties, not a new denominator. Separately, an instrument stage has original N0=1 Item(s), prior finalized native history zero, the entire original 1 Item(s) already expanded once into V0=(12,-2) U, no remaining eligible native R=0, and opening remaining V=V0 with C=30 h. The original native stage reconciles 1=0 finalized+0 eligible+1 already expanded; its carried-vector history then conserves V0 separately. V has finite signed components. A draw 10 h posts (4,-2/3) U directly, leaves (8,-4/3) U,C=20, with zero manufacture supplier calls. Revision to C=40 preserves every V component; next draw 20 posts (4,-2/3), leaves (4,-2/3),C=20; retire residual to responsible B. Original V equals all draws plus retirement componentwise. For a separate validated native stage N0=1, finalized history0.9, R=0.1, a valid d=0 at C=0 preserves all state without division; positive use remains blocked until an evidenced capacity-only revision or retirement settlement. A validated zero-burden stage N0=1, finalized history1, R=0, V=0, C=4,d=1 produces D=0 and C_next=3 without division.

Paper purchases were 10 kg; 3 kg were physically consumed historically. Historical finalized manufacture totals 5 kg: 3 kg already physically consumed plus 2 kg still physically held. The remaining opening physical stock is 7 kg, consisting of 2 kg already-finalized manufacture, 3 kg eligible unexpanded native manufacture, and 2 kg already-expanded carried manufacture with remaining vector 8 U. Current A uses the finalized 2 kg and 1 kg native paper and irreversibly loses 1 kg unused native paper; B uses 1 kg carried paper. Closing physical stock is 2 kg: 1 kg native plus 1 kg carried. Balance 7=2+1+1+1+2. A eligible native manufacture is 2 kg including unused loss, not zero and not 4 kg; S=4 kg with 12 U gives 6 U. B carried use posts 4 U directly; remaining 4 U follows carried closing stock. Finalized physical movement calls zero supplier; historic 3 kg consumption and finalized manufacture are preserved in original histories.

Nitrogen opening stock has 5 kg whose manufacture was fully posted historically; the current cylinder-to-circuit transfer has zero additional upstream manufacture. Nitrogen cylinder opening 5 kg, no new receipt, delivers 2 kg to circuit and closes 3 kg. Circuit opening zero + 2 kg = measured air vent 0.5 + recovered transfer 1 + retained circuit 0.5. Recovery vessel opens zero and closes 1 kg; its subsequent use calls zero new manufacture. These three compartments each close; only outlet-verified 0.5 kg molecular nitrogen is the air elementary output. No CO2 formula or air inference from stock disappearance is used. Water example uses 10 kg new supplied water: 8 kg gross collected wastewater + 2 kg measured retained circuit water. Wastewater composition/route is unresolved and its pending treatment is disclosed, not presented as complete or benign discharge.

Paper-waste event tied to A original Q=2 opens with 1 kg historically stored waste, generates 4 kg now, dispatches and receives 3 kg. Onsite closes 2 kg; operator completes 2 kg and holds 1 kg pending, with transit zero. Custody total is 2 onsite+1 pending+2 completed=5, with each compartment independently checked. A provisional scenario for 5 kg at 2 U/kg was 10 U. At partial version replace its matched completed 2 kg forecast (4 U) by actual S=2 kg completed input with vector 3 U; remaining forecast 3 kg=6 U stays disclosed, so scenario-inclusive total is 9 U, actual-only 3 U. At final closure dispatch and receive only the remaining onsite 2 kg; onsite_next=2-2=0 kg. Complete operator opening pending 1 kg plus new receipt 2 kg, so completed_increment=1+2=3 kg and operator_pending_next=1+2-3=0 kg. Cumulative dispatched=3+2=5 kg, received=3+2=5 kg and completed=2+3=5 kg; transit=5-5=0 kg. Do not dispatch or receive the already-received 1 kg again. Actual completed 5/2*3=7.5 U replaces the entire 10 U forecast once; increment after partial actual is 4.5 U, not a second 7.5 U. Operator evidence must separately close recovered pulp/residue fates; if that downstream evidence is absent this numerical illustration is not a complete study. Historical waste retains historical A Q.

A finite internal correction duty event F belongs to A Q=2, not the desktop lifetime. Initial forecast 6 MJ follow-up electricity uses the same S=10 MJ,5 U supplier, giving 3 U. Partial actual 2 MJ replaces matching 2 MJ forecast, leaving forecast4 MJ; actual-only is1 U and pending2 U, total3 U. Final actual is5 MJ: replace all6 MJ forecast with2.5 U once, increment actual settlement by1.5 U after the partial1 U. Resource row followup_electricity/cp_followup_electricity plus actual desktop_asset/cp_desktop_asset draws and any actual travel/material rows are linked to F; these asset draws use their conserved histories above and never a purchased support-session proxy. Duty person-hours are finite operational evidence, not an exchange. Final settlement requires no remaining F tasks or route gaps. For illustration, A engineering electricity20 U + initial desktop draw10 U + native paper6 U + final paper treatment7.5 U + final follow-up electricity2.5 U totals46 U, yielding23 U per package after dividing original Q=2 once; carried instrument components, later asset draws and direct species are separately added in their declared dimensions before that same normalization. This selected-component subtotal is explicitly incomplete if the conditional field/water route or additional duty resources occur; it is not a complete LCA result.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_reference` | reference and residual identity | Require positive documented residual classification against all neighbors, matched contract/function/quality/duration and finite positive original Q; missing qualifiers, actual process/identity/fate/route or unresolved obligations prohibit complete/validated claims. Count support does not establish service-flow identity. | `un-cpc3-engineering-2025` |
| `validate_accounts` | all accounts | Check allocation denominators, native/carried exclusion, stage/physical conservation, asset branch domains and capacity-only revision; reconcile onsite and operator pending separately. Verify compatible non-unit S, no supplier calls for outputs, historical Q and matched actual/scenario replacement; retain signed vector units and uncertainties. No self-approval follows arithmetic closure. | `ghg-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset only for qualified matching service inputs |
| downstream_use | Engineering-service input to a separate goal/scope-compatible product study, not automatic client project totals |
| allowed_use | Native/provider reference-compatible inventory with explicit review and gap status |
| excluded_use | Unqualified service comparisons, guaranteed environmental benefit, omitted actual duties or unknown routes treated as zero |
| required_metadata | All eight reference qualifiers; original Q; native units; supplier S and inclusions; source dates; asset/stock/event versions |
| required_quality_disclosure | UUID/support gaps; full conditional-resource screen; finite duties; custody/species/route gaps; allocation and uncertainty |
| update_trigger | Changed project function/contract, technical scope, supplier boundary, actual duty/treatment completion, stock/asset revision or identity evidence |

## 11. Data Sources

| source_id | type | title | reference | version | use | limitations |
| --- | --- | --- | --- | --- | --- | --- |
| `un-cpc3-engineering-2025` | official_guidance | UNSD CPC Version 3.0 Explanatory Notes | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 30Jun2025 | Original PDF pages 421–426; parent833, neighbor83321–27 and full83329 residual identity | Classification only; no LCA system boundary, factor, inventory intensity or engineering outcome assurance |
| `ghg-product-standard-2011` | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard | https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 2011 | Original PDF pages30/33 (service unit),38/44 (boundaries/non-attributable disclosure),64/65 (allocation principles); supporting general principles only | GHG standard, not a complete multi-impact LCA method. Asset/stock/event conservation, mandatory service boundary and specific resource cards are authored candidate operational policy, not asserted source algorithms or empirical defaults |
