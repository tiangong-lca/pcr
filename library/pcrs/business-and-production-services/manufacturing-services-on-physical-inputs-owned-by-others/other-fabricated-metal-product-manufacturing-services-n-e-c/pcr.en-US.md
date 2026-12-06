---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-fabricated-metal-product-manufacturing-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Workshop manufacture of flat mild-steel sign plates from customer-owned sheet

## 1. Scope and Applicability

This PCR covers the separately paid first manufacture of one new, flat, uncoated mild-steel office or shop name or logo sign plate at a fixed workshop. The plate is a complete, non-electrical, non-illuminated identification article made from an identified sheet the customer already owns. The same customer must retain legal title to the principal sheet and its resulting plate throughout. The order must show a distinct charge for workshop manufacture and an initial acceptance and handback of the complete steel plate against the approved order revision. Custody may pass through the workshop without changing ownership.

Distinguish complete article manufacture from stand-alone cutting or machining delivered as blanks or unfinished components, independently contracted coating or treatment, and engraving, refinishing, or repair of an existing sign. Exclude applied paints and coatings, plating, wet finishing, multiple-piece assemblies, structural supports, electrical or illuminated displays, regulatory road and traffic signs, military articles, site mounting, design-only or advertising services, and sale of shop-owned finished goods. A cut plate can qualify when the accepted bare plate is the complete ordered sign and requires no further manufacture. An intermediate cut part, sample, or first-off inspection alone cannot qualify.

