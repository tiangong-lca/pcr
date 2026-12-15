---
pcr_id: pcr.community-social-and-personal-services.education-services.short-cycle-tertiary-vocational-education-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Edinburgh College two-year Technical Theatre and Production Arts HND delivery

## 1. Scope and Applicability

Apply this PCR to the full Year 1 and Year 2 Technical Theatre and Production Arts Higher National Diploma (HND) delivered by Edinburgh College at Granton Campus. Its Technical Theatre HND listing CR1PLAYB26 identifies the full-time SCQF Level 8 route. The Scottish Government's alignment identifies HND at SCQF 8 as ISCED level 5. The course develops occupational backstage and production skills through workshops and studios, practical production work, industry placement with recorded supervision and the applicable integrated assessment. It is a narrower service under CPC 3.0 subclass 92512.

The Edinburgh College Class of 2026 record lists graduates under HND Technical Theatre and Production Arts and supports occurrence of the named qualification. CR1PLAYB26 describes an August 2026 entry and the two-year provision and assessment arrangements for its edition. Do not associate the graduation listing with that entry cohort or infer how many learners received the full route, which studios or employers they used, or their hours, attendance or material inputs. Verify the actual syllabus edition, delivery and assessment records for the modelled cohort. The published assessment methods do not establish a separate terminal examination or the same portfolio requirement for every learner. Historical hosts and additional production opportunities describe possible provision.

