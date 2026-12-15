---
pcr_id: pcr.community-social-and-personal-services.education-services.cultural-education-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Gardiner Museum hand-building and glazing single class

## 1. Scope and Applicability

Apply this PCR to Gardiner Museum's instructor-led two-hour Single Class: Hand Building & Glazing in Toronto. It is nonformal beginner-level instruction in hand-building or glazing in a ceramics studio. Verify the actual class edition and learning mode. The cited edition admits participants aged 14 or older and requires each participant under 18 to be accompanied by an adult with a ticket. In the retained provider edition, participants may build or glaze, including both if the actual class allows and supplies them. For the cited glazing route, the participant books the follow-up Single Class and glazes within two months of the first class. The piece must have been made in that earlier Single Class, fired once and kept at the museum throughout; once it leaves the museum, it is ineligible for further firing or glazing there. The course includes one firing for one eligible piece when actually supplied. Under the studio policy a participant may choose to take a piece home unfired. Record its actual handoff and material state separately. Use this narrower cultural art-instruction route within CPC 3.0 subclass 92911.

The Gardiner Museum's 2024 Annual Report records about 2,000 participants across two-hour Drop-In Classes, renamed Single Classes after reopening. This is evidence of the operating class family. It does not identify the selected hand-building or glazing mode, delivered participant count, whether a participant completed the full session, actual firing counts, energy or materials. The published class page describes the operative route but cannot supply the dispositions or number of actually fired pieces for a study cohort.

