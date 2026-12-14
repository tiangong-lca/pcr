---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.sale-of-tv-radio-advertising-time-except-on-commission
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Sale of TV/radio advertising time (except on commission)

## 1. Scope and Applicability

This category covers direct sale of television and radio advertising time across providers and brands. The seller must demonstrate ownership or contractual control of the advertising inventory and performance responsibility, rather than buying or selling on commission for an advertiser. Include television and radio functional strata separately, and disclose actual terrestrial, cable, satellite and other transmission configurations. A digital delivery file does not by itself make the product Internet advertising; an Internet advertising placement is outside this category. UN CPC defines classification identity only, not environmental intensity or functional equivalence (`un-cpc3-2025`).

Exclude commissioned media buying/selling (83620), full advertising campaigns (83611), print advertising space (83631), Internet advertising space (83633), other advertising space/time (83639), separate advertising film or audio production, and whole programme-content production or complete broadcasting/distribution subscriptions. A combined contract must separate these deliverables and shared resources. Do not silently charge an entire programme or broadcasting system to one advertising sale. Content acquisition needed to support the advertised slot may have an attributable shared portion; disclose the selected relationship and sensitivity rather than presuming either the entire content burden or zero content burden.

The cards below are concrete candidate resource routes, not an exhaustive technology limit. Other broadcast technologies, fuels, cooling refrigerants, travel, buildings, software, other consumables or treatment routes require actual atomic cards and owned protocols before a complete dataset claim. No default factor, equipment mass, audience exposure, useful life, recovery yield or credit is established. Resource accounting below is authored candidate policy using the general functional/boundary/allocation principles of `ghg-product-2011` and ICT subresource guidance of `itu-l1410-2024`; it is not an advertising-specific rule quoted from those sources.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.sale-of-tv-radio-advertising-time-except-on-commission |
| classification_refs | CPC 3.0 83632 |
| covered_products | Direct sale of TV and radio advertising time, with actual media and technical strata declared |
| excluded_products | Commissioned intermediary service; full campaign; print/Internet/other advertising; separate content production; complete programme subscriptions |
| representative_product | One accepted direct-sale broadcast advertising delivery manifest |
| production_route | Inventory control and contracting; scheduling and technical preparation; evidenced playout/transmission; air-check and acceptance; finite contractual completion |
| market_state | Delivered advertising-time service with finite outstanding contractual duties disclosed |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Direct provision of controlled TV or radio advertising time against a declared delivery manifest |
| How much | One accepted manifest; enumerate every slot, duration, channel/feed and delivery endpoint |
| How well | Contracted territory, date/daypart, signal/technical format, coverage, actual success criteria and acceptance; TV and radio are separate strata |
| How long or cycle | Declared campaign delivery window plus a finite contractual air-check/correction/reporting deadline |
| reference_flow_link | delivered_time |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted direct-sale TV/radio advertising delivery manifest |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | seller role and inventory control; TV or radio stratum; channel feed and territory; slot schedule and duration; transmission technology and supplier endpoints; technical coverage and quality; success acceptance and makegood rules; cohort ID and original Q; reporting window and finite follow-up deadline; shared content and broadcast boundary |

The service-flow UUID is unresolved. Count support establishes a counting dimension only. All qualifiers are mandatory; one manifest must have a fixed homogeneous specification or an explicit vector of separately reported strata. Equal invoiced seconds, slot counts, price or estimated audience do not establish comparable service. Record the observed technical delivery independently of reach, impressions and sales outcomes.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_one | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | The reference output is 1 Item(s). cp_delivery fixes original cohort ID and finite positive original Q accepted manifests; failed, cancelled and pending slots do not inflate Q. |
| energy_conversion | sales_electricity; playout_electricity; followup_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Record meter kWh or integrate measured W*h/1000 to kWh; multiply by 3.6 to MJ. Preserve interval, meter and disjoint load ownership. |
| supplier_compatibility | eligible upstream inputs | Declared matching property | Declared supplier unit | Supplier reference S is finite positive and compatible in unit, function, scope and included stages. Never infer service identity from an energy/count property. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Advertiser-supplied creative available at named handoff, seller controls named inventory, opening asset/stock/waste histories retained |
| starting_condition_role | Foreground entry condition, not a declaration that prior creative or broadcast infrastructure has zero burden |
| product_classification_scope | CPC 3.0 83632 |
| recursive_input_rule | A separately purchased same-category direct-sale slot is an upstream input only for a genuinely distinct controlled delivery endpoint; retain supplier identity and inclusions, never recursively buy the output itself or repeat its transmission resources |
| upstream_dataset_requirement | Match actual supplier reference S, route, territory, signal format, endpoints, shared programme/network allocation and operating/capital/support inclusions; absent data remain gaps |
| disclosure | Identify seller, traffic operator, playout site, transmission operator and delivery endpoint; disclose included content, audience-receiver use and outstanding obligations |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_roles | Include contract/traffic work, creative technical ingest and checks without silently importing full creative production, scheduling, ad insertion/playout, attributable transmission, proof/acceptance and finite duties. A supplier-bundled resource and the corresponding owned resource cannot both be posted. | `ghg-product-2011`; `itu-l1410-2024` |
| boundary_media | Separate television and radio, national/regional/local and simultaneous feeds, terrestrial/cable/satellite/other actual technologies. Supplier endpoint and successful signal delivery are mandatory. Subscriber access, receiver manufacture/use and programme-content provision are separate functions: include only the declared attributable share for the study goal, disclose and justify any exclusion; do not claim the resulting partial dataset is a complete audience-exposure life cycle. | `un-cpc3-2025`; `itu-l1410-2024` |
| boundary_completion | Bookings, invoices, cancellation charges and forecast makegoods do not prove broadcast delivery. Reconcile schedule to timestamped playout/transmission logs, defects, rejected slots, replacement links and client acceptance. Retain the resource burden of failure, standby, cancellation and unused capacity against actual responsible accepted output cohorts; unresolved zero-output dispositions prevent complete reporting. | `ghg-product-2011` |
| boundary_extension | The core candidate does not waive unlisted significant resources. Actual backup combustion, refrigerants, other utilities, building lifecycle, content production, cloud software, travel and additional treatment require specific chemical/technology identity, measurements and compatible suppliers. Unknown fate is never air and audience estimates create no avoided-impact credit. | `ghg-product-2011`; `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| sales | Inventory control, contracting and traffic | required | All direct sales | Foreground service preparation | Original cohort Q manifests |
| playout | Technical ingest and advertising playout | required | Owned operation or separately matched supplier | Broadcast delivery | Original cohort Q manifests |
| transmission | Actual advertising signal transmission | conditional | Actual supplier/technology stratum applies | Endpoint delivery | Original cohort Q manifests |
| assets | Desktop and playout server manufacturing responsibility | conditional | Identified equipment is used | Conserved manufacture draw | Original cohort Q manifests |
| stock | Unprinted office paper stock responsibility | conditional | Actual paper use or irreversible unused loss | Native stock input | Original cohort Q manifests |
| followup | Finite internal air-check and correction | conditional | Finite contracted duties performed or pending | Original-cohort completion | Original cohort Q manifests |
| waste | Waste custody and actual route completion | conditional | Actual waste designation and evidenced route | Generation and treatment | Original cohort Q manifests |

### Process: Inventory control, contracting and traffic (`sales`)

#### Inputs

##### Product flows

###### Alternating current (`sales_electricity`)

Mandatory quantity determination: Meter or measured power-time electricity of contracting/traffic computers and separately allocated office loads; exclude playout and follow-up intervals. Use energy_conversion then final_once.

Meter or measured power-time electricity of contracting/traffic computers and separately allocated office loads; exclude playout and follow-up intervals. Use energy_conversion then final_once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_sales_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sales_electricity)
  - Upper: max(H_sales_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for sales_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Technical ingest and advertising playout (`playout`)

#### Inputs

##### Product flows

###### Alternating current (`playout_electricity`)

Mandatory quantity determination: Meter actual ingest, checking, ad insertion and playout electricity including allocated standby/failure; exclude supplier-bundled transmission and office loads. Use energy_conversion then final_once.

Meter actual ingest, checking, ad insertion and playout electricity including allocated standby/failure; exclude supplier-bundled transmission and office loads. Use energy_conversion then final_once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_playout_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_playout_electricity)
  - Upper: max(H_playout_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for playout_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Accepted direct-sale TV/radio advertising delivery manifest (`delivered_time`)

1 Item(s) reference output after accepted-delivery reconciliation; final_once fixes original cohort Q.

- Selected flow: Accepted direct-sale TV/radio advertising delivery manifest
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_delivery`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual advertising signal transmission (`transmission`)