Include full programme teaching, assigned production activities that carry demonstrable educational work, documented curricular placement and the final practical or portfolio requirements prescribed in the actual delivery. Exclude standalone HNC, Year 2 direct entry and externally delivered top-up as separate study routes, bachelor programmes, non-qualification cultural instruction, independent certification and separately supplied commercial production, employment and venue hire. Where cohorts or events are jointly served, include only the physically attributable educational share.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.short-cycle-tertiary-vocational-education-services` |
| classification_refs | CPC 3.0 92512, narrower full Edinburgh College Technical Theatre and Production Arts HND, SCQF 8 and ISCED 5 |
| covered_products | Complete two-year full-time vocational HND with technical instruction, applied stage work, curricular placement and integrated assessment |
| excluded_products | Early exit or standalone HNC, top-up-only HND, BA, independent exam, cultural instruction, performance services, commercial technical work and venue hire |
| representative_product | A complete supplied Technical Theatre and Production Arts HND pathway for one distinct learner |
| production_route | College studios and workshops, supervised technical roles in productions and industry placement, practical and portfolio assessment |
| market_state | Delivered short-cycle vocational tertiary education |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Full Edinburgh College Technical Theatre and Production Arts HND teaching and assessment, including required studio, production and industry practice |
| How much | One complete pathway supplied to a distinct eligible learner |
| How well | Verify actual participation in the approved two-year provision, required technical crew and workshop practice, supervised curricular placement, and the applicable practical or portfolio assessment. Document authorized alternatives and keep grades and awards separate. |
| How long or cycle | One complete actual two-year cohort cycle with attributable preparation, technical and industry work, documented breaks and linked assessment or programme closure |
| reference_flow_link | `delivered_technical_theatre_hnd` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Complete delivered Edinburgh College Technical Theatre and Production Arts HND pathway |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Institution and actual venues, identified HND edition and entrant route, cohort cycle and scheduled and delivered roles, practice and placement evidence, actual technical and final assessment coverage, stock and production disposition, verified shared audience-facing work, site and metering boundaries, full-life allocation scope, gaps and uncertainty |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_complete_technical_hnd` | Distinct full HND pathways | Number of items | item | Count D once per learner with documented actual participation in both years of required education including practical instruction, adopted graded or non-graded production activity, curricular placement and required practical or portfolio assessment. Accept a documented equivalent mode or makeup only within the full declared school pathway and with matched real delivery. Award, exam result, enrolment, job offer or theatre ticket counts are distinct records. |
| `record_distinct_roles` | Crew activity, sessions and technical runtime | Time | min | Distinguish the actual teaching, fabrication, design, focus or sound checks, rehearsal, public event, strike and storage, and host or assessment work. Record actual role and duration against shared task keys. If two courses share the same lighting or sound cue, count one physical event while recording actual participant role and time once per learner. Separate staff, other users, idle and booked-but-unused return times where material. |
| `measure_material_and_power` | Material stage integrity and separately observed electricity | Mass and energy | kg and kWh | Record build, prop and consumable quantities by actual physical form and stage. Convert lengths, sheets or units only with tested product dimensions and mass or supplier specification matched to order. Use meter kWh or integrate actual equipment duty over exclusive intervals. Treat standby and active demand separately and avoid counting a submetered stage or workshop load again in a main meter. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The provider has a named HND cohort whose verified full Year 1 and Year 2 teaching, workshops and assessment include recorded assignments and curricular placements. |
| starting_condition_role | Trace attributable planning, technical training, sets and props, practical production and supervision, actual industry work, assessment and training-related load-out or custody handover. Distinguish each operational stage, site and responsible operator. |
| product_classification_scope | The full Edinburgh College occupational HND in technical theatre and production, SCQF 8 and ISCED 5, with actual curricular backstage roles. Similar titles or common production venues do not establish identical provision. |
| recursive_input_rule | Inventory physical site, venue hire, training, hired technical equipment, material supply, freight and waste handling only once. Review supplier coverage of electricity, labour-support resources, transport, equipment manufacture, maintenance and end-of-life before decomposing any bought service. |
| upstream_dataset_requirement | Use locally and temporally appropriate metered electricity and other evidenced utilities. Match sound and lighting equipment types, hire custody and allocation period, wood, fabric or paint actual grade, and material routing to real foreground records. |
| disclosure | Identify the applicable HND edition, participating cohort and status, technical venues and event attribution, measured resources and retained items, actual placement, verified market output and unresolved lifetimes or consumption. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_curriculum` | Classroom teaching, workshops and integrated assessment | Include actual taught design, approved practical sessions, accessible equipment and assigned roles, required individual evidence and feedback, industry learning and practical or portfolio assessment. Exclude standalone exam provision, independently bought student tuition, personal work unrelated to learning and awarded credentials as separate outputs. Record access arrangements at actual delivery and use. | `edinburgh-technical-arts-hnd`, `edinburgh-class-2026` |
| `bound_technical_venues` | Rehearsal, production, live run and strike | Include documented event preparation, scenic fabrication, fit-up, rehearsal, in-show technical work, shut-down or strike, and material returns that deliver the declared educational work. Identify stage and room boundaries, actual tools, task names and responsibilities. Include public production only for verified education-attributable or physically allocated contributions and document distinct artists, venue operators and audiences. Attendance or ticket service is not participation in this HND. | `edinburgh-technical-arts-hnd`, `edinburgh-pass-dance-festival`, `edinburgh-pass-venue` |
| `bound_industry_placement` | Actual industry training and supervised technical work | Match a named approved host, actual supervised task, accessible support and learner participation to the cohort. Separate independently paid duties, host ordinary operation, unrelated performances and equipment hire provided to others. A historical placement or an industry relationship does not establish any specific cohort trip, job or host inventory. Include attributable arranged travel and carriage only where actual routes and beneficiaries are evidenced. | `edinburgh-technical-arts-hnd` |
| `bound_scenic_custody` | Sets, props and technical equipment across shows | Verify physical goods, acquired or borrowed ownership, measured quantity and whether an item stays as reusable training stock, is returned, transferred, externally sold or disposed. Temporally extend the attributable part of a material life when a documented reuse or hire continues outside the cohort. Keep procurement, material use and waste handling scopes separate from performances and digital release. | `edinburgh-technical-arts-hnd`, `edinburgh-pass-venue`, `theatre-green-book-v2` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `hnd_instruction` | HND teaching, practical and portfolio assessment | required |  | Trace complete closed-cohort delivery of approved practical and theoretical work. | 1 item |
| `scenic_and_props` | Scenic workshop and prop use and custody | required |  | Trace stock, fabrication or modification, checks, post-show strike, returns, transfer and waste. | Per reference flow |
| `technical_production` | Sound, lighting and stage technical operations | required |  | Record actual practice and technical provision by event, crew and measured end use. | Per reference flow |
| `industry_practice` | Supervised placement and external-venue technical learning | required |  | Record the verified host contribution, tasks, paid and curricular activity and independently procured services. | Per reference flow |
| `studio_utilities` | Studio, workshop and theatre shared services | required |  | Allocate nonduplicated building services and utilities by period and physical use. | Per reference flow |
| `production_asset_life` | Technical and reusable scenic asset phases | conditional | Use verified materially relevant durable assets and phase records under the declared capital boundary. | Track owned, rented or shared items over all users and useful-life stages. | Per reference flow |

### Process: HND teaching, practical and portfolio assessment (`hnd_instruction`)

#### Inputs

##### Product flows

###### Uncoated copy paper for technical assignments (`hnd_technical_print_paper`)

Use actual print, drawing or portfolio evidence where a paper version is prepared. Separate paper stock used for public tickets or other courses. Apply the linked identity only to confirmed uncoated copy paper in kg at the paper plant boundary. Document the actual paper grade and include delivery separately when it is outside the supply dataset. Track any other material print substrate separately.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_pathway`
- Sources: `edinburgh-technical-arts-hnd`

###### Grid electricity for metered programme editing workstations (`hnd_editing_device_electricity`)

Attribute the recorded device duty for actual technical design, editing and assessed submissions and any measured idle. Remove these previously attributed readings from common-meter inventories.

