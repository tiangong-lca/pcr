---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-transportation-projects
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Engineering services for transportation projects

## 1. Scope and Applicability

This PCR covers engineering designs, plans, studies and project-related engineering work for transportation infrastructure across providers and project scales. It covers highways, roads, streets and elevated roads; road bridges, tunnels and ancillary rest stops, weigh stations and toll booths; mass transit, light rail, subways, railways and railway structures/bridges/tunnels; marine and inland ports, harbours, locks, canals and dams primarily serving transportation; airports, runways, hangars and other aviation facilities; space transportation infrastructure; oil and gas transportation infrastructure; and other transportation projects n.e.c. These strata follow `un-cpc-2025` and are not a road-only list.

Exclude independent engineering advice not linked to a project, vehicle/aircraft/train/vessel/space-vehicle product design (industrial/manufacturing engineering), standalone industrial design and engineering R&D, building-focused projects, power-generation-focused dams, water-supply/flood-control/irrigation dams, telecom-focused projects, construction contracting, transport operation and the client asset lifetime inventory. Mixed contracts must separate their actual engineering scope. A bus terminal building is not silently reclassified as transport infrastructure. Actual contracted surveys, laboratory tests, pilots, prototypes, site supervision and commissioning resources are conditional work; they do not automatically import the whole client facility.

The reference is a qualified engineering commission, not infrastructure length, passenger-km, throughput, client lifetime or a generic engineering hour. The cards below initialize plausible collection routes only; other transportation strata use their actual discipline-specific resources.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-transportation-projects |
| classification_refs | CPC 3.0:83323 |
| covered_products | This PCR covers engineering designs, plans, studies and project-related engineering work for transportation infrastructure across providers and project scales. It covers highways, roads, streets and elevated roads; road bridges, tunnels and ancillary rest stops, weigh stations and toll booths; mass transit, light rail, subways, railways and railway structures/bridges/tunnels; marine and inland ports, harbours, locks, canals and dams primarily serving transportation; airports, runways, hangars and other aviation facilities; space transportation infrastructure; oil and gas transportation infrastructure; and other transportation projects n.e.c. These strata follow `un-cpc-2025` and are not a road-only list. |
| excluded_products | Exclude independent engineering advice not linked to a project, vehicle/aircraft/train/vessel/space-vehicle product design (industrial/manufacturing engineering), standalone industrial design and engineering R&D, building-focused projects, power-generation-focused dams, water-supply/flood-control/irrigation dams, telecom-focused projects, construction contracting, transport operation and the client asset lifetime inventory. Mixed contracts must separate their actual engineering scope. A bus terminal building is not silently reclassified as transport infrastructure. Actual contracted surveys, laboratory tests, pilots, prototypes, site supervision and commissioning resources are conditional work; they do not automatically import the whole client facility. |
| representative_product | One accepted railway-alignment engineering commission with documented scope; an illustration without limiting other strata |
| production_route | Brief and scope → design/study/simulation → conditional actual survey/test → review/acceptance → finite follow-up |
| market_state | Delivered engineering information/service under a finite contract, provider-independent |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Engineering designs, plans and studies for a declared transportation infrastructure project |
| How much | One compatible accepted commission with declared geometry/capacity, phase and deliverable extent; original cohort Q equivalent commissions |
| How well | Contracted engineering standards, survey/model accuracy, safety/review requirements and acceptance criteria |
| How long or cycle | Declared actual delivery interval and finite contracted correction/handover window; distinguish client asset design life |
| reference_flow_link | accepted_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted transportation-infrastructure engineering commission |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | infrastructure stratum; project function and geometry/capacity extent; engineering phase; deliverables; design quality/accuracy/standard; location/provider; acceptance; actual dates; finite support duties; original cohort and Q; actual survey/test boundary; supplier inclusions; asset/stock histories; pending treatment/obligations |