#### Inputs

##### Product flows

###### Terrestrial television advertising signal transmission service (`terrestrial_tv`)

Mandatory quantity determination: Conditional completed route-manifest input for terrestrial TV transmitter chain. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

Conditional completed route-manifest input for terrestrial TV transmitter chain. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

- Selected flow: Terrestrial television advertising signal transmission service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_terrestrial_tv`
- Sources: `itu-l1410-2024`

###### Terrestrial FM radio advertising signal transmission service (`fm_radio`)

Mandatory quantity determination: Conditional completed route-manifest input for FM radio transmitter chain. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

Conditional completed route-manifest input for FM radio transmitter chain. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

- Selected flow: Terrestrial FM radio advertising signal transmission service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_fm_radio`
- Sources: `itu-l1410-2024`

###### Terrestrial AM radio advertising signal transmission service (`am_radio`)

Mandatory quantity determination: Conditional completed route-manifest input for AM radio transmitter chain. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

Conditional completed route-manifest input for AM radio transmitter chain. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

- Selected flow: Terrestrial AM radio advertising signal transmission service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_am_radio`
- Sources: `itu-l1410-2024`

###### Cable television advertising signal distribution service (`cable_tv`)

Mandatory quantity determination: Conditional completed route-manifest input for cable television headend and cable conveyance. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

Conditional completed route-manifest input for cable television headend and cable conveyance. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

- Selected flow: Cable television advertising signal distribution service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_cable_tv`
- Sources: `itu-l1410-2024`

###### Cable radio advertising signal distribution service (`cable_radio`)

Mandatory quantity determination: Conditional completed route-manifest input for cable radio headend and cable conveyance. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

Conditional completed route-manifest input for cable radio headend and cable conveyance. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

- Selected flow: Cable radio advertising signal distribution service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_cable_radio`
- Sources: `itu-l1410-2024`

###### Satellite television advertising signal transmission service (`satellite_tv`)

Mandatory quantity determination: Conditional completed route-manifest input for TV uplink, transponder and declared downlink. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

Conditional completed route-manifest input for TV uplink, transponder and declared downlink. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

- Selected flow: Satellite television advertising signal transmission service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_satellite_tv`
- Sources: `itu-l1410-2024`

###### Satellite radio advertising signal transmission service (`satellite_radio`)

Mandatory quantity determination: Conditional completed route-manifest input for radio uplink, transponder and declared downlink. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

Conditional completed route-manifest input for radio uplink, transponder and declared downlink. Enumerate duration, feeds, territory, technical capacity and actual success; supplier_match then final_once. No equivalence from billing seconds and no separate input for resources included by this supplier.

- Selected flow: Satellite radio advertising signal transmission service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_satellite_radio`
- Sources: `itu-l1410-2024`

### Process: Desktop and playout server manufacturing responsibility (`assets`)

#### Inputs

##### Product flows

###### Desktop workstation, complete declared configuration (`desktop`)

Mandatory quantity determination: Only eligible unexpanded manufacturing draw D from asset_draw may call the compatible complete-configuration supplier. Physical movement/use with manufacture finalized or carried makes zero new supplier calls; carried D_V is posted directly once.

Only eligible unexpanded manufacturing draw D from asset_draw may call the compatible complete-configuration supplier. Physical movement/use with manufacture finalized or carried makes zero new supplier calls; carried D_V is posted directly once.

- Selected flow: Desktop workstation, complete declared configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`; `itu-l1410-2024`

###### Rack-mounted broadcast playout server, complete declared configuration (`server`)

Mandatory quantity determination: Only eligible unexpanded manufacturing draw D from asset_draw may call the compatible complete-configuration supplier. Physical movement/use with manufacture finalized or carried makes zero new supplier calls; carried D_V is posted directly once.

Only eligible unexpanded manufacturing draw D from asset_draw may call the compatible complete-configuration supplier. Physical movement/use with manufacture finalized or carried makes zero new supplier calls; carried D_V is posted directly once.

- Selected flow: Rack-mounted broadcast playout server, complete declared configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_server`
- Sources: `ghg-product-2011`; `itu-l1410-2024`

### Process: Unprinted office paper stock responsibility (`stock`)

#### Inputs

##### Product flows

###### Uncoated woodfree chemical-pulp-based office paper (`office_paper`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Mandatory quantity determination: Record net unprinted paper consumed plus irreversible unused loss by original manufacture stage using stock_once. Woodfree is chemical-pulp-based, not a zero mechanical-pulp fraction. Printed documents and ink need different cards, not a paper-only substitute.

Record net unprinted paper consumed plus irreversible unused loss by original manufacture stage using stock_once. Woodfree is chemical-pulp-based, not a zero mechanical-pulp fraction. Printed documents and ink need different cards, not a paper-only substitute.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_paper)
  - Upper: max(H_office_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for office_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite internal air-check and correction (`followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Mandatory quantity determination: Measure only actually performed finite internal air-check/correction/reporting electricity, linked to cp_duty and original cohort; forecasts remain separate and never become purchased support sessions. Use energy_conversion then final_once.