- Selected flow: Grid electricity for metered programme editing workstations
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_pathway`
- Sources: `edinburgh-technical-arts-hnd`, `edinburgh-pass-venue`, `eu-pef-2021`
- Range: Provisional active device energy screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.035
  - Upper: 0.5
  - Unit: kWh/device-hour
  - Basis: one measured active wall-powered hour of one technical coursework desktop editing terminal and its integral or single external monitor during actual media or design assignment, using a provisional 35–500 W wall-input band divided by 1000. Record charge-only and standby separately and use metered energy for actual quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

#### Outputs

##### Product flows

###### Complete delivered Edinburgh College Technical Theatre and Production Arts HND pathway (`delivered_technical_theatre_hnd`)

Count one distinct eligible learner after verified full two-year pathway, verified placement and participation in applicable assessment. Grades and qualification awards form separate records.

- Selected flow: Complete delivered Edinburgh College Technical Theatre and Production Arts HND pathway
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `collect_pathway`
- Sources: `scotland-hnd-isced5`, `edinburgh-technical-arts-hnd`, `edinburgh-class-2026`

### Process: Scenic workshop and prop use and custody (`scenic_and_props`)

#### Inputs

##### Product flows

###### Plywood sheet issued for a verified scenic workshop build (`scenic_plywood_sheet`)

Record actual grade, moisture if relevant, measured mass or actual sheet dimensions and density. Trace stock reused and returned separately. The production guide identifies plywood as a sector material without establishing use by this cohort.

- Selected flow: Plywood sheet issued for a verified scenic workshop build
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_scenic_material`
- Sources: `edinburgh-technical-arts-hnd`, `theatre-green-book-v2`

###### Sawn softwood stock issued for a scenic frame (`scenic_softwood_frame_stock`)

Use verified procurement and actual net issue by grade and form. Match any offcuts, retained elements or loan stock once by material ID.

- Selected flow: Sawn softwood stock issued for a scenic frame
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_scenic_material`
- Sources: `edinburgh-technical-arts-hnd`, `theatre-green-book-v2`

###### Scenic paint issued for an actual teaching build (`scenic_paint_batch`)

Separate actual as-supplied paint by identified formulation and physical form. Use actual store issue and retained amount. Record residual material and any separately routed cleaning burden where evidenced.

- Selected flow: Scenic paint issued for an actual teaching build
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_scenic_material`
- Sources: `edinburgh-technical-arts-hnd`, `theatre-green-book-v2`

#### Outputs

##### Waste flows

###### Separated discarded plywood offcut from scenery (`discarded_plywood_offcut`)

Record weighed waste and actual route, distinguishing painted or treated material. Exclude reused set components and articles held in common stock.

- Selected flow: Separated discarded plywood offcut from scenery
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_scenic_fate`
- Sources: `theatre-green-book-v2`
- Range: Scenic plywood offcut balance check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: measured offcut dry mass from verified eligible plywood stock divided by initial and newly issued same-grade and same-batch plywood dry mass available to the build, before subtracting retained and reused pieces. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Discarded liquid scenic paint residue from an eligible build (`discarded_scenic_paint`)

Record identified residual paint category, chemical form, mass and actual destination. Keep unused paint returned to store in inventory and verify any independently collected wastewater route.

- Selected flow: Discarded liquid scenic paint residue from an eligible build
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_scenic_fate`
- Sources: `theatre-green-book-v2`
- Range: Scenic paint solids check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: dry solids of the identified discarded paint batch before waste mixing divided by same product paint solids available from measured opening and newly issued paint and additions attributable to the build. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Sound, lighting and stage technical operations (`technical_production`)

#### Inputs

##### Product flows

###### Grid electricity for stage lighting circuits (`stage_lighting_grid_energy`)

Observe actual task-linked circuits and events, including documented setup, rehearsal, public operation and standby where attributable. Use submetered draw or actual measured operating states; deduct separate readings from shared stage totals.

- Selected flow: Grid electricity for stage lighting circuits
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_stage`
- Sources: `edinburgh-technical-arts-hnd`, `edinburgh-pass-dance-festival`, `edinburgh-pass-venue`, `eu-pef-2021`
- Range: Stage-lighting feeder reconciliation check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: verified HND lighting energy from cue-linked setup, running and strike in the circuit divided by same-interval independent active lighting feeder kWh including other show roles and measured standby. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Grid electricity for stage sound equipment (`stage_sound_grid_energy`)

Use recorded audio check, rehearsal, mixing and live operating data with the actual sound equipment supply boundary. Keep communication, video, studio editing and building ventilation separate where metered.

- Selected flow: Grid electricity for stage sound equipment
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_stage`
- Sources: `edinburgh-technical-arts-hnd`, `edinburgh-pass-dance-festival`, `edinburgh-pass-venue`, `eu-pef-2021`
- Range: Stage-sound circuit check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: actual rehearsal and production sound kWh assigned to HND technical use divided by independently measured all-user electricity on the sound circuit for the same operating, setup and standby period. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Supervised placement and external-venue technical learning (`industry_practice`)

