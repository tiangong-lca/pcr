---
pcr_id: pcr.community-social-and-personal-services.education-services.lower-secondary-education-services-technical-and-vocational
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Portuguese CEF Tipo 2 vocational programme in baking and pastry

## 1. Scope and Applicability

Apply this PCR to Portuguese CEF Tipo 2 vocational lower secondary education in baking and pastry. The route integrates sociocultural and scientific learning, occupational instruction, supervised workshop practice, an individually planned placement with a workplace host, and a final practical assessment (PAF). It provides a pathway to the ninth-grade and QNQ/EQF level 2 occupational credentials. The Tipo 2 framework establishes a two-school-year course. Confirm the approved cohort curriculum, actual duration and applicable national rules. Cedefop places Portuguese lower secondary CEF at ISCED-P 254. Use the Tipo 2 programme documents to establish course duration and structure rather than transferring timings from the aggregate CEF family.

Agrupamento de Escolas de Valongo lists Tipo 2 Pastelaria/Panificação separately from its upper secondary professional courses. Its assessment criteria identify pastry and bread production and occupational hygiene and safety as vocational domains. The municipal educational survey records four actual AE Valongo Padaria e Pastelaria CEF classes in 2012/13, and the provider's 2016/17 self-evaluation identifies the Level 2 Pasteleiro/a Padeiro/a CEF programme. The 2017 Expoval closing report credits Valongo school baking students with making biscuits as part of the exhibition project. It does not identify the participants' programme type or document whether the biscuits were transferred to visitors or sold. For recent operation, the 2024/25 school activity report documents CEF educational support and assessed results in aggregate. The January 2026 public programme register separately identifies the bakery and pastry Tipo 2 occupation in the 2024/25 and 2025/26 administrative cohorts. Obtain the approved modules, actual teaching, formal host scope and individual delivery evidence for the studied cohort.

Exclude general lower secondary cooking, hospitality or design classes, extracurricular cookery, upper secondary vocational programmes, adult modular training, independent placements, standalone exams and commercial production independent of the course. At a dual-use site, identify each programme, activity and batch by its purpose and documented output destination.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.lower-secondary-education-services-technical-and-vocational` |
| classification_refs | CPC 3.0 92320, narrower Portuguese CEF Tipo 2 bakery and pastry route |
| covered_products | Formal Portuguese CEF Tipo 2 lower secondary vocational education in bakery and pastry, with supervised school workshop, approved workplace training and final assessment |
| excluded_products | General school cookery, upper secondary vocational baking, adult training, independent assessment or commercial food production |
| representative_product | Delivered full bakery and pastry CEF Tipo 2 training pathway for one learner |
| production_route | School theory and workshop sessions, supervised workplace training and practical assessment integrated under one provider |
| market_state | Delivered formal education service, including public provision |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivery of the declared CEF Tipo 2 bakery and pastry programme, including its school, supervised host and assessment components |
| How much | One complete verified pathway delivered to one learner in a named cohort |
| How well | Demonstrate the approved sociocultural, scientific, technological and practical training components, workplace supervision and applicable final assessment. Record marks and awards independently of counting delivery. |
| How long or cycle | The complete approved Tipo 2 course cycle across its academic years and credited placement, from attributable preparation through the final assessment and closure of the cohort's resource accounts. Record calendar dates, breaks, shared baseline operations and verified extensions. |
| reference_flow_link | `delivered_cef_pathway` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered bakery and pastry CEF Tipo 2 training pathway |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Portugal CEF Tipo 2 and ISCED-P 254; authorized qualification and curriculum edition; provider and teaching sites and workplace hosts; cohort identity and actual and approved cycle; participation by school and workshop and host component; assessment and accommodation scope; complete delivery counts and cohort reconciliation; school and host utilities and equipment scope; food destinations and commercial overlap; asset-life assumptions and material data gaps. |
The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_delivered_pathways` | Reference delivery | Number of items | item | D is the number of distinct learner pathways with verified delivery in every required component and documented participation in the final assessment. Use attendance, training and placement records, assessment occurrence, and the approved rules for absences, makeups and accommodations. Count a delivered pathway once even if the learner does not pass. |
| `disjoint_episodes` | School, workshop and host participation | Time | h | Record nonoverlapping learner presence for each actual event. Separate attended time, scheduled but cancelled time and coach or worker time. Link transfers, repeat events and deferrals to the original delivery without duplicating hours or learner pathways. Use actual times in the placement agreement and evidence of delivery whenever schedules differ. |
| `physical_amounts` | Individual resource and output exchanges | Exchange-specific property | Observed physical unit | Use kg for ingredients and solid outputs, m3 for metered water and effluent, kWh for measured electricity, and the documented physical billing unit or measured quantity for actual fuel. Log usable volume, temperature and hold time as drivers where applicable. Reconcile stock changes and moisture loss separately from waste and use documented net masses. Normalize physical exchanges with the verified D for the same complete cycle. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Provider has an authorized Tipo 2 bakery/pastry cohort, its applicable curriculum and timetable, workshop capacity, and planned credited workplace training. |
| starting_condition_role | Collect cohort preparation, materials and services, school delivery, approved placement, assessment and attributable closure through verified receiving routes. |
| product_classification_scope | Formal lower secondary vocational training delivered as one approved bakery/pastry programme, including the occupational and general components and credited workplace practice. |
| recursive_input_rule | If the host supplies a verified training service inventory, use that attributed inventory once or disaggregate it into actual exchanges. Check that purchased preparation, ingredient supply, plant service and downstream disposal are each counted once. The programme provider counts the final learner output. |
| upstream_dataset_requirement | Match electricity, fuels, ingredients, packaging, equipment, building materials and treatment to actual route, material and physical unit. Document compatible supplier datasets and included freight, infrastructure and waste treatment. |
| disclosure | Report timetable and delivery coverage by phase, sites and host activities, batch conditions, metering and idle loads, ingredient and food custody, fitness and destinations, major assets, scope exclusions and material unresolved exchanges. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_curricular_delivery` | School and vocational programme | Cover sociocultural and scientific education, technology and occupational practice, learning resources, programme preparation and the practical examination. Track the practical assessment as a dated event. Assign its workshop resource use to the same batch and meter records as other practice, irrespective of who marks it. | `un-cpc3-2025`, `pt-cef-framework`, `valongo-assessment` |
| `bound_host_training` | Credited workplace placements | Include resource use of training documented in each current placement agreement, individual task plan and supervisor record. Include school planning, supervision and arranged journeys and attributable host workbench, hygiene, material, machinery and utilities. Separate independent production and training-only use at the host. Assign mixed batches following the allocation rules. | `pt-cef-framework`, `valongo-provider`, `eu-pef-2021` |
| `bound_batch_service` | Workshop and assessment batches | Include storage, weighing, mixing, proofing, oven preheat, partial-load baking and holding, extraction, cooling or chilling, cleaning and downstream treatment where applicable. Record shared workshop ventilation, hygiene power and water, and chilled storage across occupied and empty periods. Track reusable stock and transfer containers, food fractions and the final custody route. | `valongo-assessment`, `bakery-lca-food`, `bakery-lca-italy` |
| `bound_sites_and_assets` | Shared school and host support | Attribute classrooms, workshop, host equipment and relevant building and kitchen assets including repairs, refurbishment, replacements and end of life. Include actual cohort preparation, seasonal closure, standby and downtime loads and support relevant to delivery. Keep unrelated co-located education, routine household commuting, and host-only services outside the programme share. | `pt-cef-framework`, `valongo-provider`, `eu-pef-2021` |
| `bound_food_destinations` | Food and wash streams | Record actual internal sensory assessment or tasting, safe retention or rework, independent use, sales, donations and treatment, distinguished by food identity and origin. Trace washing water, screened solids and grease to the actual sewer, pretreatment, recovery or disposal routes. Keep retained and reused product as a tracked internal transfer until it crosses the study boundary. | `bakery-lca-food`, `bakery-lca-italy`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `cef_teaching` | School curriculum, supervision and practical assessment | required | | Deliver the approved curriculum and reconcile individual delivery through the assessed cohort. | 1 item |
| `school_batches` | School bakery and pastry practice | required | | Record actual teaching and assessment batches, ingredients, process utilities and food pathways. | Per reference flow |
| `workshop_hygiene` | Workshop cleaning and residue management | required | | Record cleaning inputs and verify water, food residue and waste destinations. | Per reference flow |
| `host_practice` | Approved workplace practice | required | | Attribute credited supervision and the host's training-related ingredients, equipment, hygiene and utilities. | Per reference flow |
| `site_service` | Shared school and workshop operation | required | | Attribute common site operation, distinct from dedicated logged workshop loads. | Per reference flow |
| `durable_assets` | School and host building and equipment service | required | | Count relevant infrastructure, equipment service life and documented exit. | Per reference flow |
| `managed_journeys` | Provider-arranged placement and supervision travel | conditional | The provider or host arranges trips attributable to the placement or curriculum. | Track purchased service or physical transport operation. | Per reference flow |

### Process: School curriculum, supervision and practical assessment (`cef_teaching`)

#### Inputs

##### Product flows

###### Uncoated office copy paper (`cef_printed_paper`)

Count sheets issued for lessons, placement records and practical assessment and convert using measured or specified sheet mass. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_teaching`
- Sources: `pt-cef-framework`, `valongo-assessment`

