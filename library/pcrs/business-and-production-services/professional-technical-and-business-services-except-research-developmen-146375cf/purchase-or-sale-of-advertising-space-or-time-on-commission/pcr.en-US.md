---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.purchase-or-sale-of-advertising-space-or-time-on-commission
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Purchase or sale of advertising space or time, on commission

## 1. Scope and Applicability

This cross-provider category covers commissioned sale/leasing intermediation and media-buying agency work on behalf of advertisers or advertising agencies. It covers every actual advertising space/time medium, rather than a single print, broadcast or digital example. Separate intermediary work from owned-inventory sales, campaign creation and actual media delivery; classify mixed contracts by separately evidenced functions. UN CPC (30 June 2025) pages 429–431 supports this category boundary only. GHG Product Standard (2011) pages 28–31, 36, 42, 62–63 supports general service-unit, disclosure and allocation principles only. Detailed resource/event/ledger rules below are authored candidate policy, without empirical intensity or technology defaults.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.purchase-or-sale-of-advertising-space-or-time-on-commission |
| classification_refs | CPC 3.0 83620 |
| covered_products | Commission sale, leasing or purchase intermediation of advertising space/time; media buying for advertisers or advertising agencies, across brands and providers |
| excluded_products | Own-inventory direct sales in print, TV/radio, Internet or other media (83631/83632/83633/83639); full campaigns 83611; separate direct marketing 83612; audience exposure or sales uplift claims |
| representative_product | One completed, documented agency transaction mandate; illustrative desktop-based execution is not a category limit |
| production_route | Mandate and role check → negotiate/sell/lease/buy on commission → verify actual agency deliverables → settlement and finite contracted follow-up |
| market_state | Delivered professional intermediary service, not media inventory ownership |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Commissioned intermediation of one defined advertising-space/time transaction mandate |
| How much | One completed mandate of the declared homogeneous scope |
| How well | Actual agency deliverables accepted under recorded role, transaction scope and acceptance criterion; no audience-performance equivalence |
| How long or cycle | Declared transaction period and finite contracted follow-up window, with pending duties disclosed |
| reference_flow_link | agency_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed commissioned advertising-space/time transaction mandate |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | commissioned role and principal; ownership/control of advertising inventory; media type and supplier; mandate/transaction scope and deliverables; actual completion evidence and acceptance criterion; geography and delivery period; original cohort ID and completed Q; cancellation/rework responsibility; finite follow-up deadline and pending scope; upstream media procurement environmental ownership and inclusions |

