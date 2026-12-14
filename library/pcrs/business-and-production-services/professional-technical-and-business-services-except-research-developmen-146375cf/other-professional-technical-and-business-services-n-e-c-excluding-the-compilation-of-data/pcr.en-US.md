---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-professional-technical-and-business-services-n-e-c-excluding-the-compilation-of-data
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Other professional, technical and business services n.e.c., excluding data compilation

## 1. Scope and Applicability

This candidate methodology covers the residual professional, technical and business service category across providers. A concrete package must document its actual service, classification reasoning and why a more specific category does not apply. It is not permission to classify every unrecognized business activity here. The explicit UN example is drafting detailed layouts, drawings, plans and illustrations of buildings, structures, systems or components from engineering and architectural specifications by architectural draftsmen or engineering technicians. Manual and digital drafting, onsite and remote delivery, checking, issue control and finite contractual corrections are functional strata when actually supplied. CAD software is a tool, not the service definition. Other residual services require their own accepted functional specification and resource map; the illustrative drafting inventory below neither proves their classification nor restricts the residual category to drafting.

Distinguish the execution of supplied specifications from originating engineering or architectural designs, specialty design, scientific consulting, research, market research, translation and data compilation. Data compilation and processing client data as the delivered function belong outside this category (83720). A digital drawing file does not by itself make a service data compilation. For a mixed commission subdivide actual functions and boundaries before selecting this PCR. Do not infer the environmental performance of the designed building, system or component from the service inventory. The UN source supports category scope only. The GHG Protocol source supports general functional-unit, boundary and allocation principles; the ledger, capacity and settlement rules below are explicit authored candidate policy, not empirical factors or externally prescribed service lifetimes.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-professional-technical-and-business-services-n-e-c-excluding-the-compilation-of-data |
| classification_refs | CPC 3.0 83990; classification evidence does not establish a positive accepted mapping |
| covered_products | Qualified residual professional, technical and business services; specification-based drafting as an explicit included function |
| excluded_products | Data compilation or data processing as the delivered function; original engineering and architectural design; separately classified specialty design, scientific consulting, research, market research and translation |
| representative_product | One accepted specification-based drafting service package with identified subject, drawing extent, quality, issued version and finite correction term |
| production_route | Contract and applicability review; supplied-specification intake; manual or digital execution; checking and revision; accepted issue; finite follow-up and attributable waste settlement |
| market_state | Completed qualified service, delivered digitally or physically as contracted; no universal number of drawings, hours or sheets |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fulfil the declared residual service function; for drafting, produce accepted layouts, drawings, plans or illustrations from identified supplied specifications |
| How much | One contractually defined accepted service package; define its subject, extent and completion criterion before counting |
| How well | Contractual accuracy, scale, tolerances, completeness, format, checking responsibility and accepted version; do not invent a universal accuracy grade |
| How long or cycle | Recorded execution interval and finite correction, handover, archive and other actual contractual duties with explicit deadlines |
| reference_flow_link | accepted_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified residual professional technical and business service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual function and residual-classification rationale; subject and intended use; deliverable extent and format; supplied specification identity and version; quality and acceptance criteria; provider geography and production interval; accepted issue and revision boundary; finite duties and deadlines; original cohort ID and original accepted quantity Q; actual resource inclusions and unresolved gaps |

Count support does not identify the service flow. Q is the finite positive original number of equivalent accepted packages in the reporting cohort, with immutable cohort ID and issue keys. Failed work, rework and attributable idle loads must reach their actual responsible accepted cohort or remain an explicit responsibility gap; a zero-output holding account is not a final sink. Missing qualifiers or non-equivalent functions block pooling.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | accepted_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Keep original cohort quantity Q finite and positive; reference output is exactly one. Count only contract-equivalent accepted packages. |
| electricity_conversion | service_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Metered kWh times 3.6 yields MJ. Valid power-time integration is sum(W times h)/1000 kWh before the 3.6 conversion. This energy property is not a service quantity. |
| native_basis | upstream inputs | Actual compatible property and unit | row unit | Preserve native cohort quantities before supplier expansion. A supplier reference S must be finite positive with matching physical function, property, unit, geography, time and inclusions; convert explicitly. |
| physical_domains | asset and custody ledgers | Actual physical quantity | original native unit | Validate finite nonnegative physical states, units and original histories before every branch. Signed environmental vectors are finite components, not nonnegative physical counts. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified commissioned function and supplied specifications; opening stocks, assets, waste custody and prior posting histories are declared, not reset at contract start |
| starting_condition_role | A service-accounting interface; opening materials and existing equipment are not environmentally free |
| product_classification_scope | Full justified residual service category with explicit supplied-specification drafting stratum; other classified functions remain separate |
| recursive_input_rule | A purchased same-category subservice is a separately qualified atomic input with compatible supplier reference and nonoverlapping scope; do not recursively count its included resources again |
| upstream_dataset_requirement | Eligible native input quantity and complete matching supplier reference; otherwise retain a named identity, factor or coverage gap |
| disclosure | Actual resource routes, subcontract boundaries, original histories, finite obligations, scenarios, exclusions and unresolved responsibility; no claimed universal default resource intensity |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_service | declared service and related resources | Include attributable specification intake, execution, checking, issue control, failed attempts, rework, delivery and finite promised corrections. A payment or cancellation is not evidence of performance. Record actual computing hardware, electricity, hosting, network and occupied facilities; no new purchase does not establish absence. For every actual resource distinguish measured absence, covered supplier inclusion, linked native/carried/finalized account, or an unresolved gap. Additional actual travel, building services, printing equipment, drawing instruments, physical model material, water, heat, fuel, chemicals, packaging and waste routes require their own specific cards and protocols before a complete study is claimed. These are applicability questions, not a mandatory generic recipe. | ghg-product-2011 |
| boundary_client | declared service and related resources | Client construction, manufacturing, operation or use is outside this service-production result and requires a separately scoped study if requested. Do not claim avoided construction, energy savings or design benefits without an independently justified counterfactual assessment. No automatic environmental credit attaches to a digital delivery. | ghg-product-2011 |
| boundary_obligations | declared service and related resources | Finite internal corrections and archive/handover duties are nonexchange events linked to actual performing resource rows, original cohort ID and Q. Preserve pending scope, deadline, versions, matched forecasts, actual completion and unique settlement keys. An internal task is not a purchased support session. Treat waste generation, storage, dispatch, receipt and completed treatment separately. Current operating treatment is event responsibility, not an asset-lifetime share. Historical stored waste retains its original generating cohort and Q. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_service | Qualified service execution and finite follow-up | required | Actual qualified function; printing resources only when physically used | foreground service | Original accepted Q Item(s); displayed reference one |
| p_waste | Attributable waste custody and completed treatment | conditional | Actual generated or historical stored waste with original responsibility | event settlement | Actual stream kg and original generating Q |