The UNSD CPC Version 3.0 Division 88 explanatory note distinguishes fee-based work on physical inputs owned by others from own-account goods production. This method covers a narrower subset of service subclass 88739, as supported by the inclusion of non-electrical signs in ISIC Rev. 4 class 2599 and base-metal sign plates in the CPC 3.0 goods subclass 42999. The goods identity describes the article crossing the gate and remains separate from the service classification. Stroud’s describes a completed mild-steel business sign, quotes, workshop pickup, and a customer-stock option. Platinum Signs distinguishes bare cut components from finished workshop articles and describes first-off checks and approved customer stock. Laser Alliance corroborates the customer-stock, custom-logo and collection options. These public examples establish a plausible service boundary. Establish actual fee, continuing legal title, completion and first handback from the order records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-fabricated-metal-product-manufacturing-services-n-e-c |
| classification_refs | CPC 3.0 other fabricated metal product manufacturing services n.e.c., narrower eligible service |
| covered_products | Paid first manufacture and workshop handback of one new uncoated, single-piece flat mild-steel office or shop name or logo plate from traceable customer-owned sheet |
| excluded_products | Unfinished cut parts, independently contracted surface treatment, repairs or marking of existing signs, coated or assembled signs, structural mounts, powered or lit signs, road or traffic signs, military articles, design, advertising, on-site installation, and finished-goods sales |
| representative_product | Separately commissioned flat, non-illuminated mild-steel name or logo plate for an ordinary office or shop |
| production_route | Receipt of identified uncoated mild-steel sheet, attributable workshop fabrication and any same-order dry edge finishing, documented conformance, and first accepted handback |
| market_state | One factory-gate service completion, with the accepted new sign handed back to the owner or the owner’s authorized recipient under uninterrupted owner title |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | A paid workshop manufacture service that delivers a complete flat mild-steel sign plate back to its owner |
| How much | One complete, accepted sign plate returned under one qualifying single-article job |
| How well | Approved order revision against which the workshop records conformity of the intended name or logo, dimensions including thickness, and agreed bare-surface and edge condition |
| How long or cycle | From accepted custody of the identified sheet through fabrication, corrections and first accepted workshop handback, including attributable closure of site residual records |
| reference_flow_link | `accepted_sign_fabrication_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Paid workshop manufacturing service for one accepted customer-owned mild-steel sign plate |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | separate manufacturing fee; documented continuous title in sheet and result; named workshop and handback gate; job ID with cohort dates and cut-off; sheet lot with grade and thickness in bare condition; approved order revision with dimensions and name or logo conformance; completion and first acceptance record; authorized recipient and handback record; linked rework and custody records with actual residual dispositions |

The service output and its associated plate are separately identified. The plate’s traceable net mass serves the steel custody balance and may support a compatible downstream goods model. Neither sheet mass, finished plate mass, the invoice price, nor inspection event count is the service denominator.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_first_handback` | service output | Number of items | Item(s) | Set the service quantity from the distinct completed, accepted plate and signed first workshop handback on the qualifying job. A previously failed inspection followed by accepted correction counts once. Samples, partial plates, duplicate records and rejected or held articles contribute zero to the count. |
| `measure_net_steel` | steel custody | Mass | kg | Record each steel mass on the same net metal basis using calibrated tared weighing or auditable same-lot weighing records. Weigh the accepted plate separately from shipping packaging, masking and fixtures. Record opening, closing, issued and returned steel by lot. Keep captured residue gross mixture and its evidenced steel contribution distinct. |
| `reconcile_meter_units` | supplied electricity | Energy | kWh, MJ | Match original kWh records and the meter hierarchy to the same order and covered intervals. Multiply kWh by 3.6 for MJ when the inventory requires it, retain raw readings, and count overlapping meter coverage only once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified uncoated mild-steel sheet that the customer already owns, received and accepted into custody against the signed workshop order |
| starting_condition_role | Physical owner-property input after upstream sheet manufacture and off-site inbound freight |
| product_classification_scope | Paid first manufacture of a complete non-electrical flat mild-steel office or shop name or logo plate under continuous customer title through first accepted workshop handback |
| recursive_input_rule | In-job intermediate work, repeat inspections, authorized pre-handback correction and internal reissuance remain internal activities. Record physical returns across the gate as owner-property transfers with their actual state. Exclude pre-existing finished signs from intake. |
| upstream_dataset_requirement | Link actual workshop-supplied inputs and utility burdens once and link the substantiated residual treatment as required by the study. A matching customer goods study adds the appropriate upstream sheet and off-site logistics once and pairs the physical handback with this service. |
| disclosure | Declare workshop, covered activities and periods, stock cut-off, material and title evidence, approved order revision, outcome and handback, treatment responsibility, exclusions, unresolved quantities and uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_order_and_title` | order, intake and gate | Match the separate charge, sheet lot and initial complete article approval and handback to one job. Require affirmative evidence that the same customer owns the principal sheet and resulting article throughout. Buying a drawing, supplying only a logo, or receiving a quote does not establish title in physical steel. | `unsd-cpc3-metal-service-notes`; `unsd-isic4-metal-articles`; `stroud-metal-signs`; `platinum-workshop-finishing`; `laser-alliance-material-orders` |
| `boundary_workshop_stages` | attributable site activity | Cover receiving, sorting and short staging, internal movement, setup, fabrication, qualifying dry edge completion as needed under the same fee, inspection, same-job pre-gate corrections, handback packing if used, and attributable workshop utilities and on-site residual handling. The gate is the first approved completed release and physical transfer to the same owner or its authorized recipient. Link later residual receipts as fate evidence. | `stroud-metal-signs`; `platinum-workshop-finishing`; `ghg-product-standard` |
| `boundary_separate_activities` | resources, prior and later activities | Exclude sheet production, freight beyond the workshop gate, design-only work, independently contracted treatment, mounting, sign use and sign end of life from the standalone service. Include applicable upstream workshop-supplied resource burdens once under the study convention. State how infrastructure and any other exclusions were handled and flag material coverage gaps. | `unsd-cpc3-metal-service-notes`; `unsd-cpc3-metal-sign-goods`; `ghg-product-standard` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `sign_workshop` | Sign plate workshop manufacture and first handback | required | Every qualifying single-article job | Consolidated gate-to-gate process covering intake, production and correction, inspection, physical custody, and disposition | 1 Item(s) service reference flow |

Use three linked site ledgers for custody at intake, activity during fabrication, and first acceptance and handback. All rows use the same closed job. If receiving, machine, extraction, or inspection records cover more work, separate the other jobs physically and account for shared support under Section 7. Add a distinct compatible atomic exchange for any other material, energy source, packaging item, waste or elementary flow actually evidenced in scope, and describe the coverage limitation while its identity or quantity remains unresolved.

### Process: Sign plate workshop manufacture and first handback (`sign_workshop`)

#### Inputs

##### Product flows

###### Owner-supplied mild-steel sheet (`consigned_mild_steel_sheet`)

Weigh and record uncoated low-carbon steel received into the job’s custody by lot. The native sheet identity denotes the physical steel, without supplying a grade, quantity, site background or title assumption.

- Selected flow: Steel sheet `13082a6a-e820-45ec-89f5-3c2c3650495b`
- Flow property / unit: Mass / kg
- Amount rule: Tared net sheet accepted into custody for this job
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steel_custody`
- Sources: `unsd-cpc3-metal-service-notes`

