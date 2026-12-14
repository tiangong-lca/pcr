---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.direct-marketing-and-direct-mail-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Direct marketing and direct mail services

## 1. Scope and Applicability

This record covers the complete provider-independent category of developing and organizing direct-to-consumer advertising campaigns, including direct mail and telemarketing, rather than mass-media communication. It covers campaign brief and audience specification, direct message development, channel organization, actually included execution, documented handover and finite contracted correction/reconciliation. Targeted electronic channels may be included where the actual service meets this direct-consumer function; an exemplar inventory is not a platform restriction. Stand-alone mailing operations, independent call-centre provision, full-service general advertising and sale/brokerage of media space remain distinct products, while actual purchased compatible components remain upstream inputs.

UN CPC explanatory notes p430 identify83612 and its direct-mail/telemarketing function. The same source cross-references advertising mailing as85953 in83619, but its actual p458 lists85934 Mailing services (envelope addressing, stuffing, sealing, metering and mailing); p458 also lists85921 call-centre services including telemarketing. Preserve this source-internal numbering ambiguity rather than creating a positive mapping. Here the semantic distinction is campaign development/organization versus stand-alone operational mailing or call-centre provision. Source code alone cannot resolve a mixed contract. [un-cpc-2025]

GHG Product Standard supports general service magnitude/duration/quality, attributable-boundary disclosure and allocation principles. ITU-T L.1410 applies only to actual ICT subresources and supports compatible scope, actual use, hardware/software/energy completeness and overlap avoidance. Detailed cohort, stage, capacity, stock, custody and event-ledger rules below are explicit candidate authored policy built on those general principles, not claims of verbatim source requirements, universal service factors, legal compliance or whole-standard conformity.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.direct-marketing-and-direct-mail-services |
| classification_refs | CPC 3.0 83612 |
| covered_products | Direct-consumer campaign development and organization across providers: direct mail, telemarketing and actually specified compatible direct channels |
| excluded_products | Standalone mailing operations; independent call-centre operation; general full-service advertising; mass-media placement or space brokerage; client advertised product manufacture/use except separately declared study modules |
| representative_product | One documented direct-consumer campaign with specified direct-mail and/or telemarketing work and finite handover duties |
| production_route | Brief → message and audience work → organize actual channels → execute included work → handover → finite included reconciliation |
| market_state | Provider-to-client contracted service; observed execution and acceptance conditions declared |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the specified campaign development and organization service, including only declared execution and finite duties |
| How much | One completed declared campaign; original cohort Q is the finite positive count of equivalent completed campaigns |
| How well | Match agreed audience/channel/message scope, deliverables, acceptance evidence, actual status and disclosed gaps; no guaranteed exposure or sales |
| How long or cycle | Declared campaign dates and finite included correction/reconciliation deadline; no universal duration |
| reference_flow_link | campaign_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Direct marketing campaign development and organization service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | campaign scope and deliverables; original cohort Q and completed-count evidence; direct channel and provider role; audience specification and geography; campaign dates and finite duty deadline; actual acceptance and delivery/contact statuses; supplier inclusions and reference bases; allocation and asset/stock histories; actual/pending/scenario route gaps |

All qualifiers must be declared in the actual dataset metadata or equivalent fields. Count support establishes a count basis only, not this service flow identity. A completed campaign is not a count of recipients, purchased mailpieces, calls or sales.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | campaign_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount1; original finite Q>0 completed equivalent campaigns; normalized inventory per one campaign |
| native_dimensions | All input quantities | Actual native property | MJ; kg; Item(s); h; min; m3 | Do not collapse energy, product mass, physical count, time or water volume; conversions require collected compatibility evidence |
| one_normalization | All final vectors | Declared vector components | per campaign | Allocate native cohort quantities first; eligible upstream input q/S, plus direct/carried vectors; divide original Q once |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented client brief plus actual starting physical stock, configured assets, original histories and pending waste/events |
| starting_condition_role | Foreground collection boundary, not exemption from upstream manufacture |
| product_classification_scope | Semantic direct-consumer development/organization category; source mailing-number conflict disclosed in section1 |
| recursive_input_rule | External same-category service only for distinct nonoverlapping scope, with compatible supplier reference |
| upstream_dataset_requirement | Exact product/service identity, original manufacture eligibility, entry/exit scope, period/geography, unit and finite positive supplier S |
| disclosure | Original Q, partial-service boundary, delivered-material downstream, capital/use phases, supplier inclusions, pending events/waste, actual versus scenarios and unresolved routes |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | Category boundary | Cover development and organization of direct-to-consumer advertising across providers, including direct mail, telemarketing and other actually specified direct channels, rather than mass media. Campaign organization is distinct from stand-alone media brokerage, general advertising planning, mailing execution and call-centre support. Actual compatible purchased components remain inputs. | un-cpc-2025 |
| b_upstream | All upstream inputs | Use supplier product, geography, period, technology, entry/exit scope, property, unit and reference S that match each input. Same-category purchased campaign work is an external input with its own nonoverlapping scope, never recursive reconstruction of the same activity. Customer-supplied paper/equipment retains attributable manufacture or a disclosed gap regardless of payment. | ghg-product-2011 |
| b_extent | Service boundary and full study | Declare the ordered campaign starting brief, actual in-scope development/execution and documentary handover, plus finite included correction/reporting deadline. Keep recipient device use, delivered-material end-of-life and client product manufacture/use separate as actual or scenario modules when required by the study goal. A service-gate inventory is a disclosed partial study, not automatically complete cradle-to-grave; excluded attributable stages need reasons and uncertainty. | ghg-product-2011 |
| b_inventory | Actual route completeness | The specific inventory examples do not limit the category. Survey actual paper grades, components, inks, adhesives, carriers, devices, fuels, cooling chemicals, direct species and waste streams. Add one precise card and owned protocol for each actual missing exchange and its specific route; unknown is a scope gap, not zero or a generic selector. Do not assume a cartridge recipe, chemical percentage, lifespan, emission factor or waste route. | ghg-product-2011; itu-l1410-2024 |
| b_obligation | Finite duties | cp_followup_event is a nonexchange event register, not purchased support. Bind actual correction, return reconciliation or suppression reporting to original campaign Q, deadline and performing-process resource rows. Retain pending scope, matched scenario version and once-only settlement key. Operational or historical waste treatment remains with original waste-generating Q; never assign it generic durable-asset lifetime fractions. | ghg-product-2011 |
| b_claims | Interpretation and privacy | Actual handover, postal acceptance, delivery, telephone connection, consumer contact, impressions and sales are different measurements. Never infer one from another or claim environmental credits from advertising revenue, brand value or conversion. Keep only necessary de-identified evidence; actual privacy/permission duties must come from applicable reviewed records, not invented current law. Intervention or avoided-impact claims require their own justified counterfactual and goal/scope. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| plan | Campaign development and organization | required | All direct-consumer campaign strata | Brief, audience definition, message development, channel organization and documented handover | Original cohort Q; only final campaign output has reference1 |
| mail | Direct-mail execution | conditional | Physical direct-mail work is included | In-house printing or purchased preparation, postal handover and returned-mail custody | Original cohort Q; only final campaign output has reference1 |
| call | Telemarketing execution | conditional | Telephone campaign work is included | Attempts, connection, actual contact and reporting remain distinct | Original cohort Q; only final campaign output has reference1 |
| facility | Shared working environment | required | Attributable office or home working resources | Separate residual shared resources from directly metered campaign resources | Original cohort Q; only final campaign output has reference1 |
| followup | Finite internal correction and reconciliation | conditional | Contract includes finite post-handover duties | Actual internal work for original campaign cohort | Original cohort Q; only final campaign output has reference1 |
| treatment | Waste custody and specific completed treatment | conditional | Waste generated or historical stored waste receives treatment | Custody stages and actual supplier stage completion | Original cohort Q; only final campaign output has reference1 |
| delivery | Campaign delivery | required | Documented completed campaign handover | Final reference output only; no upstream call | Original cohort Q; only final campaign output has reference1 |