### Process: Qualified service execution (`p_service`)

#### Inputs

##### Product flows

###### Electricity at actual service resources (`service_electricity`)

Include execution, checking, printing, internal follow-up and attributable facility electricity without overlapping supplier inclusions.

Mandatory native accounting and guard rules for this row are `calc_energy`, `calc_result`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Reference-flow exchange x_j = q_j/Q, where native q_j is allocated cohort E_MJ. This displayed exchange is never fed back as a native quantity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_service_electricity)
  - Upper: max(H_service_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for service_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop workstation manufacture draw (`desktop_workstation`)

Conditional on a real desktop workstation configuration; monitor and peripherals must be explicitly included by the compatible supplier or separately recorded as actual gaps. A laptop or rack server is not silently substituted.

Mandatory native accounting and guard rules for this row are `calc_asset`, `calc_result`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Desktop computer workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Reference-flow eligible native manufacture exchange x_j = q_j/Q, where q_j is the native stage draw D. Carried environmental draw is posted directly and does not create this physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Purchased compute hosting (`compute_hosting`)

Conditional purchased compute execution for the actual service; supplier reference must describe configuration, runtime and included hardware, cooling, electricity, storage and facility scope. Tools, licence seats or tokens alone do not prove this coverage.

Mandatory native accounting and guard rules for this row are `allocation_pool`, `calc_result`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Hosted compute execution service
- Flow property / unit: Compute duration / h
- Amount rule: Reference-flow exchange x_j = q_j/Q, where native q_j is actual attributable H_host; preserve supplier configuration and nonoverlap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_compute_hosting)
  - Upper: max(H_compute_hosting)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for compute_hosting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Network transmission (`network_transmission`)

Conditional actual data transfer, with supplier network segment and inclusions distinct from hosting and local equipment.