###### Purchased grid electricity (`purchased_grid_electricity`)

Include nonoverlapping metered and physically attributed grid electricity for covered workshop activity, including local extraction and eligible rework. Keep purchase region, time and actual supply evidence for provider matching.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable site electricity converted from original metered kWh as required
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Purchased gaseous nitrogen (`purchased_nitrogen_gas`)

If the order record shows nitrogen gas consumption, account for the supplied gas separately. Establish actual quantity from order-specific measurements or auditable physically allocated supply use.

- Selected flow: Purchased nitrogen gas
- Flow property / unit: Mass / kg
- Amount rule: Documented net gaseous nitrogen attributable to the job, if used
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Purchased gaseous oxygen (`purchased_oxygen_gas`)

If the order record shows oxygen gas consumption, account for that supply separately from purchased nitrogen and from any elementary exchange.

- Selected flow: Purchased oxygen gas
- Flow property / unit: Mass / kg
- Amount rule: Documented net gaseous oxygen attributable to the job, if used
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Abrasive belt for dry edge finishing (`dry_edge_abrasive_belt`)

Record this input only if actually consumed by edge work covered under the same order. Base the attributable consumption of a belt shared among jobs on substantiated use and reconcile the remaining share.

- Selected flow: Abrasive belt for dry edge finishing
- Flow property / unit: Mass / kg
- Amount rule: Documented mass of abrasive belt attributable to the job, if used
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Corrugated box used at handback (`corrugated_box_for_handoff`)

Count actual workshop-supplied corrugated boxes if used, retaining measured net packaging mass and excluding it from the sign’s net steel weight. Identify additional packaging components separately.

- Selected flow: Corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Measured net mass of attributable corrugated boxes, if used
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

#### Outputs

##### Product flows

###### Completed accepted sign manufacture service (`accepted_sign_fabrication_service`)

One completed qualifying paid service at first approval and physical handback of the complete job-matched plate. The separate plate custody entry documents the item handed back.