#### Inputs

##### Product flows

###### Host grid electricity for a verified educational technical task (`placement_technical_electricity`)

Count externally supervised work only with task-level or documented causal use evidence. Distinguish as-delivered training support from a paid duty or separate production. Confirm the actual venue's different energy boundary.

- Selected flow: Host grid electricity for a verified educational technical task
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_placement`
- Sources: `edinburgh-technical-arts-hnd`, `eu-pef-2021`

###### Contracted road carriage of documented scenic items for training (`contracted_scenery_freight`)

Use actual carried mass, mode and routed legs including verifiable return allocation where contracted. Separate travel and transport for other productions and costs from independently hired venues. Use a separate compatible supplier basis if cargo mass-distance does not match.

- Selected flow: Contracted road carriage of documented scenic items for training
- Flow property / unit: Transport service / tkm
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_placement`
- Sources: `edinburgh-technical-arts-hnd`, `theatre-green-book-v2`, `eu-pef-2021`

### Process: Studio, workshop and theatre shared services (`studio_utilities`)

#### Inputs

##### Product flows

###### Grid electricity for shared Granton theatre facilities (`shared_pass_venue_electricity`)

Use actual electricity billed and metered residuals after removing separately traced equipment or provider electricity. Allocate common ventilation, shared lighting and measured load by service time and area or measured causal alternative.

- Selected flow: Grid electricity for shared Granton theatre facilities
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `edinburgh-pass-venue`, `eu-pef-2021`
- Range: PASS common utility residual check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: the verified programme share of shared venue electricity after identifying independent stage and hire activities divided by the same-interval independently metered venue pool residual after separate lighting, sound and other direct meter scopes. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Potable tap water for Granton venue services (`shared_building_tap_water`)

Include actual separately attributed venue water, including measured hygiene or relevant workspace duty. Establish actual end use and sewer or other destination. Separate public, hire and school use by their observed physical drivers.

- Selected flow: Potable tap water for Granton venue services
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `edinburgh-pass-venue`, `eu-pef-2021`
- Range: PASS water-account intake split check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m3/m3
  - Basis: observed programme tap-water uptake assigned from shared building supply divided by positive independently metered same-boundary potable delivery volume for the matched site and interval, after subtracting other independently supplied streams. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

#### Outputs

##### Waste flows

###### Sanitary wastewater from attributable venue use to municipal sewer (`venue_sanitary_wastewater`)

Model only at verified actual outlet. Exclude separately collected workshop wastewater, evaporated water or other routed quantities. Reconcile measurable or evidenced balance.

- Selected flow: Sanitary wastewater from attributable venue use to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `edinburgh-pass-venue`, `eu-pef-2021`

### Process: Technical and reusable scenic asset phases (`production_asset_life`)

#### Inputs

##### Product flows

###### Stage lighting control desk used by the HND (`technical_lighting_control_desk`)

Verify actual installed or hired desk identity, inventory stages and use by programme and other venue roles. Allocate using equipment-relevant usage and avoid overlapping equipment and site service contributions.

- Selected flow: Stage lighting control desk used by the HND
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `edinburgh-pass-venue`, `edinburgh-technical-arts-hnd`, `eu-pef-2021`

###### Stage sound mixing desk used by the HND (`technical_sound_mixing_console`)

Match the distinct sound asset model and physically attributable use through all service users. Separate manufacture and eventual treatment from electricity and separately procured hire where covered.

- Selected flow: Stage sound mixing desk used by the HND
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `edinburgh-pass-venue`, `edinburgh-technical-arts-hnd`, `eu-pef-2021`
- Range: Sound desk full life use check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: desk-hour/desk-hour
  - Basis: eligible technical programme sound-desk operating hours for the observed asset divided by positive full lifetime of documented operating hours of that same desk across teaching, rehearsals, hire and commercial productions. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Reusable scenery frame introduced to the teaching asset pool (`reused_scenery_frame`)

Use the verified frame and physical composition as a separate asset only when actual retained reuse is confirmed. Assign its upstream material burden once and retain installation, preparatory teaching and use distinctions. Avoid adding production of an assembly on top of the already assigned construction input.

- Selected flow: Reusable scenery frame introduced to the teaching asset pool
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `theatre-green-book-v2`, `edinburgh-technical-arts-hnd`

#### Outputs

##### Waste flows

###### Discarded stage sound mixing desk (`retired_stage_sound_desk`)

Reconcile the identified discarded console and its device cohort with the actual e-waste receiver. Record further use or transfer as a custody change. Use the count on this card only with a verified treatment inventory referenced per compatible device. If the receiving process is referenced in kg, retain the physical count for custody and use the separately evidenced net received mass of the matching device or reconciled cohort for the treatment calculation. Obtain scale or receiver records with tare deducted, separating removed accessories where treated separately. For a documented prospective scenario, use a matching model and configuration specification with the same included components and treatment boundary. Keep quantity or treatment route unresolved if either lacks evidence. Allocate the matched treatment burden once using the existing full-life physical driver and add separate treatment only if it is outside the acquisition, hire or asset profile.

