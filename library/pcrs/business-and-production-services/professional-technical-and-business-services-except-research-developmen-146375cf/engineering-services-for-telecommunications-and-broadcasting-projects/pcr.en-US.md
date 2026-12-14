---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-telecommunications-and-broadcasting-projects
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Engineering services for telecommunications and broadcasting projects

## 1. Scope and Applicability

This authored candidate covers engineering designs, plans and studies for the full telecommunications and broadcasting project category across all providers: copper, optical fibre, coaxial and hybrid fibre-coax voice/data networks; short-wave and microwave including wireless telephony; satellite radio and direct-broadcast satellite; radio/TV signals; and other voice/data/programming transmission or distribution systems. Each dataset declares its applicable stratum and termination points. The specimen cards below are conditional resource examples, never a technology or supplier limit. Project-related engineering advice is included; independent general engineering advice, manufacture and standalone product engineering of communication equipment, computer programming, construction execution and operating telecom/broadcast traffic are different outputs. Actual contracted surveys, trials and commissioning work are included when supplied as part of the engineering assignment. Client infrastructure merely represented in designs is recorded as a modelled quantity, not assumed consumed by the engineer. [un-cpc-3-2025]

The detailed conservation, event-settlement and atomic-card requirements below are authored candidate rules requiring independent methodological review; cited general guidance does not prescribe these algorithms. All quantities require foreground records; no recipe, power or technology factor defaults.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-telecommunications-and-broadcasting-projects |
| classification_refs | CPC 3.0 83325 |
| covered_products | Engineering designs, plans, studies and project-related advice across wired, wireless, satellite and broadcast telecommunications projects |
| excluded_products | Independent engineering advice; equipment manufacture and standalone product engineering; software programming; construction execution; telecom/broadcast operation; merely modelled client infrastructure operation |
| representative_product | One contracted network engineering assignment with defined termination points and deliverables |
| production_route | Define assignment → survey/data → design/simulation → conditional trial/verification → review/delivery → finite actual duty completion |
| market_state | Contract-delivered professional engineering service without provider-brand or institutional restriction |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivery of engineering designs, plans and studies for declared voice/data/programming transmission or distribution system requirements |
| How much | 1 contracted engineering assignment, magnitude fixed by sites, network termination points and deliverable register |
| How well | Declared contractual design performance, coverage, interfaces, reliability and review/acceptance requirements; no automatic built-network performance or regulatory approval |
| How long or cycle | Declared service interval from start to acceptance plus finite follow-up deadline; distinct from network lifetime |
| reference_flow_link | delivered_assignment |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed telecommunications and broadcasting engineering assignment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | contract and original cohort Q; technology stratum; network termination points; voice/data/programming scope; sites and magnitude; design performance/coverage/capacity/interfaces; deliverables and acceptance; service interval; finite follow-up duties and deadline; actual survey/trial/commissioning; supplier inclusions; resource versus client-modelled quantity distinction; stock/asset histories; actual and scenario waste; gaps and uncertainty |