Exclude wheel-only, adult multi-session and family or private group programmes, formal professional diploma or degree instruction, museum admission, independent firing, and pottery made or sold as a separate market product. Additional paid pieces, extra or repeat firings and a booked follow-up class remain distinct. A documented failed attempt at the included work can consume resources, which must remain accounted for without creating another delivered class or bundled firing output.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.cultural-education-services` |
| classification_refs | CPC 3.0 92911, narrower Gardiner Museum instructor-led nonformal Hand Building & Glazing Single Class |
| covered_products | Complete two-hour instructor-led hand-building or glazing lesson with actually supplied eligible included firing when applicable |
| excluded_products | Formal art qualifications, museum admission, other courses, independent pottery or kiln services and paid extras |
| representative_product | A complete delivered nonformal ceramics instruction session to one actual participant |
| production_route | Studio instruction and supervised hand-building or glazing, with studio processing and included eligible firing where used |
| market_state | Delivered arts instruction service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | An instructor-led Gardiner Museum Single Class in the applicable hand-building or glazing mode, including any actual eligible included firing |
| How much | One distinct participant receiving one complete qualifying class session |
| How well | Verify age and applicable ticketed accompaniment under the course edition. Confirm actual participation in the taught and guided work and complete applicable instructional delivery. Verify the optional one-piece, one-firing entitlement only through actual use or documented closure. Neither a usable piece nor pickup is required to count delivered instruction. |
| How long or cycle | One scheduled two-hour workshop tied to its actual delivered instructional period and attributable preparation, cleanup and included kiln and handling closure. Link cross-period work without adding another teaching count. |
| reference_flow_link | `delivered_handbuilding_glazing_class` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Complete delivered Gardiner Museum Hand Building or Glazing Single Class |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Provider and studio, course offer and mode, age eligibility and required accompaniment, attendance and actual delivered instruction, entitlement and firing disposition, marked piece and material state, first-class date and actual follow-up glazing date with continuous museum custody where a prior piece is glazed, actual kiln load and energy, stock and waste destinations, separate add-ons and external supply, shared use and complete lifetime, data coverage and uncertainty |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_complete_clay_class` | Delivered qualifying Single Class unit | Number of items | item | Count D once per distinct eligible participant and actual qualifying session after verifying age, required accompaniment and complete receipt of the offered instruction and guided activity. Capture the actual schedule and accessibility or equivalent arrangements. Distinguish cancellation, partial presence and complete receipt. Confirm firing disposition separately and keep no-shows, booked places, paid add-ons and piece counts out of D. |
| `measure_modes_and_batch_duty` | Class mode and kiln operation | Time and energy | min and kWh | Tag actual hand-building, glazing and any mixed instruction with class identifiers. Use actual preparation and participant time and separately recorded instructor work, applicable metered equipment and firing stages. Record kiln cycle meter or supported fuel basis, actual dwell or standby accounting windows and distinct stages. Count a shared physical cycle once regardless of number of beneficiaries. |
| `measure_body_glaze_state` | Clay, glaze, reclaim, pieces and retained waste | Mass and volume | kg and m3 | Record actual wet clay and wet applied product quantities and relevant measured or documented dry-solid fractions. Distinguish body solids, glaze solids and added or released water in stage balances. Record each object using its observed condition and identity before comparing mass across stages. For an unfired handoff measure as-handed mass and retain its moisture basis. Use a matching measured or documented dry-solids fraction for any dry-basis reconciliation. Use metered water and documented final routing. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A documented Gardiner Museum hand-building or glazing Single Class is scheduled with a verified instructor, actual site and selected supply edition. Link cohort and distinct participants without treating a booked place as delivery. |
| starting_condition_role | Trace preparation, instruction, supplied clay or glazing, working materials and cleanup and the included firing if used and actual piece custody through handoff, retention, reclaim or disposal. Link any eligible previous piece to its earlier class without transferring the earlier teaching or kiln burden to the present class. |
| product_classification_scope | Single nonformal art-instruction service under CPC 92911 in the documented Gardiner museum route. A piece handed to the participant, unfired or fired, is incidental to the instructional service. Count the instructional output by eligible completed participant-session. |
| recursive_input_rule | Use observed physical supplies, studio or kiln operation and treatment. Keep purchased external pottery, subcontracted kiln or waste services from overlapping their already covered materials, energy, carriage and assets. Exclude independently marketed services at the same location. |
| upstream_dataset_requirement | Match clay supply and glaze formulation category, wet or dry units, energy source and actual studio and kiln site, waste classification and actual custody. Use only verified technology profiles for direct releases and treatment. |
| disclosure | Disclose instruction mode and times, participant counting and work outcomes, actual materials and kiln stages, whole batch energy attribution and unfired handoffs, fired pickups, retained or reclaimed pieces and actual disposal, shared activities and limits. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_instruction` | Preparation and actual class delivery | Include actual setup, instruction and cleanup for the eligible session. Match the class edition to provider eligibility. For the cited edition verify each learner is at least 14 and that any learner under 18 was accompanied by an adult with a ticket. Keep instructor, participant and accompaniment roles distinct. Count an accompanying adult only when their own eligible complete instruction is verified. | `gardiner-single-class`, `gardiner-annual-2024`, `gardiner-studio-policies` |
| `bound_previous_piece` | Prior and current work and follow-up sessions | Identify the original studio piece and physical state before any current work. For prior-piece glazing, verify the first class and the actual follow-up glazing dates, the governing museum policy edition and continuous museum custody after the first firing and before glazing. For the cited edition verify that the follow-up was booked and glazing occurred within two months of the first class. Link the eligible piece as a custody and stock transfer with prior body and firing burdens identified. Include only the current measured glazing or hand-building and any actual current entitled firing. An independently booked return to glaze remains a separate class. Do not invent a second firing stage inside one class based on a process description. | `gardiner-single-class`, `gardiner-studio-policies` |
| `bound_actual_firing` | Eligibility, firing, stock and collection | Trace one included firing of one eligible piece per delivered participant-session only when actually carried out under the documented course offer. Separately maintain counts and resource records for unaccepted, not submitted, awaiting, fired, failed, not collected or resolved pieces. Additional paid or separately supplied firing and independent re-firing use different service records. Assign otherwise documented physical service failure and its rework to the original obligation only when directly attributable and once without a second output count. Actual pickup resolves custody but cannot substitute for instruction. | `gardiner-single-class`, `gardiner-studio-policies` |
| `bound_material_fates` | Clay reclaim, workshop waste and incidental pieces | Follow actual studio custody from stock or class work to retention, internal reclaim, participant handoff or documented disposal. The policy allows an unfired take-home piece. Record its actual transfer as an incidental teaching object in its as-handed material state, separately from fired pickup, reclaimed clay and discarded material. Assign kiln burdens only to documented actual firing. A handoff contributes to the physical balance and adds no teaching unit or substitution credit. | `gardiner-single-class`, `gardiner-studio-policies`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `clay_instruction` | Instructor-led hand-building or glazing delivery | required |  | Track the taught session, actual learners, work mode and distinct reference output. | 1 item |
| `studio_materials` | Clay, glaze, provided studio processing and cleanup | required |  | Trace actual stock issued, existing items handled and materials or wash residues. | Per reference flow |
| `included_kiln_cycle` | Included firing and handling of eligible pieces | conditional | Verify that the entitled firing actually took place and trace the named piece to the physical cycle. | Collect whole cycle load and actual incremental work, including distinct failed events and included rework. | Per reference flow |
| `piece_and_waste_fates` | Tracked educational pieces, return and disposal | conditional | Record the documented physical fate of pieces or waste after class or actual firing, including applicable unfired or fired handoff, retention, reclaim or disposal. | Maintain distinct custody fates and compatible material balances across reporting periods and services. | Per reference flow |
| `studio_shared_services` | Studio and kiln room common utilities | required |  | Allocate separate studio and plant services against reconciled site meters and actual users. | Per reference flow |
| `studio_asset_life` | Long-lived studio and kiln assets | conditional | Use the documented relevant asset in the declared capital boundary. | Track full-life fabrication, refurbishment, use and removal across all beneficiaries. | Per reference flow |

### Process: Instructor-led hand-building or glazing delivery (`clay_instruction`)

#### Outputs

##### Product flows

###### Complete delivered Gardiner Museum Hand Building or Glazing Single Class (`delivered_handbuilding_glazing_class`)

Count one distinct qualifying participant-session with complete actual instruction. Firing, a piece made or sold, and a ticket do not supply another educational unit.

- Selected flow: Complete delivered Gardiner Museum Hand Building or Glazing Single Class
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `collect_class`
- Sources: `unsd-cpc-92911`, `gardiner-single-class`, `gardiner-annual-2024`

### Process: Clay, glaze, provided studio processing and cleanup (`studio_materials`)

#### Inputs

##### Product flows

###### Earthenware clay body as supplied to hand-building (`earthenware_clay_as_supplied`)

Measure actual as-received clay grade, mass and moisture or supported dry solids fraction. Count net new stock and separate confirmed reused and returned material. A maximum allowed amount is not an issue quantity.

- Selected flow: Earthenware clay body as supplied to hand-building
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_studio_stock`
- Sources: `gardiner-single-class`, `gardiner-studio-policies`
- Range: Gardiner Single Class clay allowance check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 2.5
  - Unit: kg
  - Basis: as-supplied new clay issued to one participant during one Single Class governed by the cited 2.5 kg use allowance. Zero is possible where instruction uses a prior piece or reclaimed clay. Weigh actual issue and separate returns and reclaimed clay.
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: External source (`external_source`)
  - Sources: `gardiner-studio-policies`