Declare every qualifier in the foreground package; missing qualifiers mean incomplete service definition. Blank service UUID does not become verified through count support.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is 1 Item(s); retain original cohort ID and finite positive completed Q; all resource vectors use that Q once, never commission/spend. |
| m_energy | electricity inputs | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh=3.6 MJ; W*h/1000 yields kWh; record meter/model boundary without duplicate conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Signed commissioned agency mandate with recorded media inventory owner and principal |
| starting_condition_role | upstream contract and inventory state, not an environmental cut-off |
| product_classification_scope | CPC 3.0 83620 |
| recursive_input_rule | A separately supplied agency mandate is a matched upstream input, never recursively recreate its included resources |
| upstream_dataset_requirement | Exact function, completed basis, property/unit, positive S, allocation and inclusions; unresolved links remain unavailable |
| disclosure | Client media responsibility; owned-inventory separation; included office/assets; failed/idle allocation; gaps and pending duties |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_role | all processes | Determine seller/buyer/lessor agent role from mandate, inventory risk, control and supplier contracts. Use all media/function strata: print; television/radio; Internet; outdoor/vehicle/building; offline electronic; product placement; naming rights, where the transaction actually concerns advertising space/time. Provider brand does not limit scope. Classifier source supports identity only. | un-cpc-2025 |
| b_delivery | reference output | Count only completed agency mandates under a declared homogeneous scope and acceptance criterion. For commission sale/leasing, identify the executed sale/lease instrument and completed representation duty; for buying on behalf of an advertiser/agency, identify the accepted negotiated purchase/placement record and completed procurement duty. A completed intermediary deliverable may precede media running only when the contract assigns later delivery verification separately; do not equate different duty scopes. A booking, payment, commission, billed second, publication count or impression is not by itself proof of this service or audience exposure. A cancelled undelivered mandate contributes no completed Q. Preserve its actual resources and assign failure/rework to responsible completed cohorts; if no responsible output exists, report an unresolved gap, never a zero-output final sink. | ghg-product-2011 |
| b_media | media procurement | Trace client-owned pass-through payments and media contracts separately; exclude the client-owned media service from this intermediary-only result and disclose the corresponding client responsibility. If the agent owns/controls inventory, separate the direct-sale product. If a documented study assigns purchased media service to this agency product, add one compatible atomic media input for each actual medium, allocated supplier reference, delivery basis and inclusions before claiming completeness. Do not infer it from spend or automatically charge the entire publication, editorial work, programme, transmission network or consumer device; match supplier advertising/content/broadcast allocation and avoid duplication. Such extension is a named boundary gap until supplied. | ghg-product-2011 |
| b_scope | foreground and upstream | Include attributable execution, negotiations, booking corrections, completed reconciliation, shared office/ICT resources and finite contracted makegood/check duties through the declared closure date. These resource and ledger rules are authored candidate policy under general GHG scope/allocation principles, not sector technology defaults or a claim of full GHG-standard compliance. Actual travel, cooling chemicals, fuel, supplied heat, potable water, other materials and downstream treatment need their own exact atomic cards/protocols if present; absence needs evidence, unknown is a gap. No invented intensity, lifetime, factor, advertising benefit or avoided-impact credit. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| agency | Commissioned execution | required | actual mandate | foreground execution | original completed Q mandates |
| closeout | Reconciliation and finite follow-up | required | completion and attributable finite duties | reference output and actual settlement | same original completed Q mandates |

### Process: Commissioned execution (`agency`)

#### Inputs

##### Product flows

###### Alternating current (`agency_electricity`)

Mandatory quantity determination: Allocated measured execution electricity in MJ per reference flow; apply c_energy, c_pool and c_total.

