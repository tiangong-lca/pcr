---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-mineral-exploration-and-evaluation
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Licensing services for mineral exploration and evaluation information


## 1. Scope and Applicability

This category covers licences permitting the use of mineral exploration and evaluation information for petroleum, natural gas and non-petroleum deposits, across brands, right holders, land/offshore settings, original formats and licensing channels. The subject is exploration/evaluation information and its defined use rights, not a mineral extraction right. The complete UN733 parent and73350 definition support this identity (`un-cpc-2025`).

Declare functional strata: seismic/other geophysical information; borehole/core information; geochemical/sample-analysis information; interpreted models/resource-evaluation information; new originals, relicensing of historical originals and sublicensing of purchased rights; one-time delivery and time-bounded access/update obligations. Land seismic, coring and core assay are inventory exemplars, not limits excluding offshore, non-seismic or other deposit information. An unexemplified route requires a complete source inventory and separate specific atomic cards/protocols before its data package can claim completeness.

Exclude independently sold exploration execution/engineering consultancy, extraction-right concession, mine construction and commodity extraction/sales unless a specific activity has documented original-information or contractual attribution to this licence. Limited end-user product licences, IP legal services and independent rights management are outside the733 parent. WIPO2015 supports only explicit licensed-subject, delivery, acceptance and support responsibilities as historical business context; it supplies no current law, environmental factor or amortization life.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-mineral-exploration-and-evaluation |
| classification_refs | CPC 3.0 73350 |
| covered_products | Use licences for petroleum, natural-gas and non-petroleum-deposit exploration/evaluation information |
| excluded_products | Independent exploration execution, extraction rights, mining/commodity output, limited end-user licences, legal/rights management |
| representative_product | A defined territory/version/use/term evaluation-information licence; not a universal market package |
| production_route | Original acquisition/evaluation or verified inherited original/rights → provenance/quality checks → grant/delivery → contracted support → attributable waste duties |
| market_state | Accepted licence of new or historical information; disclose completeness and confidentiality/access restrictions |



## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Permit the declared use of identified mineral exploration/evaluation information |
| How much | 1 fully specified accepted information-licence grant unit; dataset collects Q compatible units |
| How well | Version/survey extent, resolution/uncertainty, geological/method applicability, integrity, permitted use, delivery/access and acceptance criteria |
| How long or cycle | Contract start to end plus attributable support/correction/archive/settlement events; recorded term with no default years |
| reference_flow_link | licensed_output |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Mineral exploration and evaluation information use licence |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | information identifier/version; deposit type and territory/spatial extent; acquisition method and quality/uncertainty; permitted uses and exclusivity; licensor/beneficiaries; contract start/end and duties; delivery/acceptance; Q compatibility; original source and historical/remaining burden; boundary and supplier references |


Required qualifiers must appear in the actual package. Count support is measurement support only and does not establish service flow identity; the licence product-flow UUID remains unresolved. Different territories, versions, uses, qualities or terms are not automatically equivalent.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| grant_unit | licensed_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Only accepted compatible units comprise Q>0; the complete licence service is not money, mineral tonnes, reserves or bytes. |
| native_units | all inventory | role-specific native property | MJ; kg; m; km; item; passenger-km | Record native N/unit, conversion evidence and independent supplier R/unit for each applicable input; N/R is dimensionless. Emissions, waste custody and reference outputs have no fictitious R. |
| normalize_once | all processes | reference flow | item | Allocate in native-quantity/vector space, then divide by Q once; restore the basis of prenormalized data or preserve its declared normalized status without a second division. |



## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified information edition, originating surveys/evaluation, existing rights and posted/remaining burdens |
| starting_condition_role | Originating information or scope-matched recursive upstream rights |
| product_classification_scope | Mineral exploration/evaluation information use licensing; not extraction rights |
| recursive_input_rule | Terminate same-category acquired-licence recursion only with a verified complete compatible upstream dataset; missing original burdens are gaps, not zero-burden starting points |
| upstream_dataset_requirement | Record provider product/geography/technology/period/native reference R and included originals/assets/waste/exclusions; choose each overlapping process once |
| disclosure | Original attribution, historic beneficiaries, future contractual events, upstream gaps and actual/scenario distinction; this candidate method is not approval |


| rule_id | Rule | source_ids |
| --- | --- | --- |
| information_scope | Include attributable information creation, exploration surveys, drilling/sampling/analysis, interpretation/evaluation, verification, delivery and real contractual support. Origins use direct inventory or complete upstream service, never silent omission. | un-cpc-2025; ghg-product-2011 |
| causal_boundary | Do not automatically assign future mine construction/extraction/refining/commodity transport or claim avoided emissions from information. Include only documented information-origin or licence-duty activities; downstream mining needs its own product system. | un-cpc-2025; ghg-product-2011 |
| complete_routes | Cover all applicable energy, individual chemicals, transport, assets, waste streams and emission species. Offshore/aerial/other geophysical, fluid-sampling, complex-analysis and support routes not exemplified require specific added cards and complete supplier evidence; missing coverage is incomplete data, with no generic disposal or zero-emission default. | ghg-product-2011 |
| future_events | Retain actual/scenario/pending state, responsibility and original Q for obligations over the complete service term. Later actuals replace the corresponding scenario or post only a versioned delta once. Current operational treatment does not automatically become an independent lifetime obligation. | wipo-licensing-2015; ghg-product-2011 |



## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| origin | Original information acquisition and evaluation | conditional | Owned original or attributable original share; document source history | foreground | original edition and its complete beneficiary set |
| grant | Grant verification and delivery | required | All accepted grants | foreground | Q accepted equivalent grant units |
| support | Contracted support and future events | conditional | Explicit grant duties including after delivery | foreground | event linked to original Q |
| end | Waste obligation settlement | conditional | Attributable generated waste or actual decommissioning obligation | foreground | completed waste kg linked to original Q |


The following is an authored candidate collection framework, not a process recipe/rate supplied by UN, GHG or WIPO. Complete supplier service and direct field cards are mutually exclusive for the same operation. Activate each applicable row from actual evidence; missing is not zero.

### Process: Original information acquisition and evaluation (`origin`)


#### Inputs


##### Product flows


###### Land seismic line acquisition service (`seismic`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Land seismic line acquisition service
- Flow property / unit: Length / km
- Amount rule: For a land-seismic original only: allocated acquisition line-km from cp_origin; supplier boundary must include its field fuel, vessels/vehicles where relevant, equipment and wastes. Exclude if direct field rows cover the same operation.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_origin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_seismic)
  - Upper: max(H_seismic)
  - Unit: km
  - Basis: Per reference flow, independently screened by qa_matched_records for seismic
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Mineral exploration core drilling service (`borehole`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Mineral exploration core drilling service
- Flow property / unit: Length / m
- Amount rule: For contracted core drilling: allocate actual drilled metres from cp_origin, not reserves or successful metres only. Supplier includes drilling fuel, mud chemistry, core recovery, emissions and actual waste obligations. Mutually exclusive with direct field cards for the same metres.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_origin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_borehole)
  - Upper: max(H_borehole)
  - Unit: m
  - Basis: Per reference flow, independently screened by qa_matched_records for borehole
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Rock core geochemical assay service (`assay`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Rock core geochemical assay service
- Flow property / unit: Number of samples / item
- Amount rule: Allocate actual analyzed samples and failed/repeated analyses from cp_origin; record analytical method and detection quality. Supplier must cover individual reagents, energy and hazardous analytical residues.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_origin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_assay)
  - Upper: max(H_assay)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for assay
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Alternating current (`origin_electricity`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Meter interpretation, evaluation and original-data preparation separately from field supplier electricity; convert kWh × 3.6 and allocate the original edition using cp_origin.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_origin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_origin_electricity)
  - Upper: max(H_origin_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for origin_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Diesel fuel (`field_diesel`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Conditional direct-operated field survey/drilling only: measured fuel burned; retain physical stock withdrawal and distinct unposted manufacturing equivalent under cp_field. Do not add for supplier-covered operations. cp_field separately owns this information-original row by original_edition_id/source_event_id/source_row_id, with source_N0/H/Nrem/current/remaining_after, source_B0/Bposted/Brem/Bcurrent/Bremaining_after, complete historic/remaining beneficiaries, capacity and once-only postings. Stock manufacturing and rig depreciation ledgers do not replace original licence-attribution history; historic rows transfer allocated native equivalents or carried vectors without physically re-burning, withdrawing, consuming, emitting or generating waste.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_diesel)
  - Upper: max(H_field_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for field_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Process water (`field_water`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Process water
- Flow property / unit: Mass / kg
- Amount rule: Conditional direct drilling: weigh or meter externally supplied water with density evidence; do not treat net consumption or water already contained in purchased mud as another purchase. cp_field separately owns this information-original row by original_edition_id/source_event_id/source_row_id, with source_N0/H/Nrem/current/remaining_after, source_B0/Bposted/Brem/Bcurrent/Bremaining_after, complete historic/remaining beneficiaries, capacity and once-only postings. Stock manufacturing and rig depreciation ledgers do not replace original licence-attribution history; historic rows transfer allocated native equivalents or carried vectors without physically re-burning, withdrawing, consuming, emitting or generating waste.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_water)
  - Upper: max(H_field_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for field_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Bentonite powder (`bentonite`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Bentonite powder
- Flow property / unit: Mass / kg
- Amount rule: Only if the actual direct drilling formulation contains bentonite: measured dry powder consumption and irreversible unused loss; other chemicals require their own specific cards. cp_field separately owns this information-original row by original_edition_id/source_event_id/source_row_id, with source_N0/H/Nrem/current/remaining_after, source_B0/Bposted/Brem/Bcurrent/Bremaining_after, complete historic/remaining beneficiaries, capacity and once-only postings. Stock manufacturing and rig depreciation ledgers do not replace original licence-attribution history; historic rows transfer allocated native equivalents or carried vectors without physically re-burning, withdrawing, consuming, emitting or generating waste.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bentonite)
  - Upper: max(H_bentonite)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for bentonite
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Core drilling rig (`drill_asset`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Core drilling rig
- Flow property / unit: Number of items / item
- Amount rule: Direct-operated rig only: original item quantity N0, posted H, remaining Nrem and allocated current manufacturing-equivalent item from cp_field; technical operating hours are a distinct capacity measure. No assumed machine mass or life. cp_field separately owns this information-original row by original_edition_id/source_event_id/source_row_id, with source_N0/H/Nrem/current/remaining_after, source_B0/Bposted/Brem/Bcurrent/Bremaining_after, complete historic/remaining beneficiaries, capacity and once-only postings. Stock manufacturing and rig depreciation ledgers do not replace original licence-attribution history; historic rows transfer allocated native equivalents or carried vectors without physically re-burning, withdrawing, consuming, emitting or generating waste.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_drill_asset)
  - Upper: max(H_drill_asset)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for drill_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Waste flows


##### Elementary flows


#### Outputs


##### Product flows


##### Waste flows


###### Spent bentonite drilling mud (`drilling_mud`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Spent bentonite drilling mud
- Flow property / unit: Mass / kg
- Amount rule: Only actual direct bentonite drilling: measured wet waste generated and composition, water fraction, destination and original Q; physical waste custody is not an upstream supplier input. cp_field separately owns this information-original row by original_edition_id/source_event_id/source_row_id, with source_N0/H/Nrem/current/remaining_after, source_B0/Bposted/Brem/Bcurrent/Bremaining_after, complete historic/remaining beneficiaries, capacity and once-only postings. Stock manufacturing and rig depreciation ledgers do not replace original licence-attribution history; historic rows transfer allocated native equivalents or carried vectors without physically re-burning, withdrawing, consuming, emitting or generating waste. This row has no supplier R. Previously completed original-waste treatment retains its cp_end settlement reference and posted/remaining carried vector without new current physical treatment; unfinished/new real duties remain separate cp_end settlements under the original lot/Q.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_drilling_mud)
  - Upper: max(H_drilling_mud)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for drilling_mud
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Elementary flows


###### Carbon dioxide, fossil, to air (`fossil_co2`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Direct fuel only: measured fossil CO2 or fuel-specific carbon balance with measured carbon fraction, oxidized fraction and documented retained/exported carbon; no default factor. Other emission species require separate measured/species-specific model cards. cp_field separately owns this information-original row by original_edition_id/source_event_id/source_row_id, with source_N0/H/Nrem/current/remaining_after, source_B0/Bposted/Brem/Bcurrent/Bremaining_after, complete historic/remaining beneficiaries, capacity and once-only postings. Stock manufacturing and rig depreciation ledgers do not replace original licence-attribution history; historic rows transfer allocated native equivalents or carried vectors without physically re-burning, withdrawing, consuming, emitting or generating waste. This row has no supplier R.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fossil_co2)
  - Upper: max(H_fossil_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fossil_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Grant verification and delivery (`grant`)


#### Inputs


##### Product flows


###### Mineral exploration and evaluation information use licence (`incoming_right`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Mineral exploration and evaluation information use licence
- Flow property / unit: Number of items / item
- Amount rule: Only acquired/relicensed information rights: licensed units actually required for the accepted grant, supported by cp_grant. Resolve recursive origin with a scope-matched upstream dataset; do not replace a commissioned survey by a licence.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_grant`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_incoming_right)
  - Upper: max(H_incoming_right)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for incoming_right
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Alternating current (`grant_electricity`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Meter contract preparation, provenance/quality validation, secure delivery and archived access according to cp_grant; include attributable shared facility share and normalize once.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_grant`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_grant_electricity)
  - Upper: max(H_grant_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for grant_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Data archive server (`server_asset`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Data archive server
- Flow property / unit: Number of items / item
- Amount rule: Native original quantity N0 in item and independent supplier reference R in item, with R>0, historical postings, phase resource-hour capacity and remaining burden from cp_grant; N/R is dimensionless only. Allocate actual service share including required idle reservation; never enter N/R as an item exchange.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_grant`
- Sources: `ghg-product-2011`


##### Waste flows


##### Elementary flows


#### Outputs


##### Product flows


###### Mineral exploration and evaluation information use licence (`licensed_output`)

Q accepted, non-duplicated contractual grant units over the stated complete term. Output per reference flow is Q/Q = 1 item; rejected work remains in attributable numerator, not Q.

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Mineral exploration and evaluation information use licence
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_grant`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Waste flows


###### Waste data archive server (`weee`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Waste data archive server
- Flow property / unit: Mass / kg
- Amount rule: Only actual decommissioned server sent to treatment: measured mass and custody under cp_grant, never inferred from item count. Original beneficiary allocation and generating Q persist.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_grant`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_weee)
  - Upper: max(H_weee)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for weee
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Elementary flows


### Process: Contracted support and future events (`support`)


#### Inputs


##### Product flows


###### Alternating current (`support_electricity`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Actual contracted interpretation queries, corrections, redelivery and updates: metered event electricity from cp_support. Pending/scenario future events remain separately identified with the original grant Q and versioned replacement.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


###### Passenger rail transport service (`rail`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Only actual attributable support/site visit: cp_support passenger-distance record, class, route and provider basis; not the mineral commodity freight after extraction.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`


##### Waste flows


##### Elementary flows


#### Outputs


##### Product flows


##### Waste flows


##### Elementary flows


### Process: Waste obligation settlement (`end`)


#### Inputs


##### Product flows


###### Spent bentonite drilling mud treatment service (`mud_treatment`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Spent bentonite drilling mud treatment service
- Flow property / unit: Mass of completed treatment input / kg
- Amount rule: Only an evidenced operator route compatible with actual mud chemistry: completed treatment-input kg from cp_end and supplier reference R kg with its complete route boundary. Dispatch or acceptance alone is not completed treatment.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Sources: `ghg-product-2011`


###### Waste data archive server recycling service (`server_treatment`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Waste data archive server recycling service
- Flow property / unit: Mass of completed treatment input / kg
- Amount rule: Only actual compatible recycling of a weighed server lot: completed treatment-input mass from cp_end; preserve original generating Q and route evidence; no automatic avoided-production credit.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_server_treatment)
  - Upper: max(H_server_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for server_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Waste flows


###### Spent bentonite drilling mud (`received_mud`)

This atomic exchange crosses its named process boundary under the amount-rule condition; its process-owned protocol establishes quantity and attribution.

- Selected flow: Spent bentonite drilling mud
- Flow property / unit: Mass / kg
- Amount rule: Actual receipt of the same waste lot from drilling_mud, with original producer/Q and hazardous classification from cp_end. No fictitious supplier reference for custody.
- Value mode: calculated_value (`calculated_value`)
- Specificity: site_specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: reference_flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_received_mud)
  - Upper: max(H_received_mud)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for received_mud
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Elementary flows


#### Outputs


##### Product flows


##### Waste flows


##### Elementary flows


## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_order | Prefer direct attribution and subdivision. Allocate inseparable resources by measured demand/reservation and a consistent complete beneficiary denominator before supplier expansion and Q normalization. Where no relationship is established, disclose alternative/economic allocation and sensitivity; royalties, reserves or output are not default physical causality. | ghg-product-2011 |
| original_history | For every original/asset row retain N0, posted H and Nrem=N0−H in the card native unit, full original vector B0, historical Bposted and remaining Brem. Include historical own use, prior licences, failed/idle activities and other beneficiaries; never reallocate posted history. Current share x=Nrem×s applies only to remaining burden. Native row expansion and already expanded Brem×s are mutually exclusive paths. Direct sources require a distinct cp_field original-attribution ledger for every edition/source-event/row, covering diesel, water, bentonite, attributed rig quantities, direct CO2 and waste. After stock/asset-phase overlap is removed, retain original-level full/historic/current/remaining native equivalents/vectors and all beneficiaries. Physical activities occur only at their source event; completed treatment inherits its existing settlement, while later real duties retain separate original-lot entries. | ghg-product-2011 |
| capacity_revision | The s capacity/beneficiary basis must be finite, auditable and independent of money: an original needs a complete fixed-edition beneficiary cohort or justified finite usage capacity; an asset separately needs phase technical capacity/resource-hour records. Assume no information life, future licence count or machine mass. Unbounded future beneficiaries require scenarios and unresolved review. Revise only remaining quantities prospectively with frozen history; settle termination/retirement residual to responsible beneficiaries, and set future capacity to zero after terminal disposal. | ghg-product-2011 |
| stock_and_treatment | Separate physical old-stock withdrawal, previously posted portions, carried vectors and unposted manufacturing equivalents. Settle consumption and irreversible unused loss without re-manufacturing physical withdrawals. Record waste generation/storage/dispatch/receipt/completion separately and retain original lot Q. Expand treatment inputs by actual completed quantity and matching supplier R, with no fictitious suppliers for custody or emissions. | ghg-product-2011 |



## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_origin | origin | seismic; borehole; assay; origin_electricity | original-row and beneficiary ledger | edition_id; origin_scope; deposit_type; route; native_row_id; N0; H; Nrem; native_unit; supplier_R; R_unit; conversion; B0; Bposted; Brem; expansion_state; past_beneficiaries; failed_idle; cohort_remaining_capacity; current_share; allocation_reason; revisions; Q; row_role; supplier_applicability; supplier_dataset_id; supplier_scope; supplier_geography; supplier_technology; supplier_period; supplier_vector_bR; expansion_state | Read survey tracks/lines, drilling logs, sample chain/lab reports, meters, source contracts and historic burden records per edition; reconcile supplier scope. Aggregation detail: Row Nrem×s first; exclusively choose native expansion or Brem×s; unknown capacity remains review. | km; m; item; MJ; native vector units | each edition/revision | original creation through present and evidenced future cohort | all source locations and beneficiaries | per reference flow | edition hash, logs/invoices, complete beneficiary/conservation ledger |
| cp_field | origin | field_diesel; field_water; bentonite; drill_asset; drilling_mud; fossil_co2 | direct field, stock/asset and distinct original-source history ledgers | job_id; drilling_metres; survey_route; supplier_overlap; diesel_burn_kg; water_supplied_kg; density; bentonite_kg; stock_open; receipts; consumed; irreversible_unused_loss; stock_close; physical_withdrawal; posted_fraction; carried_vector; unposted_equivalent; rig_N0; rig_H; rig_Nrem; rig_B0; rig_Bposted; rig_Brem; phase_hours_capacity; used_reserved_failed_idle_hours; asset_revision; retirement_residual; fossil_carbon_fraction; oxidized_fraction; retained_exported_carbon; measured_species; compartment; method; mud_generated_kg; mud_composition; mud_water; waste_id; producer; Q; allocation_share; native_unit; supplier_R; R_unit; row_role; supplier_applicability; supplier_dataset_id; supplier_scope; supplier_geography; supplier_technology; supplier_period; supplier_vector_bR; expansion_state; rig_all_beneficiaries; rig_past_hours; rig_remaining_capacity; rig_current_hours; original_edition_allocation; original_edition_id; source_event_id; source_row_id; source_role; source_native_unit; source_N0; source_H; source_Nrem; source_current; source_remaining_after; source_B0; source_Bposted; source_Brem; source_Bcurrent; source_Bremaining_after; source_posting_ids; source_past_beneficiaries; source_complete_remaining_beneficiaries; source_failed_idle; source_capacity_basis; source_remaining_capacity; source_current_weight; source_all_remaining_weight; source_prospective_revision; source_retirement_residual; source_original_Q; source_expansion_state; original_waste_lot_id; original_waste_generated_history; original_treatment_completed_input_history; original_treatment_Bposted; prior_cp_end_settlement_id; later_duty_id; later_duty_original_Q; source_posting_once Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Per job read fuel/water meters, formulation weights, stock movements, rig register, species-specific monitoring and waste weights; actual chemistry/technology determines added cards. Aggregation detail: Conserve stock; upstream expansion uses unposted equivalent or carried vector once; original allocation then one normalization; no R for emissions/waste. For every edition/event/source-row read source originals and complete licence/own-use/failed/idle beneficiary history. Independently of stock manufacture and asset-phase ledgers, reconcile source_N0=source_H+source_current+source_remaining_after and matching vectors. Freeze source_H and allocate only source_Nrem without replaying physical events. Treatment completion and original-burden posting are distinct: reference cp_end completed inputs/vector histories without repurchasing treatment; list later real unfinished duties separately. | kg; item; h; m; native vector units | each field job/asset phase | original field event and complete original history through current/evidenced remaining beneficiaries and later duties | direct site and all shared jobs | per reference flow | meter/density/formulation/carbon/species method, stock and asset history evidence; original-source-row history, complete beneficiary/capacity evidence and prior cp_end settlement links |
| cp_grant | grant | incoming_right; grant_electricity; server_asset; licensed_output; weee | contract delivery/facility and asset record | grant_id; version_hash; licensor; beneficiaries; deposit_type; territory; permitted_use; exclusivity; start; end; quality; acceptance; accepted_compatible_Q; rejected_work; right_native_N; native_unit; supplier_R; R_unit; recursion_scope; delivery_meter_kWh; facility_share_basis; server_N0; server_H; server_Nrem; server_B0; server_Bposted; server_Brem; phase_resource_hours; current_reserved_hours; all_beneficiary_hours; failed_idle_hours; remaining_capacity; prospective_revision; retirement_residual; weee_kg; waste_id; generating_Q; row_role; supplier_applicability; supplier_dataset_id; supplier_scope; supplier_geography; supplier_technology; supplier_period; supplier_vector_bR; expansion_state | Reconcile subject/rights chain, acceptance/delivery, submeter/cloud records, asset usage and retirement weights; retain failed work. Aggregation detail: Compatible accepted Q; server by remaining native items and remaining-capacity share, not N/R items; remove supplier-overlap electricity. | item; kWh; MJ; resource-h; kg | each grant/asset phase | complete contract and asset history/remaining phase | licensor/delivery/archive sites and all shared users | per reference flow | rights/version/quality, acceptance, original asset/supplier reference and energy evidence |
| cp_support | support | support_electricity; rail | contract event record | event_id; original_grant; original_Q; duty; due_date; actual_scenario_pending; kWh; passenger_count; distance_km; class; route; native_unit; supplier_R; R_unit; conversion; provider_scope; completion; scenario_id; replaced_version; delta; settlement_once; row_role; supplier_applicability; supplier_dataset_id; supplier_scope; supplier_geography; supplier_technology; supplier_period; supplier_vector_bR; expansion_state | Read duty schedule/tickets, meters, travel passenger/distance records and completion evidence; scenarios are not measurements. Aggregation detail: Link original Q; replace scenario by actual or post delta once without accumulation. | kWh; MJ; passenger-km; event | each event/settlement | complete contract including post-delivery duties | actual support/visit sites | per reference flow | contract/tickets/travel, meters and versioned settlement |
| cp_end | end | received_mud; mud_treatment; server_treatment | waste responsibility/completion ledger | waste_id; producer; original_Q; original_allocation_share; composition; hazard; generated_kg; pending_producer_open_kg; pending_producer_close_kg; pending_transit_open_kg; pending_transit_close_kg; pending_operator_open_input_kg; pending_operator_close_input_kg; pending_other_open_kg; pending_other_close_kg; inprocess_pending_input_equivalent_kg; dispatched_kg; received_kg; completed_input_kg; pretreatment_loss_kg; pretreatment_loss_species; pretreatment_loss_compartment; pretreatment_loss_route; pretreatment_loss_evidence; transformation_input_kg; transformation_auxiliary_input_kg; transformation_residue_output_kg; transformation_species_outputs_kg; transformation_other_outputs_kg; transformation_evidence; route; operator; treatment_completion_evidence; native_unit; supplier_R; R_unit; supplier_boundary; actual_scenario_pending; scenario_id; replacement_version; delta; settlement_once; row_role; supplier_applicability; supplier_dataset_id; supplier_scope; supplier_geography; supplier_technology; supplier_period; supplier_vector_bR; expansion_state | Use lot weights, transfers, receipts and actual-completion evidence. completed_input_kg is matched input mass accepted by the completed treatment operation, not residue mass. pending_open/close sum all unfinished quantities at producer, transit, operator and other named custodians; unfinished in-process operator stock uses original treatment-input equivalents with separate physical-mass records. Pre-treatment loss is only a measured loss before the treatment-input boundary with separate species/compartment or route evidence, excluding transformation inside completed treatment. Reconcile internal residues/releases/other outputs separately against input plus auxiliary inputs; do not deduct them from completed_input again. Aggregation detail: allocate the complete supplier vector by completed_input/R without adding included internal releases again; retain original share/Q and once-only replacement. | kg; native vector units | each lot transfer/completion | original generation to completion or explicit pending | producer, custody/storage and actual operator | per reference flow | custodian input-basis conservation, pre-treatment-loss species/route evidence, completed input versus internal transformation ledgers, original Q and once-only settlement |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| expand_native | compatible product/service inputs | a_i = N_i,allocated / R_i; B_i = a_i × b_i(R_i). N and R have compatible dimensions/boundaries; R>0; N/R is dimensionless. | N_i; R_i; b_i | unnormalized vector | ghg-product-2011 |
| remaining_share | originals/assets | Nrem=N0−H; x_j=Nrem×s_j; s_j=w_j/sum(w_all_remaining); sum(x_j)+Nremaining_after=Nrem. Bposted+sum(B_j)+Bremaining_after=B0. Capacity needs independent evidence; freeze H. | N0; H; Nrem; B0; Bposted; Brem; w_j; w_all_remaining | current native share or carried vector, exclusively | ghg-product-2011 |
| stock_balance | field_diesel; bentonite | opening+receipts+unused_transfer_in=consumed+irreversible_unused_loss+closing+returns+unused_transfer_out; physical_withdrawal=consumed+irreversible_unused_loss. Separately retain posted/carried burdens; expand only unposted manufacturing equivalent or release carried vector once.For the same lot, material state and period, classify receipts, returns and intact transfers exclusively. An intact transfer is neither use nor loss. Pass the quantity, posting history and remaining manufacturing burden to the recipient. Cancel transfers internal to the stock boundary. | stock_open; receipts; consumed; irreversible_unused_loss; stock_close; posted_fraction; carried_vector | conserved physical stock and burden | ghg-product-2011 |
| electricity_conversion | electricity rows | E_MJ=3.6×E_kWh; remove overlapping supplier coverage then allocate original/service share; provider/voltage/geography need separate evidence. | kWh; allocation_share; overlap | MJ | ghg-product-2011 |
| species_balance | fossil_co2 | CO2 = burned_fuel_kg × measured_fossil_carbon_fraction × oxidized_fraction ×44/12 only with reconciled retained/exported carbon. CH4/N2O/NOx must not copy this formula; require species-specific source/model and cards. | burned_fuel_kg; fossil_carbon_fraction; oxidized_fraction; retained_exported_carbon | kg fossil CO2 to air | ghg-product-2011 |
| waste_settlement | end | generated+pending_open=completed_input+pending_close+pretreatment_loss; pending sums producer/transit/operator (including unfinished in-process input equivalents)/other named custodians; deduct only evidenced species/route-specific pre-treatment losses. completed_input is kg input to completed treatment. Separately reconcile completed_input+auxiliary_inputs=residues+species_releases+other_outputs without deducting internal transformation loss again. Expand supplier completed_input/R retaining original share/Q; do not add internal releases already included in its vector. | generated_kg; pending_producer_open_kg; pending_producer_close_kg; pending_transit_open_kg; pending_transit_close_kg; pending_operator_open_input_kg; pending_operator_close_input_kg; pending_other_open_kg; pending_other_close_kg; completed_input_kg; pretreatment_loss_kg; transformation_auxiliary_input_kg; transformation_residue_output_kg; transformation_species_outputs_kg; transformation_other_outputs_kg; supplier_R; original_Q | actual/pending/scenario separately | ghg-product-2011 |
| final_normalization | all processes | I=(sum(B_allocated)+direct_species_allocated)/Q; already expanded carried vectors are not divided by supplier R; divide all terms by the same Q once. | B_allocated; direct_species_allocated; Q | inventory per 1 item licence | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Synthetic conservation example

All values are synthetic bookkeeping examples, not defaults or observations. Q=2 compatible accepted grants; failed/idle work remains in the numerator. One original seismic source has N0=120 km, supplier R=20 km and B0=600 vector units; history H=40 km/Bposted=200 leaves80 km/Brem=400. Independent evidence supports8 remaining capacity-weight units: current grants use2 and other beneficiaries6. The current share is20 km/100 vector units, leaving60 km/300;40+20+60=120 and200+100+300=600. If new evidence revises post-current remaining weight from6 to3, redistribute only the remaining60 km/300 prospectively; freeze posted60 km/300. If use terminates, settle that residual to the responsible termination cohort and set future capacity to0.

Current delivery electricity30 kWh=108 MJ, supplier R=36 MJ with vector9/R, expands to27. Combine with original-source100 and divide by Q once:63.5 vector units/item. Server native N0=2 item, R=2 item, B0=80; history0.5 item/20 leaves1.5 item/60. Current/all remaining capacity is20/60 resource-hours, giving0.5 item/20 and leaving1 item/40;0.5+0.5+1=2 and20+20+40=80. N/R=0.25 is the current expansion coefficient, not0.25 physical servers.

Old bentonite stock10 kg carries50 unsettled manufacturing vector units with0 manufacturing posted; consumption3 kg, irreversible unused loss1 kg and closing6 kg conserve physical stock. Physical withdrawal4 kg releases20 and leaves30 vector units, without expanding another purchase of4 kg. If manufacturing had already been fully posted, the unposted equivalent is0 rather than releasing50 again. Wet mud is separately weighed as10 kg including water; it cannot infer bentonite purchases. Completed treatment input8 kg plus pending2 kg conserve the waste lot. Supplier R=4 kg, vector6/R gives actual treatment12 vector units, or6/item at original Q=2; the remaining2 kg is pending. If the previous10 kg scenario was15 vector units, replace it with actual12 plus remaining2 kg scenario3; do not add actual12 to the original15. Later completion replaces that3 or posts its delta once. These are separate ledger demonstrations, not a combined environmental result.

### Synthetic historical direct-field and treatment-input examples

This is another independent synthetic ledger illustration, not a default process. The historic physical event occurred once. Complete original-beneficiary evidence gives original shares of40% historic,20% current and40% future; current Q=2 uses2/6 of remaining capacity weights. N columns are source-row native attribution equivalents, not physical activities recurring now. B columns are that row’s illustrative upstream-vector units; CO2 separately retains its kg species vector and waste custody has no supplier environmental vector. Stock/asset-phase overlap has already been removed and its histories do not replace this original ledger.

| source_row | unit | N0 | H | Nrem | current | remaining_after | supplier R | B0 | Bposted | Brem | Bcurrent | Bremaining_after |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| field_diesel | kg | 100 | 40 | 60 | 20 | 40 | 25 kg | 200 | 80 | 120 | 40 | 80 |
| field_water | kg | 200 | 80 | 120 | 40 | 80 | 100 kg | 20 | 8 | 12 | 4 | 8 |
| bentonite | kg | 20 | 8 | 12 | 4 | 8 | 10 kg | 10 | 4 | 6 | 2 | 4 |
| drill_asset | item | 0.4 | 0.16 | 0.24 | 0.08 | 0.16 | 2 item | 20 | 8 | 12 | 4 | 8 |
| fossil_co2 | kg CO2 | 300 | 120 | 180 | 60 | 120 | — | 300 kg CO2 | 120 kg CO2 | 180 kg CO2 | 60 kg CO2 | 120 kg CO2 |
| drilling_mud | kg | 240 | 96 | 144 | 48 | 96 | — | — | — | — | — | — |
| mud_treatment (historically completed) | kg input | 240 | 96 | 144 | 48 | 96 | 60 kg | 48 | 19.2 | 28.8 | 9.6 | 19.2 |

For every row N0=H+current+remaining_after and Nrem=current+remaining_after; vector-bearing rows also conserve B0=Bposted+Bcurrent+Bremaining_after. The current diesel original equivalent20 kg / supplier R25 kg ×50 vector units/R gives40, or20/item at Q=2. Current direct CO2 carries60 kg, or30 kg/item, without new burning/emission or an R. The original240 kg mud was completely treated historically:96/48/96 kg are only original-information attribution equivalents, never48 kg generated or treated again. The full old treatment input240/R60×12 vector units/R=48; the current unposted carried share is9.6, or4.8/item at Q=2, conserving historic19.2 and future19.2. Physical completion does not mean its burden was fully allocated. Real later new/unfinished duties remain separate cp_end events with original lot/Q, without reposting historic completed mass.

A separate treatment-input/transformation example has no new waste this period and opening pending12 kg (producer3, transit2, operator7), measured pre-treatment loss0, completed treatment input10 kg and closing pending2 kg (producer0, transit0, operator2):12=10+2+0. With no auxiliary material, the completed operation internally transforms10 kg input into8 kg residue plus2 kg measured water-vapour release:10=8+2. This vapour is an internal species output of completed treatment; the custody ledger must not become12=10+2+2. Supplier R=5 kg input with vector4/R gives actual vector10/5×4=8, or4/item at original Q=2. Its vector already includes the internal release, so do not add it again. The remaining2 kg stays pending. If the prior12 kg scenario was9.6 vector units, update to actual8 plus remaining2 kg scenario1.6=9.6; later replace only that1.6 or post its delta once. Real pre-treatment losses require actual species/compartment/route-specific cards; unsupported generic “loss” cannot close a stock gap.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| origin_completeness | origin | Expose all geological-information origins, failed/idle work, beneficiaries/history/capacity gaps; no completeness claim without full suppliers or atomic cards. | cp_origin; cp_field |
| identity_quality | all | Leave unverified service/material UUIDs and supports blank; actual flows remain specific and property/unit/provider scope need verification. | direct official objects; foreground source records |
| temporal_quality | all | Match original year/geography/geology/technology, licence version, Q compatibility and future scenarios; age is not evidence of zero burden. | all collection protocols |
| complete_events | support; end | Support/treatment without completion evidence remains scenario or pending; do not transfer original Q/responsibility to a new licence. | cp_support; cp_end |



## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_identity | Verify all qualifiers,73350 information-licence applicability and accepted compatible Q>0; money/commodity/reserves cannot replace service. | un-cpc-2025 |
| validate_ledgers | Check actual row property/native unit, protocol/process ownership, compatible N and R units with R>0 for applicable supplier inputs (a documented zero numerator is allowed), history/remaining/current conservation, beneficiaries/failed-idle capacity, stock loss, exclusive source paths and one normalization. | ghg-product-2011 |
| validate_coverage | Missing complete seismic/drilling/sample/interpretation origins, other applicable chemicals/species, inherited assets or future duties yields incomplete/manual review; never fill with exemplar defaults or claim approval. | ghg-product-2011 |
| validate_waste | Verify lot mass/completion evidence, generating original Q and exclusive once-only actual/pending/scenario settlement; terminal retirement leaves no future technical capacity consuming residual. | ghg-product-2011 |
| verify_stock_transfers | Match dispatch and receipt by lot before closing the ledger. Do not classify unexplained discrepancies as losses. | ghg-product-2011 |



## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground information-licence service dataset; recursive use only with complete origin/provider references |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Information-licence modelling and supported comparisons within declared territory/version/use/quality/term |
| excluded_use | Extraction-right licensing, whole-mine performance, default mineral/oil/gas intensity, legal compliance or avoided-emission claims |
| required_metadata | All qualifiers, Q, original/version, native and supplier R, allocation/history, contractual events and waste responsibility |
| required_quality_disclosure | Measured/model/scenario status, UUID/source gaps, capacity/beneficiary uncertainty, exclusions and boundary sensitivity |
| update_trigger | Information/rights version, quality/territory/term, remaining original capacity, actual contract/waste settlement or provider changes |



## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes 30Jun2025, PDF402–404; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete733 parent/73350 information-licence identity and neighbors only; no environmental method. |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF30,33,38,44,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General carbon-method service magnitude/quality/duration, boundary and allocation hierarchy. Native ledgers/normalization are explicit candidate collection rules, not industry defaults or all-impact certification. |
| wipo-licensing-2015 | official_guidance | WIPO, Successful Technology Licensing, second edition (2015), PDF4,7–9,18–19,32; https://www.wipo.int/edocs/pubdocs/en/licensing/903/wipo_pub_903.pdf | Historical business context for licensed subject, actual knowledge delivery/acceptance, updates and support duties. No legal advice/current law, environmental factor, capacity or allocation formula is adopted. |