###### Printed paper recipe workbook (`cef_recipe_book`)

Reconcile cohort-issued workbooks with reusable stock and avoid overlap with copied pages.

- Selected flow: Printed paper recipe workbook
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_teaching`
- Sources: `valongo-assessment`

#### Outputs

##### Product flows

###### Delivered bakery and pastry CEF Tipo 2 training pathway (`delivered_cef_pathway`)

Count a complete learner pathway only after reconciling school, workshop, placement and assessment records.

- Selected flow: Delivered bakery and pastry CEF Tipo 2 training pathway
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery`
- Sources: `pt-cef-level`, `pt-cef-framework`

### Process: School bakery and pastry practice (`school_batches`)

#### Inputs

##### Product flows

###### Wheat flour (`workshop_wheat_flour`)

Record net wheat flour issued and used by batch, including measured flour used on benches. Use this flow for conventionally milled wheat flour at plant gate. Confirm the flour specification and add the unaccounted delivery leg to the actual workshop.

- Selected flow: Wheat flour `f87532de-91ec-4971-8cde-7cb05b236b0f`
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_batch`
- Sources: `valongo-assessment`, `bakery-lca-italy`

###### Fresh baker's yeast (`workshop_fresh_yeast`)

Use this row for fresh yeast only when specified by the recipe and purchase record.

- Selected flow: Fresh baker's yeast
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_batch`
- Sources: `valongo-assessment`, `bakery-lca-italy`

###### Food-grade sodium chloride (`workshop_salt`)

Count recipe salt separately as issued net mass. Use this plant-gate flow for edible solid sodium chloride of the confirmed supplier grade. Identify source, additives and delivery when they affect the study.

- Selected flow: Edible salt `ecd146c1-be6d-4521-bf71-9c0b7fdcc0ca`
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_batch`
- Sources: `valongo-assessment`, `bakery-lca-italy`

###### White granulated sugar (`workshop_sugar`)

Use the weighed refined sucrose in the relevant training recipes.

- Selected flow: White granulated sugar
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_batch`
- Sources: `valongo-assessment`, `bakery-lca-italy`

###### Shell chicken eggs (`workshop_eggs`)

Use measured or recorded issued shell-egg mass and reconcile discarded shells separately if present.

- Selected flow: Shell chicken eggs
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_batch`
- Sources: `valongo-assessment`

###### Cow milk butter (`workshop_butter`)

Use actual batch records and distinguish butter from a vegetable fat formulation.

- Selected flow: Cow milk butter
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_batch`
- Sources: `valongo-assessment`

###### Potable water for dough preparation (`workshop_dough_water`)

Measure the potable water actually added to each training batch and match it to the weighed flour and actual recipe. Record added water used in each stage, water carried in preferments and other ingredients, and separately metered washing water. Use measured volume or convert measured water mass on its documented density basis.

- Selected flow: Potable water for dough preparation
- Flow property / unit: Volume / m3
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_process_water`
- Sources: `bakery-lca-italy`

###### Grid electricity at the school workshop meter (`workshop_grid_power`)

Integrate actual appliance load for preheat, bake, proofing, chilling, extraction and standby at the tagged boundary.

- Selected flow: Grid electricity at the school workshop meter
- Flow property / unit: Energy / kWh
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_batch_energy`
- Sources: `bakery-lca-food`, `bakery-lca-italy`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide subdivided school bakery grid draw by matched gross workshop grid meter before separately metered non-training draw is allocated elsewhere. Use the same period, location, carrier and meter basis. Require positive available quantity and reconcile separate uses within stated measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Pipeline natural gas at the school workshop appliance (`workshop_ng`)