Mandatory native accounting and guard rules for this row are `allocation_pool`, `calc_result`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Internet data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Reference-flow exchange x_j = q_j/Q, where native q_j is actual attributable B_network on the compatible byte basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_network`
- Sources: `ghg-product-2011`

###### Uncoated woodfree drawing paper (`drawing_paper`)

Conditional paper grade actually used. Woodfree means chemical-pulp-based; it does not establish an invented composition fraction. Record measured substrate incorporated into useful sheets, spoiled sheets and unused irreversible loss separately.

Mandatory native accounting and guard rules for this row are `calc_stock`, `calc_result`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Uncoated woodfree drawing paper
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow eligible native exchange x_j = q_j/Q, where q_j is only still-unexpanded paper U+B+L on the substrate basis; finalized manufacture makes no new call and carried burden is posted directly.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `ghg-product-2011`

###### Black aqueous pigment ink (`drawing_ink`)

Conditional actual bulk ink of a matched grade and composition; gross ink mixture kg is distinct from pigment mass. A cartridge housing is not represented by this charge flow. Actual cartridge-based printing needs a separate matched whole-cartridge account or an explicit gap.

Mandatory native accounting and guard rules for this row are `calc_stock`, `calc_result`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Black aqueous pigment ink
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow eligible native exchange x_j = q_j/Q, where q_j is only still-unexpanded ink U+B+L on one gross-mixture basis; finalized manufacture makes no new call and carried burden is posted directly.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Accepted qualified service (`accepted_service`)

Identify equivalent accepted output from actual acceptance records with unique issue keys.

Mandatory native accounting and guard rules for this row are `reference_count`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Qualified residual professional technical and business service package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Unprinted waste paper (`unprinted_paper_waste`)

Weigh this unprinted stream at actual discard, without generating opening custody again.

Mandatory native accounting and guard rules for this row are `calc_custody`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Unprinted uncoated woodfree paper waste
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow waste generation display G_unprinted/Q under its original generating cohort ID and Q; opening custody is not new generation and this output makes zero supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_unprinted_paper_waste)
  - Upper: max(H_unprinted_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for unprinted_paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ink-bearing waste paper (`printed_paper_waste`)

Weigh gross ink-bearing paper at discard while preserving separate substrate and ink ledgers.

Mandatory native accounting and guard rules for this row are `calc_custody`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Black-ink-bearing woodfree drawing paper waste
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow waste generation display G_printed/Q under its original generating cohort ID and Q; use measured gross waste mass and make zero supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printed_paper_waste)
  - Upper: max(H_printed_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printed_paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste custody and treatment (`p_waste`)

#### Inputs

##### Product flows

###### Completed unprinted paper pulping (`paper_pulping`)

Conditional on operator evidence of pulping this specific unprinted stream: input preparation and aqueous mechanical disintegration through recovered-pulp outlet. Dewatering, transport and reject treatment are included only where supplier evidence explicitly covers them; otherwise separate gaps. No assumed yield or avoided-pulp credit.

Mandatory native accounting and guard rules for this row are `calc_custody`, `calc_settlement`, `calc_result`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Unprinted woodfree waste paper pulping service
- Flow property / unit: Completed input mass / kg
- Amount rule: Reference-flow exchange x_j = q_j/Q, where native q_j is actual incremental completed T_unprinted under original generating responsibility; completed-input supplier S is mandatory and receipt alone is insufficient.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_pulping)
  - Upper: max(H_paper_pulping)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_pulping
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Completed printed paper dry shredding (`paper_shredding`)

Conditional on documented dry mechanical shredding of this ink-bearing stream from shredder intake through shred outlet; this is not pulping, deinking or final disposal. Dust control, transport, residues and downstream recovery/disposal require explicit supplier inclusions or separate gaps. Do not infer chemistry compatibility from kg alone.

Mandatory native accounting and guard rules for this row are `calc_custody`, `calc_settlement`, `calc_result`; this explicit row linkage is not bypassed by the reference-flow display denominator. The finite measurement check establishes basis consistency only and does not automatically validate these formulas or methodology.

- Selected flow: Ink-bearing woodfree waste paper dry shredding service
- Flow property / unit: Completed input mass / kg
- Amount rule: Reference-flow exchange x_j = q_j/Q, where native q_j is actual incremental completed T_printed under original generating responsibility; completed-input supplier S is mandatory and receipt alone is insufficient.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_shredding)
  - Upper: max(H_paper_shredding)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_shredding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

Other actual wastes, ink losses, emissions, waste equipment and downstream treatment are named gaps until measured and represented by additional specific cards. No loss is automatically air. A real direct elementary emission requires species, compartment and measured/modelled basis; waste generation outputs and direct emissions make zero upstream supplier calls.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_pool | declared service and related resources | Subdivide direct activities first. For each remaining shared native resource pool P, use evidenced causal driver h_c for each actual beneficiary c including failed/rework/idle responsibility; finite nonnegative drivers and H=sum(h_c)>0 are required for P>0. Allocate q_c=P*h_c/H before expansion. Known P=0 bypasses division after state validation; unknown is not zero. Unassigned responsibility blocks a complete result. Report alternatives when physical causality is inadequate rather than imposing revenue or staff hours universally. | ghg-product-2011 |
| allocation_asset | declared service and related resources | Preserve each original manufacturing stage ID, serial and model, N0, mutually exclusive remaining eligible native R or signed carried environmental vector V, finalized beneficiary IDs/Q/posting links, capacity C and actual draw d. Validate finite nonnegative N0,R,C,d, R<=N0 and d<=C, reconciled histories and finite signed V before all branches. d=0 preserves R,V,C with no division even when C=0. Positive d requires C>0. Native branch D=R*d/C, R_next=R-D; carried branch D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known-zero burden bypasses division but positive valid use still reduces C. Never expand carried V or previously posted physical movement. Prospective revision changes only C with evidence, preserving original and finalized histories and R/V. Retirement assigns remaining R/V to evidenced responsible cohorts, including idle/failure; an unknown owner remains a gap. A stock-to-reusable-asset transfer preserves parent-stage lineage and maps quantity without cloning R or treating commissioning as full consumption. | ghg-product-2011 |
| allocation_once | declared service and related resources | Original already-posted manufacture is independent of payment. Native, carried and finalized portions are exclusive and reconcile original histories. Preserve reporting-cohort prior environmental postings once in cumulative results without re-expansion. For eligible upstream product/service inputs only, expand cohort-native q_j/S_j times supplier environmental vector E_supplier_j once, with finite positive compatible S_j. Add cohort direct, carried and prior vectors, then divide by original Q exactly once. The reference output stays one. Waste outputs and direct emissions make zero calls; actual treatment is a separate route input. No automatic co-product or avoided-impact credit. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | p_service | accepted_service | contract and accepted issue register | reporting cohort ID; original Q; actual function; residual-classification rationale; subject and intended use; delivered extent; supplied specification ID and version; quality criteria; scale and tolerance; format; acceptance evidence; issue ID; production interval; geography; failed and rework links; duty deadline |Reconcile contract, supplied specification and signed acceptance by unique issue key； Native account operations and reporting conversion are defined in “Native collection and reference-flow reporting interface” below; raw collection never pre-divides Q. Native cohort operation (mandatory, retained): Q=sum(unique equivalent accepted packages); preserve original cohort and Q; excluded functions and non-equivalent work stay separate The aggregation column names only the final reference-flow reporting denominator; raw quantities and native supplier expansion still follow this operation. | Item(s) | Each accepted issue | Full execution and finite duty interval | Actual provider and client interface | per reference flow | Contract, source specifications, checker and acceptance records |
| cp_energy | p_service | service_electricity | metered resource activity | reporting cohort ID; original Q; source meter and interval; resource and task IDs; start kWh; end kWh; actual native pool P; each cohort driver h_c; calibration; actual W and h if power-time model; uncertainty; complete beneficiary IDs and h_c values and units; H; failed/rework/idle responsible cohort; pool boundary; supplier S; supplier property and unit; geography and time; process and supplier inclusions; posting key |Calibrated submeter; justified power-time integration only with measured actual load and intervals; reconcile whole meter； Native account operations and reporting conversion are defined in “Native collection and reference-flow reporting interface” below; raw collection never pre-divides Q. Native cohort operation (mandatory, retained): P=end-start or sum(W*h)/1000; q_kWh=P*h_c/H for a positive shared pool or direct exclusive quantity; E_MJ=3.6*q_kWh; do not pre-divide Q The aggregation column names only the final reference-flow reporting denominator; raw quantities and native supplier expansion still follow this operation. | kWh; MJ | Each interval and task | Execution plus actual follow-up | Performing workstation, printer and facility meter boundaries | per reference flow | Meter ledger, load model, all-beneficiary reconciliation and overlap audit |
| cp_asset | p_service | desktop_workstation | serialized manufacture and capacity ledger | reporting cohort ID; original Q; resource source and interval; task IDs; serial and model; CPU; memory; storage; included monitor and peripherals; original stage ID; N0; remaining R; finite signed V components with identity and units; original beneficiary IDs and Q; prior native quantities and vectors; unique prior posting links; original supplier version and basis; C; d; capacity unit and evidence; complete beneficiary driver values and H; failed/rework/idle responsibility; parent stock stage and mapped quantity; prospective revision evidence; retirement responsibility; supplier S; property and unit; geography and time; process and supplier inclusions; draw key |Inspect actual configuration, original invoices/stage records and measured use schedule; capacity is evidenced service capacity, not assumed lifetime； Native account operations and reporting conversion are defined in “Native collection and reference-flow reporting interface” below; raw collection never pre-divides Q. Native cohort operation (mandatory, retained): Reconcile N0 and finalized/native/carried portions; transfer does not draw; apply calc_asset before posting; all beneficiary draws plus remaining capacity reconcile; include reporting-cohort prior posts once The aggregation column names only the final reference-flow reporting denominator; raw quantities and native supplier expansion still follow this operation. | Item(s); actual capacity unit; component vector units | Each draw, transfer, revision and retirement | Original acquisition through residual settlement | Actual serialized workstation and beneficiaries | per reference flow | Serial/configuration evidence, immutable original history and capacity reconciliation |
| cp_host | p_service | compute_hosting | supplier activity register | reporting cohort ID; original Q; supplier source and task interval; job ID; CPU/GPU configuration; memory; storage; H_host; all-beneficiary allocation drivers and H or exclusive-use proof; failed/rework/idle responsibility; included hardware; cooling; electricity; facility and storage scope; supplier S; property and unit; geography and time; process and supplier inclusions; overlap exclusions; posting key |Reconcile actual job runtime with supplier activity and scope statement； Native account operations and reporting conversion are defined in “Native collection and reference-flow reporting interface” below; raw collection never pre-divides Q. Native cohort operation (mandatory, retained): Sum nonoverlapping attributable H_host; allocate shared native quantity before expansion; show actual hardware/energy coverage or gaps The aggregation column names only the final reference-flow reporting denominator; raw quantities and native supplier expansion still follow this operation. | h | Each job and finite correction | Actual job interval | Actual supplier configuration and region | per reference flow | Supplier runtime record, configuration and explicit resource inclusions |
| cp_network | p_service | network_transmission | actual transmission register | reporting cohort ID; original Q; source and interval; task IDs; B_network; bytes-to-GB convention; endpoints and network segment; complete beneficiary drivers and H or exclusive-use proof; failed/rework/idle responsibility; supplier S; property and unit; geography and time; process and supplier inclusions; hosting/local overlap; posting key |Read actual transfer logs and supplier network boundary; never infer transfer from file size alone when retransmission is material； Native account operations and reporting conversion are defined in “Native collection and reference-flow reporting interface” below; raw collection never pre-divides Q. Native cohort operation (mandatory, retained): Sum actual nonoverlapping transferred GB; allocate shared quantity before expansion The aggregation column names only the final reference-flow reporting denominator; raw quantities and native supplier expansion still follow this operation. | GB | Each transfer interval | Execution, delivery and finite follow-up | Actual transmission segments | per reference flow | Transfer logs, conversion and network coverage reconciliation |
| cp_material | p_service | drawing_paper; drawing_ink | separate atomic lot and manufacture ledgers | reporting cohort ID; original Q; source and interval; atomic row and lot ID; paper grade and moisture basis; gross ink grade and composition basis; opening O; actual receipts A; useful use U; process spoilage B; irreversible unused loss L; closing K; signed J_stock; each adjustment source and destination and direction and time; original lot/cohort ID and original Q; paired parent and segment IDs; unique posting key; exclusive base-movement-versus-adjustment class; original stage ID and N0; remaining R or signed V; finalized consumed quantity versus finalized manufacture quantity; prior beneficiary ID/Q/posting link/vector and original supplier basis; supplier S; property and unit; geography and time; process and supplier inclusions; measured loss fate; gross printed waste link |Weigh separate lots on consistent mass/moisture or gross-mixture basis; reconcile actual return/transfer segments and stock history; separately weigh gross printed waste； Native account operations and reporting conversion are defined in “Native collection and reference-flow reporting interface” below; raw collection never pre-divides Q. Native cohort operation (mandatory, retained): K=O+A+J_stock-U-B-L for each atomic lot; stock return/transfer alone makes no manufacture draw; q_native is only eligible unexpanded U+B+L; carried portions post their attributable V once; finalized portions make zero calls; unknown fate remains a gap The aggregation column names only the final reference-flow reporting denominator; raw quantities and native supplier expansion still follow this operation. | kg | Each lot movement, printing run and discard | Opening through stock closure and loss settlement | Actual stock and printer | per reference flow | Calibrated scales, paired movement records, immutable manufacture links and no inferred ink fraction |
| cp_followup | p_service | finite internal duties, nonexchange | versioned event register | reporting cohort ID; original Q; original contract and duty ID; original generating cohort ID (same original reporting cohort for service duties); task scope; deadline; performing process p_service; actual resource row/protocol IDs; actual task intervals; workstation stage/C/d/history link; energy meter link; hosting configuration/job and included resources; network segment and bytes link; absent/included/finalized/unresolved state for each resource; completed scope; pending scope; forecast version and scope; matched incremental completion; unique settlement key |Read actual correction/archive/handover log and link resources to cp_asset, cp_energy, cp_host and cp_network; purchased duties require separate actual service rows； Native account operations and reporting conversion are defined in “Native collection and reference-flow reporting interface” below; raw collection never pre-divides Q. Native cohort operation (mandatory, retained): Add actual resource quantities through their owning protocols once; replace only matching remaining forecast by incremental actual completion or post its versioned delta; pending scope remains explicit; no lifetime fraction The aggregation column names only the final reference-flow reporting denominator; raw quantities and native supplier expansion still follow this operation. | event register, nonexchange | Each duty/version/completion | Finite contract term including later completion | Actual performing resources and suppliers | per reference flow | Contract deadline, task completion, resource coverage and version reconciliation |
| cp_waste | p_service | unprinted_paper_waste; printed_paper_waste | separate stream generation and custody register | reporting cohort ID; original Q; source and interval; stream identity and gross mass basis; original generating cohort ID and Q; unique generation ID; G; onsite opening O_site; transit opening O_transit; operator opening O_operator; dispatched D; received R_receipt; completed T; signed J_site; signed J_transit; signed J_operator; adjustment source and destination and direction and time; paired parent and segment IDs; exclusive base-versus-adjustment class; unique posting key; actual returns/transfers/losses and known/unknown fate; printed substrate and ink links; closing custody values |Weigh actual newly discarded streams and reconcile manifests, dispatch, receipt and completion timestamps; retain archived usable sheets as nonwaste custody； Native account operations and reporting conversion are defined in “Native collection and reference-flow reporting interface” below; raw collection never pre-divides Q. Native cohort operation (mandatory, retained): Site_next=O_site+G-D+J_site; transit_next=O_transit+D-R_receipt+J_transit; operator_next=O_operator+R_receipt-T+J_operator; each compartment nonnegative; internal paired adjustments cancel; openings/returns never generate new waste The aggregation column names only the final reference-flow reporting denominator; raw quantities and native supplier expansion still follow this operation. | kg | Each generation, custody event and closure | Original generation through actual completion | Onsite, transit and named operator separately | per reference flow | Scales, paired dispatch/receipt and operator actual-completion records; external and unknown fates explicit |
| cp_treatment | p_waste | paper_pulping; paper_shredding | actual route and settlement register | reporting cohort ID; original Q; source and interval; original generating cohort ID and Q; stream ID; original duty/event ID; resource links; actual chemistry and gross mass; operator; one route technology; included stages and excluded downstream routes; received amount; incremental completed T_unprinted or T_printed; completion timestamp and certificate; supplier S completed-input basis; property and unit; geography and time; process and supplier inclusions; separated output and residual masses and destinations; matched pending version and scope; unique incremental settlement key; prior actual keys; forecast vector and actual vector |Verify operator process and actual completion certificate; receipt alone leaves pending material; record separated outputs without assumed yields/credits； Native account operations and reporting conversion are defined in “Native collection and reference-flow reporting interface” below; raw collection never pre-divides Q. Native cohort operation (mandatory, retained): Expand only incremental completed input/S once under original generating Q; preserve prior actuals; replace matched remaining forecast or post actual-minus-matched-forecast delta once; do not redispatch already received material The aggregation column names only the final reference-flow reporting denominator; raw quantities and native supplier expansion still follow this operation. | completed input kg | Each actual completion and version | Original generation and later settlement | Specific operator route entry and exit | per reference flow | Operator completion, route compatibility, custody and version ledger |
| cp_result | p_service | cohort environmental result, nonexchange | native quantity and vector provenance register | original reporting cohort ID; original Q; each row ID and owning protocol; each eligible native q_j and unit; each supplier S_j and property and unit; each E_supplier_j component identity and unit and compartment and complete source; supplier geography and time and process and supplier inclusions; V_carried components and original stage links; E_direct components and their species/compartment/measurement source or evidenced zero; E_prior components and reporting-cohort prior beneficiary ID/Q/unique posting link and original supplier version/basis; exclusive native/carried/finalized class; unique current posting key |Read actual owning protocols and supplier originals component by component; do not treat synthetic values as observations； Native account operations and reporting conversion are defined in “Native collection and reference-flow reporting interface” below; raw collection never pre-divides Q. Native cohort operation (mandatory, retained): Y=(sum(q_j/S_j*E_supplier_j)+V_carried+E_direct+E_prior)/Q; divide Q once at the end; outputs/finalized physical movements never expand; unknown provenance leaves full result unavailable The aggregation column names only the final reference-flow reporting denominator; raw quantities and native supplier expansion still follow this operation. | row-native units; vector component units | Each cohort result and version | Original histories through current settlement | Reporting cohort and nonoverlapping supplier scopes | per reference flow | Native quantity and supplier vector provenance, original posting and component-unit audit |

### Native collection and reference-flow reporting interface

The aggregation column above declares only the final reporting denominator; it does not relabel raw native collection as normalized data. Preserve original cohort ID, original Q and each row's physical unit. The table below retains the protocols' original native operations and settlement conditions in full. Collect native cohort quantities first, then apply causal allocation and eligible native/carried/finalized classification, and only then produce the reference-flow reporting view. For eligible upstream input j, q_j is the native cohort amount before supplier expansion and x_j=q_j/Q is its displayed exchange per reference service. calc_result reads only native q_j recorded by cp_result, expands q_j/S_j, adds direct, carried and reporting-cohort prior vectors, and divides Q once at the end. Never feed x_j back as q_j. The equivalent display operation x_j/S_j times the supplier vector must not divide Q again; the native cohort algorithm remains the primary accounting method. Waste generation is displayed as G/Q with zero supplier calls; actual completed treatment retains original generating-cohort Q. Nonexchange internal duties remain settled in the original cohort account and do not become purchased sessions.

| Owning protocol | Native aggregation and accounting conditions retained |
| --- | --- |
| cp_acceptance | Q=sum(unique equivalent accepted packages); preserve original cohort and Q; excluded functions and non-equivalent work stay separate |
| cp_energy | P=end-start or sum(W*h)/1000; q_kWh=P*h_c/H for a positive shared pool or direct exclusive quantity; E_MJ=3.6*q_kWh; do not pre-divide Q |
| cp_asset | Reconcile N0 and finalized/native/carried portions; transfer does not draw; apply calc_asset before posting; all beneficiary draws plus remaining capacity reconcile; include reporting-cohort prior posts once |
| cp_host | Sum nonoverlapping attributable H_host; allocate shared native quantity before expansion; show actual hardware/energy coverage or gaps |
| cp_network | Sum actual nonoverlapping transferred GB; allocate shared quantity before expansion |
| cp_material | K=O+A+J_stock-U-B-L for each atomic lot; stock return/transfer alone makes no manufacture draw; q_native is only eligible unexpanded U+B+L; carried portions post their attributable V once; finalized portions make zero calls; unknown fate remains a gap |
| cp_followup | Add actual resource quantities through their owning protocols once; replace only matching remaining forecast by incremental actual completion or post its versioned delta; pending scope remains explicit; no lifetime fraction |
| cp_waste | Site_next=O_site+G-D+J_site; transit_next=O_transit+D-R_receipt+J_transit; operator_next=O_operator+R_receipt-T+J_operator; each compartment nonnegative; internal paired adjustments cancel; openings/returns never generate new waste |
| cp_treatment | Expand only incremental completed input/S once under original generating Q; preserve prior actuals; replace matched remaining forecast or post actual-minus-matched-forecast delta once; do not redispatch already received material |
| cp_result | Y=(sum(q_j/S_j*E_supplier_j)+V_carried+E_direct+E_prior)/Q; divide Q once at the end; outputs/finalized physical movements never expand; unknown provenance leaves full result unavailable |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_energy | service_electricity | P=end-start or sum(W*h)/1000; allocate before conversion; E_MJ=3.6*P*h_c/H, or 3.6*exclusive kWh; Q is not divided here | start; end; W; h; P; h_c; H; original Q | Cohort-native MJ | ghg-product-2011 |
| calc_asset | desktop_workstation | Apply allocation_asset guards and exclusive native/carried branch; d=0 preserves state; positive draw reduces C; revise C only prospectively; settle retirement residual once | N0; R; V; C; d; original stage ID; original beneficiary ID; original Q; prior posting links; supplier S; capacity evidence; retirement responsibility | Native D or carried D_V and remaining state | ghg-product-2011 |
| calc_stock | drawing_paper; drawing_ink | For each atomic lot K=O+A+J_stock-U-B-L; classify U+B+L by original eligible native, carried or finalized portion; only eligible native q calls its supplier; transfers preserve history | O; A; J_stock; U; B; L; K; original lot ID; original cohort ID; original Q; original stage ID; N0; R; V; prior posting links; supplier S; loss fate | Native cohort kg or directly posted carried vector; physical closing stock | ghg-product-2011 |
| calc_custody | waste streams | Site_next=O_site+G-D+J_site; transit_next=O_transit+D-R_receipt+J_transit; operator_next=O_operator+R_receipt-T+J_operator; validate each intermediate state and paired adjustment | O_site; O_transit; O_operator; G; D; R_receipt; T; J_site; J_transit; J_operator; original generating cohort ID; original generating Q; paired parent IDs; segment IDs; posting keys | Three separately conserved custody balances | ghg-product-2011 |
| calc_settlement | treatment and finite duties | Retain prior actuals; actual incremental vector replaces only matched remaining forecast scope/version or add actual-minus-matched-forecast delta once; pending unmatched scope persists | original duty ID; original generating cohort ID; original Q; incremental completion; prior actual keys; matched forecast version and scope; pending scope; forecast vector; actual vector; unique settlement key; resource links | Versioned actual/pending result without repeated cumulative completion | ghg-product-2011 |
| calc_result | eligible input quantities and cohort result | Y=(sum(q_j/S_j*E_supplier_j)+V_carried+E_direct+E_prior)/Q; q_j excludes outputs and finalized/carried native movements; E_prior includes reporting-cohort prior posts once; reference output=1 | q_j; S_j; E_supplier_j; V_carried; E_direct; E_prior; original cohort ID; original Q | Environmental vector per one reference service; native exchanges remain separately inspectable | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

The sum is over eligible upstream inputs only. Every vector component retains its identity, unit, compartment and supplier scope. Environmental vectors can be signed; physical native quantities cannot. Displaying q/Q is an equivalent reporting view, not a second normalization before calc_result. Unknown supplier factors or histories make the cumulative result unavailable, not zero.

### Synthetic ledger checks, not empirical defaults

All following numbers and supplier vectors are expressly synthetic. Scalar component X means one abstract environmental component in unit uX; it is not CO2 or a measured emission. Cohort A has original Q=2 and accepted issue keys A1,A2. A 40 kWh shared pool has complete drivers A=2 h and other responsible cohorts B=6 h, including their actual idle/rework assignments: A receives 10 kWh=36 MJ. Synthetic electricity supplier S=12 MJ and E_supplier=3 uX gives 9 uX before Q. An exclusively used local desktop stage has N0=1 Item(s), native R=0.6, finalized historical quantity 0.4, C=60 h and actual A draw d=10 h: D=0.1 Item(s), R_next=0.5, C_next=50 h. Immutable historical beneficiary B has original Q_B=1, posting key B-old, and synthetic original supplier v0 S=1 Item(s), E=10 uX, so its 0.4 manufacture posted 4 uX to B; it is not copied to A or revalued. Current remaining native stage uses distinct synthetic supplier v1 S=2 Item(s), E=20 uX, giving A 1 uX. Manufacture already posted is unrelated to payment. If that historical beneficiary/vector were unknown, a whole-history total would remain unavailable.

A finite correction event F-A has deadline day 30. Its actual interval draws another d=2 h from this same real desktop stage: D=0.5*2/50=0.02, R_next=0.48, C_next=48; manufacture adds 0.2 uX. Its measured electricity is an additional exclusive 1 kWh=3.6 MJ, adding 0.9 uX. Actual host job H-A is 2 h with S=4 h and E=8 uX, adding 4 uX; the synthetic supplier explicitly includes its hardware, electricity, cooling, storage and facility, so no separate duplicate local inputs represent them. Actual network transfer is 1 GB with compatible S=2 GB and E=2 uX, adding 1 uX, including the named network segment hardware and energy. No new equipment purchase occurred; the linked workstation and supplier inclusions still represent actual resources. Required printing equipment and other actual resources must similarly be included or disclosed as gaps; the arithmetic below is only the represented-resource subtotal. Before completion F-A had forecast 1.5 uX for exactly this remaining duty; replace it with actual 0.2+0.9+4+1=6.1 uX, a +4.6 uX versioned delta, and zero pending F-A scope. Do not retain the forecast alongside that actual. Other unmatched duties remain pending.

A paper lot has O=0.8 kg usable opening stock (not previously physically consumed), A=1.0 kg, measured signed J_stock=-0.1 kg transfer to a linked external stock account, U=1.0 kg useful substrate, B=0.2 kg substrate in spoiled prints, L=0.1 kg unused irreversible loss and K=0.4 kg. Thus 0.8+1-0.1-1-0.2-0.1=0.4. The transferred 0.1 retains its original stage history and creates no manufacturing draw. The eligible 1.3 kg U+B+L is split into 0.3 kg whose manufacture was previously finalized to A with original Q=2, posting A-paper-old and synthetic v0 S=1 kg/E=1 uX, contributing immutable 0.3 uX to A, and 1.0 kg still-unexpanded native portion, synthetic current v1 S=2 kg/E=2 uX, adding 1 uX. Do not call suppliers for finalized 0.3 kg again. The original 1.8 kg lot history reconciles finalized manufacture 0.3 plus remaining eligible stock 1.5 before the transfer/use; afterward native remainder is 0.4 onsite plus 0.1 transferred. The ink lot has O=0.03 kg, A=0.02, J_stock=0, U=0.02 useful mixture, B=0.005 in spoilage, L=0.005 unused loss and K=0.02. Its native 0.03 kg times synthetic S=0.1 kg/E=1 uX adds 0.3 uX. Lost ink L has unknown actual fate and remains a specific unresolved 0.005 kg ink-loss route; it is not an air emission. Spoiled printed waste is separately measured gross 0.205 kg, consistent in this synthetic example with 0.2 substrate+0.005 ink; that equality is not a default ink fraction.

For A's unprinted waste, original Q=2 and historical waste cohort ID A are explicit: O_site=0.2 kg, O_transit=0.1, O_operator=0.1; new G=0.1, D=0.2, R_receipt=0.25, T=0.15, all J=0. Closing site=0.1, transit=0.05 and operator=0.2 kg: each nonnegative and total 0.35=opening 0.4+new0.1-completed0.15. Actual pulping uses synthetic completed-input S=0.5 kg/E=2 uX: 0.15 gives 0.6 uX. Remaining 0.35 kg has matched forecast 1.4 uX. Later dispatch only onsite 0.1, receive 0.15 including existing transit, and complete 0.35 including operator pending: all compartments become zero. The incremental actual 1.4 replaces remaining forecast 1.4 while preserving prior actual 0.6; cumulative completed treatment=0.5 kg and 2 uX. No redispatch of already received material. The separate printed stream G=0.205 kg closes initially onsite=0.205 with no dispatch, receipt or completion and a synthetic matching shredding forecast 0.41 uX (S=0.5 kg/E=1 uX). Later dispatch=receipt=completion=0.205 yields zero in each compartment, replacing its forecast with incremental actual 0.41. Downstream printed shred handling remains a named gap, so this is not a complete end-of-life result.

An isolated paired unprinted-waste return challenge uses different cohort Z/Q_Z=3 and segment IDs Z-return-out/Z-return-in under parent Z-return: operator starts 0.04 kg. Departure uses J_operator=-0.04 and J_transit=+0.04; arrival uses J_transit=-0.04 and J_site=+0.04. All base movements and G/T are zero. After departure site/transit/operator=0/0.04/0; after arrival=0.04/0/0. Internal adjustments sum zero, with no new generation, manufacture or treatment. This is separate from A's balances.

A's final represented-resource subtotal is (9+1+6.1+1+0.3+0.3+2+0.41)/2=10.055 uX/reference package, where the first 0.3 is immutable A-paper-old and the second 0.3 is new ink. B-old is excluded from A's sum but retained in history. Final actual treatment replaces its forecasts once. The subtotal excludes the disclosed ink-loss fate and downstream shred routes and any actual resource lacking evidence; a complete environmental result is unavailable until such gaps close. An alternative carried asset branch, separate from the above scalar subtotal, has ordered components [X in uX, Y in uY], original vector [10,-2], finalized B posting [4,-0.8], remaining V=[6,-1.2], C=60,d=10: draw=[1,-0.2], remaining=[5,-1], C_next=50. No native manufacture call occurs. A prospective revision to C=100 preserves [5,-1] and history; a later d=20 draws [1,-0.2], leaving [4,-0.8], C=80. Alternatively immediate retirement after the first draw settles [5,-1] to documented responsible cohorts; it cannot then reuse that residual. These are alternative branches, not additional A base totals.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | reference service | Full function, residual reasoning, specifications, extent, quality, version, period, Q and finite duties are mandatory together | Contract and acceptance audit |
| quality_completeness | actual resource routes | Inspect each actual hardware, power, host, network, facility and physical route; distinguish absence, inclusion, finalized state and missing evidence; no unmeasured resource is zero | Process map, supplier scope and gap register |
| quality_identity | UUIDs and supplier references | Exact actual UUID identity and compatible property/unit support; count support does not establish service identity; unresolved flow/support fields remain unavailable | Direct official objects and actual supplier references |
| quality_history | stocks, assets and waste | Preserve original IDs, Q, supplier versions, beneficiary postings and every signed adjustment; no retroactive rebasing | Reconciled immutable ledgers and custody timestamps |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_function | declared service and related resources | Reject missing qualifiers, nonpositive/nonfinite original Q, duplicated accepted issues or unsupported residual applicability. Keep distinct service functions and excluded design/data activities separate. | un-cpc3-2025; ghg-product-2011 |
| validate_inventory | declared service and related resources | Check every atomic row against an owned protocol, exact unit/property and actual supplier inclusion. Zero/unknown, direct/waste output/input, eligible native/carried/finalized, and current/prior contributions must remain distinct. Unresolved identities, attribution, ink-loss fates, treatment routes or resource inclusions block a complete result. | ghg-product-2011 |
| validate_conservation | declared service and related resources | Validate all finite physical states before zero-draw branches; reconcile stock adjustments, original manufacturing histories, all-beneficiary allocations and each waste custody compartment. Match actual increments to remaining forecast version/scope; add reporting-cohort prior vectors once, expand eligible inputs once and divide original Q once. Independent scientific and translation review remain required. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate service-production methodology; a concrete package requires its own completeness and review assessment |
| downstream_use | secondary_dataset; background_dataset, only after actual package qualification |
| allowed_use | Qualified service-production inventory with explicit function, resources, history, finite duties and route coverage |
| excluded_use | Automatic design-performance claims, construction/operation inventory, avoided benefits, automatic residual classification or approval from arithmetic alone |
| required_metadata | All reference qualifiers, source versions, native units, supplier references and inclusions, original cohort histories, resource map and settlement keys |
| required_quality_disclosure | Unverified service/flow/support identity, missing factors, supplier overlap, pending duties and waste, scenario versions and excluded routes; no claim of complete result from a partial subtotal |
| update_trigger | Changed function/specifications/quality/version, duty period, resource configuration, supplier boundary, capacity evidence, actual treatment or new scientific/translation review |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), complete selected original pages 404-413, 421-424, 431-436 | Parent, leaf and neighboring classification boundaries only; explicit specification-based drafting and excluded data compilation; no environmental factors |
| ghg-product-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), original PDF pages 30,33,38,44,64,65 | General service functional unit, disclosed boundary, attribution and allocation principles only; detailed ledgers and conditional resource map are authored candidate policy, not source-prescribed lifetimes, factors or universal processes |