### Process: Campaign development and organization (`plan`)

#### Inputs

##### Product flows

###### Alternating current (`plan_electricity`)

Allocated measured electricity in MJ; exclude intervals charged to other process rows. Includes planning and original handover reporting, not follow-up reporting.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated measured electricity in MJ; exclude intervals charged to other process rows. Includes planning and original handover reporting, not follow-up reporting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plan_electricity`
- Sources: `ghg-product-2011`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_plan_electricity)
  - Upper: max(H_plan_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for plan_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop personal computer, complete configured unit (`plan_desktop`)

Eligible unexpanded native manufacturing draw D only; carried vector D_V posts directly and is not an Item(s) quantity

- Selected flow: Desktop personal computer, complete configured unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Eligible unexpanded native manufacturing draw D only; carried vector D_V posts directly and is not an Item(s) quantity
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plan_desktop`
- Sources: `ghg-product-2011`; `itu-l1410-2024`

###### Hosted virtual machine operation, 4 vCPU and 16 GiB RAM (`hosted_vm`)

Measured provisioned hours for this exact VM configuration and actual campaign workload; distinguish used, reserved and charged hours

- Selected flow: Hosted virtual machine operation, 4 vCPU and 16 GiB RAM
- Flow property / unit: Duration / h
- Amount rule: Measured provisioned hours for this exact VM configuration and actual campaign workload; distinguish used, reserved and charged hours
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosted_vm`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Discarded desktop personal computer (`desktop_waste`)

Actual discarded measured configuration mass; storage awaiting redeployment is not waste by default

- Selected flow: Discarded desktop personal computer
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual discarded measured configuration mass; storage awaiting redeployment is not waste by default
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_desktop_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_desktop_waste)
  - Upper: max(H_desktop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for desktop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Direct-mail execution (`mail`)

#### Inputs

##### Product flows

###### Alternating current (`mail_electricity`)

Allocated measured electricity in MJ; exclude intervals charged to other process rows. In-house printing and inserting only; supplier-owned operations belong to purchased service, not this meter.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated measured electricity in MJ; exclude intervals charged to other process rows. In-house printing and inserting only; supplier-owned operations belong to purchased service, not this meter.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mail_electricity`
- Sources: `ghg-product-2011`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_mail_electricity)
  - Upper: max(H_mail_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for mail_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated woodfree printing paper, 80 g/m2 (`letter_paper`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Actual stock consumption and irreversible unused loss; this conditional grade exemplar does not prescribe a composition fraction or category limit

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual stock consumption and irreversible unused loss; this conditional grade exemplar does not prescribe a composition fraction or category limit
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_letter_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_letter_paper)
  - Upper: max(H_letter_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for letter_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Unbleached kraft-paper windowless envelope (`kraft_envelope`)

Actual consumption and irreversible unused loss for this envelope specification; count-to-mass uses measured lot mean and sampling uncertainty

- Selected flow: Unbleached kraft-paper windowless envelope
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual consumption and irreversible unused loss for this envelope specification; count-to-mass uses measured lot mean and sampling uncertainty
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_kraft_envelope`
- Sources: `ghg-product-2011`

###### Black dry electrophotographic toner cartridge, complete housing and charge (`black_cartridge`)

Whole-cartridge manufacturing share, not inferred from toner charge consumption alone; record exact model and included parts

- Selected flow: Black dry electrophotographic toner cartridge, complete housing and charge
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Whole-cartridge manufacturing share, not inferred from toner charge consumption alone; record exact model and included parts
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_black_cartridge`
- Sources: `ghg-product-2011`

###### Monochrome electrophotographic laser printer, complete unit (`mail_printer`)

Guarded manufacture draw of actual configured printer, using actual page/impression capacity history; not office calendar life by default

- Selected flow: Monochrome electrophotographic laser printer, complete unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Guarded manufacture draw of actual configured printer, using actual page/impression capacity history; not office calendar life by default
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mail_printer`
- Sources: `ghg-product-2011`

###### Envelope addressing, stuffing, sealing, metering and postal-handover service (`mail_preparation`)

Actual completed prepared envelopes of declared size and work scope; supplier inclusions distinguish paper, envelope, printing, transport and treatment

- Selected flow: Envelope addressing, stuffing, sealing, metering and postal-handover service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual completed prepared envelopes of declared size and work scope; supplier inclusions distinguish paper, envelope, printing, transport and treatment
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mail_preparation`
- Sources: `ghg-product-2011`

###### Addressed letter postal conveyance, domestic standard letter (`letter_post`)

Actual mailpieces accepted for the exact supplier transport service basis; receipt-only or completed-delivery basis must match supplier S, with delivery status separately evidenced

- Selected flow: Addressed letter postal conveyance, domestic standard letter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual mailpieces accepted for the exact supplier transport service basis; receipt-only or completed-delivery basis must match supplier S, with delivery status separately evidenced
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_letter_post`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_letter_post)
  - Upper: max(H_letter_post)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for letter_post
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded unprinted uncoated woodfree printing paper (`paper_waste`)

Newly discarded unprinted stock of this paper grade, including irreversible unused loss and pre-print blank trim. Printed spoilage and returned printed mail are excluded from this atomic stream and require separate exact gross ink-bearing waste and compatible treatment cards.

- Selected flow: Discarded unprinted uncoated woodfree printing paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly discarded unprinted stock of this paper grade, including irreversible unused loss and pre-print blank trim. Printed spoilage and returned printed mail are excluded from this atomic stream and require separate exact gross ink-bearing waste and compatible treatment cards.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

###### Discarded unbleached kraft-paper envelope (`envelope_waste`)

Newly discarded envelope mass; keep paper and envelope streams separately identifiable

- Selected flow: Discarded unbleached kraft-paper envelope
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly discarded envelope mass; keep paper and envelope streams separately identifiable
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_envelope_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_envelope_waste)
  - Upper: max(H_envelope_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for envelope_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent black dry-toner cartridge with residual charge (`cartridge_waste`)

Actual gross discarded cartridge mass with separately measured housing and residual powder; no assumed powder air fate

- Selected flow: Spent black dry-toner cartridge with residual charge
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual gross discarded cartridge mass with separately measured housing and residual powder; no assumed powder air fate
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cartridge_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cartridge_waste)
  - Upper: max(H_cartridge_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cartridge_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded monochrome electrophotographic laser printer (`printer_waste`)

Actual newly discarded complete unit mass; retirement manufacture residual is settled separately, not new manufacture

- Selected flow: Discarded monochrome electrophotographic laser printer
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual newly discarded complete unit mass; retirement manufacture residual is settled separately, not new manufacture
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_printer_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printer_waste)
  - Upper: max(H_printer_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printer_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Telemarketing execution (`call`)

#### Inputs

##### Product flows

###### Alternating current (`call_electricity`)

Allocated measured electricity in MJ; exclude intervals charged to other process rows. Actual operator workstation and dialling equipment, including failed calls where attributable.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated measured electricity in MJ; exclude intervals charged to other process rows. Actual operator workstation and dialling equipment, including failed calls where attributable.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_call_electricity`
- Sources: `ghg-product-2011`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_call_electricity)
  - Upper: max(H_call_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for call_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Wired USB telephony headset, complete unit (`call_headset`)

Guarded native manufacture draw, with carried vector separately posted

- Selected flow: Wired USB telephony headset, complete unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Guarded native manufacture draw, with carried vector separately posted
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_call_headset`
- Sources: `itu-l1410-2024`

###### Outbound telephone voice-network carriage service (`voice_network`)

Actual supplier-defined carried minutes, distinguishing signalling, connected time, rounded billable duration and successful consumer contact

- Selected flow: Outbound telephone voice-network carriage service
- Flow property / unit: Duration / min
- Amount rule: Actual supplier-defined carried minutes, distinguishing signalling, connected time, rounded billable duration and successful consumer contact
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_voice_network`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Discarded wired USB telephony headset (`headset_waste`)

Actual newly discarded headset mass, retaining included cable/control scope

- Selected flow: Discarded wired USB telephony headset
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual newly discarded headset mass, retaining included cable/control scope
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_headset_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_headset_waste)
  - Upper: max(H_headset_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for headset_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Shared working environment (`facility`)

#### Inputs

##### Product flows

###### Alternating current (`facility_electricity`)

Allocated measured electricity in MJ; exclude intervals charged to other process rows. Office lighting, cooling and other residual loads after direct campaign submeters; no unmeasured refrigerant assumed zero.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated measured electricity in MJ; exclude intervals charged to other process rows. Office lighting, cooling and other residual loads after direct campaign submeters; no unmeasured refrigerant assumed zero.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility_electricity`
- Sources: `ghg-product-2011`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_facility_electricity)
  - Upper: max(H_facility_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for facility_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District hot-water heat at customer heat exchanger (`district_heat`)

Actual heat meter reading, with evidenced physical heat-network conveyance/distribution boundary

- Selected flow: District hot-water heat at customer heat exchanger
- Flow property / unit: Energy / MJ
- Amount rule: Actual heat meter reading, with evidenced physical heat-network conveyance/distribution boundary
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_district_heat`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_district_heat)
  - Upper: max(H_district_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for district_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Municipally supplied potable water (`potable_water`)

Actual attributable delivered potable water; no default sewer ratio

- Selected flow: Municipally supplied potable water
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable delivered potable water; no default sewer ratio
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_potable_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_potable_water)
  - Upper: max(H_potable_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for potable_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Domestic sanitary wastewater (`sanitary_wastewater`)

Measured new sanitary wastewater discharge; do not infer from delivered water alone

- Selected flow: Domestic sanitary wastewater
- Flow property / unit: Volume / m3
- Amount rule: Measured new sanitary wastewater discharge; do not infer from delivered water alone
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sanitary_wastewater`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sanitary_wastewater)
  - Upper: max(H_sanitary_wastewater)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for sanitary_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite internal correction and reconciliation (`followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Allocated measured electricity in MJ; exclude intervals charged to other process rows. Only actual finite correction, suppression reconciliation or reporting after original handover, linked to cp_followup_event.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated measured electricity in MJ; exclude intervals charged to other process rows. Only actual finite correction, suppression reconciliation or reporting after original handover, linked to cp_followup_event.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_followup_electricity`
- Sources: `ghg-product-2011`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop personal computer, complete configured unit (`followup_desktop`)

Manufacturing draw for actual follow-up intervals on the same conserved asset ledger; disjoint from plan_desktop

- Selected flow: Desktop personal computer, complete configured unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Manufacturing draw for actual follow-up intervals on the same conserved asset ledger; disjoint from plan_desktop
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_followup_desktop`
- Sources: `ghg-product-2011`; `itu-l1410-2024`

### Process: Waste custody and specific completed treatment (`treatment`)

#### Inputs

##### Product flows

###### Dry mechanical shredding and baling of discarded unprinted uncoated woodfree printing paper (`paper_shredding`)

Actual gross mass of accepted unprinted uncoated woodfree printing-paper waste whose dry shredding and baling stage is completed; reception alone is insufficient. Match this unprinted feedstock, actual moisture/contamination specification and exact completed-input supplier S; printed ink-bearing waste is excluded. No pulping, deinking or final recycling claim

- Selected flow: Dry mechanical shredding and baling of discarded unprinted uncoated woodfree printing paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual gross mass of accepted unprinted uncoated woodfree printing-paper waste whose dry shredding and baling stage is completed; reception alone is insufficient. Match this unprinted feedstock, actual moisture/contamination specification and exact completed-input supplier S; printed ink-bearing waste is excluded. No pulping, deinking or final recycling claim
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_shredding`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_shredding)
  - Upper: max(H_paper_shredding)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_shredding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aerobic activated-sludge treatment of domestic sanitary wastewater (`sanitary_treatment`)

Measured input volume whose defined screening, biological aeration and clarification stages are completed; actual supplier inclusions govern

- Selected flow: Aerobic activated-sludge treatment of domestic sanitary wastewater
- Flow property / unit: Volume / m3
- Amount rule: Measured input volume whose defined screening, biological aeration and clarification stages are completed; actual supplier inclusions govern
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sanitary_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sanitary_treatment)
  - Upper: max(H_sanitary_treatment)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for sanitary_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Campaign delivery (`delivery`)

#### Outputs

##### Product flows

###### Declared campaign reference (`campaign_output`)

- Selected flow: Direct marketing campaign development and organization service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_campaign_output`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

No default direct elementary emission is populated. Actual emissions require exact species/compartment cards and measurement/model evidence. Asset wastes and cartridge residues have no universal treatment route here; any actual treatment other than the two specific conditional stage cards requires its own precise input and completed-input reference. Undisclosed actual missing routes invalidate completeness.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Subdivision and residual pools | Directly assign measured resources first; subtract direct draws before allocating residual shared pools. For positive pool native quantity A, finite nonnegative drivers w_i require finite W=sum(w_i)>0 and q_i=A*w_i/W. Include all beneficiaries and route failure/rework/idle responsibility to actual responsible output cohorts; a zero-output intermediate is not a final sink. Known A=0 bypasses division; unknown is not zero. Justify physical drivers, alternatives and sensitivity; economic fallback needs relationship evidence. | ghg-product-2011; itu-l1410-2024 |
| a_stage | Stage eligibility and single normalization | For every original manufacture portion choose exactly one state: finalized previously, eligible unexpanded native, or already-expanded carried vector V. Keep physical movements nonexpandable for posted/carried portions. Allocate cohort-native inputs first, expand only eligible upstream product/service INPUT q_native/S using finite S>0 with compatible property/unit/scope, add direct and carried vectors once, then divide original finite Q>0 once. Supplier vector B has its own declared reference S; V is not S. Waste generation outputs and direct elementary emissions make zero supplier calls; actual specific treatment is a separate input. Reference output is fixed at one. | ghg-product-2011 |
| a_asset | Assets and whole cartridges | Before EVERY native, carried or zero branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original manufacture histories and finite signed V components. Valid d=0 preserves R,V,C/history without division even C=0 with burden remaining. Positive d requires C>0. Native D=R*d/C,R_next=R-D or mutually exclusive carried D_V=V*d/C,V_next=V-D_V; C_next=C-d. Known-zero burden bypasses division after validation but positive use still reduces C. Original N0 equals finalized native history plus remaining native R on its own native account. Carried account has no eligible R for already-expanded manufacture. Preserve original vector component units/compartments. | ghg-product-2011; itu-l1410-2024 |
| a_revision | Capacity revision and retirement | Evidence-backed prospective capacity revision changes C only, preserving N0, finalized history, R and every signed V component; it cannot copy R from another account or rewrite past allocation. A positive draw with C=0 and remaining burden requires prior evidenced revision or retirement settlement. At retirement assign all residual native/carried burden to evidenced actual responsible beneficiary cohorts with positive denominator; unresolved responsibility remains a gap. Immediate retirement and continued-use revision are alternative branches, never both. | ghg-product-2011 |
| a_stock | Existing stock and losses | Separate historical physical consumption from finalized manufacture; opening physical stock comes from actual physical history. Consume/loss of stock whose manufacture was finalized makes no new call; eligible unexpanded consumption AND irreversible unused loss call the compatible manufacture supplier once; carried consumption/loss posts its conserved vector once. Paired returns/refills preserve custody and stage identity. A gross product/component or mixture/component basis cannot be substituted without measured composition. Unknown loss fate is not air. | ghg-product-2011 |
| a_waste | Waste generation, custody and treatment | For each stream and original cohort: onsite_close=onsite_open+new_generation-dispatch; transit_close=transit_open+dispatch-receipt; operator_close=operator_open+receipt-completion. Record any actual return/transfer/loss separately with paired custody and fates. Historical opening waste is not regenerated and may receive current treatment with its original Q. Completion means completion of the exact supplier stage, not custody receipt. Retain pending/unresolved downstream routes, without universal treatment or recycling credits. Actual incremental completion replaces the matched remaining scenario once, or posts one explicit version delta; never retain forecast and its actual replacement. | ghg-product-2011 |
| a_internal | Internal events and completion | Finite included follow-up work uses actual internal resource cards and owned protocols, not purchased sessions. Preserve original event ID and Q, deadline, performing process, disjoint resource intervals, pending work, matched forecasts and unique posting keys. Partial completion replaces only its matched part; final incremental completion replaces the remainder while retaining previous actuals. A later new campaign or open-ended consumer product use is a separate cohort, not an unbounded continuation. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_plan_electricity | plan | plan_electricity | Measured resource/ledger record | meter ID; start/end readings kWh; interval start/end; device IDs; measured W; active/idle hours; cohort IDs; follow-up event IDs; shared drivers; directly submetered deductions | Read calibrated electricity submeters; if unavailable integrate measured power states and actual logged hours, retaining uncertainty Mandatory aggregation calculation: Convert kWh*3.6 to MJ; measured W*h/1000 gives kWh; allocate only residual pool to all beneficiaries, including failure and idle responsibility | MJ | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Meter calibration, raw interval logs and no-overlap reconciliation |
| cp_plan_desktop | plan | plan_desktop | Measured resource/ledger record | asset ID; make/model; CPU; memory GiB; storage capacity; included display/peripherals; original stage ID; N0; finalized native history; R; carried V and component units; C; draw d; activity-state history; current and future beneficiary cohorts; previous posting keys; retirement decision | Reconcile actual asset register to invoices and physical configuration; measure occupied/use capacity with serial-number logs; retain original manufacture stage eligibility and history Mandatory aggregation calculation: Apply asset_native or asset_carried to this exact manufacture stage; physical movements already posted or carried make zero new supplier calls; do not use a fabricated one-machine mass | Item(s) | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Configuration bill, serial history, capacity evidence and original posting reconciliation |
| cp_hosted_vm | plan | hosted_vm | Measured resource/ledger record | instance ID; vCPU count; memory GiB; region; provisioned hours; storage GiB*h; network boundary; provider included energy/hardware; task logs; campaign share; exclusions | Export provider resource-use report and match instance configuration, task timestamps and actual included service scope Mandatory aggregation calculation: Allocate provisioned hours by evidenced workload or reserved capacity; compatible supplier includes same hardware, energy and storage boundary; add separate actual storage/network cards where excluded | h | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Provider configuration, usage export, supplier system boundary and overlap check |
| cp_mail_electricity | mail | mail_electricity | Measured resource/ledger record | meter ID; start/end readings kWh; interval start/end; device IDs; measured W; active/idle hours; cohort IDs; follow-up event IDs; shared drivers; directly submetered deductions | Read calibrated electricity submeters; if unavailable integrate measured power states and actual logged hours, retaining uncertainty Mandatory aggregation calculation: Convert kWh*3.6 to MJ; measured W*h/1000 gives kWh; allocate only residual pool to all beneficiaries, including failure and idle responsibility | MJ | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Meter calibration, raw interval logs and no-overlap reconciliation |
| cp_letter_paper | mail | letter_paper | Measured resource/ledger record | lot ID; actual grade/model; original acquired quantity; historically physically consumed; physical opening; receipts; consumption; irreversible unused loss; physical closing; returns/transfers; original manufacture portions finalized/native/carried; stock V; loss fate and evidence; cohort responsibility | Weigh actual lot movements with calibrated balance; reconcile purchase, issue, return and physical stock count; retain manufacturing stage and fate evidence Mandatory aggregation calculation: opening+receipts=consumption+irreversible unused loss+returns/transfers+closing, on one compatible basis; only eligible unexpanded consumption+loss calls manufacture supplier, carried portion posts vector once; already finalized portion gets zero new manufacture | kg | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Calibrated weights, lot grade evidence, stock balances, posting and loss-fate records |
| cp_kraft_envelope | mail | kraft_envelope | Measured resource/ledger record | lot ID; actual grade/model; original acquired quantity; historically physically consumed; physical opening; receipts; consumption; irreversible unused loss; physical closing; returns/transfers; original manufacture portions finalized/native/carried; stock V; loss fate and evidence; cohort responsibility | Weigh actual lot movements with calibrated balance; reconcile purchase, issue, return and physical stock count; retain manufacturing stage and fate evidence Mandatory aggregation calculation: opening+receipts=consumption+irreversible unused loss+returns/transfers+closing, on one compatible basis; only eligible unexpanded consumption+loss calls manufacture supplier, carried portion posts vector once; already finalized portion gets zero new manufacture | kg | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Calibrated weights, lot grade evidence, stock balances, posting and loss-fate records |
| cp_black_cartridge | mail | black_cartridge | Measured resource/ledger record | cartridge serial/model; whole-cartridge N0/R; finalized and carried manufacture; rated capacity evidence; actual remaining capacity C; actual draw d; toner opening/new fill/recovered fill/closing; weighed powder and empty housing; paired refill/return; actual spills; fate; original beneficiary Q | Match whole supplier product to actual cartridge configuration and retained capacity records; weigh component charge separately; reconcile paired refill and return serials Mandatory aggregation calculation: Use guarded asset draw for whole manufacture; component toner ledger is nonexpandable if included; recovered/refilled charge cannot recreate original housing manufacture; actual refill material needs its own specific card | Item(s) | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Whole supplier identity, component mass reconciliation and residual responsibility on discard |
| cp_mail_printer | mail | mail_printer | Measured resource/ledger record | printer serial; model; duplex configuration; included trays; N0; finalized history; R; V; C in actual impressions; d in actual impressions; failed sheets; idle responsibility; remaining-life evidence; beneficiary cohorts | Reconcile actual asset register to invoices and physical configuration; measure occupied/use capacity with serial-number logs; retain original manufacture stage eligibility and history Mandatory aggregation calculation: Apply asset_native or asset_carried to this exact manufacture stage; physical movements already posted or carried make zero new supplier calls; do not use a fabricated one-machine mass | Item(s) | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Configuration bill, serial history, capacity evidence and original posting reconciliation |
| cp_mail_preparation | mail | mail_preparation | Measured resource/ledger record | job ID; envelope format; preparation completion count; rejected/reworked count; postal handover ID; material owner; supplier included materials and energy; stock ownership; delivery excluded; original campaign cohort | Match actual preparer completion records and material ownership to handover receipts; do not substitute order or invoice count Mandatory aggregation calculation: Allocate completed service inputs to responsible campaign; exclude separately recorded materials if included by supplier; postal conveyance remains separate | Item(s) | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Signed job completion, supplier scope and handover/return reconciliation |
| cp_letter_post | mail | letter_post | Measured resource/ledger record | acceptance batch; item IDs or reconciled count; mass/format; origin/destination zone; transport product; accepted count; delivery confirmed; returned; pending; supplier included transport energy and legs; reference S and basis | Retain postal acceptance and tracking status exports and match supplier reference service; no assumption that accepted mail is delivered or read Mandatory aggregation calculation: Keep accepted=confirmed delivery+returned+pending+other evidenced statuses by batch; delivery status does not establish consumer reading; no duplicate carrier fuel or upstream legs | Item(s) | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Acceptance/tracking evidence, physical format and supplier reference boundary |
| cp_call_electricity | call | call_electricity | Measured resource/ledger record | meter ID; start/end readings kWh; interval start/end; device IDs; measured W; active/idle hours; cohort IDs; follow-up event IDs; shared drivers; directly submetered deductions | Read calibrated electricity submeters; if unavailable integrate measured power states and actual logged hours, retaining uncertainty Mandatory aggregation calculation: Convert kWh*3.6 to MJ; measured W*h/1000 gives kWh; allocate only residual pool to all beneficiaries, including failure and idle responsibility | MJ | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Meter calibration, raw interval logs and no-overlap reconciliation |
| cp_call_headset | call | call_headset | Measured resource/ledger record | headset serial/model; included cable/control; original N0; finalized history; R; signed V; C in occupied hours; d in occupied hours; call/standby states; beneficiary histories; retirement | Reconcile actual asset register to invoices and physical configuration; measure occupied/use capacity with serial-number logs; retain original manufacture stage eligibility and history Mandatory aggregation calculation: Apply asset_native or asset_carried to this exact manufacture stage; physical movements already posted or carried make zero new supplier calls; do not use a fabricated one-machine mass | Item(s) | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Configuration bill, serial history, capacity evidence and original posting reconciliation |
| cp_voice_network | call | voice_network | Measured resource/ledger record | call event ID; campaign ID; start/end timestamps; attempt status; connected seconds; rounded billing minutes; contact verified separately; network legs; provider boundary; supplier S; failed/idle allocation | Export carrier detailed records and dialler events; reconcile sec/60 only where supplier reference is actual connected minutes; billable rounding needs matched supplier basis Mandatory aggregation calculation: Allocate native carriage to original campaign, including failed calls where carrier records show actual resources; do not infer connected minutes from attempts, spend or contact count | min | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Timestamped call logs, carrier basis, actual contact-status evidence and overlap map |
| cp_facility_electricity | facility | facility_electricity | Measured resource/ledger record | meter ID; start/end readings kWh; interval start/end; device IDs; measured W; active/idle hours; cohort IDs; follow-up event IDs; shared drivers; directly submetered deductions | Read calibrated electricity submeters; if unavailable integrate measured power states and actual logged hours, retaining uncertainty Mandatory aggregation calculation: Convert kWh*3.6 to MJ; measured W*h/1000 gives kWh; allocate only residual pool to all beneficiaries, including failure and idle responsibility | MJ | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Meter calibration, raw interval logs and no-overlap reconciliation |
| cp_district_heat | facility | district_heat | Measured resource/ledger record | heat meter ID; inlet/outlet temperatures; calibrated heat register MJ; interval; network delivery boundary; supplier included losses; beneficiary occupied area*time; direct-load deductions | Read calibrated heat meter; retain actual network supply and supplier boundary, without invented heat-loss factor Mandatory aggregation calculation: Allocate residual measured heat by evidenced physical service need; heat MJ is energy, not a service count | MJ | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Heat meter calibration, physical heat-network scope and allocation evidence |
| cp_potable_water | facility | potable_water | Measured resource/ledger record | water meter ID; opening/closing m3; delivered grade; interval; leaks; sanitary use; nonsewer loss/fate; pool beneficiaries; physical driver | Read calibrated water meter and grade supplier certificate; reconcile actual water uses and fates Mandatory aggregation calculation: Allocate attributable water pool; record delivered, sewered and other fates independently; unknown is a disclosed gap | m3 | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Water-meter calibration, grade certificate, plumbing and discharge records |
| cp_followup_electricity | followup | followup_electricity | Measured resource/ledger record | meter ID; start/end readings kWh; interval start/end; device IDs; measured W; active/idle hours; cohort IDs; follow-up event IDs; shared drivers; directly submetered deductions | Read calibrated electricity submeters; if unavailable integrate measured power states and actual logged hours, retaining uncertainty Mandatory aggregation calculation: Convert kWh*3.6 to MJ; measured W*h/1000 gives kWh; allocate only residual pool to all beneficiaries, including failure and idle responsibility | MJ | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Meter calibration, raw interval logs and no-overlap reconciliation |
| cp_followup_desktop | followup | followup_desktop | Measured resource/ledger record | asset ID; make/model; CPU; memory GiB; storage capacity; included display/peripherals; original stage ID; N0; finalized native history; R; carried V and component units; C; draw d; activity-state history; current and future beneficiary cohorts; previous posting keys; retirement decision | Reconcile actual asset register to invoices and physical configuration; measure occupied/use capacity with serial-number logs; retain original manufacture stage eligibility and history Mandatory aggregation calculation: Apply asset_native or asset_carried to this exact manufacture stage; physical movements already posted or carried make zero new supplier calls; do not use a fabricated one-machine mass | Item(s) | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Configuration bill, serial history, capacity evidence and original posting reconciliation |
| cp_paper_waste | mail | paper_waste | Measured resource/ledger record | stream/lot ID; waste designation time; chemistry/product scope; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completed specific stage; closing compartments; gross mass or volume; actual returns/transfers/loss fates; generating cohort and original Q; forecast version; unique settlement key; verified unprinted state; actual gross unprinted waste kg; moisture and contamination specification; pre-print trim designation; printed or ink-bearing material excluded; stream-specific original cohort and Q | Weigh this unprinted paper stream on a calibrated scale and verify print state before entry; retain separate original-cohort/stream custody and completion evidence. Do not use paper-substrate kg for ink-bearing printed waste; printed spoilage/returns need a distinct exact card and actual gross/composition basis. Mandatory aggregation calculation: New generation is an output with zero supplier calls; opening waste is not generated again; custody balances follow waste_custody, treatment input follows actual completion basis with original generating Q; keep this unprinted stream separate from printed waste and retain original Q for each custody account | kg | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Scale/meter calibration, chemistry/specification, compartment balances, completion certificate and original-cohort responsibility |
| cp_envelope_waste | mail | envelope_waste | Measured resource/ledger record | stream/lot ID; waste designation time; chemistry/product scope; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completed specific stage; closing compartments; gross mass or volume; actual returns/transfers/loss fates; generating cohort and original Q; forecast version; unique settlement key | Use calibrated scale for solid stream or calibrated wastewater meter for sanitary discharge; retain manifests, custody signatures and stage-completion evidence separately Mandatory aggregation calculation: New generation is an output with zero supplier calls; opening waste is not generated again; custody balances follow waste_custody, treatment input follows actual completion basis with original generating Q | kg | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Scale/meter calibration, chemistry/specification, compartment balances, completion certificate and original-cohort responsibility |
| cp_cartridge_waste | mail | cartridge_waste | Measured resource/ledger record | stream/lot ID; waste designation time; chemistry/product scope; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completed specific stage; closing compartments; gross mass or volume; actual returns/transfers/loss fates; generating cohort and original Q; forecast version; unique settlement key; discard event ID and time; cartridge serial and exact model/configuration; included housing/charge/other parts; original manufacture stage and cp_black_cartridge ledger link; measured discarded intact gross kg; scale/tare and uncertainty; measured discarded housing kg; measured residual powder kg at discard; measured other included-parts kg; same-serial component record; unreconciled mass difference; component custody and actual/unknown fates | At the actual discard stage, retain calibrated intact gross measurement and documented same-serial measurements of housing, residual powder and other included parts, with scale/tare, configuration, time and original-stage linkage. Initial toner charge, nominal capacity and supplier default fractions cannot substitute for observed discard residue. Keep component movements paired and actual or unknown fates explicit; do not infer air release. Mandatory aggregation calculation: New generation is an output with zero supplier calls; opening waste is not generated again; custody balances follow waste_custody, treatment input follows actual completion basis with original generating Q; gross_discard=measured_housing+measured_residual_powder+measured_other_included_parts+unreconciled_difference on the same kg basis; retain uncertainty and any nonzero/unmeasured difference as a gap, never as inferred air. Gross discard is the waste output; components are reconciliation records, not additional waste outputs or new manufacture; retain original generating Q and separate retirement residual settlement. | kg | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Scale/meter calibration, chemistry/specification, compartment balances, completion certificate and original-cohort responsibility; same-serial discard-stage gross/component measurement reconciliation and original-stage history |
| cp_printer_waste | mail | printer_waste | Measured resource/ledger record | stream/lot ID; waste designation time; chemistry/product scope; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completed specific stage; closing compartments; gross mass or volume; actual returns/transfers/loss fates; generating cohort and original Q; forecast version; unique settlement key | Use calibrated scale for solid stream or calibrated wastewater meter for sanitary discharge; retain manifests, custody signatures and stage-completion evidence separately Mandatory aggregation calculation: New generation is an output with zero supplier calls; opening waste is not generated again; custody balances follow waste_custody, treatment input follows actual completion basis with original generating Q | kg | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Scale/meter calibration, chemistry/specification, compartment balances, completion certificate and original-cohort responsibility |
| cp_desktop_waste | plan | desktop_waste | Measured resource/ledger record | stream/lot ID; waste designation time; chemistry/product scope; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completed specific stage; closing compartments; gross mass or volume; actual returns/transfers/loss fates; generating cohort and original Q; forecast version; unique settlement key | Use calibrated scale for solid stream or calibrated wastewater meter for sanitary discharge; retain manifests, custody signatures and stage-completion evidence separately Mandatory aggregation calculation: New generation is an output with zero supplier calls; opening waste is not generated again; custody balances follow waste_custody, treatment input follows actual completion basis with original generating Q | kg | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Scale/meter calibration, chemistry/specification, compartment balances, completion certificate and original-cohort responsibility |
| cp_headset_waste | call | headset_waste | Measured resource/ledger record | stream/lot ID; waste designation time; chemistry/product scope; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completed specific stage; closing compartments; gross mass or volume; actual returns/transfers/loss fates; generating cohort and original Q; forecast version; unique settlement key | Use calibrated scale for solid stream or calibrated wastewater meter for sanitary discharge; retain manifests, custody signatures and stage-completion evidence separately Mandatory aggregation calculation: New generation is an output with zero supplier calls; opening waste is not generated again; custody balances follow waste_custody, treatment input follows actual completion basis with original generating Q | kg | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Scale/meter calibration, chemistry/specification, compartment balances, completion certificate and original-cohort responsibility |
| cp_sanitary_wastewater | facility | sanitary_wastewater | Measured resource/ledger record | stream/lot ID; waste designation time; chemistry/product scope; new generation; onsite opening; dispatch; transit opening; receipt; operator opening; completed specific stage; closing compartments; gross mass or volume; actual returns/transfers/loss fates; generating cohort and original Q; forecast version; unique settlement key | Use calibrated scale for solid stream or calibrated wastewater meter for sanitary discharge; retain manifests, custody signatures and stage-completion evidence separately Mandatory aggregation calculation: New generation is an output with zero supplier calls; opening waste is not generated again; custody balances follow waste_custody, treatment input follows actual completion basis with original generating Q | m3 | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Scale/meter calibration, chemistry/specification, compartment balances, completion certificate and original-cohort responsibility |
| cp_paper_shredding | treatment | paper_shredding | Measured resource/ledger record | operator ID; input paper grade; input gross kg; receipt date; actual completed kg; dry shredder/baler technology; included electricity; separated baled paper kg; dust kg; rejects kg; water change if any; actual emission/fate evidence; downstream receivers; original generating cohort Q; prior actual and forecast keys; verified unprinted feedstock state; accepted moisture/contamination specification; exact input stream ID; supplier S in kg completed unprinted input; stream-specific original cohort and Q | Match actual supplier acceptance of this unprinted feedstock to stage-completion certificate, input gross weights and separated-output weights. Supplier S must be kg completed unprinted input for the same dry shredding/baling stage and moisture/contamination scope, not received-only kg or printed-paper substrate kg. Mandatory aggregation calculation: Expand actual completed kg/S once; received but unprocessed mass stays operator pending; disclose every unresolved downstream bale/dust/reject route; no default yield or avoided credit; maintain separate original-cohort/unprinted-stream settlement and exclude any printed-waste quantity; no duplicate treatment calls | kg | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Specific technology, completion basis and all separated fates; this candidate does not establish universal paper treatment |
| cp_sanitary_treatment | treatment | sanitary_treatment | Measured resource/ledger record | operator; sanitary influent m3 and composition; actual completed influent m3; screening/aeration/clarification boundary; included energy; effluent m3; sludge mass and water content; screenings; actual gases species and evidence; effluent/sludge downstream routes; original cohort Q; receipt and completion times; actual/forecast keys | Obtain supplier stage completion and influent/effluent metering, solids and species-specific emission records; no default sewer treatment fraction Mandatory aggregation calculation: Expand only completed influent m3/S with matching stage scope; keep pending volume and sludge/effluent gaps explicit; no species is inferred from CO2 or simple water conservation | m3 | Each interval, lot movement or completed stage | Actual campaign period plus linked original historical cohorts and finite included completion | Actual performing site/provider; original cohort map | per declared reference flow | Supplier process completion, water/solids/species closure and downstream routes |
| cp_campaign_output | delivery | campaign_output | Service completion record | campaign ID; original Q; scope; channel; audience; dates; deliverables; acceptance; finite deadline; actual/pending scope; independent delivery/contact status | Read agreed scope, signed handover and completed-campaign register; preserve missing acceptance | Item(s) | Each campaign handover | Declared campaign and finite included duties | Actual campaign delivery organization | Count equivalent completed campaigns as original Q; reference output1; other outcome counts separate | Client handover and completion evidence, qualifier completeness |
| cp_followup_event | followup | finite_internal_event | Nonexchange event register | event ID; original campaign ID and Q; contract duty and deadline; performing process followup; resource protocols cp_followup_electricity/cp_followup_desktop; actual resource intervals; work already completed; incremental completion; pending scope; matched forecast version/part; previous posting keys; unique settlement key; final closure evidence | Read actual contract and signed correction/reconciliation work tickets; attach owned actual resource records and forecast-to-actual version map | event (nonexchange) | Every actual or forecast version | Original campaign handover through finite contractual deadline | Actual internal performing process followup | Retain original Q; post resource actuals once; partial then incremental final replace matched remaining forecast only; pending scope is not a service output | Contract, signed work tickets, actual resource meter/asset histories and unique settlement audit |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cohort_normalize | All resource rows | q_i=A*w_i/W after direct assignment; I_i=(sum_j((q_native_ij/S_j)*B_j)+V_i+E_i)/Q_i, exactly once; fixed output1. Only eligible upstream inputs call suppliers. | A native pool; w_i physical driver; W positive driver sum; q_native eligible input; S positive compatible supplier reference; B supplier environmental vector; V conserved carried vector; E direct vector; Q original completed campaigns | Environmental vector per one declared campaign | ghg-product-2011 |
| electricity_units | Electricity cards | kWh=sum(measured W_state*h_state)/1000 or calibrated meter delta; MJ=3.6*kWh. Do not integrate both meter and model for same interval. | measured W_state; actual h_state; calibrated start kWh; calibrated end kWh; disjoint interval map | Cohort native electricity MJ | itu-l1410-2024 |
| asset_native | Eligible native asset stages | Validate N0,R,C,d/history first. d=0: D=0 with state preserved. d>0 requires C>0; D=R*d/C, R_next=R-D,C_next=C-d. If R=0 bypass division but still C_next=C-d for positive use. | N0 original manufacture quantity; R eligible native remainder; C remaining capacity; d actual draw; original finalized history; beneficiary record | Eligible native D in original product unit; R_next; C_next | ghg-product-2011; itu-l1410-2024 |
| asset_carried | Already-expanded carried asset stages | Validate N0,R,C,d/history and finite signed V first; for this already-expanded stage eligible R=0. d=0 preserves V,C; positive d requires C>0 and D_V=V*d/C,V_next=V-D_V,C_next=C-d; zero V bypasses division after validation. | N0 original stage quantity; R zero eligible native remainder; V signed carried components and units; C remaining capacity; d actual draw; original expansion history | Direct vector D_V; conserved V_next; C_next; zero new manufacture call | ghg-product-2011 |
| stock_conserve | Paper, envelopes and cartridge components | physical_open+receipts=consumed+irreversible_unused_loss+returns/transfers+physical_close; retain original finalized/native/carried portions. Native eligible consumed+loss expands once; carried portions post vector once; component masses cannot imply whole cartridge manufacture. | physical opening; receipts; consumed mass; irreversible unused loss; paired returns/transfers; physical closing; original manufacture portions; actual loss fate | Conserved physical stock and manufacture/vector responsibility | ghg-product-2011 |
| waste_custody | Each waste stream | onsite_close=onsite_open+G-D; transit_close=transit_open+D-Rc; operator_close=operator_open+Rc-T. Actual additional returns/transfers/losses have separate paired terms. T is exact stage-completed input, not received mass. | onsite opening; new generation G; dispatch D; transit opening; receipt Rc; operator opening; stage completion T; original generating Q; additional paired movements | Three separate closing compartments; actual T/S treatment expansion | ghg-product-2011 |
| event_settlement | Finite follow-up events | Current=prior_actual+incremental_actual+remaining_scenario; replace only matched scenario part once, retaining actual history and original Q. Event entries are not exchanges; underlying resources supply the native quantities/vectors. | event ID; original Q; deadline; performing process; owned resource protocol IDs; actual intervals; incremental actual; matched forecast version/portion; remaining scope; unique settlement key | Actual and pending event state; conserved once-only resource posting | ghg-product-2011 |
| delivery_status | Mail and telephone evidence | Reconcile accepted mail by actual status; connected_minutes=measured connected_seconds/60 only for a matched supplier basis. None of sent count, attempts, charged minutes, revenue or orders establishes actual consumer exposure. | accepted mail count; delivery evidence; returned count; pending count; call attempts; measured connected seconds; supplier minute definition; independently verified contact | Separate mail/call status and compatible native carriage quantity | un-cpc-2025; itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | All rows | Match exact physical/chemical service identity, property, unit and actual supplier scope; retain unresolved UUID and downstream-route list. | Supplier specifications, original identity object and evidence hashes |
| dq_intervals | Owned protocols | Collect actual time coverage, sites, instruments, complete lot histories and nonoverlapping resource intervals; disclose proxies and uncertainty. | Timestamped logs, calibrated meters and boundary reconciliation |
| dq_responsibility | Original cohorts | Retain Q, failure/rework/idle responsibility, beneficiary histories, remaining burden and retirement settlement; physical movement is not manufacture. | Versioned original-stage and cohort ledgers |
| dq_scope | Pending or excluded work | Unknown direct emissions, treatment completion or recipient fates remain gaps. Synthetic examples do not supply quantities or defaults for a dataset. | Actual/scenario version map, missing-evidence register and sensitivity |

### Synthetic worked checks

All numbers below are synthetic arithmetic checks, not observations, factors or defaults. Define one abstract environmental vector component U as an explicitly declared bookkeeping component in unit u, with no implied emission species or environmental compartment. Actual studies retain every real component and compartment.

**Native allocation and non-unit supplier reference.** Two responsible output cohorts A and B have original Q_A=2 and Q_B=3 completed declared campaigns. An electricity pool is 100 MJ with direct A draw20 MJ, B draw10 MJ and residual70 MJ. Finite physical drivers are A=2,B=5, including actual failure/rework/idle responsibility already assigned to these two output cohorts; W=7. A gets20+70*2/7=40 MJ; B gets10+70*5/7=60 MJ. Compatible supplier reference S=5 MJ with B_supplier=(3 u) gives A8 calls=24 u, B12 calls=36 u. Native40+60=100 MJ and expanded24+36=60 u. A intensity12 u/campaign and B12 u/campaign are final reporting, not another normalization. Waste generation and direct elementary outputs get zero calls. No actual species emissions are inferred from U.

**Native asset branch.** Desktop stage N0=1 Item(s), finalized historical native0.4, remaining eligible R=0.6, C=600 h and new A draw d=120 h: D=0.12 Item(s), R_next=0.48,C_next=480 h; 0.4+0.12+0.48=1. Supplier S=2 identical desktop Item(s) has vector20 u, so0.12/2*20=1.2 u is charged to A, then /Q_A=0.6 u/campaign. Alternative immediate retirement after this draw assigns remaining0.48 to evidenced responsible A:B=1:3: A0.12 and B0.36, another1.2 and3.6 u respectively; original manufacture totals historical4+current1.2+retirement4.8=10 u. Do not also use continued-capacity branch. Alternative continued use revises C from480 to960 h with evidence, preserving N0=1, historical finalized0.52 and R=0.48; next d=240 gives D=0.12,R_next=0.36,C_next=720; 0.52+0.12+0.36=1. This later-use branch is excluded from the base-cohort sum below.

**Separate carried branch, not the native account.** Another original desktop stage N0=1 has its full manufacture expanded historically into20 u: finalized postings8 u plus conserved V=12 u, and eligible R=0. C=600 h,d=120 gives D_V=2.4 u,V_next=9.6 u,C_next=480 h; 8+2.4+9.6=20 u and zero new manufacture calls. A hypothetical C-only revision480→960 preserves V=9.6 and R=0; next d=240 gives D_V=2.4,V_next=7.2,C_next=720; 8+2.4+2.4+7.2=20 u. Alternative immediate retirement at the first closing assigns9.6 u to evidenced A:B=1:3 as2.4 and7.2 u, preserving20 u; it cannot then reuse V. With valid C=0,d=0 and burden remaining, preserve state without division. With valid positive d and known-zero R/V, reduce C but post zero manufacture. Invalid negative, nonfinite or d>C states block even zero-burden bypass.

**Existing stock, physical loss and manufacture.** One paper lot originally10 kg has historical physical consumption2 kg, hence actual physical opening8 kg, not10 kg. Opening manufacturing states:3 kg finalized,3 kg eligible native,2 kg carried vector4 u. No receipts/returns. This interval consumes4 kg: finalized2,native1,carried1; irreversible unused loss1 kg: native0.5,carried0.5. Closing3 kg: finalized1,native1.5,carried0.5. Physical8=4+1+3, and original physical10=historical2+4+1+3. Finalized physical movements call no supplier; native consumption+loss=1.5 kg with supplier S=10 kg,B=20 u gives3 u. Carried use+loss=1.5/2*4=3 u, remaining1 u; conserved4=3+1. Native remaining1.5 kg preserves manufacture responsibility. This stock account is unprinted uncoated woodfree paper. The1 kg irreversible unused loss is weighed discarded unprinted paper, not air. Of4 kg consumed, measured0.5 kg is blank trim removed before any printing, while3.5 kg paper substrate is transferred into campaign printing/delivery; 4=0.5+3.5 is a paper-substrate balance, not a gross printed-product balance. Newly generated unprinted paper_waste G=1+0.5=1.5 kg. All1.5 kg is verified unprinted, with gross waste kg measured on the same accepted moisture/contamination basis as its treatment supplier. Any actual toner/ink added to the3.5 kg substrate and actual ink-bearing printed spoilage, returns or delivered gross product require their own measured gross/component records and separate exact waste/treatment cards; those unrepresented printed routes are explicit gaps, not part of this unprinted G or its treatment. Recipient end-of-life of the delivered paper substrate plus actual printing additions remains an explicit downstream scenario gap, no default recycling. All current stock responsibility in this example belongs to A; total additional manufacture6 u /Q_A=3 u/campaign, including unused loss.

**Three waste custody compartments and partial completion.** For that original A cohort and this unprinted paper_waste stream only, all historical openings are verified unprinted waste of the same accepted grade and moisture/contamination basis: onsite0.5 kg, transit0.2 kg and operator0.3 kg. New unprinted G=1.5 kg and dispatch1.5 kg give onsite closing0.5 kg. Transit opening0.2 kg+dispatch1.5-receipt1.6=0.1 kg. Operator opening0.3 kg+receipt1.6-completed1.2=0.7 kg. Total physical0.5+0.2+0.3+1.5=2.5 kg equals0.5 onsite+0.1 transit+0.7 operator+1.2 completed. Compatible supplier acceptance and dry shredding/baling stage have S=2 kg actual gross completed unprinted input of this same grade/moisture/contamination scope,B=4 u gives actual1.2/2*4=2.4 u; remaining1.3 kg carries a separate scenario2.6 u, not actual. Completed1.2 kg has weighed baled paper1.1,dust0.08,reject0.02 kg; 1.2=1.1+0.08+0.02, all held for documented onward transfer; no air fate or final recycling assumed. At later final stage completion dispatch only remaining onsite0.5, receive transit0.1+new dispatch0.5=0.6, and complete operator0.7+receipt0.6=1.3 kg; every compartment becomes0. Do not redispatch the already received0.7 kg. Incremental actual1.3/2*4=2.6 u replaces the matching remaining scenario2.6 once, retaining prior actual2.4; final actual5 u, not7.4 or10. Actual separated final total outputs are baled2.3,dust0.15,reject0.05 kg; 2.5=2.3+0.15+0.05. Downstream routes for these outputs remain explicit gaps, so this is exact stage completion, not complete environmental end-of-life. Stage treatment keeps original Q_A=2, including historical opening waste.

**Finite internal event.** Event F1 belongs to original A,Q_A=2 and contract deadline2027-01-31 (synthetic). Performing process followup uses cp_followup_electricity and cp_followup_desktop; no purchased support sessions. At v0 pending internal reconciliation work has a separate forecast6 MJ and eligible native desktop0.03 Item(s). Partial actual v1 completes one matched part using measured2 MJ and actual desktop draw20 h on a distinct native account N0=1, historical finalized0.7,R=0.3,C=600 h: D=0.01,R_next=0.29,C_next=580. Retain actual2 MJ/0.01 and remaining scenario4 MJ/0.02, keyed F1/v1/part1. Final v2 incremental actual4 MJ and d=40 h yields0.29*40/580=0.02,R_next=0.27,C_next=540; finalized0.7+0.01+0.02+remaining0.27=1. Replace only remaining forecast4 MJ/0.02 with that increment under F1/v2/part2, retaining prior actual. Final actual6 MJ+0.03 desktop, no pending work; original Q unchanged. Electricity supplier S=5 MJ,B=3 u gives3.6 u; desktop supplier S=2 Item(s),B=20 u gives0.3 u; total3.9 u/Q_A=1.95 u/campaign. Own follow-up power/desktop intervals are disjoint from plan power/desktop; original reporting is in plan, actual post-handover reconciliation/reporting in followup.

**Base A sum and distinct branches.** Use only current pool electricity24 u, native desktop current draw1.2 u, current stock manufacture6 u, final exact-stage waste treatment5 u and final finite internal event3.9 u: total40.1 u, /original Q_A2=20.05 u/campaign. Historical postings, residual future assets/stock, carried alternate asset, both retirement/revision alternatives, delivered-paper downstream and other actual omitted rows are outside this arithmetic subtotal and explicitly remain separate. It is not a complete real campaign footprint. Real datasets must add all actual in-scope rows and resolve or disclose every gap.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | Reference and delivery | Require finite positive original Q, documented completed campaign count, fixed reference output1 and every declared qualifier. Distinguish contract acceptance from external consumer delivery, contact and business outcomes. Every comparison must have compatible scope, duration and quality. | ghg-product-2011 |
| v_rows | Inventory completeness | Each actual exchange needs one atomic row, physical/chemical identity, owned protocol, native property and unit, source role and applicable supplier S. Blank identity UUIDs remain unresolved; count/property support is not service identity. Absent exchange requires evidence, unknown is not not_applicable. | ghg-product-2011 |
| v_ledgers | Conservation and guards | Check every stock, original manufacture stage, asset capacity and signed vector component; all branches validate domains before bypass/division. Check native eligibility, retirement responsibility and all beneficiaries. Close each waste custody compartment individually. Event and actual/forecast versions must reconcile without double posting or redispatch of already received waste. | ghg-product-2011 |
| v_fates | Species and route gaps | Mass conservation alone does not establish compartments or air emissions. Each actual chemical/species emission needs measured or modelled species-specific basis, actual compartment and uncertainty; non-CO2 cannot reuse CO2 formula. Fossil CO2, if present, requires actual fossil-carbon origin and fraction reaching CO2, distinct biogenic carbon and CO/other fates. No unmeasured refrigerant, toner dust, treatment gases, loss or downstream fate is silently zero. | ghg-product-2011 |
| v_limits | Evidence and uncertainty | Report actual, estimated, pending, excluded and unresolved scope separately; preserve pcr:check manual_review and errors. Supplier boundary, projection or syntactic checks do not establish scientific or legal approval. Reject invented factors, universal lifespan, assumed recipient fate, environmental sales credits and unresolved data presented as complete. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Declared campaign procurement, service assessment or background use with exact scope and reference compatibility |
| allowed_use | Attributional inventory for the declared completed campaign and actual original-cohort duties; scenario results separately labelled |
| excluded_use | Automatic consumer-reach or sales claims; universal direct-mail/telephone intensities; current-law certification; unqualified complete-footprint or avoided-impact claims |
| required_metadata | All reference qualifiers, original Q, provider roles, native properties and units, supplier S and inclusions, actual sites/periods, histories, route conditions and versions |
| required_quality_disclosure | Identity and route gaps; actual/pending/scenario split; sampling/measurement uncertainty; omitted client/recipient stages; conditional asset and waste stage evidence |
| update_trigger | Changed campaign scope/channel, supplier identity/boundary, actual status, asset capacity evidence, waste completion or finite-duty settlement |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC Ver.3.0 Explanatory Notes, 30June2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete category/neighbor context pp429–430 and mailing/call-centre context p458; classification only, source-internal mailing cross-reference conflict disclosed |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF pp30,33,38,44,64–65: general service reference, partial/attributable boundary disclosure and allocation hierarchy; detailed ledger mechanisms are authored candidate policy; no advertising factor or whole-standard compliance |
| itu-l1410-2024 | standard | ITU-T Recommendation L.1410 (11/2024), Methodology for environmental life cycle assessments of ICT goods, networks and services. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | PDF pp35,44–46,55–56: actual ICT subresources, functional-unit flexibility, hardware/software/consumables/working-environment boundary, energy/lifetime evidence and physical allocation; not whole advertising category, defaults or legal authority |