Use only where the event and appliance records show measured supplied pipeline gas. Retain the applicable billing conditions. Use the pipeline handover volume at the conditions declared by the supplying process. Document matching temperature, pressure, composition, heating value and density before any volume, mass or energy conversion.

- Selected flow: Natural gas, gaseous `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Volume / m3
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fuel`
- Sources: `bakery-lca-italy`

###### Kraft paper bread bag (`school_bread_bag`)

Report actual bag material and issued net mass where packaging is used. Record alternative materials as separate exchanges.

- Selected flow: Kraft paper bread bag
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_batch`
- Sources: `bakery-lca-italy`

#### Outputs

##### Product flows

###### Wheat bread transferred for independent use (`school_external_bread`)

Report verified wheat bread transfers beyond training with the actual acceptance, custody and allocation classification.

- Selected flow: Wheat bread transferred for independent use
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_food_destination`
- Sources: `eu-pef-2021`, `bakery-lca-italy`

###### Sweet wheat pastry transferred for independent use (`school_external_pastry`)

Verify recipe identity, measured net mass, and whether the independent destination is a sale, donation or other documented use.

- Selected flow: Sweet wheat pastry transferred for independent use
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_food_destination`
- Sources: `eu-pef-2021`, `bakery-lca-italy`

### Process: Workshop cleaning and residue management (`workshop_hygiene`)

#### Inputs

##### Product flows

###### Tap water for workshop washing (`workshop_wash_water`)

Measure equipment and utensil wash and representative final rinse separately from formulation water where possible.

- Selected flow: Tap water for workshop washing
- Flow property / unit: Volume / m3
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_process_water`
- Sources: `bakery-lca-food`, `bakery-lca-italy`

###### Liquid dishwashing detergent (`workshop_dish_detergent`)

Collect the dispensed formulation as supplied and keep concentration and additive accounting distinct.

- Selected flow: Liquid dishwashing detergent
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hygiene`
- Sources: `bakery-lca-food`, `bakery-lca-italy`

###### Sodium hypochlorite solution (`workshop_disinfectant`)

Use only if this formulation is used. Record its concentration and collect solution and dilution water without counting either twice.

- Selected flow: Sodium hypochlorite solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hygiene`
- Sources: `valongo-assessment`, `bakery-lca-food`

#### Outputs

##### Waste flows

###### Bakery wash wastewater to municipal sewer (`school_wash_effluent`)

Apply to sewered effluent only and retain evidence of pretreatment and the actual receiver.

- Selected flow: Bakery wash wastewater to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_process_water`
- Sources: `bakery-lca-food`, `bakery-lca-italy`

###### Discarded unbaked wheat dough (`school_rejected_dough`)

Record weighed discarded raw dough under the actual organic collection or disposal route, separate from rework.

- Selected flow: Discarded unbaked wheat dough
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_food_destination`
- Sources: `bakery-lca-italy`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For each attributable school workshop training batch, divide weighed kg of rejected formed unbaked wheat dough by independently weighed gross kg of all formed unbaked wheat dough at the end of forming, before assignment to any destination. The denominator includes the rejects, the accepted portion and any stock or rework from that stage. Use the same batch, included material and moisture state for both masses. When reject weighing occurs later, reconcile moisture and withdrawals to this stage or leave the ratio unresolved. Require a positive denominator and close disposal, internal use, rework, transfers and retained stock as distinct fates.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `bakery-lca-italy`, `eu-pef-2021`

###### Discarded baked wheat bread (`school_rejected_bread`)

Record baked bread rejected after training, assessment or expiry and verify its treatment destination.

- Selected flow: Discarded baked wheat bread
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_food_destination`
- Sources: `bakery-lca-italy`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For each attributable school workshop training batch, divide weighed kg of rejected baked wheat bread by independently weighed gross kg of all baked wheat bread at the same cooling stage, before assignment to any destination. The denominator includes the rejects, the accepted portion and any stock or rework from that stage. Use the same batch, included material and moisture state for both masses. When reject weighing occurs later, reconcile moisture and withdrawals to this stage or leave the ratio unresolved. Require a positive denominator and close disposal, internal use, rework, transfers and retained stock as distinct fates.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `bakery-lca-italy`, `eu-pef-2021`

###### Discarded sweet wheat pastry (`school_rejected_pastry`)

Record weighed discarded pastries separately from edible transfers or internal use.

- Selected flow: Discarded sweet wheat pastry
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_food_destination`
- Sources: `bakery-lca-italy`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For each attributable school workshop training batch, divide weighed kg of rejected baked sweet wheat pastry by independently weighed gross kg of all baked sweet wheat pastry at the same cooling stage, before assignment to any destination. The denominator includes the rejects, the accepted portion and any stock or rework from that stage. Use the same batch, included material and moisture state for both masses. When reject weighing occurs later, reconcile moisture and withdrawals to this stage or leave the ratio unresolved. Require a positive denominator and close disposal, internal use, rework, transfers and retained stock as distinct fates.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `bakery-lca-italy`, `eu-pef-2021`

###### Food grease trap residue (`school_trap_residue`)

Use actual removal tickets or weighed receipts where a grease trap serves the workshop. Exclude this removed mass from downstream sewer loading.

- Selected flow: Food grease trap residue
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hygiene`
- Sources: `bakery-lca-food`

### Process: Approved workplace practice (`host_practice`)

#### Inputs

##### Product flows

###### Wheat flour used in the supervised host bakery (`host_wheat_flour`)

Record flour for segregated practice or the documented training share of shared host batches. Use this flow for conventionally milled wheat flour at plant gate. Confirm the flour specification and add the unaccounted delivery leg to the actual workshop.

- Selected flow: Wheat flour `f87532de-91ec-4971-8cde-7cb05b236b0f`
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host`
- Sources: `pt-cef-framework`, `bakery-lca-italy`

###### Grid electricity at the placement host (`host_grid_power`)

Use host device/submeter data with actual training times, equipment and batch separation. Exclude commercial-only loads.

- Selected flow: Grid electricity at the placement host
- Flow property / unit: Energy / kWh
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host`
- Sources: `pt-cef-framework`, `bakery-lca-italy`

###### Pipeline natural gas at placement host equipment (`host_ng`)

Record attributable natural gas at the distinct host supply or appliance boundary, if used. Use the pipeline handover volume at the conditions declared by the supplying process. Document matching temperature, pressure, composition, heating value and density before any volume, mass or energy conversion.

- Selected flow: Natural gas, gaseous `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Volume / m3
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host`
- Sources: `pt-cef-framework`, `bakery-lca-italy`

###### Potable water at the placement host (`host_water`)

Use observed host training and cleanup water without combining process water and effluent.

- Selected flow: Potable water at the placement host
- Flow property / unit: Volume / m3
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host`
- Sources: `pt-cef-framework`, `bakery-lca-food`

