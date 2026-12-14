---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-advisory-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Engineering advisory services

## 1. Scope and Applicability

This category covers independent advice on engineering principles and methods, including policy analysis, regulatory studies and audits; testimony by persons qualified through engineering experience, training, skill or knowledge; and investigation of failed engineered systems or structures to determine causes. It covers providers, engineering disciplines, delivery media and public/private clients. These three functional strata require distinct evidence of actual responsibility. A field/laboratory investigation is included when actually performed or purchased for the commission; office advice alone is not the category boundary. [un-cpc3-2025]

Advice, studies and reports performed in conjunction with a specific engineering project are classified by project under 8332 and excluded here. Independent failure causation work remains covered without automatically including the failed asset manufacture, operation or replacement. Client implementation and construction require their own goal/scope-appropriate study; intervention or avoided-impact claims require separately justified counterfactual/consequence assessment. Classification is not contemporary legal compliance. The inventory is an authored candidate collection design; named chemical/material/test examples are conditional and are not recipes, universal technology choices or empirical defaults.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-advisory-services |
| classification_refs | CPC 3.0 83310 |
| covered_products | Independent engineering principles/method advice; policy/regulatory analysis and audits; qualified testimony; failed-system/structure causal investigation |
| excluded_products | Project-linked engineering 8332; construction or asset operation as client outputs; unrelated legal representation, architectural services, research or product sale |
| representative_product | One accepted independent failure-investigation commission with defined evidence, report and finite clarification duty; an example, not a limit |
| production_route | Scope and evidence → independent analysis/investigation → qualified opinion/testimony → acceptance → finite obligations and waste settlement |
| market_state | Actually delivered defined professional service; separate or bundled tasks disclosed |



## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide a documented independent engineering advisory function of the declared stratum |
| How much | One accepted functionally specified commission; original compatible cohort Q accepted commissions |
| How well | Contract-defined competence, evidence coverage, analytical/test quality, deliverables and acceptance; testimony qualification separately documented |
| How long or cycle | Actual declared commission interval and finite contracted follow-up end; no default service duration or asset lifetime |
| reference_flow_link | advice_output |



| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Independent engineering advisory commission |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | provider and competence; independent/project boundary; function stratum; subject system/structure and failed state where relevant; actual deliverable/evidence/test scope; quality and acceptance; geography; period; original Q and cohort; bundled supplier inclusions; client custody; future duty end and version; actual/pending scope; allocation and asset/stock histories |



Declare every qualifier in dataset metadata or equivalent fields. Count support does not establish a service UUID or comparability; unlike functions, quality, investigation depth or duties must not be pooled merely because they share a count unit. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_reference | advice_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Output exactly 1; raw Q finite positive accepted compatible commissions. All inventories use per reference flow after responsibility allocation; no arbitrary hour-to-commission conversion. |
| measure_energy | office_power; lab_power; follow_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter kWh ×3.6 = MJ; measured W × h /1000 = kWh, then ×3.6. Preserve voltage/provider boundary and avoid metered/purchased overlap. |
| measure_mass | paper; ipa; steel_specimen | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated net weighing. Volume requires actual compatible density and temperature; purity is not a substitute for solution mass. Unknown is not zero. |



## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared independent commission scope, existing evidence/custody, supplier and asset/stock opening histories |
| starting_condition_role | Collection baseline, not an upstream-burden cut-off |
| product_classification_scope | CPC 3.0 83310 |
| recursive_input_rule | Externally purchased same-category advice is a separately scoped input; trace its supplier identity and inclusions, never recurse indefinitely or include its resources twice |
| upstream_dataset_requirement | Compatible supplier reference, finite positive native S, units/configuration/geography/time/boundary and coverage; identity alone is insufficient |
| disclosure | Actual and pending stages, contractor/client responsibility, all gaps, included capital/overheads and historical residuals |



| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_category | service boundary | Cover all three independent functional strata and actual acquisition, field/lab tests, analysis, expert preparation/attendance, reports, rework and finite duties. Preserve separation from project-linked engineering. The client system lifecycle is not automatically this service inventory. | un-cpc3-2025; ghg-product-2011 |
| boundary_resources | service boundary | Screen actual office/site/lab utilities, heat-network supply, water grade, transport/accommodation, cloud/storage/software/network, instruments, facility assets, physical trials/prototypes and each chemical, material, waste and emission. Exemplar cards are conditional, not an exhaustive permitted list; add exact atomic cards with owned protocols for actual uncovered exchanges or disclose an unresolved gap. No numerical cut-off or lifetime is prescribed. | un-cpc3-2025; ghg-product-2011 |
| boundary_history | service boundary | Include declared capital/overhead extensions as this candidate policy, with finite capacity and responsibility ledgers. GHG Product Standard permits disclosure of such extensions; it does not prescribe these assets, lifetimes or this candidate ledger algorithm. Outsourced/client resource inclusions and native/carried quantities must reconcile before expansion. | un-cpc3-2025; ghg-product-2011 |



## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p01 | Commission scoping, site evidence and purchased investigation | required | Actual responsibility; card applies only when its event/exchange occurs | Foreground service stage | One accepted commission; original cohort Q |
| p02 | Independent engineering analysis and internal failure investigation | required | Actual responsibility; card applies only when its event/exchange occurs | Foreground service stage | One accepted commission; original cohort Q |
| p03 | Qualified advice, expert testimony and acceptance | required | Actual responsibility; card applies only when its event/exchange occurs | Foreground service stage | One accepted commission; original cohort Q |
| p04 | Finite internal follow-up event performance | required | Actual responsibility; card applies only when its event/exchange occurs | Foreground service stage | One accepted commission; original cohort Q |
| p05 | Actual waste treatment and custody settlement | required | Actual responsibility; card applies only when its event/exchange occurs | Foreground service stage | One accepted commission; original cohort Q |



### Process: Commission scoping, site evidence and purchased investigation (`p01`)

#### Inputs

##### Product flows

###### Site and testimony railway travel (`rail`)

Mandatory quantity determination: Attribute actual passengers × route kilometres by calc_pool; calc_expand; divide by original Q once.

Actual performed journeys for independent audits, failure evidence or expert testimony. Other travel modes and accommodation need distinct cards; booking or cancellation payment is not performed travel.

- Selected flow: Intercity passenger railway transport service
- Flow property / unit: Passenger distance / person km
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: `ghg-product-2011`

###### Purchased failure-material examination (`external_test`)

Mandatory quantity determination: Accepted configured packages, allocated by calc_pool and expanded only against compatible S; no duplicate internal resources for included work; divide by Q once.

Conditional outsourced investigation with a defined specimen count, preparation, microscopy, interpretation and report. Supplier inclusions govern whether travel, chemicals, equipment and waste are already covered. Other tests need specific service cards.

- Selected flow: Metallographic examination service for a carbon-steel fracture specimen
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_external_test`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_external_test)
  - Upper: max(H_external_test)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for external_test
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Independent engineering analysis and internal failure investigation (`p02`)

#### Inputs

##### Product flows

###### Office analysis electricity (`office_power`)

Mandatory quantity determination: Allocate native kWh by calc_pool; convert ×3.6 to MJ; apply calc_expand and divide by Q once.

Independent engineering policy/regulatory analysis, audits, computational reasoning, report preparation and testimony preparation. Use measured activity and actual shared-meter residuals. Electricity flow identity supplies no grid factor. Add separate heat, cooling and other utility cards when actual.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_power)
  - Upper: max(H_office_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Internal investigation electricity (`lab_power`)

Mandatory quantity determination: Allocate native kWh by calc_pool; convert ×3.6 to MJ; apply calc_expand and divide by Q once.

Actual laboratory preparation, loading, microscopy and site instrument charging; exclude purchased test inclusions. Use measured activity and actual shared-meter residuals. Electricity flow identity supplies no grid factor. Add separate heat, cooling and other utility cards when actual.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_lab_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lab_power)
  - Upper: max(H_lab_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for lab_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Printed engineering evidence (`paper`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Mandatory quantity determination: Consumed plus irreversible lost eligible paper mass by calc_stock; calc_expand only unexpanded manufacture portion; divide by Q once.

Conditional printing; woodfree identifies chemical-pulp-based paper, not an assumed zero mechanical-pulp fraction. Do not invent grammage, fibre mix or toner amounts.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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

###### Analytical desktop computer manufacture share (`desktop`)

Mandatory quantity determination: Draw only eligible unexpanded native asset portion under calc_asset and calc_expand, or post a carried vector directly once; divide by Q once. Posted physical movements have zero new supplier calls.

Conditional reusable asset of the actual configuration: CPU, memory, local storage, graphics, power supply, chassis and included monitor/peripherals. No mass, lifetime or cycle-count default. Manufacturing share follows calc_asset; operation and maintenance are separate actual records.

- Selected flow: Desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_desktop)
  - Upper: max(H_desktop)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Internal loading apparatus manufacture share (`test_machine`)

Mandatory quantity determination: Draw only eligible unexpanded native asset portion under calc_asset and calc_expand, or post a carried vector directly once; divide by Q once. Posted physical movements have zero new supplier calls.

Conditional reusable asset of the actual configuration: force range, frame, actuator, controller, fixtures, included instruments and guarding. No mass, lifetime or cycle-count default. Manufacturing share follows calc_asset; operation and maintenance are separate actual records.

- Selected flow: Electromechanical universal materials testing machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_test_machine`
- Sources: `ghg-product-2011`