- Selected flow: Discarded stage sound mixing desk
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `edinburgh-pass-venue`, `theatre-green-book-v2`, `eu-pef-2021`

### Applying the inventory

Activate each discrete exchange where actual teaching activity, site use or associated stock has physical evidence. Record other measured build materials, technical services or electricity, fuel, waste and releases by their actual physical state, supply and receiving boundaries. Venue listings, previous productions and sector guides do not supply current batch amounts, hours or asset shares.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `partition_technical_events` | Shared crew, stage tasks and learners | Identify task purpose and actual provider before allocation. Assign directly traced studio work, material issue, supervision and stage cues to the appropriate service. Keep one physical lighting or sound event across all learner and artistic groups and assign individual participation separately. Document all production roles, accessible technical assignments, supporting departments and host operators. Allocate residual shared tasks only on a causal physical basis matched to actual contribution or supported capacity. | `edinburgh-technical-arts-hnd`, `edinburgh-pass-dance-festival`, `eu-pef-2021` |
| `partition_stage_and_market` | Training practice, public production and independently sold service | Separate stand-alone rental, performing work, host employment and other externally supplied work orders. Only record a joint market output when the actual run or delivered technical service, the supplying party and contractual acceptance, transaction or venue handover are verified. Keep the output quantity on its own actual show or service basis. Where unavoidable shared events remain, split measured setup, rehearsal, performance, close and standby by metered equipment duty, specific stock, circuit runtime or a documented served zone basis appropriate to that exchange. Reconcile every partner and audience-serving use. A public presentation alone does not prove a sale. Material unsplit burdens block a complete education inventory. | `edinburgh-pass-venue`, `edinburgh-pass-dance-festival`, `theatre-green-book-v2`, `eu-pef-2021` |
| `allocate_scene_returns` | Sets, scenic stock, held props and waste | Specify the physical material source and route of each set, prop and panel after strike. Separate return, continued reuse, storage for another event, actual external supply and documented waste. Trace acquisition and manufacture as one burden over actual and defensible forecast uses when the long-lived item is retained. Keep original cohort-only fabrication or practice consumables separately. Do not treat lending or return as new production or automatically award substitution credits. | `edinburgh-technical-arts-hnd`, `theatre-green-book-v2`, `eu-pef-2021` |
| `allocate_common_room_loads` | Common venue utilities and reserve time | Deduct all directly assigned meter children from matched parent totals before allocation. Use actual served area-time for shared room ventilation or heat, documented electric load state for technical supply and end-use or applicable occupancy for water. Separate campus and external actual supply and include all production partners, hire users, actors, technicians, class groups, applicable seat-area uses and justified blank or idle periods. Report common standby once and residual unallocated load independently. | `edinburgh-pass-venue`, `theatre-green-book-v2`, `eu-pef-2021` |
| `allocate_complete_use_life` | Owned and hired technical and venue assets | Screen material capital under the declared study method, then match assigned shares to the complete useful life of verified workshop, lighting, sound, IT or scenic and room assets. Include historical and appropriately documented future work by all operators, distinct training and commercial shows, hires, idle or reserve and continued uses. Record actual or supported lifetime, supplier coverage, maintenance, replacements and final treatment. Apply the same lifetime scope to direct and shared use. Separate the useful life from the ownership or rental period and avoid double counting with capital already covered by an actual service profile. | `edinburgh-pass-venue`, `theatre-green-book-v2`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_pathway` | `hnd_instruction` | One eligible full pathway and associated desk or print load | Course and actual stage log, approved assessments and participant, studio and device records | pseudonymous learner key, HND edition and delivery route, Year 1 and 2 activities, role, attendance and duration, availability evidence, portfolio or practical assessment, allowed adjustments and deferred work, actual printed or editing duty | Join actual learning, crew and placement duties and assessed delivery to each learner. Reconcile transfers, interruptions, re-entries and effective delivery. Record assigned physical resource by actual task and site or trace shared resources to meter pool. | item, min, kWh and kg | Every role, participation and closure event, with volume use by period | Full Year 1 and Year 2 cycle and linked prep and closure | Granton and verified associated teaching, host and assessment sites | per reference flow | Approved offer, actual role/time and assessed delivery or observed use, pseudonymous reconciliation |
| `collect_scenic_material` | `scenic_and_props` | Scenic build and prop stock use | Project, material, supply, workshop stores and checkout records | asset or material batch, origin and grade, purchaser, actual size, moisture or density as needed, measured stock in and out, re-used input, cutting or assembly loss, date and actual task | Trace actual scenic and prop activities using a material bill and store issue. Observe physical quantity and actual component or liquid grade, identify shared use and keep batch link through return or transfer. | kg and Item(s) | Per issue, construction task, stage and stock reconciliation | Actual prep, fabrication, production and end-of-activity periods | Actual workshop, studio, supplied prop store and venue | per reference flow | Measured inputs, material type, receiving records and contemporaneous event evidence |
| `collect_scenic_fate` | `scenic_and_props` | Retained stock, actual release and scenic residues | Strike, return and storage register, stock balance, transfer or waste receipts | material and item, original batch, structural condition, actual weight and units, identified reused or hired return, retained stock, delivered product, observed waste receiver, actual treatment and reporting date | Verify each physical disposition, monitor material balance and trace staff or external responsibility. Record components by compatible properties and contamination or liquid/waste classification. No assumed routes for temporary set storage or later uses. | kg and Item(s) | Per return, transfer, store close, disposal or released job | Workshop and use through strike or corroborated related next stage | Whichever actual institution, supplier, venue and end receiver handled the item | per reference flow | Inventory and drop-off receipts or asset custodian records |
| `collect_stage` | `technical_production` | Stage demand, activity modes and educational or market roles | Production call sheet, task and venue logs, end-use or circuit meter and contracted job evidence | event and role, actor, course or hirer, actual dates, supervised work and room, rehearsal, work call, in-show, pre/post and inactive states, matched equipment power and duty, independent commercial release and supplied units | Link cue and equipment logs to timed activity and actual users. Use actual operating power and time only when same-scope submeter data fail. Verify market or contracted output separately and reconcile the full electricity boundary with main meter. | min, kWh and actual native supplied event quantity | Per activity and relevant measurement interval | Actual setup, check, live operation and strike through asset return | Actual studio, stage or external production and appropriate panel under measurement | per reference flow | Event role evidence, reproducible metering, separately defined venue and operation scopes |
| `collect_placement` | `industry_practice` | Curricular host activity and any actual external delivery | Formal placement evidence, supervisor log, contracted scopes, stage records and freight consignment | cohort and learner, host and actual task, supervised time and resource identity, accessible alternative arrangements, release by owner, circumstances for paid work, actual legs and carried mass, service lines and owned or hired stages | Match placement task and actual attendance to curriculum. Subdivide independent paid work and identify overlapping shared support, supplier use and venue hire. Include actual cargo mass-distance or documented native basis as appropriate. | min, kg, kWh and tkm on appropriate basis | Per host event, practical work period and shipment | Actual placement involvement and attributable support until closure | Each verified placement host, relevant studio, independent supplier and route | per reference flow | Placement agreement, verified attendance and distinct utility and service records |
| `collect_site` | `studio_utilities` | Venue utilities, independent hire and residual load | Meter tree, facility schedules and contract, tenant end use and disposal data | site, dates, meter and submeter scope, actual bill and load quantities, room area and served conditioning, actual duty, active and reserve, qualifying usage and other beneficiaries, treatment and non-sewer routes | Reconcile measured parent and child meters and rental profiles to actual served zones and operators, use matched operating and idle states, and classify water inputs and actual release destinations. Delete overlaps before matching the allocation drivers. | kWh, m3 and area-time | Per operational and utility interval | Observed programme-related setup, activity, shutdown and supported idle | Each venue and its conditional common facility and service points | per reference flow | Bounded site operation, compatible meter topologies and bills or supplier evidence |
| `collect_assets` | `production_asset_life` | Verified equipment and scenic component lifetime exchanges | Asset and storage records, ownership or hire, usage and retirement data | asset and phase, documented age, actual provisions and ownership, time and use by all roles, manufacture and repair profile, replacements and available or inactive periods, possible transfer and care or end-of-life. For a retired sound desk, record its device or cohort ID, model, configuration, count, custody or disposal fate, receiver, treatment unit and stage coverage. For a mass-native receiving process, retain matching net received kg, tare and separately treated accessories. Retain the exact equipment specification and covered components when used for a documented prospective treatment scenario. | Determine full-life physical driver and documented phase effects. Link usage and justified future allocation to owned, hired or retained equipment, building components or props. Prevent overlap from procured services or reused build material. Reconcile discarded counts against reused or transferred units. Use per-device treatment only where the receiver inventory has a verified matching device basis. Otherwise use evidenced kg of the matching received device or cohort. Verify the route, use the same full-life allocation driver for applicable treatment, and exclude stages already covered by the asset, acquisition or hire profile. Record quantity or receiving-route gaps as unresolved. | Item(s), kg, equipment-hours or area-time | Per asset change, actual period and inventory closure | All actual elapsed and justified projected remaining useful life | Actual owned, hired and borrowed workshop, stage and facility components | per reference flow | Asset registry, technical scope, consumption reconciliation, verified custody and receiving route, matched treatment unit and net quantity, and life-stage coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_hnd_delivery_count` | Verified cohort and reference count D | Reconcile applications, actual full-pathway entrants, starts, actual Year 1 and Year 2 provision, dropouts, HNC early exits, role changes, placements and actual curricular assessment records as different states. Count one distinct eligible learner for whom the whole required pathway was supplied and documented actual participation took place. Link authorized alternate role, transfer or progression evidence into the same complete delivery once and only when the chosen route and associated resource boundaries remain complete. Leave pathway result and awards separate. | Complete linked pathway, actual participation, observed placement and appropriate assessment records | Verified distinct full delivered HND pathways D in item | `scotland-hnd-isced5`, `edinburgh-technical-arts-hnd`, `edinburgh-class-2026` |
| `close_scenic_balance` | Material acquisition, set custody and residual fate | Reconcile opening stock and documented receipts with closing stock, net physical issue and externally transferred quantities. Reconcile issue and returned, reused, retired or waste mass per comparable component form. Use measured or supplier-specific conversion from verified sizes to mass where needed. For a retained staged asset transfer attach documented production stages and lifespan with matching composition and condition. Do not count a material on both return and disposal lines. Track actual residue separately by verified source and receiver. | Store and project records, actual mass or verified conversion, and custody or recipient records | Physical stocks, supplied materials and reported waste per matched component and role | `edinburgh-technical-arts-hnd`, `theatre-green-book-v2` |
| `reconcile_stage_power_and_load` | Matched stage, meter and event energy | For each separately evidenced end use use measured delivered kWh or calculate kWh using observed power in kW times matching active or standby hours, without reusing the same interval or nameplate as measured duty. Subtract documented end-use loads from the applicable common meter. Allocate physically compatible residual and relevant output duties by their driver fraction over all beneficiaries and supported idle uses. Retain operating states and separate panel, room or provider terms. | Matched energy, circuit state, events, agencies, directly assigned quantities and full drivers | Assigned and reconciled energy per phase, equipment boundary and service | `edinburgh-pass-dance-festival`, `edinburgh-pass-venue`, `eu-pef-2021` |
| `allocate_hire_and_phase_life` | Independent service and complete asset use | Verify any commercially supplied show or technical service by actual acceptance or contract boundary and maintain its measured scope separate from D. For an included scenario, take each non-overlapping capital phase quantity times the documented share of complete use-life device duty, relevant structure area-time or verified reuse cycles. Treat earlier and future stages, independent rentals and client scenarios separately and match the remaining shared period, full capital use and total holdings. For procured road freight multiply actual tonnes by actual attributable kilometres for each matched leg when using tkm. | Observed independent output and physical turnover, full-life driver and phase scope, actual service legs | Physically attributed full-life exchanges, separate market evidence and compatible transport units | `edinburgh-pass-venue`, `theatre-green-book-v2`, `eu-pef-2021` |
| `normalize_technical_hnd` | Allocated complete cohort and D | Sum physically compatible eligible quantities across the matching full programme boundary, including attributable preparation, concluded and cancelled tasks, practice, closed periods, withdrawal or partial delivery, documented linked placement and rework. Divide each total by the same verified positive whole D. Where any material part of actual venue use, placement or role boundary is missing, disclose the partial coverage, and do not infer missing inventory or an independent commercial count from delivered qualifications. | Complete matched physical exchange inventory and validated cohort D | Physically attributable exchange per complete pathway | `edinburgh-technical-arts-hnd`, `edinburgh-class-2026`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `verify_course_and_crew` | Actual HND route and stage participation | Check the actual edition and dates, scope of both years, role and venue, supervised placement and integrated practical or portfolio assessment. Use anonymized data for participants, distinguish required participation from assessment results and maintain the factual limit of qualification evidence. | Authorized schedule, placements and completion or phase evidence and anonymized reconciliations |
| `verify_technical_scope` | Venue, production and measurements | Report actual meter and technical role coverage, assessed materials and time by duty, custody, asset phase and current method. Describe observed and modelled portions and incomplete segments, and keep actual zero use distinct from unknown material or technical operation. | Dated event records, compatible meter logs, device or space scopes and sources |
| `verify_common_use_and_fate` | Asset, hire and market independence | Check shared duration and beneficiaries, actual useful-stage assignments and separately supplied performance or hire, document end-of-life routes and shared provision. Report sensitivity to significant physical alternatives. Present one accepted allocation once and independently show inventory coverage and estimates. | Set and equipment ledger, signed venue or placement scope, actual delivery and treatment |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `check_hnd_route` | Education and market boundary | Require Edinburgh College full Year 1–2 Technical Theatre and Production Arts HND, SCQF 8 and ISCED 5, with actual programme delivery, placement and assessment. Reject HNC-only, top-up, bachelor's level, independent assessment, recreational art instruction and commercially supplied stage production or venue hire substituted as the education product. | `unsd-cpc-92512`, `scotland-hnd-isced5`, `edinburgh-technical-arts-hnd` |
| `reject_ineligible_pathway_count` | Denominator D and course pathway | Reject missing, zero, negative, fractional or non-finite D, unresolved duplicate learners, missing required actual participation, incomplete linked placement or unknown assessment scope. Registered students, entry or exit awards, signed offers, performance dates and student or audience tickets cannot replace a verified full delivery. | `edinburgh-technical-arts-hnd`, `edinburgh-class-2026` |
| `reject_incomplete_resource_scope` | Stocks, physical assignments and roles | Reject incompatible units or bases, nonpositive or non-finite divisors, shares outside zero to one, duplicated power charges or asset stages, unexplained inventory discrepancy, and unverifiable independent product claims or treatment. Where the relevant educational, commercial or venue-hire share is materially unclear, disclose the verified partial inventory and withhold the complete result. | `edinburgh-pass-venue`, `theatre-green-book-v2`, `eu-pef-2021` |
| `check_equivalent_hnd_delivery` | Comparability of pathway and venue delivery | Compare only complete and demonstrably equivalent HND occupation scope, actual taught and supervised practical delivery, placement and portfolio or practical assessments and matched stock, venue, asset and market activity boundaries. Identify stage configuration, site, energy and programme differences. Do not rank student or event performance from an environmental result. | `unsd-cpc-92512`, `edinburgh-technical-arts-hnd`, `edinburgh-pass-venue`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the published inventory as a secondary input for one complete delivered Edinburgh College Technical Theatre and Production Arts HND pathway in a downstream education-service LCA. |
| allowed_use | Reuse for the same two-year route with comparable technical teaching and assessment, cohort and venue operations, actual placement and host roles, and material and shared-asset boundaries. Document and adjust material differences without repeating included burdens. |
| excluded_use | Exclude other HNDs, HNC-only or direct second-year entry, separately hired venues or supplied productions, stand-alone assessment, award outcomes and later education. |
| required_metadata | Provider, exact route and entry edition, both years, participant attendance and scope, crew, venue, host and assessment roles, actual stock and products, equipment and utility scope and full lifetime attribution |
| required_quality_disclosure | Actual observation, uncertainty, missing sources or coverage, independently supplied event and inventory boundary, scope of estimated asset life and end use |
| update_trigger | Curriculum version or assessment change, new venue or host, technical and occupancy change, material life or supplier boundary change, or new counter-evidence on actual measured shares |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-92512` | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), June 2025, PDF p. 503 | Short-cycle tertiary vocational education and adjacent bachelor level |
| `scotland-hnd-isced5` | official_guidance | [Scottish Government, Scottish qualifications and UNESCO ISCED levels](https://www.gov.scot/publications/scottish-qualifications-unesco-isced-levels/), September 2015, SCQF levels 7–10 rows | HND SCQF 8 maps to ISCED 5, with HNC and bachelor rows distinct |
| `edinburgh-technical-arts-hnd` | official_guidance | [Edinburgh College, Technical Theatre HND CR1PLAYB26](https://www.edinburghcollege.ac.uk/courses/browse/technical-theatre-hnd-cr1playb26), August 2026 listing, Course overview, What you will learn, Placement, Assessment and Entry requirements | Named HND, two years and technical and placement assessment design, and distinct direct entry |
| `edinburgh-class-2026` | official_guidance | [Edinburgh College, Class of 2026](https://www.edinburghcollege.ac.uk/class-of-2026), HND Technical Theatre and Production Arts heading | Same named qualification occurrence, separate from individual full-pathway count and exact later edition |
| `edinburgh-pass-dance-festival` | official_guidance | [Edinburgh College, PASS Dance Festival with peers from across Scotland](https://www.edinburghcollege.ac.uk/news-and-events/news/pass-students-take-part-in-dance-festival-with-peers-from-across-scotland), 6 February 2024, actual shared dance performances at PASS and supervised technical duties | Departmental sound and lighting contribution across groups, not HND cohort or commercial figures |
| `edinburgh-pass-venue` | official_guidance | [Edinburgh College, Performing Arts Venue Hire](https://www.edinburghcollege.ac.uk/facilities-and-services/venue-hire/performing-arts-venue-hire), Granton PASS Theatre, facilities and hire description | Specific stage sound and lighting assets and separately supplied hire scope, without programme use quantities |
| `theatre-green-book-v2` | official_guidance | [Theatre Green Book, Sustainable Productions](https://theatregreenbook.com/wp-content/uploads/2024/03/TGB_v2_Productions.pdf), version 2, PDF pp. 7, 11–12 | Planning of reuse, returns and scenic materials, recording and context for residuals without default case amounts |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation (EU) 2021/2279, PEF Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), §§4.4.3, 4.4.4 and 4.5, PDF pp. 54, 59 and 87 | Transport, conditional capital relevance and physical allocation. No technical theatre coefficients. |