#### Outputs

##### Product flows

###### Wheat bread transferred to host commercial inventory (`host_sale_bread`)

Record actual transfer from a verified training-involved batch and substantiate the separate commercial benefit.

- Selected flow: Wheat bread transferred to host commercial inventory
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host_food`
- Sources: `pt-cef-framework`, `eu-pef-2021`

###### Sweet wheat pastry transferred to host commercial inventory (`host_sale_pastry`)

Record only documented pastry lots and their allocated common burdens. Keep ordinary host production outside the education share.

- Selected flow: Sweet wheat pastry transferred to host commercial inventory
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host_food`
- Sources: `pt-cef-framework`, `eu-pef-2021`

##### Waste flows

###### Placement bakery wash wastewater to municipal sewer (`host_bakery_effluent`)

Track verified host discharge and its training share under the actual wastewater arrangement.

- Selected flow: Placement bakery wash wastewater to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host_food`
- Sources: `pt-cef-framework`, `bakery-lca-food`

###### Discarded unbaked wheat dough at placement (`host_rejected_dough`)

Trace training-related host dough to a separate documented disposal route.

- Selected flow: Discarded unbaked wheat dough at placement
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host_food`
- Sources: `pt-cef-framework`, `bakery-lca-italy`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For each attributable placement bakery training batch, divide weighed kg of rejected formed unbaked wheat dough by independently weighed gross kg of all formed unbaked wheat dough at the end of forming, before assignment to any destination. The denominator includes the rejects, the accepted portion and any stock or rework from that stage. Use the same batch, included material and moisture state for both masses. When reject weighing occurs later, reconcile moisture and withdrawals to this stage or leave the ratio unresolved. Require a positive denominator and close disposal, internal use, rework, transfers and retained stock as distinct fates.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `bakery-lca-italy`, `eu-pef-2021`

###### Discarded baked wheat bread at placement (`host_rejected_bread`)

Record the rejected baked portion from attributable host work, preserving batch and receiving evidence.

- Selected flow: Discarded baked wheat bread at placement
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host_food`
- Sources: `pt-cef-framework`, `bakery-lca-italy`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For each attributable placement bakery training batch, divide weighed kg of rejected baked wheat bread by independently weighed gross kg of all baked wheat bread at the same cooling stage, before assignment to any destination. The denominator includes the rejects, the accepted portion and any stock or rework from that stage. Use the same batch, included material and moisture state for both masses. When reject weighing occurs later, reconcile moisture and withdrawals to this stage or leave the ratio unresolved. Require a positive denominator and close disposal, internal use, rework, transfers and retained stock as distinct fates.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `bakery-lca-italy`, `eu-pef-2021`

### Process: Shared school and workshop operation (`site_service`)

#### Inputs

##### Product flows

###### Grid electricity for shared school services (`shared_site_electricity`)

Assign common lighting, classroom ICT, ventilation and utility baseline after reconciling separately metered workshop flows.

- Selected flow: Grid electricity for shared school services
- Flow property / unit: Energy / kWh
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: `eu-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide attributed common electricity by matching school grid import less bakery and other directly assigned child meters. Use the same period, location, carrier and meter basis. Require positive available quantity and reconcile separate uses within stated measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Tap water for general school service (`shared_site_water`)

Use the programme share of metered common supply after subtracting all separately inventoried uses.

- Selected flow: Tap water for general school service
- Flow property / unit: Volume / m3
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: `eu-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m3/m3
  - Basis: Divide attributed ordinary school water by matching site intake less dough, wash-up and other separately metered uses. Use the same period, location, carrier and meter basis. Require positive available quantity and reconcile separate uses within stated measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

#### Outputs

##### Waste flows

###### School sanitary wastewater to municipal sewer (`school_sanitary_effluent`)

Separate shared sanitary effluent from school and host workshop wash water.

- Selected flow: School sanitary wastewater to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site`
- Sources: `eu-pef-2021`

##### Elementary flows

###### Fossil carbon dioxide to air from workshop fuel (`workshop_fossil_co2`)

Collect direct on-site fossil CO₂ when fuel is combusted. Keep upstream fuel production and any host releases separately attributed. Use this flow for a release to air when the receiving-air compartment is unspecified. If a more specific receiving-air compartment is documented, use the corresponding flow for the study.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fuel`
- Sources: `bakery-lca-italy`
- Range: IPCC stationary natural gas factor screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 54300
  - Upper: 58300
  - Unit: kg/TJ
  - Basis: kg CO2 per TJ of attributable fossil natural gas actually combusted in the commercial or institutional stationary equipment on a net calorific basis. Convert matching billed volume with supplier-specific net calorific value at matching reference conditions. Apply only to this equipment and fuel route and use verified local factors or measurements where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-combustion-2006`

### Process: School and host building and equipment service (`durable_assets`)

#### Inputs

##### Product flows

###### Electric batch oven for training (`training_electric_oven`)

Measure attributable lifetime equipment use for actual oven type and inventory configuration. Record other oven types separately.

- Selected flow: Electric batch oven for training
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_assets`
- Sources: `bakery-lca-italy`, `eu-pef-2021`

###### Powered dough mixer for training (`training_dough_mixer`)

Base the recorded lifetime share on equipment reservation or loaded operation justified for the actual shared asset.

- Selected flow: Powered dough mixer for training
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_assets`
- Sources: `bakery-lca-italy`, `eu-pef-2021`

###### Reach-in refrigerator for training food storage (`training_refrigerator`)

Bind lifetime allocation to identifiable refrigeration equipment, purpose and substantiated all-user usage or reserved capacity.