Measure only actually performed finite internal air-check/correction/reporting electricity, linked to cp_duty and original cohort; forecasts remain separate and never become purchased support sessions. Use energy_conversion then final_once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_followup_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste custody and actual route completion (`waste`)

#### Inputs

##### Product flows

###### Dry mechanical shredding service for clean unprinted office paper waste (`paper_shredding`)

Conditional actual completed-input kg only. Route includes operator acceptance, dry shredding and collection of shredded paper/dust at the facility gate; excludes subsequent pulping, deinking, residue disposal and transport unless explicitly included. Match supplier S to completed input; no default yield or recovery credit. Further routes remain named gaps.

- Selected flow: Dry mechanical shredding service for clean unprinted office paper waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual completed-input kg only. Route includes operator acceptance, dry shredding and collection of shredded paper/dust at the facility gate; excludes subsequent pulping, deinking, residue disposal and transport unless explicitly included. Match supplier S to completed input; no default yield or recovery credit. Further routes remain named gaps.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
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

###### Manual dismantling service for discarded complete desktop workstation (`desktop_dismantling`)

Conditional actual completed-input kg at a qualified operator. Includes manual separation of casing, boards, drives and power supply into documented outgoing fractions; excludes downstream metal refining, board treatment and hazardous-residue disposal. Supplier S must use completed gross equipment input, not paper mass or custody receipt. No yield/credit; unresolved fraction fates stay gaps.