Count property and unit support count consistency only, not engineering-service flow identity. The service flow UUID remains blank and must be resolved before publication. Missing any required qualifier makes the instantiated foreground data package incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference output and cohort | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount=1; original Q is finite positive completed count with the same declared assignment specification; raw records and inventory use that same Q once. Hours, sites and traffic are qualifiers/drivers, not assignment count. |
| electric_energy | design_electricity; field_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Energy unit group 93a60a57-a3c8-11da-a746-0800200c9a66; kWh × 3.6=MJ; W×h/1000=kWh; electrical power, heat and data traffic are not engineering-service quantity. |
| native_units | cables, chemicals, instruments and transport | specific physical properties; unresolved support UUIDs blank | m; kg; Item(s); passenger.km | Keep card native units and measured grade; length/mass conversion needs evidenced lot-specific factor. Supplier S must match; component kg cannot replace gross mixture waste kg. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing contracted assignment, existing sites, inventoried office/field equipment and consumable stock; not all assumed newly purchased |
| starting_condition_role | Foreground starting-condition fact, not permission to cut upstream burdens |
| product_classification_scope | All telecom/broadcast project engineering strata, CPC 3.0 83325 as category evidence |
| recursive_input_rule | Actual same-category subcontract may use compatible upstream dataset, preserving deliverables and avoiding cycles/internal-resource overlap |
| upstream_dataset_requirement | Eligible native input requires evidenced positive reference S and compatible technology/configuration/time/place/boundary; carried burden conserved separately |
| disclosure | Declare starting state, finalized/native/carried manufacture portions, finite duties, original Q, supplier inclusions, waste and exclusions/gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| engineering_boundary | assignment | Include attributable design, computation, survey, pilot/measurement, review, delivery, actual finite follow-up and their upstream inputs and actual waste responsibilities. Declare cradle-to-delivery plus finite duty completion and waste scenarios, with dates. These candidate LCA policies extend the general service-unit/boundary-disclosure principles of ghg-product-2011; that GHG standard is not a telecom recipe or proof of full LCA compliance. | `ghg-product-2011` |
| client_system | client designs and trials | Do not import construction BOM, projected network energy, satellites or customer operating traffic into the engineering inventory unless actual foreground pilot resources were supplied and evidenced. A study of the client infrastructure requires its own goal/scope appropriate method; intervention/avoided-impact claims require a separately justified counterfactual assessment. No automatic consequential model. | `ghg-product-2011` |
| recursive_supplier | eligible upstream input | Allocate native quantities first. Only eligible unexpanded upstream product/service INPUT q_native calls compatible supplier q_native/S, with finite positive S and exact reference property, unit, configuration, geography/time and entry/exit scope. Environmental vector V is not S. Carried vectors post directly once; reference outputs, direct elementary emissions, waste generation and already-posted physical movements make zero supplier calls. Never expand a supplier that already includes the same foreground rows. | `ghg-product-2011` |
| finite_duties | internal follow-up | Keep a nonexchange event register for actual finite contractual follow-up: original cohort/Q, scope/deadline, responsible staff/task, event ID and version, performing native resource row/protocol, actual and pending amount, completion evidence and matched replacement key. Internal work uses its actual electricity/assets/travel, never a purchased support session substitute. No blanket asset-lifetime fraction or perpetual waste obligation is introduced. | `ghg-product-2011` |
| waste_custody | waste generation and treatment | Preserve original generating responsibility and finite positive Q, including historically stored waste treated now. Distinguish generation, storage, dispatch, receipt, actual completed treatment and pending/scenario lots. Custody receipt alone proves no completed-input treatment. Actual completion replaces matched scenario or posts a versioned delta once. Current operational treatment never automatically acquires durable asset-lifetime shares; unproved routes, residual disposal and transport are explicit gaps. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| design | Engineering design and computation | required | Each contracted assignment | Attributable service resources; not projected client operation | Same original Q completed compatible assignments |
| field | Field survey and verification | conditional | Actual contracted field work | Attributable service resources; not projected client operation | Same original Q completed compatible assignments |
| pilot | Actual link trials and cleaning | conditional | Actual trials with listed specific materials/chemical | Attributable service resources; not projected client operation | Same original Q completed compatible assignments |
| treatment | Specific actual waste treatment | conditional | Actual waste with operator-compatible completed route or explicit scenario | Attributable service resources; not projected client operation | Same original Q completed compatible assignments |
| delivery | Delivery and finite obligation register | required | Each contracted assignment | Attributable service resources; not projected client operation | Same original Q completed compatible assignments |

Apply cards only when actually present; evidenced absence may be not_applicable. Unmeasured is not zero. Actual additional water, wipes, fuels, refrigerants, air travel, electronic feeds, transport or disposal routes require their specific atomic cards, protocols and identity gaps. These cards are not a mandatory shopping list for every project.

### Process: Engineering design and computation (`design`)

#### Inputs

##### Product flows

###### Alternating current (`design_electricity`)

Metered workstation, simulation and attributable office electricity, including actual internal follow-up. Remote cloud electricity is included here only where the supplier service excludes it and the actual energy record is available.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated measured MJ/Q; kWh × 3.6; no default network operating load.
- Value mode: `calculated_value`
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

###### Mobile workstation computer (`mobile_workstation`)

Only eligible unexpanded manufacture draw is a native input. The configured computer supports design, RF planning, propagation modelling or drawings; carried manufacture is a separate environmental vector, not another computer purchase.

- Selected flow: Mobile workstation computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Eligible native D/Q items under asset_rule; carried D_V/Q posted directly with zero supplier calls.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mobile_workstation`
- Sources: `ghg-product-2011`

###### Telecommunications network engineering design service (`engineering_subcontract`)

An actual compatible subcontracted package, including its scope and deliverables. Do not silently substitute operating telecom traffic or software programming.

- Selected flow: Telecommunications network engineering design service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Documented package units allocated/Q; supplier reference S must have the same magnitude, quality, duration and inclusion scope.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_engineering_subcontract`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_engineering_subcontract)
  - Upper: max(H_engineering_subcontract)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for engineering_subcontract
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Field survey and verification (`field`)

#### Inputs

##### Product flows

###### Alternating current (`field_electricity`)