###### Actual fracture-surface cleaning solvent (`ipa`)

Mandatory quantity determination: Use calc_stock for consumed/lost supply and retained manufacture portions; calc_expand only eligible virgin-supply portion; divide by Q once.

Conditional actual internal carbon-steel fracture cleaning; not a prescribed test recipe. Recovered solvent is a transfer without new manufacture. Other actual chemicals require individual cards.

- Selected flow: Propan-2-ol, purity at least 99 percent by mass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ipa`
- Sources: `ghg-product-2011`

###### New reference fracture specimen (`steel_specimen`)

Mandatory quantity determination: Mass of actually consumed/lost new specimen from calc_stock; compatible manufacture supplier via calc_expand; divide by Q once.

Conditional new reference specimen actually procured for causal comparison. A failed client component is custody evidence, not newly manufactured steel. Distinguish both; other materials require exact cards.

- Selected flow: Carbon-steel mechanical-test specimen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_steel_specimen`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Generation: Waste uncoated woodfree printing paper (`paper_waste`)

Mandatory quantity determination: Record generated native kg and fate states using calc_waste; no supplier expansion; divide by the original generating Q once.

Actual paper waste generation, storage, dispatch, receipt and completion are separate events; not all retained reports become waste in the interval.

- Selected flow: Waste uncoated woodfree printing paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generation: Waste carbon-steel test specimen (`steel_waste`)

Mandatory quantity determination: Record generated native kg and fate states using calc_waste; no supplier expansion; divide by the original generating Q once.

Actual discarded specimens and offcuts; retained failure evidence and returned client components remain custody stocks.