###### Commercial brushing glaze supplied for eligible studio instruction (`commercial_brushing_glaze`)

Record the actual identified as-supplied glaze grade and quantity from a labelled product and measured issue. Record the formulation identity and relevant dry solids without assuming a recipe. Reconcile returned and discarded amounts.

- Selected flow: Commercial brushing glaze supplied for eligible studio instruction
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_studio_stock`
- Sources: `gardiner-single-class`, `gardiner-studio-policies`

###### Potable tap water for ceramics studio work and cleaning (`class_studio_process_water`)

Use recorded extra work and cleanup water attributable to the declared service, and distinguish direct tap water from reused water and any offsite treated liquid. Reconcile the recorded scope against parent meter and actual outlet.

- Selected flow: Potable tap water for ceramics studio work and cleaning
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_studio_stock`
- Sources: `gardiner-studio-policies`, `eu-pef-2021`
- Range: Matched ceramics studio water supply check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m3/m3
  - Basis: actual class-attributed potable workshop or cleaning water divided by positive independently metered fresh potable water in the same workshop supply branches and prep-through-cleanup interval. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Included firing and handling of eligible pieces (`included_kiln_cycle`)

#### Inputs

##### Product flows

###### Grid electricity for actual recorded electric kiln firing (`kiln_grid_electricity_for_included_cycles`)

Activate only if an electric kiln is actually used. Measure the whole relevant run and non-overlapping auxiliaries and allocate the verified included piece share. Exclude combined operations already modelled in a supplier service. Identify other supply and energy carriers separately if actually used.

- Selected flow: Grid electricity for actual recorded electric kiln firing
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_firing`
- Sources: `gardiner-single-class`, `gardiner-studio-policies`, `eu-pef-2021`
- Range: Full kiln cycle attribution check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: part of the independently metered grid electricity allocated to verified pieces from the eligible class for the recorded kiln charge divided by total actual grid electricity of that same full kiln cycle including warm-up, measured soak and covered idle for all pieces and origins. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Tracked educational pieces, return and disposal (`piece_and_waste_fates`)

#### Outputs

##### Product flows

###### Fired earthenware teaching piece handed to the participant (`incidental_fired_teaching_piece`)

Track a verified physical pickup as incidental custody closure. Keep actual piece issue separate from firing, held work and independent product delivery. Apply no product substitution or extra instruction count.

- Selected flow: Fired earthenware teaching piece handed to the participant
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fates`
- Sources: `gardiner-single-class`, `gardiner-studio-policies`