Required qualifiers must be present in metadata, process notes or reference comments; missing qualifiers make the data package incomplete. Count and unit support confirms counting only, not service equivalence or service flow identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output exactly 1; original Q finite positive compatible commission equivalents, not staff hours |
| m_energy | electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measured kWh times3.6; watts*hours/1000=kWh. Retain energy group 93a60a57-a3c8-11da-a746-0800200c9a66 |
| m_native | mass, transport, assets and carried vectors | Actual compatible native property | Declared native unit | No conversion between service count, asset count, MJ, kg, passenger*km or t*km without actual compatible operands; vectors retain their own component units |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Signed engineering scope, opening assets/stocks, historical postings and original cohorts at study start |
| starting_condition_role | Documented foreground engineering-service starting state; upstream manufacture remains represented by eligible native supply or carried history |
| product_classification_scope | All UN transportation-infrastructure strata in section1; no provider restriction |
| recursive_input_rule | Purchased engineering specialties enter at declared supplier reference S and complete boundary; do not recursively replicate own commission resources |
| upstream_dataset_requirement | Compatible identity, reference S, units, technology, geography/time and complete inclusions; unresolved supplier is a gap |
| disclosure | Included asset/overhead shares, exclusions/significance, failed/idle responsibility, original histories/Q, conditional routes and pending obligations |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_service | Engineering service boundary | Collect attributable actual engineering resources, including unsuccessful attempts, rework and relevant idle/shared resources. State whether capital goods and overhead are included and why; this candidate includes their evidenced service shares. Client works and operational traffic/throughput are separate product systems, except actual resources performed within the engineering contract. General scope/disclosure support: ghg-product-2011; this concrete inclusion policy is authored here. | ghg-product-2011 |
| b_gaps | Conditional route completeness | Inventory cards are exemplars, not category limits or mandatory recipes. Screen every stratum for actual materials, chemicals, energy carriers, refrigerants, travel modes, subcontract specialties, wastes and emissions. Add one atomic card and a process-owned protocol for each actual exchange not represented; absence of evidence is an unresolved gap, not zero or not_applicable. |  |
| b_upstream | Expansion boundary | Only eligible unexpanded upstream product/service INPUT quantity q_native may call a compatible supplier with finite S>0 in exactly the same property, unit, configuration and boundary: allocated q_native/S times its complete vector. Signed carried environmental vectors V are separately posted once and never divided by supplier S again. Direct elementary outputs, waste generation outputs, reference output, internal stock/asset movements and obligation registers make zero supplier calls. Allocate before expansion and normalize once by original Q. |  |
| b_treatment | Waste and obligations | Distinguish generation, opening storage, dispatch, receipt and actual completed treatment by original generating lot/cohort/Q. Treat historical stored waste using its original Q. Current-period treatment never inherits a durable asset lifetime fraction. Pending work and forecast routes remain separate versioned scenarios; matched actual replaces forecast once or posts a reconciled delta. Finite follow-up duties use an event register linked to actual performing resources; they are not lifetime waste obligations or exchange rows. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_design | Scope definition, design, simulation and accepted delivery | required | All included commissions | foreground | 1 accepted qualified commission |
| p_visit | Actual site visits and measurement | conditional | Actual contracted travel or own survey | foreground | 1 accepted qualified commission |
| p_test | Actual engineering tests and completed waste treatment | conditional | Only actual contracted engineering resources and resulting waste | foreground | 1 accepted qualified commission |
| p_followup | Finite original-cohort follow-up duties | conditional | Actual finite correction/handover duties within declared window | foreground | 1 accepted qualified commission |

### Process: Scope definition, design, simulation and accepted delivery (`p_design`)

#### Inputs

##### Product flows

###### Alternating current (`design_electricity`)