- Selected flow: Waste carbon-steel test specimen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_steel_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_waste)
  - Upper: max(H_steel_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generation: Waste propan-2-ol cleaning liquid (`ipa_waste`)

Mandatory quantity determination: Record generated native kg and fate states using calc_waste; no supplier expansion; divide by the original generating Q once.

Actual segregated spent solvent, with composition and hazard evidence. Waste output makes zero supplier calls; actual completed treatment is a separate input.

- Selected flow: Waste propan-2-ol cleaning liquid
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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

###### Measured cleaning-solvent air release (`ipa_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Mandatory quantity determination: Species-specific measured or validated model amount via cp_ipa_air; calc_pool then original Q; zero supplier calls.

Only an evidenced air fate of this species; stock discrepancy is not automatically evaporation. Other species and compartments need separate cards.

- Selected flow: isopropanol `fe0acd60-3ddc-11dd-a843-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ipa_air`
- Sources: `ghg-product-2011`

### Process: Qualified advice, expert testimony and acceptance (`p03`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted independent engineering commission (`advice_output`)

One documented functionally specified accepted commission, including its finite contracted duties; no engineering-product identity inferred from count support.

- Selected flow: Independent engineering advisory commission
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_advice_output`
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

### Process: Finite internal follow-up event performance (`p04`)

#### Inputs

##### Product flows

###### Finite internal follow-up electricity (`follow_power`)

Mandatory quantity determination: Allocate native kWh by calc_pool; convert ×3.6 to MJ; apply calc_expand and divide by Q once.

Actual internal clarification, correction or evidence retention work required by the original finite contract, linked to cp_events; not purchased support sessions. Use measured activity and actual shared-meter residuals. Electricity flow identity supplies no grid factor. Add separate heat, cooling and other utility cards when actual.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_follow_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_follow_power)
  - Upper: max(H_follow_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for follow_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Actual waste treatment and custody settlement (`p05`)

#### Inputs

##### Product flows

###### Completed ipa_treatment (`ipa_treatment`)

Mandatory quantity determination: calc_waste completed compatible input kg only; calc_expand against supplier S on completed-input basis; original generating Q once. Received-input supplier needs documented completion reconciliation, never custody receipt alone.

Conditional actual distillation from accepted compatible feed through recovered solvent and still-bottom discharge; identify heating, condensation, emissions and residues included in supplier dataset. Downstream still-bottom treatment is unresolved until separately evidenced. Other actual routes require distinct cards. This is an authored conditional route, not an externally mandated technology.

- Selected flow: Distillation treatment of segregated spent propan-2-ol cleaning liquid
- Flow property / unit: Treated input mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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

###### Completed steel_treatment (`steel_treatment`)

Mandatory quantity determination: calc_waste completed compatible input kg only; calc_expand against supplier S on completed-input basis; original generating Q once. Received-input supplier needs documented completion reconciliation, never custody receipt alone.

Conditional evidenced electric-arc route from compatible scrap preparation through liquid-steel gate with actual slag/dust scope; no assumed yield or avoided virgin-steel credit. Downstream slag/dust routes require separate evidence. Other actual routes require distinct cards. This is an authored conditional route, not an externally mandated technology.

- Selected flow: Electric-arc remelting treatment of uncontaminated carbon-steel test scrap
- Flow property / unit: Treated input mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_steel_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_treatment)
  - Upper: max(H_steel_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Completed paper_treatment (`paper_treatment`)

Mandatory quantity determination: calc_waste completed compatible input kg only; calc_expand against supplier S on completed-input basis; original generating Q once. Received-input supplier needs documented completion reconciliation, never custody receipt alone.

Conditional actual hydrapulping with screening from compatible feed through recovered pulp gate; disclose included shredding/deinking and reject/wastewater scope. Do not presume deinking or downstream treatment included. Other actual routes require distinct cards. This is an authored conditional route, not an externally mandated technology.

- Selected flow: Hydrapulping treatment of segregated uncoated printing waste paper
- Flow property / unit: Treated input mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_treatment)
  - Upper: max(H_paper_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_pool | all resource and responsibility ledgers | Directly assign and subdivide first. For a positive shared native pool P, use A_i=P×w_i/sum(w_j), with every physical driver finite nonnegative and denominator finite positive; explain causal choice and include all beneficiaries including failed, reworked and idle obligations. A known zero pool bypasses division only after valid state checks; unknown is not zero. Failed/zero-output accounts must ultimately transfer to evidenced responsible accepted cohorts or remain a disclosed gap. Do not make zero-output accounts a final sink. Economic fallback requires evidence and sensitivity. | ghg-product-2011 |
| alloc_asset | all resource and responsibility ledgers | For each original manufacture stage, N0 and remaining native burden R are finite nonnegative with 0≤R≤N0; reconcile original consumption/posting histories. Before any zero-burden bypass or representation branch, physical remaining capacity C and actual use d must be finite nonnegative with 0≤d≤C, including R=0 and carried-vector paths; unknown, negative, nonfinite or over-capacity use blocks the calculation. Positive actual use requires C>0; insufficient or exhausted capacity requires an evidenced prospective revision before use. A valid d=0 preserves R, every component of V, C and finalized history without division, including C=0 with remaining burden. For positive d and R>0 require C>0; draw R×d/C and reduce R consistently. R=0, or an all-zero remaining carried vector, posts zero additional manufacture without division and preserves finalised history; this bypass never waives physical capacity accounting. In every path record actual d and closing capacity C−d. For positive d, a nonzero carried vector uses d/C only with C>0, under the same physical domain and capacity decrement; its finite signed components remain distinct from physical counts. C=0 with R>0 blocks a positive draw until evidenced prospective capacity revision or retirement residual settlement. Future revisions conserve R, never rewrite past allocations. Distribute idle/failure and retirement residual to evidenced responsible cohorts; unresolved responsibility is a gap. Signed finite environmental vector components are conserved separately from nonnegative physical counts. | ghg-product-2011 |
| alloc_representation | all resource and responsibility ledgers | Each manufacture stage/portion is mutually exclusively finalised, eligible unexpanded native quantity, or already-expanded carried vector. Only eligible upstream product/service INPUT q_native can invoke compatible supplier S once, using q_native/S before final Q normalization; S is finite positive, in the same native property/unit and configuration, not a carried-vector symbol. Finalised physical stock/asset movements make zero new calls. Post carried vectors directly once, never call a supplier for them. Direct elementary emissions and waste generation outputs make zero supplier calls; completed treatment is a separate specific INPUT. Do not expand reference output. | ghg-product-2011 |
| alloc_stock_waste | all resource and responsibility ledgers | Opening physical stock = original receipts minus prior physical consumption/loss/returns, not minus merely finalised manufacture. Track new/recovered supplies, issues, returns, continuing stock and irreversible unused losses with stage-specific prior postings and carried vector. Consumed/lost unexpanded portions expand once; already posted portions do not; retained vector follows actual stock without new manufacture. No loss disappears. Waste generation, storage, dispatch, receipt, actual completion, pending and scenarios are separate; actual completed treatment of historical stored waste retains original generating cohort and original Q. Operating treatment does not acquire durable lifetime fractions. Actual matched records replace scenarios or post a versioned delta once. No generic lifetime-waste exception, default yield or substitution credit. | ghg-product-2011 |



The conservation, capacity and version algorithms above are explicit authored candidate implementation rules, supported by foreground records. GHG Product Standard supports declared functions, attributable boundary, subdivision/physical relationship and disclosure; it is not empirical evidence of these engineering inventories or algorithms.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_rail | p01 | rail | Foreground records | traveller; journey date; origin; destination; performed legs; route km; passengers; cohort; supplier boundary; S | Reconcile travel confirmation and actual itinerary; retain distance evidence and exclude cancelled legs. Mandatory aggregation calculation: Sum passenger km for all responsible cohorts, then per reference flow. | person km | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_external_test | p01 | external_test | Foreground records | supplier; specimen identity; grade; sample count; methods; preparation; report acceptance; included resources and wastes; package count; S; cohort | Read contract, chain of custody and accepted laboratory report; compare every inclusion to internal inventory. Mandatory aggregation calculation: Accepted compatible packages per reference flow. | Item(s) | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_office_power | p02 | office_power | Foreground records | meter id; calibration; start/end readings and dates; submeter deductions; W; operating h; instrument state; event id; cohort drivers; all beneficiaries; residual; grid geography/voltage; supplier S | Read calibrated meter interval, or integrate measured W × h /1000 to kWh; reconcile parent meter, purchased inclusions and stage/event logs. Mandatory aggregation calculation: Conserved native interval allocation, kWh ×3.6, per reference flow. | MJ | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_lab_power | p02 | lab_power | Foreground records | meter id; calibration; start/end readings and dates; submeter deductions; W; operating h; instrument state; event id; cohort drivers; all beneficiaries; residual; grid geography/voltage; supplier S | Read calibrated meter interval, or integrate measured W × h /1000 to kWh; reconcile parent meter, purchased inclusions and stage/event logs. Mandatory aggregation calculation: Conserved native interval allocation, kWh ×3.6, per reference flow. | MJ | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_follow_power | p04 | follow_power | Foreground records | meter id; calibration; start/end readings and dates; submeter deductions; W; operating h; instrument state; event id; cohort drivers; all beneficiaries; residual; grid geography/voltage; supplier S | Read calibrated meter interval, or integrate measured W × h /1000 to kWh; reconcile parent meter, purchased inclusions and stage/event logs. Mandatory aggregation calculation: Conserved native interval allocation, kWh ×3.6, per reference flow. | MJ | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_paper | p02 | paper | Foreground records | grade; supplier; opening physical kg; prior physical consumption; receipts; returns; issues; used kg; irreversible loss; closing kg; manufacture histories; carried vector; cohort; S | Weigh issues, returns, losses and closing stock on calibrated balance; reconcile purchase grade and historic physical use separately from posted manufacture. Mandatory aggregation calculation: Conserve physical stock and manufacturing portions, then per reference flow. | kg | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_desktop | p02 | desktop | Foreground records | CPU; memory; storage capacity; graphics; chassis; power supply; included monitor/peripherals; serial; N0; R; remaining capacity C; draw d; original histories; all beneficiaries; idle/failed records; stage status; revision evidence; retirement; S; cohort | Inspect asset register and supplier configuration; reconcile capacity and manufacture ledgers from initial acquisition, repair and transfer through all users; retain dated prospective revisions. Mandatory aggregation calculation: Native eligible draw or separate carried vector per reference flow; conserve residual. | Item(s) | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_test_machine | p02 | test_machine | Foreground records | force range; frame; actuator; controller; fixtures; included sensors; guarding; serial; N0; R; remaining capacity C; draw d; original histories; all beneficiaries; idle/failed records; stage status; revision evidence; retirement; S; cohort | Inspect asset register and supplier configuration; reconcile capacity and manufacture ledgers from initial acquisition, repair and transfer through all users; retain dated prospective revisions. Mandatory aggregation calculation: Native eligible draw or separate carried vector per reference flow; conserve residual. | Item(s) | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_ipa | p02 | ipa | Foreground records | chemical; purity; density and temperature if volume; opening/new/recovered kg; issued/returned kg; air/spent/retained/unknown fates; manufacture history; cohort; S | Use calibrated weighing and batch/purity records; reconcile solvent compartments, reuse transfers and species-specific fates; volume conversion needs measured compatible density. Mandatory aggregation calculation: Mass and manufacture compartment reconciliation, per reference flow. | kg | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_steel_specimen | p02 | steel_specimen | Foreground records | grade; specimen id; new/client custody flag; dimensions; weighed mass; opening/receipt/use/return/retained/loss; preparation scope; manufacture posting; cohort; S | Weigh actual specimens and offcuts; check procurement against custody chain; separate supplier preparation from internal machining and add actual consumable cards. Mandatory aggregation calculation: Conserve new stock and client-custody balances separately, per reference flow. | kg | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_paper_waste | p02 | paper_waste | Foreground records | paper grade; confidential destruction; generation kg/date; original cohort/Q; opening waste; stored; dispatched; received; completed; residue; pending route | Weigh segregated containers net of tare; link original generation lot, custody documents and actual completion certificates without equating them. Mandatory aggregation calculation: Generated kg and each custody/fate balance per original reference flow. | kg | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_steel_waste | p02 | steel_waste | Foreground records | grade; specimen ownership; contamination; generated kg/date; retained/returned mass; original cohort/Q; storage; dispatch; receipt; completion; route residue | Weigh segregated containers net of tare; link original generation lot, custody documents and actual completion certificates without equating them. Mandatory aggregation calculation: Generated kg and each custody/fate balance per original reference flow. | kg | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_ipa_waste | p02 | ipa_waste | Foreground records | composition; solvent/water/solids fractions; weighed spent kg; original cohort/Q; generation/storage/dispatch/receipt/completion dates; recovered product; still bottoms; unknown fates | Weigh segregated containers net of tare; link original generation lot, custody documents and actual completion certificates without equating them. Mandatory aggregation calculation: Generated kg and each custody/fate balance per original reference flow. | kg | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_ipa_air | p02 | ipa_air | Foreground records | species; purity; air compartment; sampling location/time; ventilation; concentration; air volume; model validation; recovered/nonair/unknown mass; cohort | Integrate calibrated species concentration × compatible exhaust volume or independently validated fate model; reconcile stock but leave unexplained loss unknown. Mandatory aggregation calculation: kg species to specified air compartment per reference flow. | kg | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_advice_output | p03 | advice_output | Foreground records | contract id; provider; independent/project link; advice/audit/testimony/failure stratum; deliverable; acceptance date; quality; period; original Q; follow-up scope/end; responsible failures | Read signed scope, qualifications, evidence/report acceptance and hearing records as applicable; freeze original Q and document changes without relabelling failed cases as accepted output. | Item(s) | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | Q accepted compatible commissions; normalized output exactly one. | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_ipa_treatment | p05 | ipa_treatment | Foreground records | generator lot; original cohort/Q; composition; route/operator; stored/dispatched/received/completed kg and dates; input/output boundary; recovered products; residues; emissions; pending kg; S; scenario/actual match id/version | Reconcile operator completion certificate, weighbridge and actual technology/input scope; retain separate output balances and pending downstream route gaps. Mandatory aggregation calculation: Actual completed kg per original generating reference flow; scenario replaced once. | kg | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_steel_treatment | p05 | steel_treatment | Foreground records | generator lot; original cohort/Q; composition; route/operator; stored/dispatched/received/completed kg and dates; input/output boundary; recovered products; residues; emissions; pending kg; S; scenario/actual match id/version | Reconcile operator completion certificate, weighbridge and actual technology/input scope; retain separate output balances and pending downstream route gaps. Mandatory aggregation calculation: Actual completed kg per original generating reference flow; scenario replaced once. | kg | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_paper_treatment | p05 | paper_treatment | Foreground records | generator lot; original cohort/Q; composition; route/operator; stored/dispatched/received/completed kg and dates; input/output boundary; recovered products; residues; emissions; pending kg; S; scenario/actual match id/version | Reconcile operator completion certificate, weighbridge and actual technology/input scope; retain separate output balances and pending downstream route gaps. Mandatory aggregation calculation: Actual completed kg per original generating reference flow; scenario replaced once. | kg | Each transaction and reconciled interval | Declared commission plus original histories and finite obligation end | Actual provider/site/lab/supplier boundary | per declared reference flow | Retain raw record, calibration/custody/acceptance, allocation denominator, supplier boundary and uncertainty; unresolved fields block completeness |
| cp_events | p04 | Nonexchange finite obligation register | Contract and event log | original commission/cohort/Q; duty scope; end date; pending tasks; performing resource row/protocol ids; predicted native quantities; actual dates/quantities; scenario match id/version; settlement status | Read actual finite contract and completion evidence; link each internal event to follow_power and any other actual material/travel/asset row, with owned protocol; no pseudo support-service exchange | Item(s) | Each event/version | Original duty through finite closure | Actual performing entity | Actual replaces matched forecast or delta once, retaining original Q; pending remains separately identified | Contract, version ledger and actual resource evidence |



### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_pool | all inventory rows | Eligible row-specific native quantities use direct assignment or alloc_pool before any supplier expansion, keeping every beneficiary and unresolved failure responsibility. | Native interval quantities; causal drivers; original cohort | Attributed native quantity | ghg-product-2011 |
| calc_asset | all inventory rows | Apply alloc_asset per original manufacture stage; retain N0,R,C,d, draw, all history, prospective revision and retirement residual. No period/calendar fraction may replace actual supported capacity. | Asset configuration; N0; R; C; d; original postings | Eligible native draw or carried vector and conserved closing ledger | ghg-product-2011 |
| calc_stock | all inventory rows | Reconcile opening physical + new + recovered = consumed + irreversible loss + return out + closing; paired internal transfers cancel. Preserve manufacture stage states and carried vector separately using alloc_stock_waste. Unknown physical fate is an explicit gap. | Weighed stock and chemical/custody compartments; manufacture histories | Consumed/lost eligible portions, retained portions and fate gaps | ghg-product-2011 |
| calc_waste | all inventory rows | Opening waste + generated = closing stored + actual completed + physically transferred onward not yet completed, with compatible custody stages and no duplicate intermediate transfers. Retain original generating Q for each lot, including old waste. Match scenarios/actuals once; declare recovered outputs, residues, emissions and unverified downstream routes. | Lot masses; dates; operator completion; original Q; matched versions | Actual completed compatible treatment input and pending status | ghg-product-2011 |
| calc_expand | all inventory rows | For eligible upstream product/service inputs only: attributed q_native/S × full supplier vector, with finite compatible S>0; then divide cohort total environmental vector and native exchanges by original Q exactly once. Carried vector posts directly once/Q. Do not treat native, S and environmental vector as interchangeable; output exactly 1. Direct elementary/waste outputs make no supplier calls. | Attributed native quantities; supplier scope and S; carried vector; Q | Expanded environmental vector and separately preserved native inventory per reference flow | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |



### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | each exchange | Atomic identity, chemical/grade/configuration, property/unit and supplier boundary verified; unresolved UUIDs remain blank and disclosed. | Full source objects, labels, supplier specifications |
| dq_coverage | complete service | Each functional stratum and actual stage reviewed; absent measurements/cards are gaps rather than zero. Disclose separate native, supplier and expanded-vector completeness and actual/pending coverage. | Scope map, resource reconciliation and gap register |
| dq_history | history and obligations | Retain original Q, manufacture portions, beneficiary histories, finite duty end, source versions and settlement ids; finite signed environmental components are not nonnegative physical quantities. | Original histories, contract and versioned ledgers |
| dq_quality | time and evidence | Record actual geography, interval, engineering methods and competence, calibration/uncertainty and custody. No default life, chemical dose, client benefit, test yield or emission factor. | Calibrations, signed reports, actual records and sensitivity |



### Synthetic consistency demonstration

All following values are synthetic arithmetic only, not observed data, defaults or performance factors. Original cohort Q=2 accepted independent failure commissions. A 30 MJ native office pool has finite drivers 3:2:1 for this cohort, another accepted cohort and an idle/failed investigation account: 15,10,5 MJ. Evidence assigns the failed account to this original cohort, so final responsibility is 20+10=30 MJ; a missing assignment would remain a gap. Compatible electricity supplier S=10 MJ gives 2 supplier units for this cohort, then 1 supplier unit per reference flow, not 20 units. Native electricity remains 10 MJ per reference flow.

A configured test-machine original eligible unexpanded N0=1 Item(s) has historical draw 0.4 and R=0.6; remaining supported C=60 test-hours. This cohort draws d=15, hence 0.15 Item(s), leaving R=0.45 and C=45. A dated prospective revision changes only future capacity to 90, keeping R=0.45 and history 0.4+0.15; next cohort d=30 draws 0.15, leaving R=0.30,C=60. Retirement with no further work settles 0.30 to evidenced responsible cohorts, e.g. original 0.10 and next 0.20; full native manufacture 0.4+0.15+0.15+0.10+0.20=1. With supplier S=2 identically configured machines, original-cohort total 0.25 invokes 0.125 supplier units, divided by Q=2 gives 0.0625. If a stage is already finalised it is retained as historical manufacture with zero new supplier calls. In a separate already-expanded stage, let carried vector Rv=(6,-2) abstract component units U1,U2, where U1/U2 are explicitly arbitrary signed environmental bookkeeping units, not mass or impact scores; d/C=1/4 posts (1.5,-0.5), leaves (4.5,-1.5), and posts (0.75,-0.25) per original reference flow. Never also expand a native machine for that same stage.

Paper original receipts 10 kg, prior physical consumption 3 kg gives opening physical 7 kg, regardless of manufacture posting. Of that opening, 2 kg manufacture is already finalised, 1 kg has carried vector (2,-1) U1,U2, and 4 kg remains unexpanded. Current cohort consumes 2 kg finalised +1 kg carried +1 kg unexpanded and irreversibly loses 0.5 kg unexpanded; closing 2.5 kg unexpanded. Physical 7=4 consumed+0.5 loss+2.5 closing. This cohort calls only 1.5 kg native paper manufacture, posts carried (2,-1) directly once, preserves the 2 kg finalised history with zero extra call, and carries 2.5 kg forward. With compatible S=5 kg, supplier call is 0.3 per cohort or 0.15 per reference flow; carried vector is (1,-0.5) per reference flow. Actual fates: 3 kg consumed paper retained as reports, 1 kg discarded consumed paper plus 0.5 kg unused loss generate 1.5 kg paper waste. Generation itself has zero calls. Initial interval: 1.5 kg generated, 1.0 dispatched/received, 0.8 completed, 0.2 received pending, 0.5 stored. Matching scenario predicts 1.5 kg total treatment; at this partial state actual0.8 plus forecast0.7 is a separate combined scenario, not 2.3. Final evidence completes the remaining0.7, replaces matched pending scenario and yields actual1.5, pending0, stored0. Compatible completed-input treatment S=4 kg gives0.375 supplier units per cohort,0.1875 per original reference flow. Pulp/reject/wastewater fates are not demonstrated here and remain downstream evidence gaps; no false full environmental closure or recycling credit is claimed. Treatment of an old stored lot would likewise retain its original generating Q.

Finite internal clarification event E1 belongs to original Q=2 and ends on its declared contract date. Forecast office electricity 8 MJ is not an extra purchased support exchange. Partial actual meter evidence is 3 MJ, with 5 MJ still forecast; actual3 +pending5=8 scenario total. Actual completion totals6 MJ, replacing matched forecast8 (or posting a versioned -2 MJ delta against that scenario only), so final actual6, pending0. Compatible S=10 MJ gives0.6 supplier units for the cohort and0.3 per reference flow. The actual native follow_power row is3 MJ per reference flow; no8+6 double-count. Other actual event resources need their own performing rows/protocols before the duty can be complete.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | complete dataset | Require full qualifiers, compatibility, original finite positive Q and exactly one advice_output reference output of 1 Item(s). Unresolved service identity is disclosed, never inferred from count support. | ghg-product-2011 |
| validate_accounts | complete dataset | Check finite native physical operands, 0≤R≤N0, capacity/draw domains, all beneficiaries, failure final responsibility, stock histories and fate balances; preserve signed vectors. Unknown/negative/nonfinite states block completeness before any zero bypass. | ghg-product-2011 |
| validate_once | complete dataset | Verify mutually exclusive manufacture states, eligible input-only q_native/S calls, original Q once, native versus supplier versus expanded-vector separation and zero output calls. Reconcile outside supplier/client coverage. | ghg-product-2011 |
| validate_events | complete dataset | Check original generating cohort/Q, separate waste custody/completion, compatible treatment S and residues; internal finite duties link real resource rows and once-only scenario/actual versions. Pending, unknown fates, absent routes or identity gaps make assessment incomplete, never a passing zero. No scientific approval is implied. | ghg-product-2011 |



## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Function-qualified independent engineering advisory service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible engineering-service consumption studies with actual boundaries and evidence |
| excluded_use | Automatic project/building/system lifecycle; legal compliance; guaranteed expert correctness; generic commission comparisons; avoided client-impact credit |
| required_metadata | All qualifiers; original Q; native exchanges and supplier S; engineering evidence coverage; manufacture and duty histories; scenarios/actuals |
| required_quality_disclosure | Actual/pending completeness, identity and downstream route gaps, included capital/overheads, data age/uncertainty, allocation rationale and no approval claim |
| update_trigger | Scope/quality/contract or supplier change; new actual event or fate evidence; prospective capacity revision; retirement; resolved identity or route |



## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF pages420–425, especially422–423: engineering parent, full83310 and project exclusions. Classification only, not inventory factors or current law. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29–31,33–40,44,62–66: service function, attributable boundary, capital/overhead disclosure, allocation hierarchy, consistency and recycling disclosure. GHG scope only; no full multi-impact compliance, engineering recipe, lifetime, chemical factor or mandated treatment. Candidate algorithms and specific cards use declared foreground protocols. |