Negotiation, placement administration and execution only; excludes closeout-owned loads.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_agency_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_agency_electricity)
  - Upper: max(H_agency_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for agency_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer, complete system unit excluding monitor (`desktop_asset`)

Mandatory quantity determination: Eligible native manufacturing draw D per reference flow under c_asset; carried/finalized physical use is nonexpandable and its vector follows c_total.

Conditional actual desktop use, with configuration and included parts fixed; other equipment needs separate cards. No assumed machine mass or life.

- Selected flow: Desktop computer, complete system unit excluding monitor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`

###### Uncoated woodfree printing paper, chemical-pulp-based (`paper_stock`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Mandatory quantity determination: Eligible native quantity for consumed stock plus irreversibly lost unused stock per reference flow; finalized/carried portions make zero new manufacture calls; c_stock and c_total.

Conditional actual administrative print stock of measured supplied grade; woodfree is not an assumed chemical-pulp fraction. Printer ink/cartridge and other substrate use require separate cards and protocols, otherwise precise gaps.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_stock)
  - Upper: max(H_paper_stock)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_stock
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Commissioned media-buying agency mandate service (`subcontract_agency`)

Mandatory quantity determination: Actual completed non-overlapping subcontract mandate quantity per reference flow; matching declared supplier S under c_total.

Conditional upstream specialist agency input; supplier inclusions, principal and actual delivery must not duplicate own execution or media inventory.

- Selected flow: Commissioned media-buying agency mandate service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_subcontract`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Reconciliation and finite follow-up (`closeout`)

#### Inputs

##### Product flows

###### Alternating current (`closeout_electricity`)

Mandatory quantity determination: Actual reconciliation and follow-up resource MJ per reference flow including incrementally completed events; c_energy and c_total.

Separate performing-process meter/time model; no double counting with agency_electricity or upstream subcontract.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_closeout_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_closeout_electricity)
  - Upper: max(H_closeout_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for closeout_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dry mechanical shredding service for ink-bearing office paper waste, completed input (`printed_shred_treatment`)

Mandatory quantity determination: Actual gross kg completed dry shredding per reference flow and original generating Q; c_waste and c_total.

Conditional evidenced dry shredding only: receiving/sorting/dry cutting and separately documented output dispatch if included; no pulping, deinking or final recycling implied. Unprocessed receipts remain pending; downstream shred fate is a named gap until separately modelled.

- Selected flow: Dry mechanical shredding service for ink-bearing office paper waste, completed input
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_shredding`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printed_shred_treatment)
  - Upper: max(H_printed_shred_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printed_shred_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Completed commissioned advertising-space/time transaction mandate (`agency_output`)

Accept the intermediary deliverables defined in cp_completion; this does not claim delivered audience or a full advertising campaign.

- Selected flow: Completed commissioned advertising-space/time transaction mandate
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: foreground_record
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: collected_record
- Collection protocol: `cp_completion`
- Sources: `ghg-product-2011`

##### Waste flows

###### Ink-bearing office paper waste (`printed_paper_waste`)

Mandatory quantity determination: Newly waste-designated measured gross kg per reference flow, separately from historical opening waste; c_waste.

Actual gross paper-plus-ink waste; substrate mass alone is not this gross mass. Archived/returned nonwaste documents remain custody only. Unprinted stock loss is a separate waste identity and unresolved route if it occurs.

- Selected flow: Ink-bearing office paper waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_printed_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printed_paper_waste)
  - Upper: max(H_printed_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printed_paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pool | shared operations | Subdivide and meter first; otherwise disclose a causal driver such as measured occupied equipment time. For a positive pool P use q_i=P*a_i/sum(a_j), with every a_j finite nonnegative and denominator finite positive, covering all beneficiaries including failed work and idle responsibility. Known P=0 bypasses division; unknown is not zero. Reassign failed/idle accounts to actual responsible output cohorts with an auditable rule before final output. Fees or media budgets are not automatic environmental drivers; justify alternatives and sensitivity when physical relationships cannot be established. | ghg-product-2011 |
| a_ledgers | assets and stock | For every original manufacturing stage/portion choose exactly one state: finalized (already posted); eligible unexpanded native R; already-expanded carried finite signed vector V. Keep original N0 and histories, 0<=R<=N0; do not re-expand finalized/carried physical movements. Before every branch validate finite nonnegative N0,R,C,d, reconciled history and 0<=d<=C, and finite signed V. Valid d=0 preserves R,V,C and histories without division, even C=0. Positive d requires C>0. Native D=R*d/C, R_next=R-D; carried D_V=V*d/C, V_next=V-D_V; these states are mutually exclusive per portion and both set C_next=C-d. Known-zero burden avoids division after validation but positive use still decrements capacity. C-only prospective revision preserves N0, finalized postings, R and each V component; never copy R from another stage. Retirement settles all residual to responsible beneficiaries, or exposes a responsibility gap. | ghg-product-2011 |
| a_expand | all exchanges | Allocate cohort native inputs first. Only eligible unexpanded upstream product/service INPUTS call a compatible supplier once using q_native/S, with finite positive supplier reference S in the same property/unit and matching boundary. S is distinct from V. Add direct elementary and carried cohort vectors directly once, then divide by original finite positive completed Q once; reference output stays 1. Direct elementary outputs, waste generation outputs, finalized stock/asset movements and nonexchange registers make zero supplier calls. Waste treatment is a distinct actual completed-input service. No double normalization or recycled-material credit. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_agency_electricity | agency | execution electricity | meter/time model | cohort ID and Q; meter ID; opening/closing kWh; timestamps; equipment power W and occupied hours; execution/other/failed/idle drivers; residual allocation; supplier property/unit and S and inclusions | Read calibrated submeter or integrate evidenced power-time states; reconcile meter balance and exclude closeout meter/time intervals. Mandatory aggregation calculation: c_energy then c_pool; cohort native quantities retained; c_total per reference flow | MJ | each interval | mandate execution period | performing agency office | per declared reference flow | calibration, power traces, all-beneficiary pool and supplier boundary |
| cp_desktop | agency | desktop manufacturing account | asset ledger | asset serial; CPU model; RAM capacity; storage type/capacity; motherboard/case/power-supply inclusions; excluded monitor; original stage ID; N0 and unit; finalized postings; native R or signed V with component units; C and d and capacity unit; all beneficiaries; revision version; retirement residual; supplier property/unit and S and inclusions | Verify same-serial configuration and original purchase/manufacture history; collect actual occupied capacity hours and finite remaining-capacity evidence, never use a default life. Mandatory aggregation calculation: c_asset and c_total per reference flow; physical use is nonexpandable if finalized/carried | Item(s) | each use/revision/retirement | original manufacture to retirement | actual agency desktop | per declared reference flow | serial ledger, conserved portions, measured capacity, supplier reference |
| cp_paper | agency | paper stock manufacture and physical movements | stock ledger | lot and grade; original stage/cohort ID and Q; opening physical kg after historical consumption; new receipts; consumed kg; irreversibly unused lost kg; closing kg; paired returns; original N0; C remaining physical stock kg and d consumed-plus-loss kg; finalized portion; eligible native R or signed V and component units; measured lot shares; actual loss fate or gap; supplier property/unit and S and inclusions Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Weigh receipts, withdrawals, unused losses and remaining stock on calibrated scales; reconcile by original lot and manufacture state. Do not infer printed waste gross mass from substrate. Mandatory aggregation calculation: c_stock; upstream consumption plus unused loss per reference flow via c_total | kg | each stock movement | opening to closing with original history | agency administrative print stock | per declared reference flow | lot weights and grade evidence; finalized/native/carried reconciliation |
| cp_subcontract | agency | upstream agency service | delivery record | principal; original mandate IDs; provider; media scope; completed subcontract IDs/count; acceptance evidence; own/subcontract separation; supplier property/unit and S and inclusions; cancellations | Match signed mandate to actual completed intermediary deliverables and inspect supplier boundary; do not count a media invoice or support booking alone. Mandatory aggregation calculation: completed input quantities, no duplication; c_total per reference flow | Item(s) | each subcontract | same original mandate cohort | actual subcontract provider | per declared reference flow | contracts, acceptance, supplier reference and inclusions |
| cp_closeout_electricity | closeout | reconciliation and event electricity | meter/time model | original cohort ID and Q; closeout meter ID; opening/closing kWh; occupied hours; power W; actual reconciliation intervals; event ID/version; incremental actual event intervals; scenario matching key; supplier property/unit and S and inclusions | Read calibrated closeout submeter or integrate measured power states; label own examination/reporting and actual makegood checks, exclude all execution-owned intervals and purchased-service inclusions. Mandatory aggregation calculation: c_energy, c_event then c_total per reference flow; pending separate | MJ | each actual interval | closeout and finite event deadline | actual closeout-performing office | per declared reference flow | separate meter/time traces and event settlement keys |
| cp_events | closeout | finite internal follow-up register, nonexchange | nonexchange event register | event ID; original cohort ID and Q; finite contract duty and deadline; responsible performer; cp_closeout_electricity links; each other actual resource protocol; forecast version and matched remaining scope; incremental actual version; unique once-only settlement key; pending duty and uncertainty; final acceptance | Track contracted makegood verification and reconciliation internally; link actual performing resources, do not substitute purchased support sessions. Preserve prior actuals and replace only matched remaining forecast with incremental completion. | event register, no exchange unit | each version/completion | finite contractual window | actual responsible closeout performer | c_event original cohort and Q; no supplier call for register | contract deadline, versions, acceptance and unique keys |
| cp_printed_waste | closeout | ink-bearing paper waste generation/custody | weighing and custody ledger | original generating cohort ID and Q; waste lot/ink-bearing identity; newly discarded gross kg including ink; historical opening kg by compartment; dispatch/receipt/completion dates and gross kg; return/transfer/loss parent movement ID and unique paired leg IDs; each leg date and finite nonnegative measured kg and actual direction; source/destination compartment or external boundary; signed A_on/A_trans/A_op entries; external origin/destination and actual fate evidence or unknown gap; base dispatch/receipt/completion deduplication links; archived nonwaste quantities; uncertainty | Use calibrated gross weighing of actual discarded documents; weigh actual dispatch and operator receipts separately; retain original cohort for stored waste, not only equal numeric Q. Apply c_waste to post each actual leg equally to its source debit and destination credit; an unarrived return remains in transit. Reconcile external-boundary entries, fate evidence and deduplication against base movements. Mandatory aggregation calculation: c_waste per reference flow; newly discarded only is generation; historical waste not generated again | kg | each designation/transfer | opening through actual closure | agency custody and actual operator | per declared reference flow | scale records, custody chain, original cohort and fate evidence |
| cp_shredding | closeout | actual dry shredding input service | completed treatment record | original generating cohort ID and Q; operator and technology; gross input kg completed; completion date; receiving/sorting/cutting boundaries; included output dispatch; shred output kg and other measured outputs; pending kg; supplier property/unit and S and completed-input inclusions; downstream fate or gap; version matching key; linked cp_printed_waste parent movement/paired leg IDs; actual return/transfer kg and date and source/destination; A_op entries and fate evidence or gap; receipt/completion deduplication links | Verify actual dry mechanical shredding completion certificate and gross input basis against custody receipts; match supplier S to completed input, not merely received waste. Reconcile separated outputs without default yield or credit. Reconcile untreated returns and transfers with cp_printed_waste under the same cohort and paired legs; a return is not completed treatment and only actually completed input can match the treatment supplier. Mandatory aggregation calculation: c_waste and c_total per original reference flow; pending/scenario separate | kg | each actual completion | receipt to completed cutting, original waste history retained | actual dry-shredding operator | per declared reference flow | technology evidence, gross input/output weights, completion and supplier basis |
| cp_completion | closeout | reference service completion | acceptance register | mandate ID; principal and agent role; inventory control; media/supplier scope; actual delivered agency deliverables; completion/acceptance date; cancellation/rework IDs; homogeneous original cohort ID; finite positive completed Q; finite follow-up deadlines; client-owned media responsibility | Independently reconcile actual mandate delivery and client acceptance with contracts; maintain rejected/cancelled work and finite duties separately. One accepted mandate of the declared scope is one Item(s), not an impression or billed second. | Item(s) | each mandate acceptance | mandate to declared follow-up closure | principal/agency and actual media counterparties | reference output fixed 1 Item(s); original completed Q retained; c_total per reference flow | mandate, role/control evidence, acceptance, cancellation and event register |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_energy | agency_electricity; closeout_electricity | E_MJ=3.6*(kWh_end-kWh_start) after boundary reconciliation; a measured power-time alternative is E_MJ=3.6*sum(W*h/1000); never apply both to the same load. | meter readings; power W; hours h; nonoverlapping intervals; cp_agency_electricity; cp_closeout_electricity | cohort electricity in MJ | ghg-product-2011 |
| c_pool | agency_electricity | Apply a_pool to native measured pool before upstream expansion; conserve the complete pool and final responsible outputs, including failed/idle work. | P; a_i; all a_j; responsible cohort IDs and Q; cp_agency_electricity | allocated cohort native MJ | ghg-product-2011 |
| c_asset | desktop_asset | Apply every a_ledgers validation and zero/positive-draw branch, then mutually exclusive D=R*d/C or D_V=V*d/C, capacity C_next=C-d. Native D alone may call a compatible manufacture supplier. | N0; R or signed V; C; d; finalized history; supplier S; cp_desktop | native manufacture quantity or carried vector, remaining burden and capacity | ghg-product-2011 |
| c_stock | paper_stock | Physical closing=opening+new receipts-consumed-unused irreversible loss+returns in-returns out+unused transfers in-unused transfers out; preserve prior physically consumed history. Allocate consumed+loss manufacture from original eligible native or carried portions once; retain surviving stock remainder.For the same lot, material state and period, classify receipts, returns and intact transfers exclusively. An intact transfer is neither use nor loss. Pass the quantity, posting history and remaining manufacturing burden to the recipient. Cancel transfers internal to the stock boundary. | original lot/cohort and Q; opening; receipts; consumption; unused loss; returns; finalized/native/carried state; cp_paper | native eligible kg or carried vector and physical closing kg | ghg-product-2011 |
| c_event | closeout_electricity | For each original event replace only matched remaining forecast by actual incremental resource versions once; preserve prior actuals and pending scope, original cohort ID and Q; no event exchange. | event ID; original cohort ID and Q; contract deadline; actual resource links; forecast and actual versions; settlement key; cp_events; cp_closeout_electricity | actual cohort resources and separate pending/scenario register | ghg-product-2011 |
| c_waste | printed_paper_waste; printed_shred_treatment | For each original cohort: onsite_close=onsite_open+new_generation-dispatch+A_on; transit_close=transit_open+dispatch-receipt+A_trans; operator_pending_close=operator_open+receipt-completion+A_op. A_on, A_trans and A_op are the signed sums of actual return/transfer/loss adjustments for their respective compartments, only for distinct movements not already included in base dispatch/receipt/completion. Under the original cohort ID/Q, parent movement ID and unique paired leg ID, collect finite nonnegative measured kg, date, actual direction, source/destination compartment or external boundary, fate and evidence; derive negative outflow and positive inflow from direction and never offset transit in advance of an actual later leg. Each internal transfer leg debits and credits equal quantities and sums to zero; external entries/exits and losses of established quantity retain external origin/destination, boundary and actual fate, with unknown fate an unresolved gap, never inferred air. Across compartments, total_close=total_open+new_generation-completion+A_on+A_trans+A_op; the adjustment sum equals only documented net external movements, and unexplained residuals remain gaps. Returns/transfers/losses create neither new waste generation nor completed treatment and must not overlap base movements; nonzero actual treatment completion still requires compatible completed-input supplier S. Historical opening retains original ID/Q and is not regenerated. | original cohort ID and Q; each opening compartment; new generation; dispatch; receipt; completion; compartment A_on/A_trans/A_op; parent movement ID and paired leg IDs; measured kg and actual direction; source/destination and boundary; fate evidence or gap; base-movement deduplication links; cp_printed_waste; cp_shredding | separate custody compartments, completed treatment and pending scope | ghg-product-2011 |
| c_total | all inventory rows | B_ref=(sum((q_native/S)*B_supplier)+B_direct+B_carried)/Q after a_expand allocation; only eligible upstream INPUTS expand. All vector components are finite signed quantities with explicit units/compartments, conserved independently. Q is original finite positive completed quantity, reference output=1. | allocated q_native; compatible positive S; supplier vector B_supplier; B_direct; B_carried; original completed Q; linked row protocols | per reference flow vector | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_original | all rows | Keep original quantities, units, cohort IDs/Q, actual measurement boundaries, inclusions and uncertainty; missing data is not zero. Use process-owned protocols and real supplier references before reuse. | original registers and supplier documents |
| dq_gaps | conditional resources | Named route gaps include unverified service/product and mass identities, other actual equipment/materials, ink/cartridge, unprinted stock loss, media-service extension, waste outlets/downstream and all absent actual suppliers. Resolve by exact cards or disclose unavailable completeness, not generic bundled rows. | gap register and condition evidence |

### Synthetic checks and explicit limitations

All following values are synthetic arithmetic checks, not measured service intensities, default lives or environmental factors. Environmental component u is an explicitly abstract bookkeeping unit, not kg CO2e or an elementary emission.

Original completed cohort K has Q=2 accepted homogeneous mandates. Execution electricity P=100 MJ is split by measured illustrative drivers 2,1,1 across K, another completed cohort and failed work: 50,25,25 MJ. Contractual responsibility assigns the failed 25 MJ to K, so final K=75 MJ and other=25 MJ; no zero-output sink remains. Closeout base actual electricity is 6 MJ. Internal event eK has original K/Q=2 and a finite 30-day contractual makegood-check deadline: v1 actual 2 MJ, matched remaining forecast 4 MJ, linked to cp_closeout_electricity. Partial actual K electricity=75+6+2=83 MJ; pending 4 MJ is separate. At v2, only incremental actual 4 MJ replaces that remaining forecast under unique key eK:v2; final K electricity=87 MJ, pending=0, not 89 MJ. With compatible supplier S=10 MJ and synthetic B_supplier=3 u per S, partial actual electricity=24.9 u and final=26.1 u. A separate 100 W for 2 h check gives 0.2 kWh=0.72 MJ, not 200 kWh; it is an alternative conversion check, not an additional load in K.

Paper lot L original N0=12 kg had all manufacture expanded into 24 u, of which historical physical consumption of 2 kg by prior cohort Ppaper with Q=1 already posted 4 u; it physically opens at C=10 kg with carried V=20 u and eligible native R=0. New lot J receives N0=R=C=5 kg eligible native stock, with no finalized or carried portion. Actual draws consume 6 kg L plus 2 kg J, and irreversibly lose 1 kg unused L: closing L=3 kg and J=3 kg, total 6 kg; 10+5-8-1=6. L consumed+lost share=7/10 draws 14 u once, remaining V=6 u; original vector history 4+14+6=24 u; its physical 7 kg causes zero new manufacture calls. J consumed 2 kg calls S=2 kg with supplier vector 8 u once →8 u, leaving 3 kg native manufacture responsibility. Loss L's physical fate is unknown: do not label it air or ink-bearing waste; it remains a named unprinted-paper fate/treatment gap while manufacture 2 u for this loss is already included in 14 u. Printing ink/cartridge consumption is also a named input gap; no paper mass is substituted for gross printed waste.

Desktop original native stage N0=1 Item(s) consists of finalized 0.2 assigned to prior cohort Pdesktop with Q=1 and R=0.8; C=80 occupied-capacity hours and K draw d=20 h give D=0.2 Item(s), R_next=0.6, C_next=60 h. Non-unit manufacture supplier S=2 Item(s), B_supplier=50 u gives K=5 u. History 0.2+0.2+0.6=1. A prospective continuation alternative revises C from 60 to 90 h only; R=0.6 and finalized history remain, next d=30 h gives D=0.2, remaining R=0.4 and C=60 h, sum 0.2+0.2+0.2+0.4=1. An immediate-retirement alternative instead settles R=0.6 to responsible beneficiaries and never continues use. A separate carried asset account has all manufacture previously expanded, R=0, V=40 u and C=80 h; d=20 h draws 10 u, leaves 30 u and 60 h, zero manufacture calls. It is not the native asset and is excluded from K's example total. Valid d=0 at C=0 leaves any remaining R/V unchanged without division; no positive use is permitted there before an evidenced revision or retirement.

K ink-bearing gross waste is independently weighed at 3 kg, not derived from paper withdrawals. Initially K onsite_open=transit_open=operator_open=0, new generation=3, dispatch=3, receipt=2, completed=1 kg: onsite=0, transit=1, operator_pending=1 kg. At partial reporting a further 1 kg already received completes, giving completed=2, transit=1, operator_pending=0. At final only the in-transit 1 kg is received and completed; dispatch stays 3, completed=3, all K compartments=0. This base K/H synthetic custody case has no returns, transfers or losses, so A_on=A_trans=A_op=0 in each period; all its original totals remain unchanged. S=2 kg completed dry-shredding input and B_supplier=4 u yields partial 4 u and final 6 u; do not retain the 1 kg forecast after replacing it by final 1 kg completion. Separately old stored waste cohort H has Q=4, onsite_open=1 kg: dispatch=receipt=completion=1 makes each H closing compartment zero; H has no new generation and its 2 u treatment is assigned to H/Q=4, not K. Dry shred output gross masses and downstream fate are unverified, so treatment-outlet balance/downstream completeness remain explicit gaps despite the input custody closure.

A separate synthetic paired-return challenge X is isolated from base K/H and every base vector total. Original X has Q=2, opening onsite=1 kg, transit=0 and untreated operator pending=2 kg, total 3 kg; new generation, base dispatch/receipt/completion, external movements and losses are all zero. Parent return movement ret-X-1 retains original X/Q=2. Actual departure leg ret-X-1-out measures 0.5 kg from untreated operator custody into return transit: paired entries A_op=-0.5, A_trans=+0.5, A_on=0 give intermediate onsite=1, transit=0.5 and operator pending=1.5 kg, total 3 kg and adjustment sum zero. Only after actual arrival, leg ret-X-1-in moves the same 0.5 kg from return transit to onsite: incremental A_trans=-0.5, A_on=+0.5, A_op=0; cumulative adjustments are A_on=+0.5, A_trans=0, A_op=-0.5, giving final onsite=1.5, transit=0 and operator pending=1.5 kg, total 3 kg=opening 3+generation 0-completion 0+net external 0. Every leg has a unique paired ID, equal source debit/destination credit and actual time, with no duplicate base dispatch or receipt; if arrival has not occurred, 0.5 kg must remain in transit. Returning this untreated waste neither generates new waste nor completes treatment, makes no treatment supplier call and implies no air fate.

K subcontract input is 4 completed agency mandates with compatible S=2 mandates and supplier B=6 u →12 u. K base partial actual total for the specifically represented components is 24.9+14+8+5+12+4=67.9 u; per reference=33.95 u. Pending matched event 4 MJ and treatment 1 kg give separate illustrative scenario 1.2+2=3.2 u. Final actual base K total=26.1+14+8+5+12+6=71.1 u, per reference=35.55 u, pending=0. The continuation/retirement alternative, separate carried desktop and historical H are excluded from those base sums. No direct elementary emissions are claimed. Missing ink, unprinted-loss fate and shred outputs/downstream remain gaps, so this arithmetic is not a complete environmental footprint.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_identity | reference and flows | Require all qualifiers, actual role/control and completion evidence, original cohort ID and finite positive Q. Count support does not verify service identity. Unresolved UUID or unsupported supplier boundary blocks matching reuse; do not claim schema/scientific approval from inspection. | un-cpc-2025 |
| v_conserve | all ledgers | Reconcile original manufacturing, physical stock, asset capacity, pooled resources and signed environmental components separately. Native consumption plus irreversible unused loss must retain upstream manufacture responsibility; previously physically consumed stock differs from finalized manufacture. Unknown loss fate is not air. Check every interval and intermediate custody compartment, not only totals. | ghg-product-2011 |
| v_events | follow-up and treatment | Retain pending duties and scenario versions visibly; actual replaces the matched forecast portion once, or posts a uniquely keyed version delta. Later completion stays with original cohort ID and Q. Treatment receipt is not treatment completion; use actual completed-input supplier S. No lifetime waste-obligation shortcut or automatic diversion credit. Missing actual chemistry, technology, downstream fate or responsibility remains a precise gap. | ghg-product-2011 |
| verify_stock_transfers | c_stock | Match dispatch and receipt by lot before closing the ledger. Do not classify unexplained discrepancies as losses. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | unit_process |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Qualified reuse of this specifically documented intermediary reference service and verified upstream boundaries |
| excluded_use | Unqualified cross-media equivalence, direct media-inventory sale, whole campaign, audience impact, avoided emissions or a complete footprint while gaps remain |
| required_metadata | All qualifiers, original cohort ID/Q, reference UUID gaps, method/supplier boundaries, period, geography and versions |
| required_quality_disclosure | Actual versus forecast/pending; native/carried/finalized manufacture; optional resource evidence; failed/idle and media responsibility; uncertainty and precise incompleteness |
| update_trigger | Role/control, mandate function, medium, delivery rule, supplier boundary, asset capacity, stock/fate, finite duty or actual evidence changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp.429–431. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category identity and neighbors only; no environmental factor or allocation rule |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, printed pp.28–31,36,42,62–63 (PDF30,31,33,38,44,64,65). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service reference, boundary disclosure and allocation principles; all specific resource/stock/capacity/event choices are candidate authored policy, no sector factor or lifetime and no whole-standard compliance assertion |