###### Unfired earthenware teaching piece handed to the participant (`incidental_unfired_teaching_piece`)

Use the actual studio-to-participant transfer to record one incidental physical flow. Measure the handoff mass at its observed moisture state and retain a matching dry-solids fraction if used for a dry balance. Attribute the piece to its course and material balance with no kiln burden, additional instruction unit or substitution credit.

- Selected flow: Unfired earthenware teaching piece handed to the participant
- Flow property / unit: Mass / kg
- Amount rule: As-handed mass at recorded moisture state per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fates`
- Sources: `gardiner-studio-policies`

##### Waste flows

###### Separated unreclaimed wet earthenware clay discarded after class (`discarded_unfired_clay_body`)

Use only documented waste after separately accounting for clay returned to stock and reclaimed clay. Record wet mass, dry-solids evidence when used, any contamination and the actual receiving route.

- Selected flow: Separated unreclaimed wet earthenware clay discarded after class
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fates`
- Sources: `gardiner-studio-policies`, `eu-pef-2021`
- Range: Unfired clay dry-solids conservation check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: dry solids in verified discarded unfired clay before adding other workshop waste divided by dry solids in the complete matching as-supplied and reclaimed clay stocks available to that class batch, including verified carry-ins. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Separated discarded fired earthenware from studio activity (`discarded_fired_earthenware`)

Measure discarded pieces and fragments in their actual fired or glazed fired state, link failures and unclaimed work to documented treatment, and keep held and available-to-collect objects out of disposed quantity.

- Selected flow: Separated discarded fired earthenware from studio activity
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fates`
- Sources: `gardiner-single-class`, `gardiner-studio-policies`

###### Separated liquid brushing glaze waste from studio instruction (`segregated_waste_glaze`)

Record actual separately collected residue, physical form, identified contamination and authorized recipient. Solids, settled residues and treatment-bound liquids are distinct exchanges where documented. Reused or returned glaze is not discarded.

- Selected flow: Separated liquid brushing glaze waste from studio instruction
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fates`
- Sources: `gardiner-single-class`, `gardiner-studio-policies`, `eu-pef-2021`
- Range: Segregated glaze-solids stock check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: dry solids in documented separately collected glaze waste from the actual session divided by matching documented dry glaze solids available from opening stock, actual issue and additions for that session. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Ceramics studio washwater delivered to a verified sewer route (`sewered_studio_washwater`)

Measure or reconcile only documented washwater entering this receiving system. Separately record captured sludge, offsite treatment and reused washwater. Do not infer sewer disposal from an installed sink.