- Selected flow: Manual dismantling service for discarded complete desktop workstation
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual completed-input kg at a qualified operator. Includes manual separation of casing, boards, drives and power supply into documented outgoing fractions; excludes downstream metal refining, board treatment and hazardous-residue disposal. Supplier S must use completed gross equipment input, not paper mass or custody receipt. No yield/credit; unresolved fraction fates stay gaps.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop_dismantling`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_desktop_dismantling)
  - Upper: max(H_desktop_dismantling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for desktop_dismantling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Clean unprinted uncoated woodfree chemical-pulp-based office paper waste (`paper_waste`)

Newly waste-designated net unprinted paper only; record original generating cohort ID and Q. Opening historical waste is custody stock, not new generation. This output makes zero supplier calls.

- Selected flow: Clean unprinted uncoated woodfree chemical-pulp-based office paper waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly waste-designated net unprinted paper only; record original generating cohort ID and Q. Opening historical waste is custody stock, not new generation. This output makes zero supplier calls.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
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

###### Discarded complete desktop workstation (`desktop_waste`)

Only actual discard measured gross equipment kg at the same serial/configuration; separate recoverable returns from waste and settle capacity/manufacture residual in the original asset ledger. No air or treatment is inferred from discard. Zero supplier calls.

- Selected flow: Discarded complete desktop workstation
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual discard measured gross equipment kg at the same serial/configuration; separate recoverable returns from waste and settle capacity/manufacture residual in the original asset ledger. No air or treatment is inferred from discard. Zero supplier calls.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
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

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocate_resources | Subdivide sales, ingest, playout, transmission, editorial/content and general programme operations first. For genuinely shared pools, use measured causal capacity/use drivers appropriate to each technology and strata, including support, idle, failure and unused capacity; reconcile every pool to all beneficiaries. TV/RF transmission time is not automatically proportional to variable electricity, and programme duration is not automatically an editorial-production driver. If causal subdivision is impossible, justify an alternative relationship and sensitivity. Positive pools require finite nonnegative drivers and a finite positive sum; known zero bypasses division; unknown is not zero. No automatic allocation by ad price, spend or expected viewers. | `ghg-product-2011`; `itu-l1410-2024` |
| manufacture_states | Every original manufacturing stage is exactly one of finalized historical manufacture, eligible unexpanded native remaining quantity R, or already-expanded finite signed carried vector V. Preserve original N0, finalized histories, units and component configuration; no stage can be both native and carried. A carried account with all manufacture expanded has no eligible native R. Physical use, return, transfer or stored-stock movement is nonexpandable when manufacture was finalized/carried. Asset and stock rules conserve each state; payment status does not change it. Finalized manufacture means zero new manufacture calls, not deletion of historical responsibility. Retain each original beneficiary cohort ID/Q, quantity or signed-vector basis, once-only posting reference/receipt and normalization level. A cumulative report includes matching historical postings once; missing beneficiary, posting or vector data make the corresponding full total unavailable. | `ghg-product-2011` |
| finite_duties | cp_duty is a nonexchange event register, not a support product. Link original cohort ID and Q, contract scope/deadline, actual resource row/protocol and settlement key; finite duties do not acquire asset-lifetime fractions. Purchased external support, if actually present, requires its own matching service card/protocol and supplier reference. Partial actuals replace matched forecast increments once; pending scope remains explicit and the final cumulative total must not be added on top of earlier actuals. | `ghg-product-2011` |
| waste_responsibility | Waste generation outputs call no suppliers. Actual technology-specific treatment is a separate eligible service input allocated to original generating cohort ID and finite positive original Q, including old stored waste. Generation, onsite storage, transit, operator receipt, actual completion and pending scenarios are distinct. Current operations do not acquire generic lifetime waste obligations; no default recycled-output or audience credit is allowed. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_delivery | playout | reference output and eligibility | Foreground register | cohort ID; original Q; seller control contract; manifest ID; TV/radio; channel/feed; territory; planned and actual UTC slots; duration; technical quality/coverage; cancellation/failure reason; makegood link; air-check; acceptance; finite deadline | Read signed control/performance contract, scheduling and automation logs, actual transmission-endpoint proof and customer acceptance; reconcile every planned slot, successful unique replacement and failed/cancelled resource. | Item(s) | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | Fixed homogeneous accepted manifests form original Q; final_once; pending/failed slots are excluded from count but resources retained | Signed manifest and immutable matching event IDs; no audience inference |
| cp_sales_power | sales | sales electricity | Foreground register | meter ID; calibration; interval start/end; kWh opening/closing or measured W and h; performing machine/load IDs; disjoint task log; supplier electricity scope; original cohort ID and Q; shared pool total; all beneficiary drivers including idle/failure; inclusion map | Calibrated submeter difference or measured power-time integration with completeness check. Contracting/traffic and office loads only; reconcile office total without broadcast/follow-up overlap. Mandatory aggregation calculation: energy_conversion; allocate_resources; supplier_match; final_once | kWh; W; h; MJ | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Meter files, calibration, load/task map and matched supplier boundary |
| cp_playout_power | playout | playout electricity | Foreground register | meter ID; calibration; interval start/end; kWh opening/closing or measured W and h; performing machine/load IDs; disjoint task log; supplier electricity scope; original cohort ID and Q; shared pool total; all beneficiary drivers including idle/failure; inclusion map | Calibrated submeter difference or measured power-time integration with completeness check. Ingest/check/ad insertion/monitoring and standby intervals; remove upstream transmission power already in route supplier. Mandatory aggregation calculation: energy_conversion; allocate_resources; supplier_match; final_once | kWh; W; h; MJ | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Meter files, calibration, load/task map and matched supplier boundary |
| cp_followup_power | followup | followup electricity | Foreground register | meter ID; calibration; interval start/end; kWh opening/closing or measured W and h; performing machine/load IDs; disjoint task log; supplier electricity scope; original cohort ID and Q; shared pool total; all beneficiary drivers including idle/failure; inclusion map | Calibrated submeter difference or measured power-time integration with completeness check. Link cp_duty event version, unique settlement key, matched forecast, actual air-check versus reporting load and pending scope; meter actual performing work only. Mandatory aggregation calculation: energy_conversion; allocate_resources; supplier_match; final_once | kWh; W; h; MJ | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Meter files, calibration, load/task map and matched supplier boundary |
| cp_terrestrial_tv | transmission | Terrestrial television advertising signal transmission service | Foreground register | original cohort ID and Q; route-manifest ID; signal/feed; territory/endpoints; actual timestamp/duration; frequency or bandwidth; technical coverage/quality; source-to-endpoint inclusion map; completed quantity; supplier reference S and unit; supplier burdens and supporting inventories; content/network allocation; failures/standby; receipts and acceptance | Read actual terrestrial TV transmitter chain operator logs and the full supplier dataset; independently match route and completed technical manifest, distinguish nominal booking, failed transmission and replacement; verify playout/energy/capital/support/content inclusions. Mandatory aggregation calculation: Allocate completed compatible route inputs to original cohorts before supplier_match and final_once; no assumed duration or audience scaling | Item(s) | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Actual operator proof, complete reference S and stage map; missing inclusions block completeness |
| cp_fm_radio | transmission | Terrestrial FM radio advertising signal transmission service | Foreground register | original cohort ID and Q; route-manifest ID; signal/feed; territory/endpoints; actual timestamp/duration; frequency or bandwidth; technical coverage/quality; source-to-endpoint inclusion map; completed quantity; supplier reference S and unit; supplier burdens and supporting inventories; content/network allocation; failures/standby; receipts and acceptance | Read actual FM radio transmitter chain operator logs and the full supplier dataset; independently match route and completed technical manifest, distinguish nominal booking, failed transmission and replacement; verify playout/energy/capital/support/content inclusions. Mandatory aggregation calculation: Allocate completed compatible route inputs to original cohorts before supplier_match and final_once; no assumed duration or audience scaling | Item(s) | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Actual operator proof, complete reference S and stage map; missing inclusions block completeness |
| cp_am_radio | transmission | Terrestrial AM radio advertising signal transmission service | Foreground register | original cohort ID and Q; route-manifest ID; signal/feed; territory/endpoints; actual timestamp/duration; frequency or bandwidth; technical coverage/quality; source-to-endpoint inclusion map; completed quantity; supplier reference S and unit; supplier burdens and supporting inventories; content/network allocation; failures/standby; receipts and acceptance | Read actual AM radio transmitter chain operator logs and the full supplier dataset; independently match route and completed technical manifest, distinguish nominal booking, failed transmission and replacement; verify playout/energy/capital/support/content inclusions. Mandatory aggregation calculation: Allocate completed compatible route inputs to original cohorts before supplier_match and final_once; no assumed duration or audience scaling | Item(s) | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Actual operator proof, complete reference S and stage map; missing inclusions block completeness |
| cp_cable_tv | transmission | Cable television advertising signal distribution service | Foreground register | original cohort ID and Q; route-manifest ID; signal/feed; territory/endpoints; actual timestamp/duration; frequency or bandwidth; technical coverage/quality; source-to-endpoint inclusion map; completed quantity; supplier reference S and unit; supplier burdens and supporting inventories; content/network allocation; failures/standby; receipts and acceptance | Read actual cable television headend and cable conveyance operator logs and the full supplier dataset; independently match route and completed technical manifest, distinguish nominal booking, failed transmission and replacement; verify playout/energy/capital/support/content inclusions. Mandatory aggregation calculation: Allocate completed compatible route inputs to original cohorts before supplier_match and final_once; no assumed duration or audience scaling | Item(s) | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Actual operator proof, complete reference S and stage map; missing inclusions block completeness |
| cp_cable_radio | transmission | Cable radio advertising signal distribution service | Foreground register | original cohort ID and Q; route-manifest ID; signal/feed; territory/endpoints; actual timestamp/duration; frequency or bandwidth; technical coverage/quality; source-to-endpoint inclusion map; completed quantity; supplier reference S and unit; supplier burdens and supporting inventories; content/network allocation; failures/standby; receipts and acceptance | Read actual cable radio headend and cable conveyance operator logs and the full supplier dataset; independently match route and completed technical manifest, distinguish nominal booking, failed transmission and replacement; verify playout/energy/capital/support/content inclusions. Mandatory aggregation calculation: Allocate completed compatible route inputs to original cohorts before supplier_match and final_once; no assumed duration or audience scaling | Item(s) | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Actual operator proof, complete reference S and stage map; missing inclusions block completeness |
| cp_satellite_tv | transmission | Satellite television advertising signal transmission service | Foreground register | original cohort ID and Q; route-manifest ID; signal/feed; territory/endpoints; actual timestamp/duration; frequency or bandwidth; technical coverage/quality; source-to-endpoint inclusion map; completed quantity; supplier reference S and unit; supplier burdens and supporting inventories; content/network allocation; failures/standby; receipts and acceptance | Read actual TV uplink, transponder and declared downlink operator logs and the full supplier dataset; independently match route and completed technical manifest, distinguish nominal booking, failed transmission and replacement; verify playout/energy/capital/support/content inclusions. Mandatory aggregation calculation: Allocate completed compatible route inputs to original cohorts before supplier_match and final_once; no assumed duration or audience scaling | Item(s) | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Actual operator proof, complete reference S and stage map; missing inclusions block completeness |
| cp_satellite_radio | transmission | Satellite radio advertising signal transmission service | Foreground register | original cohort ID and Q; route-manifest ID; signal/feed; territory/endpoints; actual timestamp/duration; frequency or bandwidth; technical coverage/quality; source-to-endpoint inclusion map; completed quantity; supplier reference S and unit; supplier burdens and supporting inventories; content/network allocation; failures/standby; receipts and acceptance | Read actual radio uplink, transponder and declared downlink operator logs and the full supplier dataset; independently match route and completed technical manifest, distinguish nominal booking, failed transmission and replacement; verify playout/energy/capital/support/content inclusions. Mandatory aggregation calculation: Allocate completed compatible route inputs to original cohorts before supplier_match and final_once; no assumed duration or audience scaling | Item(s) | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Actual operator proof, complete reference S and stage map; missing inclusions block completeness |
| cp_desktop | assets | complete desktop manufacture stage | Foreground register | serial and model; CPU; memory; storage; chassis; power supply; included display/peripherals or rack/network exclusions; manufacture-stage ID; N0; native R or carried V with units; finalized history; C; draw d; all beneficiary task/idle/failure logs; revision version/effective date; retirement cause/cohort; supplier S and configuration; historical manufacture portion ID; historical beneficiary original cohort ID and original Q or explicit unknowns; original once-only posting ID and period or unresolved link; historical quantity basis and unit; posted vector components and units or explicit unknowns; cohort-vector versus per-reference posting basis; original posting receipt and source/carried-ledger link; current report historical inclusion and deduplication key | Read original asset/manufacture ledger and actual configuration; meter or log capacity-use hours for this specific asset and all beneficiaries, retain all prior stages. Apply asset_draw, prospective revision or separate retirement branch without rewriting history. Reconcile every finalized portion to its original beneficiary ID/Q, posting receipt and vector/quantity basis; a missing link or vector remains an explicit cumulative-report gap and is not inferred from the current supplier factor. Mandatory aggregation calculation: asset_draw then supplier_match for native only; carried vectors direct; final_once | Item(s); h | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Serial-matched configuration, original stage and conserved history/capacity reconciliation |
| cp_server | assets | complete server manufacture stage | Foreground register | serial and model; CPU; memory; storage; chassis; power supply; included display/peripherals or rack/network exclusions; manufacture-stage ID; N0; native R or carried V with units; finalized history; C; draw d; all beneficiary task/idle/failure logs; revision version/effective date; retirement cause/cohort; supplier S and configuration; historical manufacture portion ID; historical beneficiary original cohort ID and original Q or explicit unknowns; original once-only posting ID and period or unresolved link; historical quantity basis and unit; posted vector components and units or explicit unknowns; cohort-vector versus per-reference posting basis; original posting receipt and source/carried-ledger link; current report historical inclusion and deduplication key | Read original asset/manufacture ledger and actual configuration; meter or log capacity-use hours for this specific asset and all beneficiaries, retain all prior stages. Apply asset_draw, prospective revision or separate retirement branch without rewriting history. Reconcile every finalized portion to its original beneficiary ID/Q, posting receipt and vector/quantity basis; a missing link or vector remains an explicit cumulative-report gap and is not inferred from the current supplier factor. Mandatory aggregation calculation: asset_draw then supplier_match for native only; carried vectors direct; final_once | Item(s); h | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Serial-matched configuration, original stage and conserved history/capacity reconciliation |
| cp_paper | stock | unprinted paper input | Foreground register | lot and paper grade; net opening stock; receipts; transfers/returns; historically consumed quantity; actual consumed kg; unused irreversible loss kg; closing stock; original manufacturing stages; N0; finalized portions; native eligible portions; carried vectors and units; original responsible cohort ID and Q; supplier S and grade; historical manufacture portion ID; historical beneficiary original cohort ID and original Q or explicit unknowns; original once-only posting ID and period or unresolved link; historical quantity basis and unit; posted vector components and units or explicit unknowns; cohort-vector versus per-reference posting basis; original posting receipt and source/carried-ledger link; current report historical inclusion and deduplication key | Calibrated scale and stock movement ledger on net unprinted paper basis; trace loss designation and fate separately; distinguish previously consumed stock from manufacture merely finalized. Link historically consumed and still-physical finalized portions separately to original beneficiary ID/Q and once-only posting references; unknown historical vectors are not reconstructed with the current paper supplier factor. Mandatory aggregation calculation: stock_once; eligible consumed plus irreversible loss; no re-expansion of finalized/carried portions; final_once | kg | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Lot-grade certificate, scales, opening/manufacture ledger and loss evidence |
| cp_duty | followup | nonexchange finite internal event register | Nonexchange event register | event ID; version; original cohort ID and Q; contractual duty and deadline; actual performing process; resource row and protocol; actual intervals; completion and acceptance; matched forecast ID/increment; remaining pending scope; unique once-only settlement key | Read contract and signed work/air-check records; link actual internal electricity to cp_followup_power and actual asset use to cp_desktop/cp_server. Incremental actual completion replaces only the matched forecast increment; close register at final settlement. | Nonexchange event; h | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | No exchange or supplier call; actual resources use final_once against original ID and Q | Deadline, accepted actual task logs, version chain and unique settlement keys |
| cp_paper_waste | waste | specific waste generation and custody | Foreground register | waste batch ID; original generating cohort ID and Q for opening and new waste; identity/grade or serial/configuration; new discard gross kg; onsite opening; dispatch; transit opening; operator receipt; operator pending opening; completed treatment; returns/transfers/losses; all closing compartments; weighbridge calibration; known non-air fate and unresolved fate; movement parent ID; departure/arrival segment IDs; original generating cohort ID and original Q on every segment; compatible waste batch identity and kg basis; measured finite nonnegative segment kg; source compartment; destination compartment; actual direction and UTC departure/arrival time; exclusive base-dispatch/base-receipt/base-completion versus adjustment classification; classification nonoverlap and paired-leg evidence; chronological before/after compartment balances; measured external boundary and actual or unknown fate | Weigh only the specific newly designated waste; desktop gross equipment mass must come from the same serial/configuration discard-stage weighing, not its item count. Reconcile three custody compartments separately with paired movement documents and original cohort lineage. For each actual movement validate the exclusive base/adjustment classification and matching parent/segment chain; debit the measured source and credit the destination on the same leg, using transit for distinct departures and arrivals. Check nonnegative balances after every chronological event, not just closing; retain original generating ID/Q and explicit external/fate gaps. Movement alone does not establish new generation, manufacture or treatment completion. Mandatory aggregation calculation: custody_balance; generation output has zero supplier calls; original ID and Q preserved | kg | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Calibrated weighing, original lineage, waste identity and paired dispatch/receipt/completion evidence |
| cp_desktop_waste | waste | specific waste generation and custody | Foreground register | waste batch ID; original generating cohort ID and Q for opening and new waste; identity/grade or serial/configuration; new discard gross kg; onsite opening; dispatch; transit opening; operator receipt; operator pending opening; completed treatment; returns/transfers/losses; all closing compartments; weighbridge calibration; known non-air fate and unresolved fate; movement parent ID; departure/arrival segment IDs; original generating cohort ID and original Q on every segment; compatible waste batch identity and kg basis; measured finite nonnegative segment kg; source compartment; destination compartment; actual direction and UTC departure/arrival time; exclusive base-dispatch/base-receipt/base-completion versus adjustment classification; classification nonoverlap and paired-leg evidence; chronological before/after compartment balances; measured external boundary and actual or unknown fate | Weigh only the specific newly designated waste; desktop gross equipment mass must come from the same serial/configuration discard-stage weighing, not its item count. Reconcile three custody compartments separately with paired movement documents and original cohort lineage. For each actual movement validate the exclusive base/adjustment classification and matching parent/segment chain; debit the measured source and credit the destination on the same leg, using transit for distinct departures and arrivals. Check nonnegative balances after every chronological event, not just closing; retain original generating ID/Q and explicit external/fate gaps. Movement alone does not establish new generation, manufacture or treatment completion. Mandatory aggregation calculation: custody_balance; generation output has zero supplier calls; original ID and Q preserved | kg | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Calibrated weighing, original lineage, waste identity and paired dispatch/receipt/completion evidence |
| cp_paper_shredding | waste | actual specific treatment service | Foreground register | operator permit and technology; waste batch ID; original generating cohort ID and Q; receipt kg; actual completed input kg and timestamps; prior actuals; matched forecast increment; settlement key; supplier S and completed-input unit; inclusions; measured outgoing fractions and dust/residue custody; downstream operator/fate gaps ; dry shredder work order; clean unprinted paper input kg; collected shredded paper kg; captured dust kg; operator energy and transport inclusions; movement parent ID; departure/arrival segment IDs; original generating cohort ID and original Q on every segment; compatible waste batch identity and kg basis; measured finite nonnegative segment kg; source compartment; destination compartment; actual direction and UTC departure/arrival time; exclusive base-dispatch/base-receipt/base-completion versus adjustment classification; classification nonoverlap and paired-leg evidence; chronological before/after compartment balances; measured external boundary and actual or unknown fate | Inspect the dry mechanical shredder work-order completion and weighed clean-paper input; separately collect shredded-paper and captured-dust outgoing masses. Match actual completed input kg to full supplier S and included receipt/shredding/collection stages; paper dispatch or receipt alone is insufficient. Subsequent pulping, residue treatment and transport exclusions require explicit gap records. For each actual movement validate the exclusive base/adjustment classification and matching parent/segment chain; debit the measured source and credit the destination on the same leg, using transit for distinct departures and arrivals. Check nonnegative balances after every chronological event, not just closing; retain original generating ID/Q and explicit external/fate gaps. Movement alone does not establish new generation, manufacture or treatment completion. Mandatory aggregation calculation: custody_balance; supplier_match only for actual incremental completion; final_once against original generating cohort | kg | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Route-specific completed-input certificate, full supplier S, measured outgoing fractions and version chain |
| cp_desktop_dismantling | waste | actual specific treatment service | Foreground register | operator permit and technology; waste batch ID; original generating cohort ID and Q; receipt kg; actual completed input kg and timestamps; prior actuals; matched forecast increment; settlement key; supplier S and completed-input unit; inclusions; measured outgoing fractions and dust/residue custody; downstream operator/fate gaps ; serial-matched gross desktop input kg; manual dismantling work order; casing kg; circuit boards kg; drives kg; power supply kg; other measured fractions kg; operator stage inclusions; movement parent ID; departure/arrival segment IDs; original generating cohort ID and original Q on every segment; compatible waste batch identity and kg basis; measured finite nonnegative segment kg; source compartment; destination compartment; actual direction and UTC departure/arrival time; exclusive base-dispatch/base-receipt/base-completion versus adjustment classification; classification nonoverlap and paired-leg evidence; chronological before/after compartment balances; measured external boundary and actual or unknown fate | Inspect manual dismantling completion for the same serial/configuration and gross desktop input kg; weigh casing, circuit boards, drives, power supply and other actual separated fractions individually. Match completed gross input to supplier S and included acceptance/manual separation stages. Downstream refining, board treatment and hazardous-residue custody remain separate actual routes or gaps; no yield or recycling credit is presumed. For each actual movement validate the exclusive base/adjustment classification and matching parent/segment chain; debit the measured source and credit the destination on the same leg, using transit for distinct departures and arrivals. Check nonnegative balances after every chronological event, not just closing; retain original generating ID/Q and explicit external/fate gaps. Movement alone does not establish new generation, manufacture or treatment completion. Mandatory aggregation calculation: custody_balance; supplier_match only for actual incremental completion; final_once against original generating cohort | kg | Per event and reconciled reporting period | Original cohort through declared finite deadline; retain opening histories | Named performing site, route and supplier | per declared reference flow | Route-specific completed-input certificate, full supplier S, measured outgoing fractions and version chain |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| energy_conversion | sales_electricity; playout_electricity; followup_electricity | E_kWh = meter closing - opening, or sum(W*h)/1000; E_MJ = 3.6*E_kWh. Reject overlapping intervals and nonfinite/negative physical use. | meter readings; W; h; allocation drivers | Cohort MJ electricity | `itu-l1410-2024` |
| supplier_match | eligible upstream product/service inputs only | For compatible finite positive supplier reference S, multiply the full supplier vector by q_native/S after cohort allocation. q_native is eligible unexpanded input only, never physical movements with posted/carried manufacture, reference output, waste generation or direct elementary emissions. These outputs make zero supplier calls. V is a carried environmental vector, not S. | eligible q_native; compatible S; full supplier vector; inclusion map | Cohort upstream vector | `ghg-product-2011`; `itu-l1410-2024` |
| asset_draw | desktop; server | Before EVERY branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original histories, and finite signed V. d=0 preserves R,V,C and history without division, including C=0. Positive d requires C>0. Mutually exclusive native D=R*d/C, R_next=R-D or carried D_V=V*d/C, V_next=V-D_V; C_next=C-d in both. Known-zero burden/vector bypasses division after validation but positive use still decrements C. Native eligible D alone expands; carried D_V posts directly. Prospective evidence-backed revision changes C only, preserving N0,R,V and finalized history; retirement allocates remaining R or V to actual responsible cohorts including failed/idle, with no reuse after settlement. | N0; R; C; d; V; finalized history; actual beneficiaries; revision or retirement evidence | Conserved draw and remaining manufacture/capacity | `ghg-product-2011`; `itu-l1410-2024` |
| stock_once | office_paper | Physical closing = opening + receipts + inward transfers - consumed - irreversible unused loss - returns - outward transfers. Opening excludes historically consumed material. By original manufacturing stage split consumed plus loss into finalized, eligible native or carried portions, never both native and carried. Expand native consumed+loss once; post the matched carried vector once; finalized manufacture adds zero new manufacture. Preserve remaining physical stock and manufacture ledger, loss/fate separately. | opening; receipts; transfers; consumption; unused loss; closing; original manufacture states | Eligible stock input and reconciled remaining states | `ghg-product-2011` |
| custody_balance | paper_waste; desktop_waste; paper_shredding; desktop_dismantling | For each original cohort ID/Q and compatible waste batch kg, base equations are O_close=O_open+G-D+A_O; T_close=T_open+D-Rc+A_T; P_close=P_open+Rc-F+A_P, where O is onsite, T is transit, P is operator-pending, G is new designation, D is base forward dispatch, Rc is base forward receipt and F is actual completed-input treatment. Define A_c=sum(sigma_c,e*m_e) only over adjustment legs e: measured finite nonnegative m_e, sigma=-1 for source c, +1 for destination c, otherwise 0. Each leg has one exclusive base or adjustment classification and cannot enter both; G and F require their own designation/completion proof. Departures and arrivals use distinct linked parent/segment IDs: a return P->T debits P/credits T at departure; its later T->O arrival debits T/credits O, including split arrivals. Match identity, original ID/Q and mass basis, retain unmatched transit, and prevent duplicate parent/segment postings. Internal legs conserve O+T+P; measured external legs debit/credit an explicit external ledger, with actual or unknown fate disclosed, never presumed air. Unknown quantities cannot close a balance. Validate all physical values and every chronological intermediate balance as finite nonnegative before posting. Movements/returns/losses create no automatic manufacture, new waste or completed treatment. Only independently evidenced F uses compatible completed-input supplier S; actual F increments replace matched scenario increments once and never redispatch already received material. | original cohort ID and Q; opening compartments; new designation G; exclusive base dispatch D and receipt Rc; actual completed input F; paired adjustment parent and segment IDs; measured movement kg and source/destination; direction/time and classification nonoverlap; chronological balances and external fate ledger | Three custody closings and actual treatment input | `ghg-product-2011` |
| final_once | all inventory rows | Allocate native eligible quantities and direct/carried vectors to original cohort first; expand compatible upstream inputs by q_native/S; add direct and carried cohort vectors; divide total cohort vector by finite positive original Q exactly once. Per-reference arithmetic is an equivalent display, never another normalization. The reference output remains 1 Item(s). Resolve every failure/idle/zero-output responsibility before complete reporting. Report the newly posted represented subtotal separately from deduplicated historical postings assigned to that same original cohort. Cumulative cohort vector = historical matching cohort vector + new cohort vector, each posting once; reconstruct any stored per-reference historical value using its original Q once before the single final reporting division. Do not re-expand finalized manufacture. Unknown historical beneficiary, original Q, posting link or vector blocks the full cumulative total; an incremental subtotal is not that total. | original cohort ID; original Q; allocated native inputs; supplier S; direct vectors; carried vectors; historical finalized posting chain and normalization basis | Vector per reference flow | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_delivery | reference and supplier services | Complete actual role, manifest, successful endpoints, contract scope and acceptance; missing success/quality/coverage is unresolved, not zero | cp_delivery and each route protocol |
| quality_no_defaults | all resources | No empirical default factors/ranges. Preserve actual technology/chemistry and species-specific emission methods; CO2 formulas cannot substitute non-CO2 factors | Supplier originals, meters, actual material/chemical analysis and gaps register |
| quality_limits | dataset completeness | Explicit gaps for unmatched service UUIDs/suppliers, content allocation, receivers, unlisted significant resources, actual downstream fractions and pending finite duties; candidate is not complete or approved by construction | Original evidence and explicit uncertainty register |

### Synthetic arithmetic audit (illustrative only)

All values below are synthetic, not factors or defaults. Component X is an explicitly abstract finite environmental-vector component in abstract units U_X, not kg CO2 or an unspecified emission to air. Each example records original cohort ID, original Q and non-unit supplier S. Except the alternative asset branches and the separate paired-return challenge, the newly posted represented components are additive for cohort A with Q_A=2 accepted homogeneous manifests. They are incremental contributions, not a complete cumulative A inventory; original historical postings are audited separately below.

Delivery ledger: A has two accepted manifests of two 30 s TV slots each. Five slots were scheduled: four accepted and one failed; one of the four accepted slots is a uniquely linked makegood. Actual attempted transmission includes the failed slot, while Q_A remains 2. This does not prove four slots or 120 s are equivalent to another feed/quality. A matched terrestrial-TV supplier input is 4 completed route events; the supplier explicitly allocates the one failed attempt, standby and endpoint support to these completed events. S_T=8 such same-spec completed events with X=40 U_X. Contribution=4/8*40=20 U_X. The supplier reference and resource ledger must prove this failure allocation; do not multiply a completed-only reference by five attempted events.

Power ledger: sales 1 kWh, owned ingest/playout 2 kWh, actual internal follow-up v1 0.25 kWh and final incremental v2 0.25 kWh are disjoint; total=3.5 kWh=12.6 MJ. Follow-up initial forecast 0.5 kWh is replaced by 0.25 actual plus 0.25 pending, then by 0.5 cumulative actual and zero pending; do not add v2 cumulative 0.5 to v1. cp_duty links the same A/Q_A, deadline, tasks and settlement keys. Electricity supplier S_E=7.2 MJ with X=8 U_X contributes 12.6/7.2*8=14 U_X, including 2 U_X actual internal follow-up. The transmission supplier excludes these owned loads; there is no purchased support session.

Native desktop stage N: N0=1 item, historical finalized 0.4 item, eligible R=0.6 item, C=60 h. A uses d=10 h including all duty use; D=0.6*10/60=0.1 item, R_next=0.5 item, C_next=50 h; 0.4+0.1+0.5=1. Supplier S_N=2 same-config desktops has X=100 U_X, so draw=5 U_X. No full desktop purchase is posted again. Independent carried server stage K has N0=1 item, manufacture fully expanded, eligible native R=0, finalized drawn vector 40 U_X and remaining V=60 U_X, C=30 h; A uses d=5 h, D_V=10 U_X, V_next=50 U_X, C_next=25 h. It makes zero manufacture calls and 40+10+50=100 U_X conserved.

Synthetic historical-lineage challenge (illustrative assignments, not actual receipts): N historical finalized 0.4 item has unknown original beneficiary cohort ID, original Q, once-only posting reference/receipt and environmental vector; only its item quantity is known. Do not derive its historical burden from current S_N. K historical drawn vector 40 U_X is explicitly assigned to original A/Q_A=2 in synthetic posting K-H40, stored as a cohort vector 40 U_X (equivalent displayed 20 U_X per reference); its unique posting/receipt key is K-H40-v1 and is included once in the cumulative A report, with no new supplier call. The original full K vector remains 40+60=100 U_X, and the new A draw 10 is separate. P originally finalized 2 kg has two separately identified portions P-H-consumed=1 kg and P-H-opening=1 kg; both historical beneficiary IDs, original Q values, original once-only posting/receipt links and environmental vectors are explicitly unknown. P-H-opening current physical consumption 0.5 kg does not create another manufacture posting; neither historical portion may be moved outside A or valued using current S_P without evidence. Define H_N,A and H_P,A as the unresolved historical contributions, if any, attributable to original A from those exact N/P postings; beneficiary and vector uncertainty keep both and the full A total unavailable. These are missing historical data, not assumed zeros.

Alternative branches after these base draws (excluded from base total): prospective N revision C=100 h preserves N0=1, R=0.5 and finalized 0.5; later actual d=20 h gives D=0.1, R_next=0.4,C_next=80. K revision C=50 preserves native R=0 and V=50; d=10 gives D_V=10,V_next=40,C_next=40. Alternatively immediate retirement settles N residual 0.5 item=25 U_X and K residual 50 U_X to A only if actual responsibility evidence assigns all residual to A, with no later use; otherwise retain actual cohort shares/gap. Retirement does not prove waste treatment or air fate. Valid d=0,C=0,R=0.5 preserves state without division; any actual positive use then requires evidenced capacity revision first.

Paper lot P originally contained N0_P=4 kg: 1 kg was historically consumed with manufacture finalized; physical opening 3 kg excludes that consumed kg. Within opening, another 1 kg manufacture was already finalized and 2 kg is eligible unexpanded; original finalized manufacture is therefore 2 kg and native remaining is 2 kg, with no carried portion in this lot. A consumes 0.5 kg finalized plus 0.5 kg native paper, irreversibly loses 0.2 kg native unused paper and leaves 1.8 kg (0.5 finalized+1.3 native); 3=1+0.2+1.8. Eligible native input is 0.7 kg, not 0.5 or 1.2; S_P=5 kg has X=10 U_X, contribution=1.4 U_X. Manufacturing history conserves 2 kg originally finalized + 0.7 kg newly expanded + 1.3 kg remaining eligible = 4 kg; physical history conserves 1 kg historical consumption + 1 kg current consumption + 0.2 kg loss + 1.8 kg closing = 4 kg. Already-finalized manufacture contributes zero new manufacture. The 0.2 kg unused loss is weighed clean paper waste; no air emission is inferred. The consumed paper remains in custody for internal records; printing and final fate are unresolved and no complete physical-life-cycle claim is made.

Waste batch W has zero other returns, transfers or losses (all adjustment legs A_O=A_T=A_P=0) and belongs entirely to original A/Q_A=2: onsite opening 1 kg plus new generation 0.2 kg from P; dispatch 0.8, receipt 0.6 and actual dry-shredding completion 0.4 kg. Closings: onsite 1+0.2-0.8=0.4, transit 0+0.8-0.6=0.2, operator 0+0.6-0.4=0.2 kg. The 0.8 kg pending is 0.4+0.2+0.2, not air. Supplier S_W=2 kg completed input with X=3 U_X contributes 0.4/2*3=0.6 U_X actual; 0.8/2*3=1.2 remains a scenario separately. Final incremental dispatch 0.4, receipt 0.6 and completion 0.8 make all closings zero; do not redispatch the first 0.6 already received. Final treatment is 1.2 kg and 1.8 U_X cumulative, an actual increment 1.2 replacing forecast 1.2, not adding cumulative 1.8 to prior 0.6. Shredded paper and collected dust amounts/fates remain supplier/output evidence gaps; no pulping, downstream completion or credit is inferred.

At partial treatment the newly posted represented X subtotal is 20+14+5+10+1.4+0.6=51 U_X for A, equivalent to incremental 25.5 U_X per reference. After the matched final treatment increment 1.2, that incremental subtotal is 52.2, equivalent to 26.1 U_X per reference. These retain the original actual draws and do not include already-posted K-H40. Including known A history once gives a known represented cumulative portion 40+51=91 U_X at partial treatment and 40+52.2=92.2 U_X at final treatment (45.5 and 46.1 U_X per reference respectively). The full corresponding A expressions are 91+H_N,A+H_P,A and 92.2+H_N,A+H_P,A, each divided by Q_A=2 only for reporting; full values remain unavailable because the N/P historical beneficiary/posting/vector data are unknown. Known 40 must neither disappear nor be added twice; current S_N/S_P cannot fill historical gaps. Alternative asset revisions/retirement and the isolated return challenge are excluded; they cannot be mixed into this subtotal. Physical downstream and paper-use gaps also remain.

Isolated paired-return custody challenge B (synthetic, not pooled into A): original B/Q_B=3 owns 2 kg of the same clean unprinted paper waste already at operator P; opening (O,T,P)=(0,0,2) kg and this interval G=D=Rc=F=0. Parent movement RB-1 is exclusively adjustment-classified. At t1 departure segment RB-1-d moves measured 0.6 kg P->T, yielding (0,0.6,1.4). At t2 arrival segment RB-1-a1 moves 0.4 kg T->O, yielding (0.4,0.2,1.4). At t3 RB-1-a2 moves the remaining measured 0.2 kg T->O, yielding (0.6,0,1.4). Every segment retains original B/Q_B=3, the same batch/grade kg basis and parent/paired departure link; 0.4+0.2=0.6 matches the departure without duplicating it as base dispatch/receipt. Signed adjustments sum A_O=+0.6,A_T=0,A_P=-0.6 and global mass stays 2 kg at opening, departure, partial arrival and final arrival, with every intermediate nonnegative. No new manufacture, waste designation, air release or treatment completion occurs; compatible completed-input treatment S therefore has no new F to expand. Actual return transport resources, if required, need their own compatible resource evidence and are not assumed burden-free. Unknown subsequent fate remains a gap; this challenge adds no scalar X amount to A.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_identity | Require full reference qualifiers and evidence of direct sale/control, actual accepted manifest and compatible media stratum. Unresolved service UUID or supplier coverage remains unresolved; count/energy compatibility is insufficient. | `un-cpc3-2025`; `ghg-product-2011` |
| validate_accounts | Check original cohort ID and Q, exclusive manufacture states, finite domains before every branch, complete supplier S and inclusions, three custody compartments, failed/idle output responsibility, once-only duty/scenario settlement and normalize exactly once. Any unresolved disposition or significant resource gap prevents complete reporting. | `ghg-product-2011`; `itu-l1410-2024` |
| validate_claims | Retain unsupported relationships for manual review. Neither a passing structural check nor this candidate PCR establishes scientific approval, legal compliance, audience delivery or comparative/avoided-impact claims. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground direct-sale advertising service inventory with declared technical-delivery boundary |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Use with matched manifest specification and disclosed included stages; wider client studies select their own goal/scope and required complementary resources |
| excluded_use | Unqualified media comparison; audience exposure/advertising effectiveness factors; automatic avoided emissions; complete campaign or broadcasting-system inventory |
| required_metadata | All reference qualifiers; original cohort ID/Q; actual roles/endpoints; source period; supplier references and inclusions; resource allocation and history versions |
| required_quality_disclosure | Pending duties, actual/scenario split, unmatched identities/suppliers, content/receiver boundary, downstream waste and other significant resource gaps |
| update_trigger | Contract, control role, feed/territory, technology, supplier boundary, asset capacity, measurement or finite duty changes; actual settlement replaces matched forecast once |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30Jun2025, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification only: pp.429–431,443–445,521–525; 836/8363/83632 and neighboring advertising, broadcasting/programme and content production; no physical FU or allocation factor |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional reference, transparent boundary and allocation principles (chapters 6,7,9); GHG scope only; detailed conserved resource/event policies here are authored candidates, not quoted universal defaults |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024), https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT subresources only: sections7.2.2.4,7.2.3.4–5,7.3.2–3; realistic service scenario, networks/support, measured use and shared allocation; no ad-specific audience, lifespan or intensity default |