- Selected flow: Reach-in refrigerator for training food storage
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_assets`
- Sources: `bakery-lca-italy`, `eu-pef-2021`

###### Ready-mixed structural concrete in the training building (`training_structure_concrete`)

Use actual drawings or quantities for the relevant structure. Keep manufacture of separately counted ovens and refrigeration assets distinct.

- Selected flow: Ready-mixed structural concrete in the training building
- Flow property / unit: Volume / m3
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

#### Outputs

##### Waste flows

###### Decommissioned electric training oven (`retired_training_oven`)

Reconcile discarded devices in the training oven cohort to retirement, continued use, repair, reuse and transfers. Use this count exchange only when the verified receiving treatment is specified per matching device. For a receiving treatment specified by mass, use a matching waste exchange in kg in place of the count exchange for those units. Obtain net received kg by matching the cohort to receiver scale tickets, excluding tare and components or accessories treated separately. For a documented prospective route, use evidence for the same device specification and received configuration. Apply the existing lifetime training-cohort use share to the matched quantity and include treatment once, only where the acquisition or asset profile excludes it. Keep the exchange unresolved when the quantity or receiving route lacks support.

- Selected flow: Decommissioned electric training oven
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

### Process: Provider-arranged placement and supervision travel (`managed_journeys`)

#### Inputs

##### Product flows

###### Contracted minibus transport for learners on placement (`contracted_placement_minibus`)

Use documented contracted service where actual technology and journey coverage are verified.

- Selected flow: Contracted minibus transport for learners on placement
- Flow property / unit: Transport service / vehicle-km
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_journeys`
- Sources: `pt-cef-framework`, `eu-pef-2021`

###### Passenger rail trip for placement supervision (`placement_supervision_rail`)

Record matched passenger distance where provider-arranged rail travel serves actual supervision or placement.