Actual engineering office or simulation electricity

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated metered design-office and simulation electricity times 3.6 / Q; subtract separately metered follow-up and testing; no duplicate cloud provider energy.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_design_electricity`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_design_electricity)
  - Upper: max(H_design_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for design_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District hot-water heat delivered at customer heat exchanger (`hot_water_heat`)

Actual purchased district hot-water supply

- Selected flow: District hot-water heat delivered at customer heat exchanger
- Flow property / unit: Energy / MJ
- Amount rule: Delivered metered heat allocated to engineering occupancy / Q; retain supplier heat-network conveyance boundary and exclude electricity already in another row.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hot_water_heat`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hot_water_heat)
  - Upper: max(H_hot_water_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for hot_water_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated woodfree chemical-pulp-based drawing paper (`drawing_paper`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Actual printed or plotted delivery; woodfree does not establish a composition fraction

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: New unexpanded paper used or irreversibly lost, plus eligible opening native manufacture portion, / Q; physical carried or already-posted stock makes zero new manufacture calls.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_drawing_paper`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_drawing_paper)
  - Upper: max(H_drawing_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for drawing_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop workstation, configured tower including internal components (`desktop_manufacture`)

Asset actually used; no default mass or lifetime

- Selected flow: Desktop workstation, configured tower including internal components
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only native-eligible remaining manufacture R*d/C / Q may call a compatible workstation supplier; already-posted asset movement is nonexpandable, carried vector draw is posted separately.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_desktop_manufacture`

###### Railway alignment engineering design commission (`subcontract_engineering`)

Actual railway alignment subcontract; other specialties need distinct specific cards

- Selected flow: Railway alignment engineering design commission
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Accepted subcontracted railway-alignment commission equivalents / Q, using supplier scope S; exclude supplier-included inputs from own foreground.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subcontract_engineering`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subcontract_engineering)
  - Upper: max(H_subcontract_engineering)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subcontract_engineering
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Accepted transportation-infrastructure engineering commission (`accepted_service`)

Accepted output under declared scope

Fixed reference output = 1; Q is the finite positive count of compatible accepted commission equivalents in the original cohort, never hours or client infrastructure throughput.

- Selected flow: Accepted transportation-infrastructure engineering commission
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accepted_service`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Clean uncoated woodfree drawing-paper offcuts (`paper_waste`)

Actual clean paper offcuts; other paper coatings or contaminants need exact cards

- Selected flow: Clean uncoated woodfree drawing-paper offcuts
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actually generated clean paper offcuts including unused irreversible loss / original Q; no manufacture or treatment supplier call from this waste output.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_waste`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual site visits and measurement (`p_visit`)

#### Inputs

##### Product flows

###### Passenger transport by electric intercity train, standard class (`rail_travel`)

Actual electric intercity rail visits; aviation/road/marine travel requires separate specific route cards

- Selected flow: Passenger transport by electric intercity train, standard class
- Flow property / unit: Passenger transport / passenger*km
- Amount rule: Actual boarded project passenger journeys times route distance allocated by visit purpose / Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rail_travel`

###### Occupied standard hotel room-night (`hotel_stay`)

Actual occupied visit accommodation

- Selected flow: Occupied standard hotel room-night
- Flow property / unit: Room occupancy / room*night
- Amount rule: Occupied room-nights attributed to engineering visits / Q; cancellation fees do not establish occupancy.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hotel_stay`

###### Electronic total station with tripod and survey controller (`survey_instrument`)

Actual own instrument use; exclude instruments already included in purchased survey service

- Selected flow: Electronic total station with tripod and survey controller
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Eligible native remaining instrument manufacture R*d/C / Q, with separate direct posting of carried vector draw; never both for one manufacture portion.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_survey_instrument`

### Process: Actual engineering tests and completed waste treatment (`p_test`)

#### Inputs

##### Product flows

###### Alternating current (`test_electricity`)

Actual engineering test/commissioning electricity

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Nonoverlapping metered test and commissioning electricity times 3.6 / Q; commissioning of client operations is excluded unless performed as actual contracted engineering work.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_test_electricity`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_test_electricity)
  - Upper: max(H_test_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for test_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Deionized water supplied for laboratory specimen conditioning (`test_water`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. It applies to supplied deionised water, not automatically to distilled water or an unverified reagent-water grade; no default mass/volume conversion is adopted.

Actual deionized-water test conditioning; no assumed grade for all projects

- Selected flow: Deionised water `5b3acbab-2518-4406-8736-d21f222d757a`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured new deionized water charged / Q; reused internal transfer is not new supply.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_test_water`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_test_water)
  - Upper: max(H_test_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for test_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Unreinforced hardened concrete compression-test specimen (`concrete_specimen`)

Actual concrete compression test only; other materials and destructive tests need exact cards

- Selected flow: Unreinforced hardened concrete compression-test specimen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured new specimen supply eligible for upstream manufacture / Q; client-owned specimens already included in client inventory are physical transfers with zero duplicate manufacture and explicit boundary disclosure.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_concrete_specimen`

###### Automotive diesel fuel, EN 590 grade (`diesel`)

Actual EN590-fuelled engineering test generator; no client lifetime fuel

- Selected flow: Automotive diesel fuel, EN 590 grade
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual new diesel consumed in engineering-owned test generator / Q, using calibrated mass or volume times measured density; exclude supplier-operated tests already bundled.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_diesel`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Road freight transport by diesel heavy goods vehicle (`waste_haul`)

Actual concrete waste dispatch outside site

- Selected flow: Road freight transport by diesel heavy goods vehicle
- Flow property / unit: Goods transport / t*km
- Amount rule: Actual hauled dry concrete waste tonnes times loaded route km / Q; include evidenced empty-leg burden only through compatible supplier basis.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste_haul`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_haul)
  - Upper: max(H_waste_haul)
  - Unit: t*km
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_haul
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Jaw-crushing and screening treatment of clean nonhazardous concrete waste (`concrete_treatment`)

Only clean nonhazardous concrete; contaminated material and downstream residues require separate specific routes

- Selected flow: Jaw-crushing and screening treatment of clean nonhazardous concrete waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actually completed matched concrete-waste input / original generating Q; compatible supplier S is completed dry input at treatment gate, not merely received mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_concrete_treatment`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_treatment)
  - Upper: max(H_concrete_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Clean unreinforced concrete fragments from compression testing (`concrete_waste`)

Actual concrete specimen waste

- Selected flow: Clean unreinforced concrete fragments from compression testing
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual newly generated concrete fragments / original Q; generation is not treatment, storage or receipt; zero supplier calls on this waste output.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_concrete_waste`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_concrete_waste)
  - Upper: max(H_concrete_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`generator_co2`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Actual generator fossil CO2

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured fossil carbon actually oxidized to CO2 times 44/12 / Q, or validated direct stack mass; reconcile retained carbon, CO and other carbon species separately. Zero supplier calls.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_generator_co2`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_generator_co2)
  - Upper: max(H_generator_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for generator_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides, expressed as NO2, to air (`generator_nox`)

Actual generator NOx; other measured species need separate cards

- Selected flow: Nitrogen oxides, expressed as NO2, to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Species-compatible dry-stack NOx concentration as NO2 times corrected dry gas flow integrated over actual runs / Q; no carbon/CO2 multiplier and zero supplier calls.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_generator_nox`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_generator_nox)
  - Upper: max(H_generator_nox)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for generator_nox
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite original-cohort follow-up duties (`p_followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Actual finite contractual correction or handover duty

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual internal finite follow-up electricity times 3.6 / original Q; event register is nonexchange and never a purchased support-session substitute.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_followup_electricity`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pool | Shared pools | Avoid allocation through direct assignment/subdivision where possible. For a positive residual pool choose an evidenced causal physical driver, and only if unavailable justify an alternative with sensitivity; do not use revenue by default. All beneficiaries, including failed, cancelled and idle reservations, enter a finite nonnegative driver set with a finite positive sum. Known zero pool bypasses division; unknown is not zero. Reconcile total shares to one. | ghg-product-2011 |
| a_failure | Failure and rework responsibility | Failed/zero-output and idle intermediate accounts must be reassigned using evidenced responsibility to actual receiving output cohorts, or remain an explicit unresolved gap. Never erase their burden, invent saleable failed output or leave a zero-output account as the final sink. Compatible accepted Q alone is the final denominator. |  |
| a_asset | Reusable assets and stock | For every manufacture stage/portion retain original physical N0, original capacity C0, original/finalized postings, all beneficiaries and remaining balance. Each portion is exclusively finalized, unexpanded native-eligible R (same native unit as N0), or already-expanded carried vector V. Physical N0 and R are finite nonnegative with 0<=R<=N0; histories must reconcile. Before every native/carried/zero-burden branch validate finite C,d>=0 and d<=C; positive use requires C>0. After all required finite-value, domain and history validation, a valid d=0 has zero draw without division and leaves R, V, C and finalized history unchanged, including C=0 with remaining burden. For valid positive use d>0, eligible native draw r=R*d/C; vector draw v=V*d/C componentwise. After draw C becomes C-d, R becomes R-r or V becomes V-v. Zero remaining burden bypasses division but still records C-d after validation. Negative/nonfinite/unknown quantities block. Signed V components must be finite and conserved, not forced nonnegative. |  |
| a_revision | Prospective changes and retirement | Revise only evidenced remaining capacity and future use while conserving remaining native/vector burden; never rewrite original N0/C0 or finalized allocations. A valid d=0 state has zero draw without division and leaves R, V, C and finalized history unchanged, including C=0 with remaining burden; no revision or retirement is required solely because no use occurs. Only positive use requires C>0, with an evidenced prospective capacity revision before positive use if current capacity is zero; actual retirement settles the residual independently. Retired residual and unused irreversible stock loss go to evidenced responsible output cohorts or remain gaps. Opening physical stock is N0 less historical physical consumption/loss, not less merely finalized manufacture. Carried manufacture is posted directly once on its actual draw/loss; already-finalized manufacture has zero new calls while physical/waste movements still reconcile. |  |
| a_claim | Client outcomes | No automatic client fuel saving, construction reduction, recovered aggregate credit or avoided impact. A client construction/operation study needs its own goal-and-scope-appropriate method. Intervention/avoided-impact claims require a separately justified counterfactual/consequence assessment. General allocation hierarchy is supported by ghg-product-2011, which does not validate this PCR or make every study consequential. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_design_electricity | p_design | design_electricity | Primary activity record | meter_id; opening/closing kWh; interval; simulation job; allocated load; all beneficiary drivers; Q; excluded supplier inclusions | Calibrated submeter or logged W*h/1000 with site meter reconciliation; Nonoverlapping intervals, direct assignment then shared-pool allocation; allocate then normalize once by original Q | MJ | Each lot, interval or event | Full original cohort interval and matched later duties | Actual engineering office or simulation electricity | per reference flow | Calibration, job logs, site-meter balance and pool completeness |
| cp_hot_water_heat | p_design | hot_water_heat | Primary activity record | heat_meter; delivered MJ; dates; building zones; engineering occupancy; all other occupants; supplier conveyance inclusions | Calibrated delivered-heat meter and occupancy records; Allocate residual shared delivered heat once; no assumed heat loss; allocate then normalize once by original Q | MJ | Each lot, interval or event | Full original cohort interval and matched later duties | Actual purchased district hot-water supply | per reference flow | Heat bills reconciled to heat meter and supplier scope |
| cp_drawing_paper | p_design | drawing_paper | Primary activity record | lot; grade; dry mass; opening physical stock; historical physical use; manufacture posted history; native eligible balance; carried vector; purchases; usage; irrecoverable loss; closing stock; Q | Weigh lot receipts, issued sheets and separately weighed losses; reconcile stock ledger; Opening stock + purchases = used + loss + closing; settle loss responsibility without repeated manufacture; allocate then normalize once by original Q | kg | Each lot, interval or event | Full original cohort interval and matched later duties | Actual printed or plotted delivery; woodfree does not establish a composition fraction | per reference flow | Scale calibration, grade certificate, original lot posting history |
| cp_desktop_manufacture | p_design | desktop_manufacture | Primary activity record | asset ID; CPU; memory; GPU; storage capacity; motherboard; power supply; chassis; included peripherals; N0; original capacity; histories; native R or carried vector V; remaining C; actual d; all beneficiaries; revision and retirement records | Configured asset bill of materials and metered active/reserved workstation hours; reconcile depreciation of environmental inventory rather than accounting money; Validate capacities before draw; retain original N0, all finalized draws and residual settlement; allocate then normalize once by original Q | Item(s) | Each lot, interval or event | Full original cohort interval and matched later duties | Asset actually used; no default mass or lifetime | per reference flow | Configuration record, supplier reference and finite capacity evidence |
| cp_subcontract_engineering | p_design | subcontract_engineering | Primary activity record | subcontract ID; railway geometry scope; deliverables; acceptance; S commission count; all supplier included stages; billed quantity; Q | Read complete subcontract inventory scope and acceptance certificate, not invoice alone; Quantity matching S; no recursive replication of own service; allocate then normalize once by original Q | Item(s) | Each lot, interval or event | Full original cohort interval and matched later duties | Actual railway alignment subcontract; other specialties need distinct specific cards | per reference flow | Boundary crosswalk and nonduplicate resource list |
| cp_accepted_service | p_design | accepted_service | Primary activity record | commission ID; infrastructure stratum; functional scope; stage; deliverables; design standard; geography; acceptance dates; support window; cohort; Q equivalence | Match signed scope, actual deliverables and acceptance; count equivalent commissions once; Separate noncompatible outputs; retain original Q for later obligations; allocate then normalize once by original Q | Item(s) | Each lot, interval or event | Full original cohort interval and matched later duties | Accepted output under declared scope | per reference flow | Acceptance and scope crosswalk, unresolved obligations register |
| cp_rail_travel | p_visit | rail_travel | Primary activity record | traveller; project; boarded legs; class; train traction; route km; passenger count; purpose shares; refund status; supplier inclusions | Travel itinerary with boarding evidence and published/measured route distance; Each leg once; no full vehicle distance or cancelled ticket as travel; allocate then normalize once by original Q | passenger*km | Each lot, interval or event | Full original cohort interval and matched later duties | Actual electric intercity rail visits; aviation/road/marine travel requires separate specific route cards | per reference flow | Boarding and distance evidence, project-purpose split |
| cp_hotel_stay | p_visit | hotel_stay | Primary activity record | room ID; actual check-in/out; occupied nights; shared occupants; visit purpose; cancellation; provider boundary; S room-night | Reconcile hotel folio with actual occupancy and project visit log; Split shared room use on evidenced beneficiaries, not persons times already complete rooms; allocate then normalize once by original Q | room*night | Each lot, interval or event | Full original cohort interval and matched later duties | Actual occupied visit accommodation | per reference flow | Occupancy confirmation and supplier inclusions |
| cp_survey_instrument | p_visit | survey_instrument | Primary activity record | instrument serial; angular/range configuration; tripod/controller inclusions; calibration; N0; original capacity; manufacture history; R or V; C; field-use d; idle reservations; all beneficiaries | Read instrument specification and field/booking logs, including failed surveys; Asset ledger conservation and prospective revision only; allocate then normalize once by original Q | Item(s) | Each lot, interval or event | Full original cohort interval and matched later duties | Actual own instrument use; exclude instruments already included in purchased survey service | per reference flow | Serial-linked calibration and capacity estimate with uncertainty |
| cp_test_electricity | p_test | test_electricity | Primary activity record | test ID; equipment; opening/closing kWh; W; runtime h; standby; failed runs; client meter ownership; service boundary; Q | Calibrated test submeter; integrate measured W*h/1000 if necessary; Assign all service tests, failed attempts and standby; prevent office overlap; allocate then normalize once by original Q | MJ | Each lot, interval or event | Full original cohort interval and matched later duties | Actual engineering test/commissioning electricity | per reference flow | Meter calibration, test schedule and boundary declaration |
| cp_test_water | p_test | test_water | Primary activity record | test ID; supplied water grade; conductivity; balance mass or calibrated water-meter volume; measured density if volume; new supply; reused transfer; discharge; evaporation; retained water; unknown fate | Calibrated balance or water meter with contemporaneous density conversion; Water balance by test; unknown fate remains gap and requires separate actual wastewater card; allocate then normalize once by original Q | kg | Each lot, interval or event | Full original cohort interval and matched later duties | Actual deionized-water test conditioning; no assumed grade for all projects | per reference flow | Water grade certificate, calibration and fate record |
| cp_concrete_specimen | p_test | concrete_specimen | Primary activity record | specimen lot; measured mass; mix designation; curing age; moisture basis; origin; client posting history; new supply/native eligibility; tested mass; retained mass; fragments; unknown loss | Weigh specimens and outgoing fragments on compatible moisture basis; read mix record; Do not infer a concrete recipe or universal specimen requirement; allocate then normalize once by original Q | kg | Each lot, interval or event | Full original cohort interval and matched later duties | Actual concrete compression test only; other materials and destructive tests need exact cards | per reference flow | Lot and mass chain, customer boundary confirmation |
| cp_diesel | p_test | diesel | Primary activity record | generator; fuel lot; grade; opening/purchased/closing kg; transfers; measured litres and density; run hours; fuel carbon fraction; carbon fates; Q | Fuel stock balance with delivery and tank measurements; Opening + receipts - closing - noncombustion transfers; separate any spill as exact fate; allocate then normalize once by original Q | kg | Each lot, interval or event | Full original cohort interval and matched later duties | Actual EN590-fuelled engineering test generator; no client lifetime fuel | per reference flow | Density/carbon certificate and calibrated tank/scale |
| cp_waste_haul | p_test | waste_haul | Primary activity record | consignment; waste lot; weighed kg; loaded km; vehicle class; diesel traction; empty-leg supplier inclusions; Q | Weighbridge and actual transport consignment route; kg/1000 times km; exclude haul already in treatment supplier; allocate then normalize once by original Q | t*km | Each lot, interval or event | Full original cohort interval and matched later duties | Actual concrete waste dispatch outside site | per reference flow | Weighbridge, route and supplier scope |
| cp_concrete_treatment | p_test | concrete_treatment | Primary activity record | generating lot and original Q; generated/stored/dispatched/received/completed kg; completion date; operator; jaw crusher/screen technology; S completed dry kg; included sorting/crushing/screening/dust control energy; excluded haul; aggregate/fines/residue masses and onward fates; pending/scenario version | Operator completion certificate and lot mass balance in addition to custody receipt; Count completed input once; separated outputs require actual fates, no default yield or substitution credit; allocate then normalize once by original Q | kg | Each lot, interval or event | Full original cohort interval and matched later duties | Only clean nonhazardous concrete; contaminated material and downstream residues require separate specific routes | per reference flow | Operator route eligibility, dry-basis balance and completion proof |
| cp_concrete_waste | p_test | concrete_waste | Primary activity record | test and waste lot; dry/wet basis; generation kg; retained kg; opening store; dispatch/receipt/completion; closing store; original generating cohort/Q; unknown fate | Weigh fragments, record custody and retain generator responsibility; Generation, custody and treatment have separate quantities and timestamps; allocate then normalize once by original Q | kg | Each lot, interval or event | Full original cohort interval and matched later duties | Actual concrete specimen waste | per reference flow | Scale certificate and custody chain |
| cp_generator_co2 | p_test | generator_co2 | Primary activity record | fuel consumed kg; measured fossil carbon fraction; CO2 oxidation fraction; retained/CO/other-carbon masses; stack flow; CO2 concentration; sampling basis; run hours; uncertainty | Fuel carbon assay and fate reconciliation or validated stack integration; Do not set unknown carbon fates to air; no double stack and fuel estimate; allocate then normalize once by original Q | kg | Each lot, interval or event | Full original cohort interval and matched later duties | Actual generator fossil CO2 | per reference flow | Assay, emission test and carbon closure |
| cp_generator_nox | p_test | generator_nox | Primary activity record | NO/NO2 speciation; reporting convention; dry mg/Nm3; dry Nm3/h; oxygen/temperature/pressure corrections; sampling intervals; actual run h; uncertainty; Q | Calibrated emissions test on actual operating state; Sum concentration*flow*time / 1000000; incompatible oxygen or wet/dry bases block; allocate then normalize once by original Q | kg | Each lot, interval or event | Full original cohort interval and matched later duties | Actual generator NOx; other measured species need separate cards | per reference flow | Instrument calibration, reporting basis and state coverage |
| cp_followup_electricity | p_followup | followup_electricity | Primary activity record | original commission/cohort/Q; contractual issue ID; support window; event version; actual performing workstation; submeter kWh or W*h; pending estimate; superseded version; settlement status; nonoverlap design meter | Task completion and physical resource logs linked to original commission; Replace matched scenario once or post explicit version delta; other actual resource types need corresponding process-owned cards; allocate then normalize once by original Q | MJ | Each lot, interval or event | Full original cohort interval and matched later duties | Actual finite contractual correction or handover duty | per reference flow | Event-resource links, supplier scope and retained original Q |
| cp_paper_waste | p_design | paper_waste | Primary activity record | lot; moisture basis; generated offcut kg; irreversible unused loss kg; opening waste; dispatch; receipt; completed treatment; closing waste; original Q; manufacture posting class | Weigh and identify paper waste separately from delivered drawings and physical stock; Reconcile generation and custody without duplicating manufacture; allocate then normalize once by original Q | kg | Each lot, interval or event | Full original cohort interval and matched later duties | Actual clean paper offcuts; other paper coatings or contaminants need exact cards | per reference flow | Scale, issue/loss log and original responsibility |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | All rows | For finite original accepted Q>0, x_reference = allocated native x/Q or allocated direct vector/Q. Reference output=1. Do not normalize previously per-reference data twice. Incompatible commission scopes are separate Q groups. | Original Q; allocated inventory; basis state | Per 1 declared commission |  |
| c_energy | Electricity and heat | kWh = sum(W*h)/1000 for measured watts; MJ=kWh*3.6. Heat MJ remains delivered thermal energy, never a service count. Supplier S is converted to the same MJ before q_native/S; no default supply mix or heat loss. | Power; interval; delivered heat; unit factors | MJ per reference |  |
| c_asset | Native assets or carried vectors | For every manufacture stage/portion retain original physical N0, original capacity C0, original/finalized postings, all beneficiaries and remaining balance. Each portion is exclusively finalized, unexpanded native-eligible R (same native unit as N0), or already-expanded carried vector V. Physical N0 and R are finite nonnegative with 0<=R<=N0; histories must reconcile. Before every native/carried/zero-burden branch validate finite C,d>=0 and d<=C; positive use requires C>0. After all required finite-value, domain and history validation, a valid d=0 has zero draw without division and leaves R, V, C and finalized history unchanged, including C=0 with remaining burden. For valid positive use d>0, eligible native draw r=R*d/C; vector draw v=V*d/C componentwise. After draw C becomes C-d, R becomes R-r or V becomes V-v. Zero remaining burden bypasses division but still records C-d after validation. Negative/nonfinite/unknown quantities block. Signed V components must be finite and conserved, not forced nonnegative. | Original N0/C0; histories; R or V; C; d; revision; retirement | Eligible native draw or direct carried draw, never both |  |
| c_stock | Paper and specimen stock | Revise only evidenced remaining capacity and future use while conserving remaining native/vector burden; never rewrite original N0/C0 or finalized allocations. A valid d=0 state has zero draw without division and leaves R, V, C and finalized history unchanged, including C=0 with remaining burden; no revision or retirement is required solely because no use occurs. Only positive use requires C>0, with an evidenced prospective capacity revision before positive use if current capacity is zero; actual retirement settles the residual independently. Retired residual and unused irreversible stock loss go to evidenced responsible output cohorts or remain gaps. Opening physical stock is N0 less historical physical consumption/loss, not less merely finalized manufacture. Carried manufacture is posted directly once on its actual draw/loss; already-finalized manufacture has zero new calls while physical/waste movements still reconcile. | Opening physical and posting ledgers; purchases; physical use/loss; closing; final responsibility | Reconciled stock and environmental postings |  |
| c_treatment | Waste treatment and follow-up | Distinguish generation, opening storage, dispatch, receipt and actual completed treatment by original generating lot/cohort/Q. Treat historical stored waste using its original Q. Current-period treatment never inherits a durable asset lifetime fraction. Pending work and forecast routes remain separate versioned scenarios; matched actual replaces forecast once or posts a reconciled delta. Finite follow-up duties use an event register linked to actual performing resources; they are not lifetime waste obligations or exchange rows. | Original Q; generation; custody; completion; scenario/actual versions; actual resources | Actual, pending and scenario results separately |  |
| c_emissions | Generator CO2 and NOx | CO2_kg=fuel_kg*fossil_C_fraction*measured_CO2_oxidation_fraction*44/12, with carbon fates reconciled. NOx_kg=sum(dry_NO2_equivalent_mg_per_Nm3*compatible_dry_Nm3_per_h*hours)/1000000. Use measured species and matching conditions; no universal factors. Each direct output has zero supplier calls. | Measured fuel carbon and fates; species-specific concentration/flow/time | Separate species kg/Q with compartments |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Synthetic balance checks (illustration, not default data)

All numbers below are synthetic. Q=2 identical accepted railway-alignment commissions with the same geometry scope, design stage, quality and finite support window. U denotes one explicitly abstract inventory component unit, not kg CO2 or an impact score. Each supplier vector is stated in U per its complete non-unit S.

Office pool=100 kWh, physical workstation-hour drivers=80 engineering +20 other; engineering receives 80 kWh. Within the 80, successful work=60 and failed/rework=20; a documented responsibility decision assigns all 20 to the same Q=2 accepted commissions, leaving no failed-output sink. The allocated 288 MJ expands against electricity S=360 MJ with vector 10 U, giving 8 U/cohort or 4 U/commission. Testing 20 kWh=72 MJ adds 2 U/cohort or 1 U/commission. A measured 200 W over 10 h gives 2 kWh=7.2 MJ, not 2000 kWh.

A workstation originally has N0=1 item, C0=1000 h, finalized prior native manufacture 0.2 item and remaining unexpanded native manufacture R=0.8 item, C=800 h. Valid current d=200 h draws 0.2 item, leaving R=0.6 and C=600 h. Compatible supplier S=2 items, vector=40 U: the current draw adds 4 U/cohort=2 U/commission. An evidenced prospective revision changes only remaining C from 600 to 900 h, keeping R=0.6 and the original/history fields. If retired before further use, a documented responsibility decision charges residual 0.6 item to the same Q=2 cohort: 12 U/cohort=6 U/commission; historical 0.2 item=4 U remains historical. Native portions close 0.2 prior+0.2 current+0.6 retirement=1 item; manufacture closes 4+4+12=20 U. The mutually exclusive carried-vector variant starts with V=16 U, C=800 h, draws 4 U directly and retains 12 U; retirement posts that 12 U directly with zero new supplier calls. It is an alternative to native draw, never added to it. C=0 with remaining 12 U blocks use until evidenced revision or retirement. A zero-burden asset C=10 h,d=2 h posts no manufacture but leaves C=8 h; d=11 h blocks even at zero burden.

Opening paper lot N0=10 kg has 4 kg manufacture finalized historically, 3 kg native eligible and 3 kg carried manufacture with V=6 U (2 U/kg). Only 2 kg of the finalized portion were physically consumed historically, so opening physical stock is 8 kg, comprising 2 finalized+3 native+3 carried. Current physical use=4 kg (1 finalized+1 native+2 carried); unused irreversible loss=2 kg (1 finalized+1 native); closing=2 kg (1 native+1 carried). Physical closure: 8=4+2+2. Only 2 kg native (use+loss) calls supplier S=5 kg with vector=10 U, adding 4 U; 2 kg carried use posts 4 U directly; 2 kg finalized movement adds zero manufacture. Carried remaining V=2 U and native remaining=1 kg retain their histories. The 2 kg irreversible loss creates paper waste, not air. Its actual treatment route remains an explicit gap until an operator and completed route are documented; it must not be omitted or silently assigned the concrete route.

Concrete fragments=10 dry kg generated by this Q=2 cohort; initially dispatch=8, receive=8, completed=6, site storage=2, operator pending=2. Custody closes 10=6 completed+2 site+2 operator. Compatible crusher/screen supplier S=4 kg completed dry input, vector=8 U; actual treatment=12 U/cohort=6 U/commission, with pending scenario 4 kg=8 U/cohort separately. Completion proof, not receipt, sets the 6. Later completion of the remaining 4 replaces that exact pending scenario once: final actual=20 U/cohort=10 U/commission, not 28 or 32. Synthetic measured treatment output is 5 kg aggregate+1 kg fines at partial completion, finally 8+2=10 kg; aggregate goes to documented operator stock without credit, while onward fines treatment is still an explicit gap. Initial haul=0.008 t*20 km=0.16 t*km, later haul=0.002 t*20 km=0.04, total 0.2 t*km; S=2 t*km/vector=6 U gives 0.6 U/cohort=0.3 U/commission. These treatment results do not claim complete downstream disposal coverage. Historical stored waste follows its own historical generating Q, never today's Q merely because treatment occurs today.

A finite internal correction event for this original Q=2 is forecast to need 6 kWh. At partial completion actual workstation use=2 kWh and pending=4 kWh; report actual 0.2 U/cohort and pending scenario 0.4 U/cohort at the electricity supplier above. At final completion measured total=5 kWh=18 MJ=0.5 U/cohort=0.25 U/commission; replace the forecast/pending entries and the partial snapshot, or post the explicit delta 3 kWh from the partial actual. Do not add 6+2+5. The event register is nonexchange; actual electricity links to p_followup/cp_followup_electricity; actual asset draws, travel or paper would require corresponding p_followup-owned cards. Pending work cannot claim final completion.

For a synthetic generator run, measured 1 kg diesel contains 0.86 kg fossil carbon; a synthetic validated test assigns all 0.86 kg C to CO2, with measured retained/CO/other carbon all zero. CO2=0.86*44/12=3.153333 kg/cohort, or 1.576667 kg/commission, and carbon closes 0.86=3.153333*12/44 within rounding. This is no universal full-oxidation default. Independently measured NOx=50 mg/Nm3 as NO2 on matching dry conditions, flow=20 Nm3/h and time=2 h gives 0.002 kg/cohort or 0.001 kg/commission. Both are direct elementary outputs with zero supplier calls; a missing measured species or fate would remain a gap, never copied from CO2.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_scope | Every commission | Record full infrastructure stratum, functional geometry/capacity scope, phase, design quality, deliverables, provider and geography; distinguish asset design life from the finite service/support window. Do not pool incomparable railway, airport or pipeline commissions. | Contract, design brief and acceptance |
| q_completeness | All processes | Screen full category strata and actual exchanges. Do not use prototype/laboratory exemplars as a universal recipe. Missing chemical, water, refrigerant, waste or travel route cards and missing completed treatment evidence remain explicit gaps. | Exchange screening, exclusions with significance assessment |
| q_history | Assets, stock and waste | Keep original histories and both physical and environmental balances; missing capacity, manufacture posting class or original Q blocks a numerical result. Unknown fates cannot be relabelled air or recycling. | Original lot/asset/cohort ledgers and custody/completion chain |
| q_units | Supplier linkage | Read complete supplier reference S and vector, property/unit, technology, region, included transport/energy and completed versus received basis. Unit compatibility alone establishes no flow identity. | Supplier scope and confirmed identity |
| q_source | Method and evidence | UN is classification evidence only. GHG standard supports service-unit, disclosure and allocation principles only; it is not multi-impact approval, a current legal claim, a technology recipe, a default lifetime or the source of authored ledger algorithms. | Source-role statement and evidence limitations |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | Reference/Q | Require all qualifiers, compatible accepted Q finite positive, output exactly one and one normalization. Count support does not verify the unresolved service UUID. |  |
| v_rows | Each active row | Require one atomic flow, real collection path, process-owned nonempty protocol operands and compatible unit/property/S. Missing identities, unsupported translations or treatment/chemical route gaps remain manual review; no silent positive assertion. |  |
| v_conserve | Pools/assets/stock | Enforce a_pool/a_failure/a_asset/a_revision including invalid-state checks before every branch; reconcile physical and finite signed vector balances and final failure/retirement responsibility. No hidden zero-output sink. |  |
| v_completion | Treatment and finite obligations | Require original generating Q, separate custody/completion fields and matching once-only scenario replacement or versioned delta. Disclose pending/downstream routes; receipt is not completion and current treatment is not an asset-life share. |  |
| v_species | Direct emissions | Require species, compartment, sampling/calculation basis and uncertainty. Carbon closure never establishes NOx or an unknown fate. Never supplier-expand elementary or waste outputs. |  |
| v_results | Result disclosure | Report accepted input, performed/skipped checks, findings, unresolved fields and completeness. A numerical synthetic check is not scientific/translation approval or proof of full downstream coverage. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Qualified partial engineering-service inventory with actual/pending scope explicit |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Use as one declared compatible engineering-service input, carrying original qualifiers and completeness |
| excluded_use | Universal engineering-hour factor; cross-stratum comparisons without equivalence; client asset lifetime footprint or automatic avoided-impact claims |
| required_metadata | Project stratum/function/extent, phase, standard, provider/region/time, accepted Q, original cohort, actual scopes, asset/stock histories, supplier references |
| required_quality_disclosure | UUID gaps, cutoffs and significance, pending/scenario routes, failed/idle responsibility, original/posting balances, source roles and uncertainty |
| update_trigger | Scope/technology/standards or supplier changes; actual completion replaces scenario; asset prospective revision or retirement; corrected identity/evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, complete PDF pages421–425. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Transportation infrastructure strata, parent/project meaning and adjacent exclusions only; not LCA boundary/allocation or numerical evidence |
| ghg-product-2011 | official_guidance | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011; complete PDF pages30/33 (printed28/31),38/44 (36/42),64/65 (62/63). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional/service reference, scope/exclusion disclosure and allocation hierarchy only; all concrete ledger algorithms, process candidates and synthetic values are authored here, not empirical defaults |