- Selected flow: Paid workshop manufacturing service for one accepted customer-owned mild-steel sign plate
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: PCR specific (`generic`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-metal-service-notes`

###### Accepted sign handed back in custody (`accepted_sign_custody_return`)

Record the tared net mass of the complete accepted plate handed back under retained owner title, with one linked physical item in the release ledger. The transfer is recorded without a separate sale or duplicated upstream steel burden.

- Selected flow: Accepted bare mild-steel office or shop sign plate
- Flow property / unit: Mass / kg
- Amount rule: Measured net steel mass of the accepted unpackaged plate
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-metal-sign-goods`

###### Unused conforming sheet returned to owner (`unused_mild_steel_sheet_return`)

Account for usable surplus sheet actually returned to the owner as a physical custody transfer. Keep intact or reusable sheet in a disjoint ledger state from waste scrap. The native sheet identity denotes physical stock and adds no new supply burden.

- Selected flow: Steel sheet `13082a6a-e820-45ec-89f5-3c2c3650495b`
- Flow property / unit: Mass / kg
- Amount rule: Tared net steel mass of evidenced usable stock returned, if present
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steel_custody`
- Sources: `unsd-cpc3-metal-service-notes`

###### Rejected sign plate returned as owner property (`rejected_sign_owner_return`)

When a nonconforming sign plate is returned under owner direction, record the net mass and actual custody acceptance separately. Do not count it as a completed service or also book it as disposed scrap.

- Selected flow: Nonconforming uncoated mild-steel sign plate returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Verified net steel mass of rejected plate actually returned, if present
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-metal-service-notes`

##### Waste flows

###### Segregated prompt mild-steel scrap (`new_steel_scrap_to_treatment`)

Measure prompt uncoated mild-steel scrap segregated for transfer to treatment, including discarded candidate plates only when directed to that same waste stream. Prove the actual recipient and destination and avoid duplicate owner-return, finer residue, or product entries.

- Selected flow: New steel scrap `5167d5e7-226b-412d-9262-1705043ebedf`
- Flow property / unit: Mass / kg
- Amount rule: Net mass of prompt waste steel transferred to evidenced treatment
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_offcut_waste`
- Sources: `ghg-product-standard`

###### Captured dry fabrication particulate waste (`captured_steel_workshop_dust`)

When captured dry particulate is segregated, use tared measurements and identify its collection source and actual receiver. Treat the collected waste as under custody; apply only independently evidenced original-sheet contribution in the steel balance.

- Selected flow: Captured dry particulate from uncoated mild-steel fabrication
- Flow property / unit: Mass / kg
- Amount rule: Net collected dry waste mass attributable to the job, when present
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Spent dry edge finishing belt (`spent_abrasive_belt_to_treatment`)

When a spent belt is actually discarded, document the attributable waste quantity, reported handling and confirmed receiver. Avoid adding material shed into a separately measured dust stream a second time.

- Selected flow: Spent abrasive belt from dry edge finishing
- Flow property / unit: Mass / kg
- Amount rule: Net spent belt waste mass attributable to the job, if present
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

##### Elementary flows

###### Evidenced direct particulate release to outdoor air (`unsized_air_particulate_release`)

Use this flow only for supported particulate mass crossing directly to outdoor air when particle size and air subcompartment are unspecified in the selected inventory representation. Use an appropriate verified separate flow if the measured subtype is known. Do not report overlapping totals and subtypes, extrapolate from captured waste, or set an unknown release to zero.

- Selected flow: Particulate matter, particle size unspecified `0ce3dedb-caca-407b-a856-a90470eb8ec0`
- Flow property / unit: Mass / kg
- Amount rule: Measured or independently supported job-attributable direct release mass
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_air_release`
- Sources: `ghg-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `assign_metered_support` | shared workshop electricity | Assign direct job measurements first. For each distinct remaining metered electricity pool, document a physical driver related to its consumption, such as recorded operating-state time weighted by measured load for the same machine or extraction zone. Partition all covered jobs and other loads and reconcile shares to the measured pool. Document open intervals, incomplete coverage and material unassigned electricity. Avoid using fee, plate mass alone, workshop floor share alone, or equipment rating alone to assign energy. | `ghg-product-standard` |
| `retain_attempts_and_zero_count` | setup, correction and rejected attempts | Keep each attributable trial, rejected cut, same-job recut, edge correction, retest, consumed utility and residual with the qualifying job that caused it. Count a successful handback once. Keep a completely failed job’s burdens and verified disposition as an explicitly separate failed job. For a zero-count job the per-service quantity is undefined, never roll it into an unrelated accepted job. | `platinum-workshop-finishing`; `ghg-product-standard` |
| `assign_residual_and_return_fates` | steel transfers, recovery and treatment | Distinguish service completion, the accepted sign returned in custody, usable sheet returned, nonconforming plate returned to its owner, and separately measured waste. Actual condition, ownership and receiving records determine each fate. An authorized recycler transfer calls for substantiated treatment and an explicit study convention. A positive scrap payment does not prove a separate functional co-product or establish a virgin steel credit. | `unsd-cpc3-metal-service-notes`; `ghg-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use site measurements and original job records. The classification and commercial sources establish product and transaction scope but provide no transferable empirical ranges for sign mass, consumption, scrap, fugitive or captured particulate, or rejects. Preserve measured, physically allocated, assessed but unquantified, demonstrated absent and missing amounts distinctly. The ledgers support evidence collection independently of native exchange identities.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title` | `sign_workshop` | eligibility and retained owner title | effective agreement, fee and custody receipts | order and fee line; owner; stock lot and grade; finished-article title; receiver authorization; site and dates | Match signed title terms for both physical input and resulting article to the receipt and first handback; require the separate fee invoice, payment record or equivalent commercial evidence. | order and events | each job and external custody event | effective order through first handback | receiving point and workshop gate | Match by order, identified owner, stock lot, release and transfer; distinguish custody and title. | signed order, receipt, fee evidence and handback |
| `cp_steel_custody` | `sign_workshop` | issued sheet and usable return | lot movements and tared mass ledger | opening; receipt; issue; return; closing; job and lot; material grade and condition; tare; calibration | Measure order-specific net steel on a calibrated scale or use traceable equivalent weigh records; separate packaging and fixtures, and reconcile identical-lot movements. | kg | each receipt, issue and return; opening and closing counts | accepted sheet intake through the job cut-off | intake, staging and gate | per reference flow | lot records, measured net weights, scale and signed usable-stock transfer when relevant |
| `cp_workshop_energy` | `sign_workshop` | direct and shared electricity | meter records, operation log and pool map | meter ID and parent; interval; readings; overlaps; supply region; elapsed states and measured loads; other loads; driver values; assigned and unassigned quantity | Match process activity, including supporting loads and pre-release work, to nonoverlapping readings. Subdivide direct meter scopes first; substantiate and reconcile each remainder pool. | kWh, with MJ if required | each relevant interval and at job closure | intake and setup to first handback and covered support | identified machines, extraction and inspection area at named workshop | per reference flow | calibration, meter hierarchy, original readings, event log, and pool reconciliation |
| `cp_job_auxiliaries` | `sign_workshop` | separately identified non-steel inputs | issue, consumption and stock records | item identity and composition; supplier line; physical unit; issue; unused return; linked interval and job | Reconcile documented issues, unused returns and opening or closing stocks for each active consumable and package. Use a measured mass basis for gas or a documented conversion with the stated conditions; keep each gas and each packaging item separate. | kg or evidenced physical unit before conversion | each issue or stock cut | setup through handback | workshop cell, stores and collection point | per reference flow | inventory movements, actual supplier record, measuring basis and traceable conversion if used |
| `cp_sign_release` | `sign_workshop` | completed article, acceptance and property handback | matched order, inspection, correction, and transfer records | job and plate IDs; material lot; approved revision; nominal and actual dimensions and thickness; name or logo match; surface and edge criteria; outcome; article net mass; date, recipient and authorization | Join inspection and corrective disposition with first complete approval and signed physical transfer. Weigh the unpackaged accepted plate with a calibrated scale. Preserve all unsuccessful attempts and report eventual accepted count separately. | Item(s) and kg for separate custody | each attempted plate, inspection and transfer | intake through first approved handback | workshop inspection point and named gate | Match the unique item with actual handback, and retain all failed and pending items in the job evidence. | approved order revision, signed inspection and correction evidence, tared scale reading, and signed gate handback |
| `cp_offcut_waste` | `sign_workshop` | segregated prompt mild-steel scrap sent to treatment | weighed dispatch and verified receiving receipt | lot and job; container tare; net steel mass; composition; provisional and actual destination; custody and receiver treatment | Weigh segregated prompt scrap, obtain the accountable custody handoff and verify actual receiving route. Distinguish returned usable sheet and owner-returned rejects. | kg | each segregation and dispatch with receiving confirmation | production through disposal record closure | workshop segregation point, gate and verified receiver | per reference flow | net weight and calibration, dispatch record, and evidence of authorized actual destination |
| `cp_other_residuals` | `sign_workshop` | held or nonconforming property and captured particulate | disposition, tared collection and receiving records | lot and job; state; container tare; net residue; independently supported steel contribution; owner direction; linked control unit; actual fate | Keep held inventory, owner returns and each separately collected material distinct. Reconcile source activity and any mixture contribution to the steel balance only when independently evidenced. Trace receiving records or disclose pending fate. | kg and item count where appropriate | each residue collection, disposition or stock cut | production to job and residual-record closure | workshop control and staging points, gate and verified receiver | per reference flow | weigh records, ownership and disposition, receiver evidence, and mixture assessment |
| `cp_air_release` | `sign_workshop` | direct outdoor particulate release | verified site measurement or documented site-specific estimate | measured definition and particle fraction if available; mass; extraction outlet and control; sampling interval and method; coverage; assigned job share; uncertainty | Use actual outdoor release evidence for comparable operation with control in service. Document monitored and unmonitored outlet and fugitive coverage. Ensure characterized fractions do not overlap a separately reported total; document incomplete coverage. | kg | each supported monitoring or estimate interval | attributable job activity within the verified monitoring basis | actual workshop outlet or investigated fugitive source at boundary | per reference flow | test or reviewed estimation basis, source-to-job matching, coverage and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_qualifying_service` | accepted_sign_fabrication_service and accepted sign handback | Count a unique plate once after matching qualifying title and fee, complete conformance and initial gate transfer. For one closed single-article job the denominator is one when qualified and zero otherwise. | cp_order_title; cp_sign_release | accepted service count and associated physical plate handback | `unsd-cpc3-metal-service-notes`; `platinum-workshop-finishing` |
| `reconcile_steel_custody` | sheet, plate, residues and custody | Opening job-assigned steel plus receipts equals closing steel stock plus accepted plate steel plus usable returns plus reject returns plus segregated scrap plus separately evidenced steel in other fates or losses. Cancel internal movements. Count only the evidenced original-sheet mass contribution to a mixed or oxidized residue, never its gross residue mass or an inferred release. Report the numerical closure difference, uncertainty and unresolved contributions, without forcing a balance with a guessed loss. | cp_steel_custody; cp_sign_release; cp_offcut_waste; cp_other_residuals; cp_air_release | net steel lot reconciliation and unresolved difference in kg | `ghg-product-standard` |
| `calculate_job_electricity` | direct and shared electricity | Sum nonoverlapping direct readings and each separate shared pool multiplied by this job’s measured driver divided by the sum of drivers for every covered load in that pool. Reconcile residual kWh and document uncertainty. Multiply by 3.6 only when expressing kWh as MJ. | cp_workshop_energy | attributable workshop energy per job in kWh or MJ | `ghg-product-standard` |
| `normalize_observed_exchanges` | all attributable variable inventory amounts | Divide each supported job-level quantity by the unique accepted service count for that job and keep its original numerator unit or record the explicit conversion. Include attributable unsuccessful attempts within a qualified job, and stop for zero count or a material mismatch or gap. | cp_sign_release; cp_steel_custody; cp_workshop_energy; cp_job_auxiliaries; cp_offcut_waste; cp_other_residuals; cp_air_release | exchange amounts per accepted service with an evidence and coverage register | `ghg-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_job_joins` | order, cohort, and release | Cover a single fixed workshop, single declared job class and actual single-article order. Identifiers, lot, revision, causal stage and original receiver must join across the source records. Keep the authorization for any designated recipient. | order and fee terms, movement logs, inspection and signed gate record |
| `quality_precision` | quantity and reconciliation | Retain raw readings, tare, calibration, stock cut-offs, allocation inputs and observed coverage. Compare mass closure to documented measurement uncertainty and the study’s materiality limits. Explain any mismatch with independent evidence. | scale and meter history, reconciliation, pool calculations and uncertainty register |
| `quality_missing_and_fate` | residuals, auxiliaries and emissions | Retain identity and evidence status for every applicable exchange. Support demonstrated absence with activity records and distinguish it from missing evidence. Show where a direct release, material loss, receiver fate or important use could not be substantiated. | actual receiving confirmation, measurements, issue records and evidence-gap register |
| `quality_data_access` | review and reuse | Export the approved order and specification identifiers, acceptance criteria and comparable physical descriptors as permitted; keep proprietary artwork and private agreement contents in controlled, auditable source records. | evidence keys and permitted abstracted job records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_fabricated_good_and_service` | applicability and gate | Verify the approved order specifies a complete new flat, bare, non-electrical business sign. Require recognized conformance and first actual handback, distinct service charge and continuing ownership in both sheet and sign. Reject incomplete blanks, independently contracted modifications, shop-owned material substituted for the owner’s principal sheet, and a finished-goods sale. | `unsd-cpc3-metal-service-notes`; `unsd-isic4-metal-articles`; `unsd-cpc3-metal-sign-goods`; `stroud-metal-signs`; `platinum-workshop-finishing` |
| `validate_measurement_and_attempts` | count, mass, and cohort | Verify one counted service and one associated physical plate against unique release and original lot records. Match net kg, lot and cut-off across custody, returns and waste, with no duplicate material or inspection counts. An unresolved material difference or zero accepted count prevents a complete normalized inventory. | `platinum-workshop-finishing`; `ghg-product-standard` |
| `validate_attribution_and_fate` | electricity, waste, and direct releases | Verify meter nesting, period, physical driver, all pooled loads, energy conversion, and nonnegative compatible exchange quantities. Require separate custody and treatment evidence, distinct captured mass and supported outdoor release, and avoid overlapping particulate reporting, unsupported credits or assumptions of zero. | `ghg-product-standard` |
| `validate_scope_of_result` | compatibility and data quality | Report evidence, performed and unperformed checks, findings and completeness. A site result with unresolved material coverage, process-flow identity or unverified support remains review-required for native reuse. This method supplies no generic sign impact, emission factor, commercial grade, installation safety, or product compliance determination. | `unsd-cpc3-metal-service-notes`; `ghg-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | One gate-to-gate workshop service per qualifying complete plate, applied once in a compatible customer-owned steel sign model. |
| allowed_use | Matched title, uncoated mild-steel product category and order, first approved gate handback, workshop and route, measured coverage, and explicit comparability considerations. |
| excluded_use | Generic sheet or sign goods inventory, unrelated or illuminated signs, independently contracted operations, installation, downstream freight, use, end of life or whole-product environmental claims. |
| required_metadata | Item count and separate plate mass, documented fee/title, site and gate, order and stock IDs and dates, grade and plate specification, first acceptance and handback, balances, coverage, actual fates and rule references. |
| required_quality_disclosure | Observed versus allocated, absent or unknown values, uncertainty and site representativeness, rejects and returns, unresolved flow identity, outlet coverage, and permitted reuse. |
| update_trigger | Different principal stock, owner/title or fee model, finishing route, dimensions affecting comparability, workshop, energy supply, acceptance gate, or materially changed treatment or evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-metal-service-notes` | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 481, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Division 88 ownership and fee boundary, the retained service leaf and neighboring subclasses. |
| `unsd-isic4-metal-articles` | official_guidance | UNSD, ISIC Rev. 4 class 2599, https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2599 | Manufacturing inclusion for non-electrical metal signs. |
| `unsd-cpc3-metal-sign-goods` | official_guidance | UNSD, CPC Version 3.0 subclass 42999, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/42999 | Goods classification context for base-metal sign plates, distinct from the paid conversion. |
| `stroud-metal-signs` | literature | Stroud’s Texas Sheet Metal, Custom Metal Signs in Lubbock, https://www.stsmfab.com/metal-signs | Actual mild-steel business sign example, workshop quote, customer material option, and pickup. It gives no ownership and fee pairing for the named example. |
| `platinum-workshop-finishing` | literature | Platinum Signs, Laser Cutting Sydney, https://www.platinumsigns.com.au/laser-cutting | Owner-supplied material option, first-off drawing check, distinction between bare cut components and complete workshop articles, and collection. It gives no contract title or fee evidence for the exact scoped route. |
| `laser-alliance-material-orders` | literature | Laser Alliance, Laser Cutting San Francisco, https://www.laseralliance.com/laser-cutting-san-francisco/ | Independent corroboration of custom signage, customer materials, quotation, and workshop handback options. |
| `ghg-product-standard` | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–10, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General support for boundary, primary data, physically justified attribution, evidence of quality and uncertainty. Supplies no site-specific quantities or factors. |