- Selected flow: Passenger rail trip for placement supervision
- Flow property / unit: Transport service / passenger-km
- Amount rule: Attributed physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_journeys`
- Sources: `pt-cef-framework`, `eu-pef-2021`

### Applying the inventory

Select each actual ingredient from the cohort recipe and procurement records. Add distinct physical rows for materially used variants, formulations, packaging, energy carriers, refrigerants, treatment routes, combustion releases and building services. Repeat the school batch and hygiene detail for the attributable host processes where present. The listed host ingredient, fuel and food rows represent specific reportable exchanges. Use a verified attributed host dataset or disaggregated host exchanges with the same coverage. Record omitted material flows and unresolved host scope as incomplete inventory coverage.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `direct_before_shared` | All education and commercial processes | Directly assign dedicated ingredients, supervisor resources, event loads and packaging to the actual activity. Split commercial-only recipes, batches and work shifts first. Assign training-only demonstration, preparation, idle reservation, spoilage and remedial practice to the cohort where caused by its service, even if it yields no edible food or learner output. Follow physically separable transfers between school and host once. | `pt-cef-framework`, `eu-pef-2021` |
| `divide_mixed_loads` | Oven, proofing, lighting, cold store and wash sessions | Track the actual energy draw, firing state and timing across preheat, productive load and idle windows. Use segregated metering or equipment event data where available. For a verified simultaneous mixed batch, use measured energy or a justified physical relation such as rack-space-time with settings and loading, energy-demand evidence or actual cleanup work by batch. For shared chilled storage use occupied or reserved volume-time by temperature regime and record baseline loads. Identify startup, changeover and committed idle for beneficiaries, and reconcile all training, commercial and other shares to the meter. A simple count of trainee hours does not by itself explain oven load. | `bakery-lca-italy`, `bakery-lca-food`, `eu-pef-2021` |
| `classify_food_benefit` | Output of workshop and real host batches | Track edible mass through internal tasting or assessment, reuse, independent donation or external provision, sale and rejection. An internal teaching sample remains part of educational consumption. Confirm an independently usable output from acceptance and destination records before separately assigning co-product burdens. A transfer for disposal remains a waste route. A side stream's price, no-price status or safety classification alone does not establish its function or a credit. | `bakery-lca-italy`, `eu-pef-2021` |
| `partition_independent_outputs` | Joint educational and independent food production | Subdivide distinct tasks and end uses before assigning any joint pool. For the irreducible pool document a physical relation supported by records for each beneficiary and assign each input and waste once. On a commercial host line, an independently transferred batch can carry its demonstrated production share while the attributable training increment and support remain with education. If physical attribution is infeasible, disclose a sensitivity based on a justified alternative with documented measurable evidence. Where the relation or either beneficiary's share is unverified, flag the joint inventory as incomplete. Do not divide teaching overhead by food mass or use fees, market credits or substitution by default. | `eu-pef-2021`, `bakery-lca-italy` |
| `allocate_site_baseload` | Buildings, electrical loads and common services | For common utilities after direct workshop and host assignment, use measured zone activity or a documented physically causal driver such as occupied or reserved area-time, operating hours and served airflow. Reconcile baseline operation, breaks and idle periods to the complete facility meter period and all programmes, hosts and commercial uses. Disclose any separately evidenced residual or missing share. | `eu-pef-2021` |
| `allocate_lifetime_benefit` | School and host buildings, refrigeration, ovens and durable equipment | Identify included manufacture, installation, maintenance, replacement and retirement stages for each actual asset and its service life. For every shared asset use the cohort's attributable physical driver divided by the same driver accumulated over all users and all periods of the complete life. Include predecessor and later cohorts, non-education operation and committed idle or reserved capacity when these cause the burden. Reconcile lifetime shares to the full asset quantity, including accounted residual or idle shares. Use a documented asset life and future-use scenario if observed lifetime is incomplete. At transfer, carry forward only the unassigned lifetime burden and avoid duplicate manufacture, replacement or treatment in supplier profiles. | `bakery-lca-italy`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_delivery` | `cef_teaching` | Countable full learner pathways | Approved programme, event and status reconciliation | curriculum edition, approved component and placement scope, learner key, cohort, event start/end/site, attendance, makeups and substitutions, interruption and transfer, host signature, first and repeated assessment participation and completion reason | Check approved scope and join school attendance, practical events, signed host records, and assessment registers using stable learner keys. Check cycle boundaries, overlaps, phases, deferrals and completion against the same cohort. | item, linked hours | Each event and cycle close | Entire approved cycle through relevant actual closure and extensions | Provider, workshop, host and assessment sites | per reference flow | Dated school, workshop, host and assessor records, eligibility and missing-episode report |
| `cp_teaching` | `cef_teaching` | Programme and assessment materials | Procurement, print and stock ledger | item, net mass or count and measured unit mass, delivery site, opening/closing stock, batches, school and host handovers, assessment purpose | Reconcile issued stock and distinct print jobs, including dated preparation and remote support only when applicable. Count supplier and provider issues once. | kg by material | At relevant issue or stock close | Full course cycle with preparation and authorised repeats | Provider teaching and administration areas and assessment sites | per reference flow | Dated records, physical conversion and responsibility check |
| `cp_batch` | `school_batches` | School ingredients and packaging | Recipe, calibrated scale and batch ledger | batch, module, purpose, attendance, asset, stock/product identity, inputs before/after, returns/rework, outputs, packaging and packaging mass | Match weighed input and issued packaging to teaching, assessment or dual-use batch, record substitutions and trace usable stock between events. | kg per identified material | Each training or assessment batch | Full cycle with aborted, practice and resit batches | School workshop | per reference flow | Calibrated scale, recipe and stock reconciliation and usage event |
| `cp_batch_energy` | `school_batches` | Electricity and process runtime | Time-bound power log and event ledger | meter and parent meter, timestamp, oven/proofer/chiller/fan identifier, measured draw, settings, rack loading, standby, door openings, temperature and hold time, course and other activity | Pair metered intervals and event logs, distinguishing startup, busy and idle states. Use verified connected-load tests and times when an end use is unmetered. Reconcile child and parent meters. | kWh, event h and capacity-time | Each event and bill period | Course cycle with between-event and break load | School workshop and affected shared zones | per reference flow | Readings, setting and schedule logs, calibration and fallback uncertainty |
| `cp_fuel` | `site_service` | Appliance fuel and direct releases | Fuel, appliance and combustion log | supplier and fuel identity, meter/bill units and conditions, interval, equipment, species, measurement or documented factor and basis | Reconcile meters and supplier logs to the tagged appliance and education share. For direct releases use technology-specific measurements or matching species factors with documented unit conversion. Inventory all relevant species separately. | m3 for documented gas, kg by release species | Each bill and operating period | Complete course cycle and standby windows | School appliance and any applicable attributable on-site combustion | per reference flow | Invoice, meter, equipment type and source/factor match |
| `cp_process_water` | `workshop_hygiene` | Process/cleanup water and sewer | Water meter, batch and discharge log | incoming meter, net recipe water, wash and rinse meter or tests, measured effluent, held water, evaporation, wet stock and downstream destination | Measure at water points and discharge where available. Reconcile with inventory and trace wet products and cleaning effluent to the observed routes. Check discharge permit and pretreatment when relevant. | m3 by supply or discharge | Per batch or washing event, reconciled by billing interval | Complete cycle including cancellation cleanup | School workshop supply and sewer points | per reference flow | Measured events, receiver confirmation, water-balance and uncertainty |
| `cp_hygiene` | `workshop_hygiene` | Cleaning formulations and grease removal | Dispensing, cleaning log and waste ticket | cleaner formulation, concentration, tank/area, consumed mass, workload, grease appointment, wet removal mass and receiver | Confirm cleaning and waste records against workshop event log. Weigh or convert volume by measured product-specific density. Trace collectable solids and grease independently of sewer. | kg per formulation or waste | Each preparation, cleanup and collection | Full course cycle and shared events | Workshop and actual treatment receiver | per reference flow | Product sheet, quantity, dated ticket and receiver confirmation |
| `cp_food_destination` | `school_batches` | School edible outputs and discarded food | Batch mass ledger and custody/treatment tickets | food identity, assessed batch, weighed wet mass, rework, internal use, transfer, sale or donation, rejects, inedible fraction, custody, receiver and disposal. Record the school training lot, the pre-disposition gross mass independently weighed by material and stage including rejects, and the same-stage reject mass, moisture differences and each final destination. | Match weighing and product/stock issue to first final external destination or internal reuse. Reconcile paired transfers, moisture and after-use residues. Record status at transfer and actual treatment. Close gross pre-disposition kg against rejected, retained, transferred, used and reworked fates. For later reject weighings reconcile withdrawals and moisture to the matched stage and retain unsupported ratios as unresolved. | kg by food/state and destination | At batch completion, use or transfer | Whole cycle, including documented outputs after final class | Provider workshop, custody points and receiver | per reference flow | Batch logs, weighing, receiving and documented disposition |
| `cp_host` | `host_practice` | Resource share of credited workplace activities | Signed agreement, observation and host process ledger | host/site, participant and supervisor roles, learning plan, start/end, commercial and training batch identifiers and measured co-use, ingredients, appliance times, utility and sanitation records | Validate training task and actual attendance against host and provider evidence, separate training-only and independent production. Use a transparent physical share for common activity with measured host inventory and qualify material gaps. | kg, kWh, m3 and h by physical exchange or driver | Each practical event or shift, tied to meter intervals | Actual credited placement, preparation and relevant follow-up | Each host and school coordination site | per reference flow | Agreement, host meter/recipe details, allocation and boundary coverage |
| `cp_host_food` | `host_practice` | Host food and wash stream custody | Host batch, output, transfer and discharge record | training-linked batch, measured or authorized estimate, marketed/donated or consumed quantity, reject, reuse, discharge and receiving process. Record the host training lot, the pre-disposition gross mass independently weighed by material and stage including rejects, and the same-stage reject mass, moisture differences and each final destination. | Inspect throughput and output custody with host. Match batch and disposal or stocking documents. Apply the same segregation to host cleaning, waste water and rejected material as to school records. Close gross pre-disposition kg against rejected, retained, transferred, used and reworked fates. For later reject weighings reconcile withdrawals and moisture to the matched stage and retain unsupported ratios as unresolved. | kg by material and m3 by discharge | During each evidenced shift and transfer | Complete contingent placement and relevant onward transfers | Host dispatch and wastewater points and receiver | per reference flow | Host lot records, custody receipts, effluent evidence and coverage gaps |
| `cp_site` | `site_service` | Shared utility allocation and effluent | Main/submeter, bills and room-use records | meter, end-use, time periods, unit, programme-specific load, floor/served area, reservation, non-course uses, available closure and heat source | Reconcile direct workshop load and remaining operational areas. Determine a causal split with submeter or documented observations. Confirm general-supply water and sewer scope separately from workshop use. | kWh and m3 with separate per-use drivers | Meter interval and annual balance | All periods overlapping the cohort course and its attributable facility baseline | Relevant school and host facilities | per reference flow | Site meter and room coverage, omitted users and residuals |
| `cp_assets` | `durable_assets` | Complete asset lifetime goods and treatment | Asset register, bills of quantity and lifetime use ledger | asset and material, manufacture and installation scope, dates, expected service life and usage at each period, maintenance, replace/transfer, each beneficiary and idle/reserved capacity, retirement. Record for the training oven cohort: device or lot identity, discarded versus reused or transferred state, receiving process, native treatment unit, net received kg, tare, separately handled components and any documented prospective configuration. | Verify physical quantities and durability basis, reconcile actual lifetime past and projected remaining use across each beneficiary. Use compatible equipment inventories and trace retirement and ownership transitions. Reconcile retirements and destinations. Use count for verified per-device treatment and match net kg to receiver scale tickets or a supported prospective specification for mass-based treatment. Use the existing lifetime training-cohort use share and check acquisition or asset profile overlaps. Leave unsupported quantity or route unresolved. | Item(s), kg, m3 and documented physical drivers. Retirement uses matching item count or net received kg according to the actual receiver. | Asset commissioning, annual review, transactions and retirement | Lifetime history and projection covering all overlapping cohort cycles | School and host sites and maintenance and retirement routes | per reference flow | Asset identity, usage and lifetime model, split total and supplier coverage check. Retain scale and tare records or a compatible prospective device specification and treatment record. |
| `cp_journeys` | `managed_journeys` | Attributable arranged transport | Carrier, travel and host record | route, purpose, distance, occupancy, modes, provider/host responsibility, empty segments, technology and dataset boundary | Trace only recorded curricular, placement or supervision journeys in the declared service. Match measured distance and beneficiaries to purchased or operated coverage once. | vehicle-km or passenger-km on the documented route | Each trip and reconciliation interval | Full declared cohort cycle with visit and assessment moves | Provider to workshop, host and approved destinations | per reference flow | Journey log, service invoice and actual mode/support route |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_pathway_count` | Cohort outcome reconciliation | Set D to the count of unique learner keys with evidenced completion of the delivered requirements across the named school, workshop and approved practical placement components and participation in the final assessment. Match accommodated and deferred delivery once. Separately report registration, no start, interrupted, withdrawn, failed, absent, retake and credential results. Count a failure with complete delivery and participation. An absence or incomplete pathway enters the count only once its delivery is documented as made up. | Cohort keys, approved programme, attendance, host and assessment records and reconciliation | Verified D in items | `pt-cef-framework`, `valongo-assessment` |
| `close_batch_balance` | Recipe, product, waste and effluent tracks | Compare total material in and inventory change to known outputs, evaporation, actual residues and transfers with compatible mass conditions. Where discharge is not directly measured, estimate from verified supply plus other inflows less retained, evaporated, exported and separately treated water. Track dry and wet material distinctly, assess salt, solids, fat and organic load when parameters matter, and resolve unbalanced or materially unknown streams before claiming complete coverage. | Weighed net inputs/outputs, stock, destination, measured volumes and observed losses | Reconciled category quantities by route and physical unit | `bakery-lca-food`, `bakery-lca-italy` |
| `close_shared_pool` | Attributable common quantities at each site | Subtract direct differentiated quantities from the total once. Multiply each relevant remaining total by measured or supported programme driver share using all services sharing the driver boundary as the denominator. Each valid share uses the same unit and interval and is within zero to one. Reconcile the attribution and its documented closure, idle or residual shares to the full pool. | Matched total, direct component reads and all beneficiary driver totals | Cohort-attributed physical resource quantities | `eu-pef-2021`, `bakery-lca-italy` |
| `assign_lifetime_quantity` | Asset exchanges including end of life | For each material phase or complete equipment unit, multiply the actual asset quantity by the documented share of the full same-unit lifetime driver consumed or reserved for the cohort during its defined period. Check that the complete period uses the full life denominator across every user and that the full set of attributed shares resolves to one asset quantity, including documented idle or residual shares. | Asset quantities, lifetime and use data, replacement and retirement records | Cohort resource burden by asset and stage | `eu-pef-2021` |
| `normalize_education_inventory` | Complete outcome and resource balance | Divide each cohort-attributed compatible physical exchange total by the same verified positive D. Keep the exchange units and distinguish the service count from quantities of any separately supplied food. Include all attributable expenditures of materials, utilities and assets across delivery, cancelled events, partial work, unsuccessful assessment and repeat events assigned to the same cohort. | Cohort-attributed total and D by homogeneous route | Quantity in original physical unit per reference flow | `pt-cef-framework`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `eligibility_proof` | ISCED educational level and scope | Document the Tipo 2 pathway and ISCED-P 254, cohort dates, curriculum and occupational field, school and host site responsibilities, and assessment. | Approved offering, cohort minutes, component registers, host agreement and national classification |
| `reconcile_workshop` | Kitchen and workshop events | Disclose measured and estimated phases and limits, actual recipe, batch and temperature regime, equipment setting and utilization, and non-routine variation. Provide support for fixture, meter and site scope matching. | Matched batch, electricity and fuel, cleaned loads, water and stock records |
| `trace_material_custody` | School and host food and wastewater | Verify product use, transfer, destination and class of residual material. Record loss, rejects, safe rework and co-products without implicit credits. Report absent material measurements or unattributable joint hosts as scope gaps. | Inventory and custody logs, scales, treatment and supplier records |
| `cover_complete_life` | Attributable programme and asset cycles | Reconcile time periods and all users, trace wear-sensitive drivers, report forecast use and asset-lifetime sensitivity, and prevent repeat accounting at site or supplier transitions. | Annual meter closure and asset-phase list with supplier inclusions |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `verify_programme_classification` | Route qualification | Require confirmed authorised CEF Tipo 2 for the declared occupational qualification, a verified ISCED 254-level curriculum, practical instruction, documented workplace training and assessment. Identify other programmes and independent production even if the same facility, employee or age group is involved. | `un-cpc3-2025`, `pt-cef-level`, `pt-cef-framework`, `valongo-provider`, `pt-cef-call`, `valongo-operations-2026`, `valongo-actual-report` |
| `reject_invalid_pathways` | Reference flow and comparison | Reject unavailable, zero, negative, fractional or non-finite D, unexplained overlaps, incomplete phases or unsupported substitutions. Capacity, funding or fees, enrollment, grades or number of qualifications awarded cannot stand in for complete delivery. Retain incomplete, cancelled and repeat activity in the attributable ledger, alongside otherwise eligible complete pathways. | `pt-cef-framework`, `eu-pef-2021` |
| `verify_meters_and_batches` | Physical inventory | Check dated start and closing reconciliation against material and utility records, and prevent duplicated invoices, meters, event exchanges or casual mixing of network energy and onsite production. Reject incompatible units, unverified typical batch or plant values, unsupported nonuse, and untraceable wastewater destination when material. | `bakery-lca-food`, `bakery-lca-italy`, `eu-pef-2021` |
| `reject_bad_shared_shares` | Co-products and shared assets | Reject zero or non-finite driver totals, negative drivers, inconsistent time or physical scope, omitted beneficiaries, shares outside zero to one, and unresolved co-product demand or asset-life partition. Do not assume a material flow is zero when school or host records are missing. | `eu-pef-2021`, `bakery-lca-italy` |
| `check_upstream_coverage` | Comparison and geographic transfer | Confirm material, transport, electricity or fuel and treatment datasets match collected activities. Compare only with equivalent curricula, learning and host mix, completion criteria and resource scope. Record site and period, metered and estimated coverage, surviving gaps and sensitivity. | `pt-cef-framework`, `eu-pef-2021`, `bakery-lca-food` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Inventory for a compatible full Portuguese bakery and pastry CEF Tipo 2 service pathway |
| allowed_use | Programme delivery with documented completed pathway count, host scope, and attributed inventories across complete learning and assessment cycle |
| excluded_use | General education, unrelated vocational routes, industrial production per kg bakery product, grant cost per seat, examination-only service, educational success or cross-level comparisons |
| required_metadata | Jurisdiction, ISCED and qualification, actual cohort calendar and phases, provider and host sites, functional performance and delivery/assessment records, course duration, resources, food destinations, allocation drivers and life data |
| required_quality_disclosure | Scope limitations, verified and estimated resources, material gaps, actual batch and host share, meter losses and idle conditions, data coverage and uncertainty |
| update_trigger | Approved qualification, host, cohort duration or delivery changes, kitchen retrofit, energy carrier or operating mode changes, substantial change in food custody or joint production |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 500–502 | Lower secondary technical and vocational classification and adjacent general and upper secondary services |
| `pt-cef-level` | official_guidance | [Cedefop and ReferNet Portugal, EFP em destaque: Portugal](https://www.cedefop.europa.eu/files/8138_pt.pdf), PDF p. 3 | CEF lower secondary vocational ISCED-P 254 and EQF level 2 distinction |
| `pt-cef-framework` | official_guidance | [Diário da República, Despacho Conjunto n.º 453/2004](https://files.diariodarepublica.pt/2s/2004/07/175000000/1129611307.pdf), Article 2 and training structure (PDF p. 3), Article 8 and placement protocol (p. 5), Article 15 and PAF (p. 6) and Annex II Tipo 2 matrix (p. 10) | Approved learning structure, workplace planning, supervision, attendance and final assessment framework |
| `pt-cef-call` | official_guidance | [Portugal 2030, CEF 2025/2026 notice](https://portugal2030.pt/wp-content/uploads/sites/3/2025/07/AVISO-CEF-OCS_2025_2026_23.07.2025.pdf), PDF pp. 1 and 4 | Contemporary Tipo 2 route under applicable version of the national framework |
| `valongo-provider` | official_guidance | [Agrupamento de Escolas de Valongo, Projeto Educativo 2022–2026](https://aevalongo.dyndns.org/portal/pluginfile.php/131/mod_folder/content/0/Doc.%20de%20Referencia/pe.pdf), PDF p. 15 | Distinct Tipo 2 baker and pastry education offering |
| `valongo-operations-2026` | official_guidance | [PESSOAS2030 List of Approved Operations, 31 January 2026](https://pessoas2030.gov.pt/wp-content/uploads/sites/19/2026/02/Lista-Operacoes-Aprovadas_31-01-2026.pdf), PDF pp. 188 and 229, operations PESSOAS-FSE+-02005000 and PESSOAS-FSE+-03368800 | Named route in recent administrative records. Reported participation and planned dates do not establish completed delivery. |
| `valongo-assessment` | official_guidance | [Agrupamento de Escolas de Valongo, Critérios de avaliação](https://aevalongo.dyndns.org/portal/mod/page/view.php?id=18475), CEF | Provider occupational domains in production, service organization, safety and hygiene |
| `bakery-lca-food` | literature | [LCAFood, Industrial baking of bread](https://lcafood.dk/processes/industry/baking.htm), description and technical scope | Direct observed process evidence for electricity, process resources and cleaning effluent routes. Industrial quantities and treatment choices are not education parameters. |
| `bakery-lca-italy` | literature | [Moresi, Nionelli and Cimini, Packaged Bread and Its Carbon Footprint: Balancing Convenience and Waste](https://doi.org/10.3390/su17229957), §§3.1 and 3.2.1–3.2.6 | Ingredient and product mass balance, powered baking and cold storage, losses and sanitation. Factory process evidence motivates collection and does not set school or host default quantities. |
| `eu-pef-2021` | official_guidance | [Commission Recommendation (EU) 2021/2279 Annex I, Product Environmental Footprint Method](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), §§3.2.1, 4.4.4 and 4.5 | Functional unit definition, judgement of capital relevance and physical subdivision/allocation principles. The curriculum reference and life-use allocation here are PCR-specific choices. |
| `valongo-municipal-survey` | official_guidance | [Municipality of Valongo, Projeto Educativo Municipal](https://www.cm-valongo.pt/cmvalongo/uploads/writer_file/document/1105/PEM_-_Final.pdf), PDF p. 54, table 38 | Actual historical occupation-specific lower secondary CEF class participation |
| `valongo-self-evaluation` | official_guidance | [Agrupamento de Escolas de Valongo, Relatório Final de Autoavaliação 2016/17](https://aevalongo.dyndns.org/portal/pluginfile.php/131/mod_folder/content/0/Doc.%20de%20Referencia/RelatorioAutoavaliacaoAgrupamento2016-17.pdf), PDF p. 6 / printed p. 5 | Provider distinction between the Level 2 baker/pastry CEF and other culinary teaching |
| `valongo-expoval` | official_guidance | [Municipality of Valongo, Expoval 2017 final report](https://www.cm-valongo.pt/uploads/document/file/2857/02_Relat_rio_Expoval_2017.pdf), PDF and printed p. 23, §4.1.3 | Actual school baking for a public exhibition project. The specific programme, food transfer and sales are unreported. |
| `valongo-actual-report` | official_guidance | [Agrupamento de Escolas de Valongo, Relatório final PA 2024/2025](https://aevalongo.dyndns.org/portal/pluginfile.php/131/mod_folder/content/0/Doc.%20de%20Referencia/PARF.pdf), PDF pp. 17 and 20 / printed pp. 16 and 19 | Actual CEF vocational guidance and assessed results reported in aggregate |
| `ipcc-energy-combustion-2006` | method_factor | [IPCC, 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2: Energy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf), Table 2.4, printed pp. 2.20–2.21 | Published lower and upper factors on the net calorific basis for the explicitly specified fuel and combustion category. |