Actual survey, RF measurement or commissioning-instrument electricity; no presumed whole-network operation.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Field interval kWh × 3.6 allocated/Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_field_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_electricity)
  - Upper: max(H_field_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for field_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Radio-frequency spectrum analyser (`rf_analyser`)

Actual instrument manufacture draw for wireless telephony, short-wave/microwave, satellite or radio/TV measurements when used.

- Selected flow: Radio-frequency spectrum analyser
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Eligible native D/Q items; mutually exclusive carried D_V/Q, under asset_rule.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rf_analyser`
- Sources: `ghg-product-2011`

###### Passenger transport by intercity electric train (`rail_travel`)

Actual booked-and-travelled engineering survey trips on this rail route. Cancelled tickets are not proof of physical passenger travel.

- Selected flow: Passenger transport by intercity electric train
- Flow property / unit: Passenger distance / passenger.km
- Amount rule: Actual passengers × route km allocated/Q; supplier S compatible with passenger.km.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rail_travel`
- Sources: `ghg-product-2011`

### Process: Actual link trials and cleaning (`pilot`)

#### Inputs

##### Product flows

###### Twisted-pair insulated copper telecommunications cable (`copper_cable`)

Actual consumed or irreversibly lost test/pilot cable, with pair count, conductor size and sheath grade. Client design bill quantities alone are not engineering consumption.

- Selected flow: Twisted-pair insulated copper telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Unexpanded eligible issued-and-consumed/lost m/Q; already posted or carried portions have zero new manufacture calls.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_copper_cable`
- Sources: `ghg-product-2011`

###### Single-mode silica optical-fibre telecommunications cable (`optical_cable`)

Actual optical-link pilot cable; fibre count, cladding, sheath and included connectors require declaration.

- Selected flow: Single-mode silica optical-fibre telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Eligible native consumed/lost m/Q; separate carried manufacture under stock_rule.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_optical_cable`
- Sources: `ghg-product-2011`

###### 75-ohm copper-conductor coaxial cable (`coaxial_cable`)

Actual cable in coaxial or hybrid fibre-coax broadcast/distribution engineering trials; do not treat it as copper wire alone.

- Selected flow: 75-ohm copper-conductor coaxial cable
- Flow property / unit: Length / m
- Amount rule: Eligible native actual consumed/lost m/Q; carried portion posted separately.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_coaxial_cable`
- Sources: `ghg-product-2011`

###### Aluminium parabolic antenna reflector (`parabolic_reflector`)

Conditional actual reflector for satellite radio/direct-broadcast or microwave trials. This card excludes feed electronics and mounting; add their actual cards when present.

- Selected flow: Aluminium parabolic antenna reflector
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Eligible native asset draw D/Q; carried vector separate; no inferred full satellite or tower purchase.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_parabolic_reflector`
- Sources: `ghg-product-2011`

###### Isopropanol, 99.5 mass percent aqueous solution (`ipa_supply`)

Actual optical connector-cleaning chemical only when this measured grade is used. Other grades and chemicals require their own cards.

- Selected flow: Isopropanol, 99.5 mass percent aqueous solution
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Eligible new manufacture of consumed/lost gross solution kg/Q; reused or previously expanded manufacture is not bought again.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ipa_supply`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Waste twisted-pair insulated copper telecommunications cable (`copper_scrap`)

Actual generated pilot cable scrap, including irreversible unused offcuts; generation is not treatment completion.

- Selected flow: Waste twisted-pair insulated copper telecommunications cable
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual generated gross waste kg/original generating Q; zero supplier calls for this output.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_copper_scrap`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_copper_scrap)
  - Upper: max(H_copper_scrap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for copper_scrap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste single-mode silica optical-fibre telecommunications cable (`optical_scrap`)

Actual optical cable scrap and cuttings; no assumed glass recycling yield or route.

- Selected flow: Waste single-mode silica optical-fibre telecommunications cable
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured gross waste kg/original Q; no upstream expansion of output.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_optical_scrap`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_optical_scrap)
  - Upper: max(H_optical_scrap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for optical_scrap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste 75-ohm copper-conductor coaxial cable (`coaxial_scrap`)

Actual separated coaxial cable waste, never merged with optical cable waste by generic label.

- Selected flow: Waste 75-ohm copper-conductor coaxial cable
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual generated gross kg/original Q; zero supplier calls.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_coaxial_scrap`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_coaxial_scrap)
  - Upper: max(H_coaxial_scrap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for coaxial_scrap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste aqueous isopropanol solution, measured composition (`ipa_waste`)

Gross liquid waste separated from air emission and unopened/returned cleaning solution. Record actual water and IPA fractions.

- Selected flow: Waste aqueous isopropanol solution, measured composition
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured gross waste kg/original Q; component masses are separate checks, not replacement waste quantities.
- Value mode: `calculated_value`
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

###### Isopropanol emission to air (`ipa_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Species-specific evidenced air release from actual connector cleaning. An unexplained stock residual is not an air measurement.

- Selected flow: isopropanol `fe0acd60-3ddc-11dd-a843-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured or validated species-specific modelled IPA mass to air/original Q; zero supplier calls.
- Value mode: `calculated_value`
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

### Process: Specific actual waste treatment (`treatment`)

#### Inputs

##### Product flows

###### Mechanical separation treatment of waste insulated twisted-pair copper cable (`cable_separation`)

Conditional actual operator route: completed-input basis from segregated cable at treatment gate through granulation and mechanical conductor/sheath separation, including operator electricity and separated output handling at its exit gate. Excludes off-site haulage and downstream metal refining/polymer disposal.

- Selected flow: Mechanical separation treatment of waste insulated twisted-pair copper cable
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Verified completed gross input kg/original generating Q; compatible supplier S measured in completed-input kg; receipt alone insufficient.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cable_separation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cable_separation)
  - Upper: max(H_cable_separation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cable_separation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Batch distillation treatment of waste aqueous isopropanol (`solvent_distillation`)

Conditional actual solvent-compatible batch distillation, completed gross-input basis: receipt at operator gate, feed preparation, distillation/condensation, recovered-solvent and aqueous-bottoms separation to exit gate; included utilities declared. Excludes off-site transport and final bottoms disposal.

- Selected flow: Batch distillation treatment of waste aqueous isopropanol
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual completed gross liquid kg/original generating Q; supplier S completed-input kg at matching composition and technology.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_solvent_distillation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_solvent_distillation)
  - Upper: max(H_solvent_distillation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for solvent_distillation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Delivery and finite obligation register (`delivery`)

#### Outputs

##### Product flows

###### Completed telecommunications and broadcasting engineering assignment (`delivered_assignment`)

One documented contracted assignment including its declared finite internal follow-up duties; provider and technology neutral. Service flow UUID remains unresolved.

- Selected flow: Completed telecommunications and broadcasting engineering assignment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_delivered_assignment`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool_rule | shared office, job, trip and rework pools | Prefer subdivision; then justified physical causal drivers; if unavailable disclose justified alternative and sensitivity, consistent with ghg-product-2011 general principles. Candidate detail: each positive pool has finite nonnegative w_i and positive sum(w_i), a_i=w_i/sum(w_i), sum allocated=pool; include failed, idle and rework intervals and route them to actual responsible completed cohorts. A zero-output account is not a final sink. Known zero pool bypasses division after validity checks; unknown is not zero. Keep unresolved responsibility explicit. | `ghg-product-2011` |
| asset_rule | each reusable manufacture portion | Before EVERY branch validate finite nonnegative N0,R,C,d; 0<=R<=N0; 0<=d<=C; reconciled original-stage histories and finite signed V. N0 is original native manufacture quantity, R unassigned eligible remainder; C evidenced remaining use capacity, d actual draw in the same unit. d=0 preserves R,V,C/history without division, even C=0 with remaining burden. Positive d needs C>0. Mutually exclusive branches: unexpanded native D=R*d/C, R_next=R-D; already-expanded carried D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known-zero burden/vector bypasses division after validation but positive use still consumes capacity. Native D alone can expand compatible supplier; carried D_V posts directly once. Finalized history is never erased; original quantity equals finalized and remaining portions. An evidenced prospective capacity revision changes C only, retaining N0, finalized history, remaining R and every signed V component unchanged. Subsequent actual draws or retirement allocate the conserved R/V under these rules. At retirement settle residual to original/actual beneficiaries including failed/idle responsibility, never hide it in zero-output stock or rewrite past draws. | `ghg-product-2011` |
| stock_rule | cable and solvent stock | Reconcile physical opening=receipts minus historically physically consumed/lost quantities, not minus merely finalized manufacture. For each original manufacture portion choose exactly one state: finalized, eligible unexpanded native, or already-expanded carried vector. Current consumed/lost quantities split across those states: native consumes its remaining eligible manufacture and calls supplier once; finalized physical movement has zero new call; carried physical movement has zero new call and posts its allocated conserved vector once. Irreversible unused scrap/loss retains its manufacture responsibility. Returns and transfers preserve portion history; no repeated purchase and no omitted loss. | `ghg-product-2011` |
| treatment_rule | actual treatment and recovered outputs | Apply actual route, composition and completed-input scope. Waste generation receives no upstream supplier call; specific purchased treatment is a separate upstream service input. Do not infer recycling yields, substitution credits, or downstream completion. Apply a separately declared consistent recycling policy and disclose output ownership; never silently net recovered products against unrelated engineering service. Finite actual support/treatment event obligations retain original cohort/Q; no generic lifetime exception. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Each protocol is owned by its process_id and maps to the corresponding atomic row. Every raw record also has record ID, time, site, calibration, original unit, responsible cohort and version. The individually listed operands below are collection requirements, not interchangeable generic provenance.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_design_electricity | design | design_electricity | linked primary record and calculation | meter ID; opening/closing kWh; interval; workstation/cloud job ID; standby; office residual; excluded supplier inclusions; beneficiary hours; original Q; follow-up event version | Calibrated plug/submeter and job logs; reconcile office total and supplier inclusions. Power-time estimates require measured W and h, not rated power alone. Allocate each interval once, retaining failed and idle beneficiaries; convert to MJ then divide by original Q. | MJ | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_mobile_workstation | design | mobile_workstation | linked primary record and calculation | asset serial; CPU model; memory GB; SSD capacity GB; display and charger inclusion; N0; finalized manufacture; R; C; d; phase history; signed V; supplier S and boundary; retirement beneficiary register | Purchase/configuration record and serial-level time logs; reconcile initial manufacture and remaining capacity against original history. No assumed mass or default service life. Apply mutually exclusive native/carried branches, allocate draw to actual responsible output cohorts before expansion; retire residual explicitly. | Item(s) | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_engineering_subcontract | design | engineering_subcontract | linked primary record and calculation | contract ID; package ID; design deliverables; technology stratum; included staff/electricity/travel; completion evidence; package count; Q; supplier S; overlap exclusions | Read subcontract and accepted deliverable register; verify compatible original supplier declaration rather than treating cost or hours as a design package. Subdivide compatible packages; exclude duplicated internal resources and normalize once. | Item(s) | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_field_electricity | field | field_electricity | linked primary record and calculation | site; meter ID; reading kWh; instrument serial; test duration; idle interval; grid/supplier scope; Q; field event ID | Calibrated field power meter and signed test sheets tied to actual location. Reconcile field-meter total and allocate testing plus attributable standby to original assignments. | MJ | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_rf_analyser | field | rf_analyser | linked primary record and calculation | serial; frequency range; receiver/antenna/option inclusion; calibration ID; N0; R; C; d; signed V; phase history; beneficiary and retirement records; compatible supplier S | Serial-level equipment and use records plus calibration certificate; quantify measured use-capacity basis. Allocate actual draw before expansion including unsuccessful tests and standby; no empirical lifetime default. | Item(s) | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_rail_travel | field | rail_travel | linked primary record and calculation | traveller; actual trip date; origin/destination; mode and traction evidence; route km; passenger count; shared trip beneficiaries; Q; cancellations; supplier S | Travelled ticket plus itinerary/distance record; other actual modes need separate atomic cards. Allocate joint trip by documented purpose/beneficiary relationship; no automatic round trip or cancellation activity. | passenger.km | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_copper_cable | pilot | copper_cable | linked primary record and calculation | lot; pair count; conductor area; sheath grade; opening physical m; historical consumed m; native and carried manufacture partitions; receipts; installed/tested m; irreversible scrap m; closing m; signed carried vector; Q; supplier S | Calibrated length counter, issue/return sheets and lot-specific procurement record; weigh scrap separately for waste basis. Reconcile physical and manufacture-stage histories separately; include irreversible unused loss; carried vector directly once. | m | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_optical_cable | pilot | optical_cable | linked primary record and calculation | lot; fibre count; fibre specification; sheath; connector inclusion; opening length; historical physical use; native/carried partitions; receipts; use; cutting loss; return; closing; vector; Q; S | Length-counter and splice/trial log; distinguish optical-fibre glass from whole-cable procurement. Conserve lot length and prior manufacture burden; no kg conversion without measured lot-specific kg/m. | m | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_coaxial_cable | pilot | coaxial_cable | linked primary record and calculation | lot; impedance; conductor and shield specification; dielectric/sheath grade; opening/received/used/scrapped/returned/closing m; previous physical use; manufacture partition; Q; S | Calibrated cable length record and hybrid-link test log; actual lot mass-per-length if needed. Separate whole-cable and constituent supplier boundaries; reconcile stock without repeated manufacture. | m | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_parabolic_reflector | pilot | parabolic_reflector | linked primary record and calculation | serial; diameter; aluminium grade; measured configuration; feed/mount exclusion; N0; R; C; d; signed V; original histories; use and retirement beneficiaries; Q; S | Procurement configuration and serial-level trial usage; no manufactured mass assumption. Apply asset_rule for reflector only; disclose unmodelled feed/mount resource gaps instead of claiming complete assembly. | Item(s) | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_ipa_supply | pilot | ipa_supply | linked primary record and calculation | batch; assay; gross opening/receipts/issues/returns/closing kg; prior physical use; native/carried manufacture; IPA and water fractions; air fate; waste gross mass and assay; recovery compartments; Q; S | Calibrated balance, supplier certificate and closed compartment/fate sampling; no loss-to-air assumption. Conserve gross mixture and individual components; unknown fates remain gaps; supplier basis must match solution grade. | kg | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_copper_scrap | pilot | copper_scrap | linked primary record and calculation | origin lot; original Q; measured gross kg; sheath/conductor composition; generation date; storage balance; dispatch; receiver; received kg; completed treatment kg; pending version | Calibrated scale and linked waste/custody register; no generic disposal rate. Reconcile generation, opening storage, dispatch, receipt, completed and closing balances; treatment separate. | kg | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_optical_scrap | pilot | optical_scrap | linked primary record and calculation | source lot; original Q; fibre/sheath/connector composition; measured waste kg; storage; dispatch; receiver; completed route evidence; pending quantity and version | Collect segregated cuttings with calibrated balance and custody chain. Track actual fate; absent downstream route is an explicit unresolved route requiring an added specific treatment card. | kg | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_coaxial_scrap | pilot | coaxial_scrap | linked primary record and calculation | lot; shield/dielectric/sheath composition; measured kg; original Q; generation; opening storage; dispatch; receipt; actual completion; ending storage; route gap | Segregated weighing and custody records tied to pilot issue/return log. Conserve each waste lot; a copper-cable supplier is not automatically compatible with coaxial composition. | kg | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_ipa_waste | pilot | ipa_waste | linked primary record and calculation | source batch; original Q; gross waste kg; IPA mass fraction; water mass fraction; contaminants; storage and custody; actual completed treatment; pending version; uncertainty | Closed collection, calibrated weighing and representative assay; distinguish liquid waste from solvent retained on any wipe. Reconcile gross solution and component balances; actual wipe use needs a separate wipe/waste card, otherwise disclose missing scope. | kg | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_ipa_air | pilot | ipa_air | linked primary record and calculation | batch; chemical identity; sampled air flow; IPA concentration; time; capture efficiency basis; model validation; unused/liquid/recovered compartments; uncertainty; Q | Calibrated species sampling with flow-time integration or validated fate model, retaining uncertainty; no CO2 stoichiometric shortcut. Integrate IPA concentration × air volume on consistent conditions; reconcile source component mass without assigning unknown fate to air. | kg | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_cable_separation | treatment | cable_separation | linked primary record and calculation | original waste lot/Q; composition; stored/dispatched/received/completed kg; operator technology; completion date; supplier S; included energy; output copper/polymer/residue masses; downstream gaps; scenario/actual version keys | Operator completed-batch certificate and mass balance, not weighbridge receipt alone. Verify compatible full supplier boundary. Replace matched forecast once with actual completed kg; pending retained separately; no default yields, credits or assumed downstream completion. | kg | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_solvent_distillation | treatment | solvent_distillation | linked primary record and calculation | origin batch/Q; IPA/water/contaminant assay; stored/dispatched/received/completed kg; operator process; recovery and bottoms gross/component masses; utilities inclusion; S; actual/pending versions; downstream gap | Operator completed-batch distillation and assay records; route feasibility must follow actual mixture and operator evidence. Completed actual replaces only matched forecast quantity once; recovered solvent receives no invented substitution credit; downstream bottoms remain explicit gap until evidenced. | kg | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |
| cp_delivered_assignment | delivery | delivered_assignment | linked primary record and calculation | contract/cohort ID; original Q; sites; network termination points; technology stratum; accepted deliverables; functional performance; start/acceptance date; finite follow-up deadlines; actual/pending event versions; failed/rework responsibility | Contract and signed acceptance register; retain uncompleted or failed work in beneficiary responsibility, never count it as completed output. Normalize all linked actual resources and scenario disclosures by original positive Q once; final reference output stays 1. | Item(s) | each lot/event and every version update | full assignment, follow-up and historical lot coverage | actual work sites and original supplier/receiver | per declared reference flow | Retain signed originals, calibration, raw data, reconciliations and uncertainty; unknown explicit, not zero |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalization | all resources | First allocate raw activity and vector to responsible cohorts, expand eligible native inputs with finite compatible S, post carried components once, then divide by original Q once. Final reference output=1. | raw quantities; original Q; S; V; beneficiary drivers | normalized inventory per one assignment | `ghg-product-2011` |
| electric_conversion | design_electricity; field_electricity | E_kWh=sum(W_i*h_i)/1000 where measured time profiles support it; E_MJ=3.6*E_kWh. Measured kWh avoids W-time duplication. | measured W; h; kWh; allocation drivers | MJ before normalization | `ghg-product-2011` |
| solvent_balance | ipa_supply; ipa_waste; ipa_air | For each component k: opening_k+new_k+paired recovered transfers in_k=unused closing_k+liquid waste_k+evidenced air_k+other evidenced fate_k+paired transfers out_k. Gross solution balance is separate; mixture assay converts component mass but never substitutes for gross treatment mass. Unknown residual remains a gap, not air. | gross kg; assays; measured compartments; fate models; Q | separate gross and IPA/water component balances | `ghg-product-2011` |
| event_settlement | finite follow-up and stored-waste treatment | Keep pending estimates separate from actual. For each unique original event/lot and version, actual replaces matched forecast quantity or delta=actual-minus-previous for that exact part; retain unperformed remainder. Never add full forecast plus full actual. Resources retain original generating/service Q even when performed in later period. | event key; original Q; actual native resource rows; pending quantities; version history | once-only original-cohort settlement | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | each atomic exchange | Confirm specific physical/chemical grade, function and supplier boundary; unresolved UUID blank; official Chinese names and support units independently checked | Original flow object, reference chain and supplier record; not name/unit similarity alone |
| dq_history | assets, stock and events | Reconcile original histories, finite operands, conservation and unique settlement; retain final failed/idle responsibility, pending scope and retirement residual | Serial/lot/event originals, phase and version ledgers |
| dq_scope | study completeness | List all actual resources, compositions, route gaps, temporal/geographic applicability and uncertainty; distinguish candidate algorithms from source general principles | Contract, measurement, species/assay analysis, operator completion evidence and gap register |

### Synthetic consistency examples

Synthetic consistency illustration, not default data. Four compatible completed assignments form original Q=4. A measured 100 MJ design-electricity pool has drivers A=30 h, B=50 h and failed/idle=20 h; failure responsibility is documented A:B=1:1, so final A=40 MJ, B=60 MJ and pool=100 MJ, or 25 MJ per assignment. A compatible supplier S=10 MJ requires 10 total calls, or 2.5 per assignment. A known-zero field pool has zero calls without dividing by a zero driver sum; an unknown pool remains unresolved. Workstation original N0=1 item has 0.2 item finalized history, eligible R=0.8 and C=80 h; d=20 h gives D=0.2 item, R_next=0.6, C_next=60 h; history 0.2+draw 0.2+remaining 0.6=1. A compatible supplier S=2 items takes 0.1 total calls (0.025 per assignment). For a separate already-expanded asset portion, N0=1 item and unexpanded R=0 item; all original 1 item manufacture was expanded and carried with the asset, prior draw=0 and carried physical portion=1 item, V=(8,-2) in explicitly abstract finite signed environmental component units U1,U2, C=80 h,d=20 h gives D_V=(2,-0.5), V_next=(6,-1.5), C_next=60 h, zero supplier calls, normalized draw=(0.5,-0.125). The carried manufacture portion assigned now is 0.25 item with 0.75 item remaining, totaling original 1 item; neither makes a new manufacture call. These abstract components are bookkeeping demonstrations, not named emissions or impact factors. At evidenced early retirement, native 0.6 item and carried (6,-1.5) residual are assigned to the same original four responsible assignments, including the failed/idle responsibility routed to A/B, never a zero-output sink; native retirement supplier calls=0.6/2=0.3 total, carried residual posts directly. Prior finalized 0.2 item history remains unchanged. A separate zero-draw example has N0=1 item, finalized=0.4 item, R=0.6 item, d=0 and C=0; after all operands/history validate it preserves remaining burden without division; C=0,d>0 fails and needs evidenced prospective revision or retirement. A separate exhausted-manufacture example has N0=1 item, finalized=1 item, R=0,V=0, valid C=10 h,d=2 h draws zero burden and leaves C=8 h.

Synthetic cable stock: original 100 m includes 40 m physically consumed historically, so opening physical stock=60 m, not 100 m. Of that opening, 30 m has eligible unexpanded manufacture and 30 m carries vector 3 U1. Current native 15 m used +5 m irreversible unused scrap=20 m calls compatible S=10 m twice; carried 10 m used +5 m scrap=15 m calls no supplier and directly posts 1.5 U1. Ending stock native 10 m +carried 15 m=25 m, remaining vector=1.5 U1. Physical 40+15+5+10+5+25=100 m; native 20+10=30 m; carried vector 1.5+1.5=3 U1. Normalize current native to 5 m/assignment, 0.5 supplier calls/assignment and carried to 0.375 U1/assignment. Native and carried scrap each retain manufacture responsibility; separately measured waste kg and composition are required, not inferred from m.

Synthetic solvent: new 1.000 kg 99.5% IPA solution contains 0.995 kg IPA and 0.005 kg water. Measured unused closing solution 0.400 kg contains 0.398 kg IPA+0.002 kg water; measured liquid waste 0.300 kg at 99% IPA contains 0.297 kg IPA+0.003 kg water; species sampling validates 0.300 kg IPA to air. Gross 0.400+0.300+0.300=1.000 kg; IPA 0.398+0.297+0.300=0.995 kg; water 0.002+0.003=0.005 kg. No unknown fate is asserted closed by residual. Manufacture for currently consumed/lost solution is 0.600 kg at S=2 kg solution: 0.3 total calls or 0.075/assignment; the unused 0.400 kg remains eligible stock. Waste output=0.075 kg/assignment and air=0.075 kg IPA/assignment, both zero supplier calls. Of the 0.300 kg waste, 0.200 kg is documented completed distillation and 0.100 kg remains in storage; dispatch=receipt=completion=0.200 kg, closing storage=0.100 kg. Supplier S=5 kg completed gross liquid gives 0.04 actual calls total, 0.01/assignment. Initial 0.300 kg forecast=0.06 calls; partial actual replaces the matched 0.200 kg forecast (0.04), leaving 0.02 pending calls. Final completed 0.100 kg replaces remaining forecast once; final actual=0.06 calls, pending=0. No recovery yields or downstream bottoms fate are claimed: supplier output balance/assays and bottoms disposal/transport remain disclosed route gaps until evidenced. Previously stored 2 kg compatible waste from an older cohort with original Q=10 uses S=5 kg completed-input service for 0.4 calls total or 0.04/old assignment; never divide by current Q=4.

Synthetic internal follow-up event F retains original Q=4 and deadline, with pending estimate 8 MJ plus native workstation draw 0.02 item. Partial actual F-v1 performs 3 MJ design_electricity and 0.005 item mobile_workstation under their actual protocols; matched forecast is replaced, pending=5 MJ+0.015 item. Compatible S_e=10 MJ and S_a=2 items yield actual 0.3 electricity calls+0.0025 workstation calls total; pending 0.5+0.0075 calls remain separate. Final F-v2 performs remaining 5 MJ and 0.015 item; final actual 8 MJ+0.02 item, pending=0, normalized 2 MJ+0.005 item; supplier calls 0.2+0.0025 per assignment. Asset ledger has enough validated remaining capacity and burden for those draws; each draw reduces capacity under asset_rule. These native quantities are separate from the earlier synthetic asset example, not added to its fixed d. The separate follow-up asset portion starts at N0=R=0.100 item, C=100 h, finalized history=0; F-v1 d=5 h gives D=0.005 item, R_next=0.095 item, C_next=95 h; F-v2 d=15 h gives D=0.015 item, R_next=0.080 item, C_next=80 h. Manufacture 0.005+0.015+0.080=0.100 item; capacity 5+15+80=100 h; all operands pass finite nonnegative and bound checks before each branch. The future remainder 0.080 item and 80 h is explicitly retained, not prematurely assigned to this event. No support-session purchase is substituted and no client-network lifetime duty is inferred.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| reference_check | reference and applicability | Require original finite Q>0, exactly one output, complete qualifiers, provider-neutral category coverage and compatible supplier reference S. Count property/unit support is not service flow identity. Unresolved UUIDs and routes prevent publication and any claim of complete instantiated study. | `ghg-product-2011` |
| conservation_check | all row protocols and histories | Check actual EN/ZH parsed row IDs, units, source links and protocol ownership. Reconcile physical, component, waste-custody, native manufacture and signed carried-vector balances separately; validate asset operands before every zero/native/carried branch. Include positive non-unit supplier references, failed/idle cohorts, final residual retirement, and original-Q settlements. Unknown fate stays unknown. | `ghg-product-2011` |
| evidence_check | completeness and revision | Disclose foreground data gaps, pending duty/waste scenarios, actual replacing forecast versions, missing upstream identities and excluded stages. Route-specific chemical technology and species-specific emissions need their own evidence; no default masses, lifetimes, grades, power or CO2-derived non-CO2 factors. Candidate status is not scientific, translation, engineering-design or legal approval. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Engineering-service input with matching function, magnitude, quality, duration and boundary; applicability assessed independently |
| allowed_use | After review, engineering-service inventory within declared applicability; currently candidate methodology only |
| excluded_use | Full customer-network life cycle, per-GB/per-viewing-hour operation factor, universal project factor, design/regulatory approval and avoided-impact claims |
| required_metadata | All reference qualifiers, Q, actual resources, supplier S/inclusions, time/place, stock/asset histories, responsibility/versions and original evidence |
| required_quality_disclosure | Candidate state; UUID/route gaps; actual versus scenarios; allocation sensitivity; unknown fate, unperformed obligations and uncertainty |
| update_trigger | Contract/technology/configuration/supplier change; actual replacing forecast; stock/asset revision or retirement; evidence/identity/route update |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-3-2025 | official_guidance | UNSD, CPC Version 3.0 explanatory notes, 30 June 2025, PDF pp. 422–425. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full engineering category and adjacent category distinctions only; does not establish LCA boundary/allocation/technology or empirical factors |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 42, 62–63 (PDF pp. 30, 33, 38, 44, 64–65). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service magnitude/quality/duration, boundary/exclusion disclosure and general allocation principles; all card amounts need actual foreground evidence. Detailed conservation/event algorithms authored here; no telecom defaults, recovery-route recipe or full-LCA compliance claim supplied by source |