- Selected flow: Ceramics studio washwater delivered to a verified sewer route
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fates`
- Sources: `gardiner-studio-policies`, `eu-pef-2021`

### Process: Studio and kiln room common utilities (`studio_shared_services`)

#### Inputs

##### Product flows

###### Grid electricity for the Gardiner ceramics studio (`grid_electricity_for_clay_studio`)

Use documented studio meter scope. Separate actual lighting, applicable ventilation and room operating states in allocation. Subtract measured kiln or auxiliary electrical allowances already separately assigned.

- Selected flow: Grid electricity for the Gardiner ceramics studio
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `gardiner-single-class`, `gardiner-studio-policies`, `eu-pef-2021`
- Range: Studio operation residual after kiln metering
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: shared load attributable to the eligible clay studio session excluding separately recorded kiln electricity divided by matched independently metered studio grid pool minus the disjoint meter or supplier kWh for separately modelled included cycles and unrelated facilities. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Long-lived studio and kiln assets (`studio_asset_life`)

#### Inputs

##### Product flows

###### Ceramics studio kiln assigned over documented actual use (`verified_studio_kiln`)

Confirm actual installed type, capacity, life, refurbishments and end treatment. Allocate manufacture and relevant capital phases over complete historic and supported future uses. Remove stages already in purchased kiln service or estate profiles.

- Selected flow: Ceramics studio kiln assigned over documented actual use
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `gardiner-studio-policies`, `eu-pef-2021`

### Applying the inventory

Activate each discrete exchange from actual classroom, kiln, studio and custody records. Use the unfired handoff flow when the participant actually receives an unfired piece and the fired pickup flow for a separately verified fired state. Use the waste flow for actual discard. Reclaim returned clay in the internal stock balance. Add other material supplies, energy, water, wastes or releases by verified state, basis and fate. Keep missing quantities distinct from evidenced zero and avoid converting allowances or caps into actual use.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_session_and_stock` | Instructor, participant and studio inputs | Directly attribute logged preparation, materials, cleanup and complete or partial classroom work by actual session and role. Assign weighed or measured batches by their actual use or matched physical driver across attendees and class modes. Distinguish withdrawn, incomplete and other programmes without crediting their work as a full delivered session. Use actual equipment or area-time and staff input only where they physically drive measured loads. Include attributable nonproductive activity caused by the declared sessions. | `gardiner-single-class`, `gardiner-studio-policies`, `eu-pef-2021` |
| `allocate_kiln_cycle` | Mixed kiln loads, stages and standby | Reconcile total whole-cycle measured energy and distinct ancillary or standby demand at the actual kiln. Tag each charge by class edition, included entitlement and physical stage. Subdivide physically observable dedicated firing where possible. For a genuinely shared homogeneous charge choose the actual heat-load basis or usable occupied shelf volume or area-time matched to batch constraint and operating conditions. Include all pieces, including extra paid, independent, other classes and verified commercial uses, and disclose how shared support or unused capacity is accounted for. Item count or advertised limit alone does not allocate unlike pieces. For all materially separate kiln configurations, carry separate stage and meter records. | `gardiner-single-class`, `gardiner-studio-policies`, `eu-pef-2021` |
| `track_component_reuse` | Unfired stock, fired works and independently supplied goods | Track clean clay reclaim as internal stock and actual unfired participant handoff as an outgoing physical custody transfer. Exclude unfired handoff from kiln allocation and use no substitution credit for incidental pieces. If a prior eligible fired piece is used in an independently booked glazing workshop, transfer its documented state and custody and assign its prior kiln and material burdens to the earlier service. Verify independently marketed items and separately billed firing on their own service records and subdivide or physically allocate shared burdens before normalizing. | `gardiner-single-class`, `gardiner-studio-policies`, `eu-pef-2021` |
| `allocate_studio_meter_tree` | Shared rooms, water and common loads | Deduct all independently attributed child loads from physically matched main meters before sharing. Use actual served area-time and present operation for shared heat, ventilation and lighting, and observed water end use or matched attendance only if causal. Include other studio groups, nonclass kiln operation, prep, museum or operator background consumption, in-site recovery and standby. Disclose the method of assigning supported common idle and the residual boundary. Keep direct water, captured liquids and verified wastewater outlets separate. | `gardiner-studio-policies`, `eu-pef-2021` |
| `allocate_actual_asset_life` | Verified kiln and studio asset allocation | Screen equipment and structures for relevance under the declared method. Assign each included asset's non-overlapping manufacture, refurbishment, repair, replacement or end-of-life stage against the full matched useful life and all user roles, including other courses, contracted work, repairs, downtime and future use or custody change. Use verified cycle-equivalent duty for kilns, documented device time for shared tools or served area-time for facilities as causally appropriate. A temporary course period or an accounting depreciation schedule does not establish lifetime. Exclude capital phases already in a purchased profile. | `gardiner-studio-policies`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_class` | `clay_instruction` | Complete delivered instruction and service states | Scheduled class, instructor, actual participation and entitlement record | Session identifier, provider and instructor, actual mode and studio, start and end, pseudonymized participant, eligibility by age and where required actual ticketed adult accompaniment, actual delivery and role, approved adjustments, cancellation or partial participation, and linked entitlement or refusal | Verify governing class edition and eligibility from restricted records. Under the cited edition record eligibility at age 14 or older and evidence of a ticketed accompanying adult for each participant under 18. A companion contributes to D only for their own eligible complete instruction. Match actual instruction, setup and cleanup to the participant and session and collect firing entitlement separately. | item and min | Per actual session, participant and disposition close | Actual taught interval, associated prep and applicable support through closure | Verified Gardiner studio or separately recorded in-scope supplied operation | per reference flow | Actual classroom and guided work records, with pseudonymized age eligibility and applicable ticketed accompaniment evidence |
| `collect_studio_stock` | `studio_materials` | Actual primary clay, glazing, water and reclaim | Batch procurement and inventory, material issue, observations and water segregation records | actual clay and glaze grade, source and wet or solids basis, observed receipt, opening and close, issues and returns, reclaimed and prior piece identity, liquid transfer, direct water use, contamination and retained stock | Use actual issue and scale, label and wet-dry sampling or supplier composition. Link real session work and measured or reconciled water. Separate reused materials, external objects and items or water sent to treatment. | kg, m3 and Item(s) where physically recorded | Each stock issue, cleanup event, reclaim movement and actual period end | Class preparation through cleanup and material recording and handling | Actual Gardiner workstations, studio stores and recorded support site | per reference flow | Source material IDs, internally checked balances, matched meter and route evidence |
| `collect_firing` | `included_kiln_cycle` | Eligible firing, complete kiln charge and energy | Kiln batch and duty log, site meter, piece and entitlement linkage | kiln identifier, batch time and stages, load and geometry or supported thermal basis, piece ID and intact stage, class origin and operator, independent billing, actual energy or fuel and auxiliary or standby, recorded acceptance or failure | Join pieces to actual recorded batches, measure entire cycle load and select physics-matched basis across all service origins. Trace dated return and held stock, provide linked evidence for any rework or abort and separately identify excluded firing. Record independent treatment or meter scope. | kWh and as-measured fuel unit, kg, Item(s) and validated occupancy | By actual kiln load and linked energy or handover period | Placement into charge, actual cycle, standby and affected handling windows | Actually used kiln and external supplier boundary where applicable | per reference flow | Physical charge manifest, accepted supplier data and matched energy or measured fuel quantities |
| `collect_fates` | `piece_and_waste_fates` | Custody, returns and actual waste evacuation | Piece ID register, stocks, dispatch receipt, waste and wastewater treatment manifest | Pseudonymized piece and session links, actual custody date and receiving role, observed unfired or fired state, pieces and as-handed measured kg, moisture basis and measured or documented dry-solids fraction where applicable, associated kiln load if actually fired, for prior-piece glazing, the first-class date, follow-up booking and actual glazing dates, governing policy edition and continuous museum custody, retained or reclaimed stock, affected waste and actual destination | Link each actual unfired handoff to the studio and receiving participant and measure mass in the observed condition at transfer. Use matched moisture or dry-solids evidence for dry-basis balances. Track fired pickup, held or reclaimed stock and verified discard as separate fates. Link firing and processing to the actual event. Resolve a disposition from observed handoff or a documented receiving record. | Item(s), kg and m3 by compatible basis | Every actual receipt, return, piece, treatment decision or close | Applicable studio and kiln activities and verified follow-up or cross-period closure | Use, store, actual recipient and disposal site | per reference flow | Dated piece custody, mass and state record, compatible moisture or dry-solids evidence, verified firing log where applicable and actual disposal evidence |
| `collect_site` | `studio_shared_services` | Shared operation, electrical, heat and water boundaries | Site utility bills, submeters and served space observation | sites and meter IDs, parent and child reading, billed carrier, operating interval and standby, served room or use and other users, known shared support or reference to actual equipment, drainage or separate waste service | Measure end use or reconcile actual operation with parent scopes, allocate shared property consistently and separate supplier or other areas. Verify actual domain of electricity, water and any distinct fuel, storage and treatment service. | kWh, m3 and area-time or other units by actual service | Every meter interval and charge period | Matching actual operating plus attributable prep and idle periods | Actually served studio, kiln and supporting areas with owner or supplier | per reference flow | Verified meter relations, site profile, physical use logs and supplier coverage |
| `collect_assets` | `studio_asset_life` | Material use life and end-of-life physical phases | Actual asset register, components, availability, repair and disposition data | installed kiln type and genealogy, supporting site equipment and materials, duty and cycle by actual use or supported future scenario, owners, repairs and replacements, user and idle shares, procurement terms and final disposition | Verify complete useful life and all actual or forecast user drivers, tie covered physical phases to actual ownership and service and reconcile overlapping electricity and equipment profiles. No assumed disposal because disused. | Item(s), kg, equivalent cycles, equipment-hours or served area-time | Every verified asset change, usage period or inventory close | Complete elapsed and evidenced expected remaining life | Actual studio facilities and retained or contracted kiln assets | per reference flow | Validated equipment and facility identity, all-user basis, maintenance and credible fate |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_delivered_count` | Participant-session completeness and D | Match the governing class edition and eligibility evidence to each pseudonymized participant and session. Under the cited edition verify age 14 or older and a ticketed accompanying adult for each participant under 18. Count each eligible person once for their own complete actual instruction in the session. Record incomplete delivery, accompaniment alone, class changes and piece or firing outcomes separately. | Linked classroom delivery, pseudonymized age eligibility and accompaniment records, mode and cohort dates | Verified distinct completed participant-sessions D in item | `gardiner-single-class`, `gardiner-annual-2024` |
| `balance_ceramic_materials` | Clay solids, glaze and finishing water | Reconcile each opening clay or glaze stock and net incoming supply with closing stock, stage issue, measured returns or reclaim and other documented transfers or losses. Assign unfired participant handoff once as an outbound custody mass at its measured moisture state. For a dry basis, multiply that mass by a matching dry-solids fraction and record water separately. Keep fired pickup, retained stock, reclaim and documented discard distinct. Reclaim remains internal and firing-related changes require the actual firing record. Reconcile observed water intake, reuse and discharge for each route and period. | Measured material stock and issue, actual custody mass and state, matching moisture or dry-solids fraction and documented treatment | Material and water quantities by stage, state and actual receiving route | `gardiner-single-class`, `gardiner-studio-policies` |
| `trace_actual_entitled_firing` | Class, piece and entire kiln charge | For each actual operation reconcile the piece and entitled class to the physical charge and distinct stage. Record each charge energy once by actual meter or suitable verified fuel balance. Allocate each same-scope shared charge's energy using the eligible physical load driver divided by the full driver across included, extra, otherwise supplied and supported common uses. Track eligible attempted or failed physical work, actual closure and standalone paid or additional firing separately. Separate pieces still awaiting kiln or collection without default completion. Never divide by advertised loading or unfulfilled capacity alone. | Verified class entitlement and custody, physical charge membership and state, actual cycle and standby energy and all usage drivers | Attributed energy and observed actual included piece stage and closure | `gardiner-single-class`, `gardiner-studio-policies`, `eu-pef-2021` |
| `reconcile_shared_site_and_life` | Shared physical load and included asset phase | For each same-scope pool deduct known directly assigned physical quantities and allocate any remainder in proportion to the eligible confirmed driver divided by the complete compatible driver. For each materially included kiln or facility stage apply the proportion of eligible actual equivalent use against verified entire service life use including earlier and future stages and all users. Close meter totals, capital asset stages, standby and retained burden without duplication. Compare material sensible alternatives with recorded uncertainty. | Shared actual meter quantities and compatible selected drivers, asset registry, histories, estimated life and other users | Exchanges attributed by phase, lifetime and physical service | `gardiner-studio-policies`, `eu-pef-2021` |
| `normalize_cultural_class` | Complete delivery cohort and D | Sum each compatible physical exchange attributable to the declared set of delivered or attempted sessions including preparation, no-show standby, short participation, cleanup, eligible included firing and settled failure or otherwise supported closure. Reconcile cross-period stock and related actual energy once. No-shows and partial receipt contribute no D. Divide each attributed total by the same verified positive whole D. Report mode mix, fraction of actual entitled use, unclosed piece or stock and remaining physically material partial scope before comparisons. | Reconciled actual inventory and verified D, including shared and single service scope | Physical quantity per delivered complete participant-session | `gardiner-single-class`, `gardiner-annual-2024`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `link_actual_session` | Instruction and participant-session | Check study route and edition and keep scheduled, active, partially delivered, complete delivery and non-delivery separate. Mask learner identity and keep participant count distinct from entitled object state and definition. | Anonymized attendance ledger, course edition and supervision evidence |
| `verify_actual_ceramic_materials` | Physical stocks, charge and disposition | Require original clay and glaze form, wet versus dry basis, observed kiln use and custody. Distinguish true measured zero, no activity and unknown. Reject disposal or release deemed true merely from documented policies or a studio layout. | Matched issue materials, loads and actual treatment vouchers |
| `same_scope_users` | Shared operation, price independence and lifetime | Verify measured and estimated site and kiln resource pools. Cover other users and mode differences, actual entitlement and unresolved third-party outputs. Document sensitivity for significant allocation alternatives and actual asset life. Price is not a physical load driver. | Meter tree, all-user roles and documented full life |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `check_nonformal_class_scope` | Named class and exclusions | Require actual instructed Gardiner Hand Building or Glazing Single Class delivery and its observed mode. Reject formal academic or vocational qualifications, audience or museum admission, unrelated studio rental or wheel-only or multi-session classes as replacement services. Keep stand-alone firing and sold pottery outside the educational output. | `unsd-cpc-92911`, `gardiner-single-class`, `gardiner-studio-policies` |
| `reject_invalid_participant_count` | D and complete learning delivery | Verify course-edition eligibility and complete direct instruction for each counted participant. For the cited edition require age 14 or older and a ticketed adult accompanying each participant under 18. Count an accompanying adult only for their own verified eligible complete instruction. Reject missing, nonpositive, fractional or nonfinite D and unresolved duplicate people. Match any included firing to its course and piece, including unclosed cases in the disclosure. | `gardiner-annual-2024`, `gardiner-single-class`, `gardiner-studio-policies` |
| `reject_kiln_stock_errors` | Material closure, secondary firing and site shares | Require distinct actual custody records for unfired handoff and fired pickup, stock retention or reclaim and documented disposal. Check the as-handed mass and moisture basis and matching dry-solids evidence when a dry balance is used. Check that an unfired handoff carries no kiln burden, additional instructional unit or substitution credit. For prior-piece glazing, verify dated records of the original class, follow-up booking and glazing, and custody against the governing policy. Exclude pieces that left the museum or fail the applicable time limit from the eligible glazing route. Keep participant-sessions separate from piece counts. Reject duplicate stock, unsupported destinations, incompatible physical bases, invalid shares or divisors and overlapping kiln or supplier stages. Report incomplete coverage where material custody or kiln records remain unresolved. | `gardiner-single-class`, `gardiner-studio-policies`, `eu-pef-2021` |
| `check_comparable_activity` | Comparable delivery and mode and firing share | Compare only demonstrated equivalent learning time, instructor-led participation, workshop mode and actual eligible firing share, technology and total coverage. State whether additional visits, material stock, cleanup and disposal, takeover of prior pieces or facility allocation differ. An environmental result does not quantify artistic achievement. | `unsd-cpc-92911`, `gardiner-single-class`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use as a secondary environmental inventory per completed participant-session in a study of the named course or a compatible delivery of the same service. |
| allowed_use | Match the documented course edition, actual studio and instruction mode, prior-piece glazing eligibility where applicable, actual firing share and custody outcome before reuse. |
| excluded_use | Pottery production or market assessment, museum access, class booking or certificate outcomes and unrelated kiln operation |
| required_metadata | Provider, course and policy edition, site and dates, actual mode and D, first-class and follow-up dates and continuous custody where a prior piece is glazed, actual firing entitlement and use, material and kiln activities, actual disposition, allocation and full-life scope. |
| required_quality_disclosure | Data and mode coverage, actual firings and unclosed stock, measured or estimated quantities, other users, lifetime or allocation sensitivity and uncertainty |
| update_trigger | Class offer, firing entitlement, storage or collection, kiln technology and load, room schedule, material stock and routes, treatment or source evidence change |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-92911` | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), June 2025, PDF pp. 504–505 | Art instruction and exclusion for professional qualification-oriented formal instruction |
| `gardiner-annual-2024` | official_guidance | [Gardiner Museum, 2024 Annual Report](https://www.gardinermuseum.on.ca/wp-content/uploads/2024-Annual-Report-FINAL.pdf), PDF p. 23, Adult Clay Classes and Drop-In Classes | Operation of broader two-hour class family with only aggregate participation |
| `gardiner-single-class` | official_guidance | [Gardiner Museum, Single Class: Hand Building & Glazing](https://www.gardinermuseum.on.ca/single-class-hand-building-glazing/), Class description, age and accompaniment, included firing, glazing and pickup | Named two-hour instructor-led class, published 14+ minimum and ticketed adult accompaniment under age 18, allowed learning modes, one included firing entitlement, extra work, and the two-month follow-up booking and retained-piece conditions |
| `gardiner-studio-policies` | official_guidance | [Gardiner Museum, Museum Policies](https://www.gardinermuseum.on.ca/the-museum/policies/), Clay Studio Policies and Additional Policies for Single Classes | Studio setup and cleanup, the two-month glazing deadline and continuous custody for prior pieces, piece labelling, reclaim and the unfired take-home option. The cited Single Class policy limits clay use to 2.5 kg per participant per class. |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation (EU) 2021/2279, PEF Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), §§4.4.4 and 4.5, PDF pp. 59 and 87 | Generic conditional relevance of capital and physical allocation methodology |
