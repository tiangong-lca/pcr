---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.sale-of-advertising-space-in-print-media-except-on-commission
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Sale of advertising space in print media (except on commission)

## 1. Scope and Applicability

This provider-independent category covers direct sale of controlled advertising inventory in every print stratum specified below. A newspaper example does not restrict the category. Commissioned media buying/selling, complete campaigns, whole printed products and editorial content are distinct functions; actual compatible purchased components may be inputs. [un-cpc-2025]

The GHG Product Standard is used only for general service function/magnitude/duration/quality, boundary disclosure and allocation principles. Detailed stock, manufacture-stage, capacity, custody and finite-event accounting below is explicit candidate authored policy built on these principles, not a claim that the source specifies print-media recipes, factors or these algorithms. No empirical amount ranges, universal lifetimes, legal conclusions or whole-standard conformity are established.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.sale-of-advertising-space-in-print-media-except-on-commission |
| classification_refs | CPC 3.0 83631 |
| covered_products | Direct print-space sales in books/brochures/pamphlets; newspapers/journals/periodicals; postcards/timetables/forms/posters/other printed matter, across brands and providers |
| excluded_products | Commissioned intermediation83620; full campaign83611; online advertising83633; TV/radio time83632; other nonprint space; whole publication and editorial content as products |
| representative_product | One accepted direct-sales contract-delivery unit with actual print-space extent and delivery conditions |
| production_route | Control/contract → prepare/verify included artwork → attributable printing/distribution → accepted delivery proof → finite make-good and settlement |
| market_state | Publisher or other actual inventory controller sells space directly to client; actual medium and terms declared |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the contracted direct print advertising-space delivery function |
| How much | One equivalent accepted contract-delivery unit; original cohort Q finite positive; actual area, sides, run and circulation or accepted delivery conditions declared |
| How well | Agreed position, print quality/colour, acceptance and actual shortfall evidence; no inferred readership, exposure or sales |
| How long or cycle | Declared issue/run/delivery period and finite included make-good deadline; no universal duration |
| reference_flow_link | printspace_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Direct sale of contracted print advertising space service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | print carrier and seller inventory control; actual advertising area plus position plus sides; run and circulation or accepted delivery condition; quality and colour; region and issue/delivery period; original cohort ID and Q and equivalence; actual acceptance plus shortfalls plus cancellations; printing plus distribution plus editorial resource inclusions; allocation and manufacture/stock histories; finite duty deadline and actual/pending route gaps |

Declare every qualifier in dataset metadata or equivalent fields. Count support is not proof of this service identity. Publication count, price and forecast impressions alone cannot establish delivered function.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | printspace_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount1, per one accepted equivalent unit; preserve original cohort ID and finite positive Q |
| dimensions | All inventory rows | Actual native property | MJ; kg; m3; m2; t.km; Item(s) | Keep energy, mass, volume, area, transport and physical count distinct; actual properties and unit groups unresolved where no verified chain exists |
| one_basis | All cohort vectors | Declared vector component | per accepted unit | Allocate native resources, compatible input expansion, direct/carried addition, one final original-Q division |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Client direct-sales contract and actual inventory control; opening physical stock/assets, original manufacture histories, stored waste and finite pending duties |
| starting_condition_role | Foreground observation gate, no exemption from upstream resource responsibility |
| product_classification_scope | Full cross-provider noncommission print-space category |
| recursive_input_rule | Same-category purchased subservice only for distinct nonoverlapping scope, never recursion into the same output |
| upstream_dataset_requirement | Exact identity, stage, unit, property, supplier finite positive S and inclusions; no duplicate internal resources |
| disclosure | Actual whole-publication/editorial/ad boundary, delivery gate, partial-study exclusions, asset/stock states, old-waste original cohort, finite-event and downstream scenario gaps |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_category | Service identity | Cover direct print-space sales across books, brochures, pamphlets, newspapers, journals, periodicals, postcards, timetables, forms, posters and other printed matter. Separate commissioned brokerage, full advertising campaigns, whole printed products, editorial content, online space and broadcast time. Actual seller ownership/control of advertising inventory must be evidenced. [un-cpc-2025] | un-cpc-2025 |
| b_scope | Attributable resource boundary | Declare sales, actual artwork preparation, printing, paper/ink, distribution, shared operations, finite correction and waste duties actually included. Subdivide ad-specific versus shared publication/editorial resources; do not charge an entire publication automatically, omit customer-supplied resources because unpaid, or assume no manufacture for opening stock. A service-gate result is a disclosed partial study; delivered-publication end-of-life and recipient use require goal/scope-appropriate separate actual/scenario modules. [ghg-product-2011] | ghg-product-2011 |
| b_routes | Inventory completeness | These exact cards are conditional examples, not a restriction on media, brand or technology. Actual gravure/flexographic/digital/colour ink, paper grade, plate, solvent, adhesive, packaging, fuel, cooling chemical, cloud/network, asset discard, direct species and treatment need their own atomic cards and process-owned protocols before a complete dataset. Record exact missing identities/amounts/routes, never unknown=0. Each emitted species needs its own measured/modelled chemical/compartment basis; no CO2 formula copied to other species. [ghg-product-2011] | ghg-product-2011 |
| b_event | Finite internal duty | cp_followup_event is a mandatory nonexchange register whenever finite contractual make-good/reconciliation is included. Preserve original cohort ID and Q, deadline, pending scope, actual performing resource protocols, versions and once-only settlement keys; it is not a purchased support session or generic asset-lifetime share. Later actual treatment of old waste is allowed under its original generating cohort and Q. [ghg-product-2011] | ghg-product-2011 |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| sales | Print-space contracting and delivery verification | required | All covered direct-sales strata; contract and actual control documented | Print-space contracting and delivery verification | Original cohort Q; final output reference1 only |
| print | Attributable printing | conditional | Printing resources attributable to the sold space; internal and purchased scopes separated | Attributable printing | Original cohort Q; final output reference1 only |
| distribution | Attributable distribution | conditional | Actual contract includes physical distribution attributable to advertising | Attributable distribution | Original cohort Q; final output reference1 only |
| facility | Shared working environment | required | Actual attributable shared resources; exclude intervals already directly metered | Shared working environment | Original cohort Q; final output reference1 only |
| followup | Finite internal make-good and reconciliation | conditional | Finite contracted post-delivery duties actually included | Finite internal make-good and reconciliation | Original cohort Q; final output reference1 only |
| treatment | Waste custody and completed specific treatment | conditional | New or historically stored waste with original generating responsibility | Waste custody and completed specific treatment | Original cohort Q; final output reference1 only |
| delivery | Accepted print-space service | required | Documented actual acceptance and delivery conditions | Accepted print-space service | Original cohort Q; final output reference1 only |


### Process: Print-space contracting and delivery verification (`sales`)

#### Inputs

##### Product flows

###### Alternating current (`sales_electricity`)

Sales/booking/proof verification electricity, including original delivery report; exclude follow-up intervals.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Flow property UUID: `93a60a56-a3c8-11da-a746-0800200c9a66`
- Unit group UUID: `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Sales/booking/proof verification electricity, including original delivery report; exclude follow-up intervals.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sales_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sales_electricity)
  - Upper: max(H_sales_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for sales_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop personal computer, complete configured unit (`desktop`)

Only eligible unexpanded native manufacture draw D enters this input; carried D_V is directly posted, physical use of already finalized manufacture makes zero supplier calls.

- Selected flow: Desktop personal computer, complete configured unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Flow property UUID: `01846770-4cfe-4a25-8ad9-919d8d378345`
- Unit group UUID: `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Only eligible unexpanded native manufacture draw D enters this input; carried D_V is directly posted, physical use of already finalized manufacture makes zero supplier calls.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows


### Process: Attributable printing (`print`)

#### Inputs

##### Product flows

###### Alternating current (`print_electricity`)

Internal printing electricity only, allocated from actual press job records; exclude electricity included in purchased printing.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Flow property UUID: `93a60a56-a3c8-11da-a746-0800200c9a66`
- Unit group UUID: `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Internal printing electricity only, allocated from actual press job records; exclude electricity included in purchased printing.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_print_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_print_electricity)
  - Upper: max(H_print_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for print_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated woodfree printing paper, chemical-pulp-based (`printing_paper`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Actual grade only; native manufacture covers consumed plus irreversibly lost unused eligible stock; previously finalized/carried portions have zero new calls. Woodfree is chemical-pulp-based, not an invented zero-mechanical-pulp specification.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Flow property UUID:
- Unit group UUID:
- Amount rule: Actual grade only; native manufacture covers consumed plus irreversibly lost unused eligible stock; previously finalized/carried portions have zero new calls. Woodfree is chemical-pulp-based, not an invented zero-mechanical-pulp specification.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_printing_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printing_paper)
  - Upper: max(H_printing_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printing_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Black sheet-fed offset printing ink (`black_ink`)

Only actual compatible ink grade, gross supplied mixture basis. Eligible manufacture is consumed ink plus irreversible unused loss, separately from adhered ink and actual emissions. No default composition, solvent fraction or emission factor.

- Selected flow: Black sheet-fed offset printing ink
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Flow property UUID:
- Unit group UUID:
- Amount rule: Only actual compatible ink grade, gross supplied mixture basis. Eligible manufacture is consumed ink plus irreversible unused loss, separately from adhered ink and actual emissions. No default composition, solvent fraction or emission factor.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_black_ink`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_black_ink)
  - Upper: max(H_black_ink)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for black_ink
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sheet-fed offset printing press, complete configured machine (`offset_press`)

Mandatory quantity determination: Apply asset_stage to eligible manufacture only; actual rated/configured machine and capacity evidence, no assumed per-machine mass, no supplier manufacturing expansion if already posted/carried.

Apply asset_stage to eligible manufacture only; actual rated/configured machine and capacity evidence, no assumed per-machine mass, no supplier manufacturing expansion if already posted/carried.

- Selected flow: Sheet-fed offset printing press, complete configured machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Flow property UUID: `01846770-4cfe-4a25-8ad9-919d8d378345`
- Unit group UUID: `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_offset_press`
- Sources: `ghg-product-2011`

###### Sheet-fed offset printing service on uncoated woodfree paper with black ink (`purchased_printing`)

Conditional external printing only: actual printed area, sheet sides, copies and scope matched to finite positive S; declare whether paper, ink, setup, spoilage, press, electricity, finishing and waste handling are included. Remove overlapping internal resources and never infer whole-publication attribution.

- Selected flow: Sheet-fed offset printing service on uncoated woodfree paper with black ink
- Flow property / unit: Printed area / m2
- Flow property UUID:
- Unit group UUID:
- Amount rule: Conditional external printing only: actual printed area, sheet sides, copies and scope matched to finite positive S; declare whether paper, ink, setup, spoilage, press, electricity, finishing and waste handling are included. Remove overlapping internal resources and never infer whole-publication attribution.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_purchased_printing`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purchased_printing)
  - Upper: max(H_purchased_printing)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for purchased_printing
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Unprinted uncoated woodfree paper waste (`unprinted_waste`)

Gross unprinted paper waste, separately weighed. No ink-bearing sheets in this stream.

- Selected flow: Unprinted uncoated woodfree paper waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Flow property UUID:
- Unit group UUID:
- Amount rule: Gross unprinted paper waste, separately weighed. No ink-bearing sheets in this stream.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_unprinted_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_unprinted_waste)
  - Upper: max(H_unprinted_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for unprinted_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Black-ink-bearing uncoated woodfree printed-paper waste (`printed_waste`)

Gross ink-bearing waste kg is measured independently from paper-substrate kg; measured ink and other constituents reconcile only with same-batch evidence, no default ink fraction.

- Selected flow: Black-ink-bearing uncoated woodfree printed-paper waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Flow property UUID:
- Unit group UUID:
- Amount rule: Gross ink-bearing waste kg is measured independently from paper-substrate kg; measured ink and other constituents reconcile only with same-batch evidence, no default ink fraction.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_printed_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printed_waste)
  - Upper: max(H_printed_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printed_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste unused black sheet-fed offset printing ink (`ink_waste`)

Weighed actual unused ink discarded, separate from ink on paper; identity/fate evidence required. No default treatment card exists.

- Selected flow: Waste unused black sheet-fed offset printing ink
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Flow property UUID:
- Unit group UUID:
- Amount rule: Weighed actual unused ink discarded, separate from ink on paper; identity/fate evidence required. No default treatment card exists.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ink_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ink_waste)
  - Upper: max(H_ink_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ink_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows


### Process: Attributable distribution (`distribution`)

#### Inputs

##### Product flows

###### Road freight transport by diesel heavy goods vehicle (`road_freight`)

Actual attributable gross consignment tonnes times evidenced route km; matched load/empty-return scope and supplier S. Do not treat freight as audience exposure or automatically allocate all distribution to advertising.

- Selected flow: Road freight transport by diesel heavy goods vehicle
- Flow property / unit: Mass-distance / t.km
- Flow property UUID:
- Unit group UUID:
- Amount rule: Actual attributable gross consignment tonnes times evidenced route km; matched load/empty-return scope and supplier S. Do not treat freight as audience exposure or automatically allocate all distribution to advertising.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_road_freight`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_road_freight)
  - Upper: max(H_road_freight)
  - Unit: t.km
  - Basis: Per reference flow, independently screened by qa_matched_records for road_freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows


### Process: Shared working environment (`facility`)

#### Inputs

##### Product flows

###### Alternating current (`facility_electricity`)

Residual shared office electricity after direct sales/print/follow-up meters are removed; all beneficiaries and idle responsibility included.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Flow property UUID: `93a60a56-a3c8-11da-a746-0800200c9a66`
- Unit group UUID: `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Residual shared office electricity after direct sales/print/follow-up meters are removed; all beneficiaries and idle responsibility included.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_facility_electricity)
  - Upper: max(H_facility_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for facility_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased hot-water district heat (`district_heat`)

Only actual heat-network supply; record metered useful MJ and actual supplier physical conveyance/distribution boundary, inclusions and S, no assumed heat-loss factor.

- Selected flow: Purchased hot-water district heat
- Flow property / unit: Energy / MJ
- Flow property UUID:
- Unit group UUID:
- Amount rule: Only actual heat-network supply; record metered useful MJ and actual supplier physical conveyance/distribution boundary, inclusions and S, no assumed heat-loss factor.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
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

###### Potable tap water supplied by municipal network (`potable_water`)

Actual supplied drinking-water grade and measured volume, allocated across actual site beneficiaries. It is not generic cooling/process water and does not imply equal wastewater discharge.

- Selected flow: Potable tap water supplied by municipal network
- Flow property / unit: Volume / m3
- Flow property UUID:
- Unit group UUID:
- Amount rule: Actual supplied drinking-water grade and measured volume, allocated across actual site beneficiaries. It is not generic cooling/process water and does not imply equal wastewater discharge.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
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

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Domestic sanitary wastewater (`sanitary_wastewater`)

Measure actual sanitary wastewater; potable water inflow does not establish effluent volume/composition. Treatment technology and actual completion are unresolved until evidenced.

- Selected flow: Domestic sanitary wastewater
- Flow property / unit: Volume / m3
- Flow property UUID:
- Unit group UUID:
- Amount rule: Measure actual sanitary wastewater; potable water inflow does not establish effluent volume/composition. Treatment technology and actual completion are unresolved until evidenced.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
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

##### Elementary flows


### Process: Finite internal make-good and reconciliation (`followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Actual internal make-good/reconciliation electricity linked to cp_followup_event and performing timestamps; no purchased support-session substitution.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Flow property UUID: `93a60a56-a3c8-11da-a746-0800200c9a66`
- Unit group UUID: `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Actual internal make-good/reconciliation electricity linked to cp_followup_event and performing timestamps; no purchased support-session substitution.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_followup_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop personal computer, complete configured unit (`followup_desktop`)

Only the actual finite-duty nonoverlapping use of the same configured desktop stage, linked to cp_followup_event. Serialize shared stage draws with desktop; eligible native D only, carried vector directly posted, no new manufacture for finalized movements.

- Selected flow: Desktop personal computer, complete configured unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Flow property UUID: `01846770-4cfe-4a25-8ad9-919d8d378345`
- Unit group UUID: `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Only the actual finite-duty nonoverlapping use of the same configured desktop stage, linked to cp_followup_event. Serialize shared stage draws with desktop; eligible native D only, carried vector directly posted, no new manufacture for finalized movements.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_followup_desktop`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows


### Process: Waste custody and completed specific treatment (`treatment`)

#### Inputs

##### Product flows

###### Dry mechanical shredding and baling of unprinted uncoated woodfree paper waste (`unprinted_shredding`)

Conditional actual dry mechanical shredding/baling stage for unprinted_waste only: supplier entry accepted segregated gross waste; included sorting, shredding, dust capture and baling; exit measured bales, captured dust and rejects. q_completed/S uses finite positive completed-input gross kg S with matching grade/ink/moisture/contamination and stage inclusions, never received kg. This is not pulping, deinking or final recycling; downstream bale/dust/reject routes remain exact gaps until evidenced; no default yields or credit.

- Selected flow: Dry mechanical shredding and baling of unprinted uncoated woodfree paper waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Flow property UUID:
- Unit group UUID:
- Amount rule: Conditional actual dry mechanical shredding/baling stage for unprinted_waste only: supplier entry accepted segregated gross waste; included sorting, shredding, dust capture and baling; exit measured bales, captured dust and rejects. q_completed/S uses finite positive completed-input gross kg S with matching grade/ink/moisture/contamination and stage inclusions, never received kg. This is not pulping, deinking or final recycling; downstream bale/dust/reject routes remain exact gaps until evidenced; no default yields or credit.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_unprinted_shredding`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_unprinted_shredding)
  - Upper: max(H_unprinted_shredding)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for unprinted_shredding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dry mechanical shredding and baling of black-ink-bearing uncoated woodfree printed-paper waste (`printed_shredding`)

Conditional actual dry mechanical shredding/baling stage for printed_waste only: supplier entry accepted segregated gross waste; included sorting, shredding, dust capture and baling; exit measured bales, captured dust and rejects. q_completed/S uses finite positive completed-input gross kg S with matching grade/ink/moisture/contamination and stage inclusions, never received kg. This is not pulping, deinking or final recycling; downstream bale/dust/reject routes remain exact gaps until evidenced; no default yields or credit.

- Selected flow: Dry mechanical shredding and baling of black-ink-bearing uncoated woodfree printed-paper waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Flow property UUID:
- Unit group UUID:
- Amount rule: Conditional actual dry mechanical shredding/baling stage for printed_waste only: supplier entry accepted segregated gross waste; included sorting, shredding, dust capture and baling; exit measured bales, captured dust and rejects. q_completed/S uses finite positive completed-input gross kg S with matching grade/ink/moisture/contamination and stage inclusions, never received kg. This is not pulping, deinking or final recycling; downstream bale/dust/reject routes remain exact gaps until evidenced; no default yields or credit.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_printed_shredding`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printed_shredding)
  - Upper: max(H_printed_shredding)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printed_shredding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows


### Process: Accepted print-space service (`delivery`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Direct sale of contracted print advertising space service (`printspace_output`)

1 Item(s) per reference flow. Original cohort Q counts equivalent accepted contract-delivery units with the declared area, impression/run/circulation or actual distribution condition, quality, region and period; exclude merely booked/cancelled units and do not infer readers.

- Selected flow: Direct sale of contracted print advertising space service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Flow property UUID: `01846770-4cfe-4a25-8ad9-919d8d378345`
- Unit group UUID: `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_printspace_output`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows


## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pool | All shared resources | First subdivide and use measured causal resource drivers. A positive pool requires all finite nonnegative beneficiary drivers and a finite positive sum; include actual unsold, failed, remake and idle responsibility, then transfer their attributable burdens to evidenced responsible final cohorts. A zero-output intermediate is not a final sink; unresolved responsibility blocks completeness. Known zero pool bypasses division; unknown is not zero. Physical allocation requires an actual relationship; if unavailable, justify another relationship, disclose economic sensitivity, never assume price determines physical delivery. No automatic credits for unsold space, recycling or avoided advertising. [ghg-product-2011] | ghg-product-2011 |
| a_once | All manufacture and vectors | Each original manufacture stage is mutually exclusively finalized, eligible unexpanded native, or already-expanded carried. Preserve original N0, finalized history, remaining R or signed V and all physical movements; finalized/carried physical movement makes zero new manufacture calls. Allocate cohort native quantities first, expand only eligible upstream product/service INPUT q_native/S with finite positive compatible supplier S, add direct elementary and carried vectors directly, then divide original finite Q>0 once. Waste generation/output/reference product makes zero supplier calls; treatment is a separate actual specific input. S is never V. [ghg-product-2011] | ghg-product-2011 |
| a_assets | Reusable assets and existing stock | Apply asset_stage and stock_stage with immutable original histories and all beneficiaries, including losses and retirement. Prospective capacity revision changes only future C, never N0, finalized history, R or V; retirement settles conserved residual with evidenced responsible final cohorts. Immediate retirement and future reuse are alternative branches. Operational treatment and finite internal duties retain original generating/event Q rather than acquiring generic lifetime fractions. [ghg-product-2011] | ghg-product-2011 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_sales_electricity | sales | Alternating current | foreground_record | meter ID; readings and timestamps; W and active h if modelled; exclusions; all beneficiary drivers; original cohort ID and Q; supplier S and inclusions; event ID where applicable | Use calibrated interval electricity meters or evidence-supported power-time integration; subtract already metered boundaries; allocate residual across all actual beneficiaries including failed work and idle responsibility. kWh=sum(W*h)/1000; MJ=3.6*kWh. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | MJ | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_desktop | sales | Desktop personal computer, complete configured unit | foreground_record | asset serial; CPU; memory; storage; display and included components; stage ID; original N0; finalized history; remaining native R or signed carried V; remaining capacity C; actual draw d; all beneficiaries; revisions; retirement responsibility; compatible supplier S and inclusions | Audit the same serial/configuration and immutable manufacture stage with supplier documents and actual task-use logs; apply asset_stage, never invent an equipment mass or useful life. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | Item(s) | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_print_electricity | print | Alternating current | foreground_record | meter ID; readings and timestamps; W and active h if modelled; exclusions; all beneficiary drivers; original cohort ID and Q; supplier S and inclusions; event ID where applicable | Use calibrated interval electricity meters or evidence-supported power-time integration; subtract already metered boundaries; allocate residual across all actual beneficiaries including failed work and idle responsibility. kWh=sum(W*h)/1000; MJ=3.6*kWh. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | MJ | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_printing_paper | print | Uncoated woodfree printing paper, chemical-pulp-based | foreground_record | grade and mill specification; batch; paper-substrate opening physical kg; new_receipts; useful_use; process_spoilage as printed-spoilage substrate; other_actual_consumed and exact destinations; irreversible_unused_loss as unprinted loss; transfer_in and transfer_out; return_in and return_out; source and destination and direction and paired segment ID on compatible substrate kg basis; receipt/consumption/loss nonoverlap evidence; closing; original manufacture stage; finalized consumed versus finalized manufacture; native/carried ownership; original cohort ID and Q; supplier S and inclusions | Weigh same-grade batches and reconcile physical stock separately from manufacture posting; record previously consumed paper separately from stock whose manufacture was merely finalized. Use stock_stage. Measure total_consumed as useful_use plus process_spoilage plus identified other_actual_consumed; record actual directed transfers/returns and preserve original stage ownership without duplicate manufacture. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | kg | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_black_ink | print | Black sheet-fed offset printing ink | foreground_record | ink grade and composition evidence; batch; gross opening and new_receipts; useful_use as useful adhered mass; process_spoilage as ink on printed waste; other_actual_consumed and exact destinations; irreversible_unused_loss as unused discarded ink; closing; transfer_in and transfer_out; return_in and return_out; source and destination and direction and paired segment ID on compatible gross-mixture kg basis; receipt/consumption/loss nonoverlap evidence; individual species fate and unknown fate; manufacture stage/native/carried/finalized history; original cohort ID and Q; supplier S and inclusions | Use calibrated gross-mixture weighing and batch/component evidence; reconcile on one compatible basis. Unknown loss fate is a gap, not an air emission. Apply stock_stage separately for each ink batch. Measure total_consumed as useful_use plus process_spoilage plus identified other_actual_consumed; record actual directed transfers/returns and preserve original stage ownership without duplicate manufacture. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | kg | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_offset_press | print | Sheet-fed offset printing press, complete configured machine | foreground_record | machine serial; print units; sheet size; feeder and dryer inclusions; stage ID; original N0; finalized history; R or V; C and d in compatible machine-hours; productive and failed/idle beneficiaries; revisions; retirement; supplier S and inclusions | Reconcile serial-specific supplier configuration and actual press operating logs, production/idle resources and original stage ledger; apply asset_stage once. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | Item(s) | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_purchased_printing | print | Sheet-fed offset printing service on uncoated woodfree paper with black ink | foreground_record | supplier job; paper/ink grade; sheet and image dimensions; sides; runs; accepted and rejected copies; supplied quantity and S; included resource stages; exclusions; publication/ad/editorial allocation; original cohort ID and Q | Reconcile supplier job and delivery acceptance with the exact service-reference area convention; separate included upstream resources from internal rows and disclose remaining printing technologies as precise gaps. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | m2 | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_road_freight | distribution | Road freight transport by diesel heavy goods vehicle | foreground_record | vehicle and fuel identity; consignment gross tonnes; route km; load and return scope; allocation to actual beneficiaries; supplier S and inclusions; original cohort ID and Q; actual receipt evidence | Use consignment weighing, manifest and actual route records; calculate t.km by matched segments, not total publication sales or estimated readers. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | t.km | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_facility_electricity | facility | Alternating current | foreground_record | meter ID; readings and timestamps; W and active h if modelled; exclusions; all beneficiary drivers; original cohort ID and Q; supplier S and inclusions; event ID where applicable | Use calibrated interval electricity meters or evidence-supported power-time integration; subtract already metered boundaries; allocate residual across all actual beneficiaries including failed work and idle responsibility. kWh=sum(W*h)/1000; MJ=3.6*kWh. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | MJ | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_district_heat | facility | Purchased hot-water district heat | foreground_record | heat meter; opening/closing MJ; timestamps; site; actual supply/return boundary; supplier S and inclusions; all beneficiary drivers; original cohort ID and Q | Read calibrated heat meters or reconcile supplier measured heat, remove overlaps and allocate actual shared heat; declare other heat/fuel technologies separately. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | MJ | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_potable_water | facility | Potable tap water supplied by municipal network | foreground_record | calibrated water meter; water grade; opening/closing m3; timestamps; supplier S and inclusions; shared drivers; original cohort ID and Q; actual reuse and discharge distinctions | Use calibrated water meters and supplier grade documents, reconcile leaks/reuse/discharge separately; unknown water grade or fate remains unresolved. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | m3 | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_followup_electricity | followup | Alternating current | foreground_record | meter ID; readings and timestamps; W and active h if modelled; exclusions; all beneficiary drivers; original cohort ID and Q; supplier S and inclusions; event ID where applicable | Use calibrated interval electricity meters or evidence-supported power-time integration; subtract already metered boundaries; allocate residual across all actual beneficiaries including failed work and idle responsibility. kWh=sum(W*h)/1000; MJ=3.6*kWh. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | MJ | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_unprinted_waste | print | Unprinted uncoated woodfree paper waste | foreground_record | paper grade; original generating cohort ID and Q; opening stored waste; newly waste-designated kg; dispatch; receipt; actual completion; each compartment closing; other transfers; dated manifests; compatible movement quantity m_j and basis and timestamp; source and destination and direction; paired segment ID; exclusive base dispatch/receipt/completion or adjustment classification and duplicate-check evidence; signed A_on and A_tr and A_op; external boundary and measured inflow/outflow/loss and evidenced or exact unknown fate | Weigh the exact waste stream, or meter actual wastewater; distinguish new generation from historical openings. Apply custody_balance by original generating cohort and stream; custody is not completed treatment. Waste generation makes zero supplier calls. Apply custody_balance signed adjustments by exact stream/original cohort. Keep movement classification and same-segment source/destination entries distinct from base forward events; treatment completion remains independently proved. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | kg | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_printed_waste | print | Black-ink-bearing uncoated woodfree printed-paper waste | foreground_record | same-batch gross waste kg; paper-substrate kg; measured ink kg; other constituent kg or exact gaps; original generating cohort ID and Q; opening; new waste; dispatch; receipt; completion; all three compartment closings; other transfers; compatible movement quantity m_j and basis and timestamp; source and destination and direction; paired segment ID; exclusive base dispatch/receipt/completion or adjustment classification and duplicate-check evidence; signed A_on and A_tr and A_op; external boundary and measured inflow/outflow/loss and evidenced or exact unknown fate | Weigh the exact waste stream, or meter actual wastewater; distinguish new generation from historical openings. Apply custody_balance by original generating cohort and stream; custody is not completed treatment. Waste generation makes zero supplier calls. Apply custody_balance signed adjustments by exact stream/original cohort. Keep movement classification and same-segment source/destination entries distinct from base forward events; treatment completion remains independently proved. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | kg | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_ink_waste | print | Waste unused black sheet-fed offset printing ink | foreground_record | ink batch and composition; gross unused discarded kg; exact same-batch stock linkage; original generating cohort ID and Q; onsite/transit/operator openings; generation; dispatch; receipt; completion; closings; actual route or gap; compatible movement quantity m_j and basis and timestamp; source and destination and direction; paired segment ID; exclusive base dispatch/receipt/completion or adjustment classification and duplicate-check evidence; signed A_on and A_tr and A_op; external boundary and measured inflow/outflow/loss and evidenced or exact unknown fate | Weigh the exact waste stream, or meter actual wastewater; distinguish new generation from historical openings. Apply custody_balance by original generating cohort and stream; custody is not completed treatment. Waste generation makes zero supplier calls. Apply custody_balance signed adjustments by exact stream/original cohort. Keep movement classification and same-segment source/destination entries distinct from base forward events; treatment completion remains independently proved. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | kg | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_sanitary_wastewater | facility | Domestic sanitary wastewater | foreground_record | effluent meter; actual m3; composition/sampling; period; original generating cohort ID and Q; all custody stages; sewer operator receipt; completed treatment evidence or precise gap; compatible movement quantity m_j and basis and timestamp; source and destination and direction; paired segment ID; exclusive base dispatch/receipt/completion or adjustment classification and duplicate-check evidence; signed A_on and A_tr and A_op; external boundary and measured inflow/outflow/loss and evidenced or exact unknown fate | Weigh the exact waste stream, or meter actual wastewater; distinguish new generation from historical openings. Apply custody_balance by original generating cohort and stream; custody is not completed treatment. Waste generation makes zero supplier calls. Apply custody_balance signed adjustments by exact stream/original cohort. Keep movement classification and same-segment source/destination entries distinct from base forward events; treatment completion remains independently proved. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | m3 | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_unprinted_shredding | treatment | Dry mechanical shredding and baling of unprinted uncoated woodfree paper waste | foreground_record | stream and original generating cohort ID and Q; operator and actual dry-stage technology; opening onsite/transit/operator kg; new generation; dispatch; receipt; dated incremental completion; bales/dust/reject outputs and actual fates; compatible completed-input S and inclusions; matched scenario/version; once-only settlement key; compatible movement quantity m_j and basis and timestamp; source and destination and direction; paired segment ID; exclusive base dispatch/receipt/completion or adjustment classification and duplicate-check evidence; signed A_on and A_tr and A_op; external boundary and measured inflow/outflow/loss and evidenced or exact unknown fate | Verify operator process and weighed gross incremental completed inputs, separated outputs and treatment certificates. Link same waste/cohort custody; do not redispatch already received material. Apply actual_replace once; do not claim all downstream recovery. Apply custody_balance signed adjustments by exact stream/original cohort. Keep movement classification and same-segment source/destination entries distinct from base forward events; treatment completion remains independently proved. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | kg | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_printed_shredding | treatment | Dry mechanical shredding and baling of black-ink-bearing uncoated woodfree printed-paper waste | foreground_record | stream and original generating cohort ID and Q; operator and actual dry-stage technology; opening onsite/transit/operator kg; new generation; dispatch; receipt; dated incremental completion; bales/dust/reject outputs and actual fates; compatible completed-input S and inclusions; matched scenario/version; once-only settlement key; compatible movement quantity m_j and basis and timestamp; source and destination and direction; paired segment ID; exclusive base dispatch/receipt/completion or adjustment classification and duplicate-check evidence; signed A_on and A_tr and A_op; external boundary and measured inflow/outflow/loss and evidenced or exact unknown fate | Verify operator process and weighed gross incremental completed inputs, separated outputs and treatment certificates. Link same waste/cohort custody; do not redispatch already received material. Apply actual_replace once; do not claim all downstream recovery. Apply custody_balance signed adjustments by exact stream/original cohort. Keep movement classification and same-segment source/destination entries distinct from base forward events; treatment completion remains independently proved. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | kg | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_printspace_output | delivery | Direct sale of contracted print advertising space service | foreground_record | original cohort ID; Q; space ownership/control contract; print carrier; actual ad dimensions and position; sides and runs; circulation or actual accepted delivery condition; quality/colour; geography; period; acceptance proofs; cancellations/shortfalls; finite duty deadline; supplier/editorial allocations | Reconcile signed direct-sales contract, controlled inventory and actual tear sheets/issue/run/distribution/acceptance evidence at the contracted delivery gate. Define equivalence before counting Q, never infer from price, publication count or forecast impressions. | Item(s) | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_followup_desktop | followup | Desktop personal computer, complete configured unit | foreground_record | asset serial; CPU; memory; storage; display and included components; stage ID; original N0; finalized history; remaining native R or signed carried V; remaining capacity C; actual draw d; all beneficiaries; revisions; retirement responsibility; compatible supplier S and inclusions | Audit the same serial/configuration and immutable manufacture stage with supplier documents and actual task-use logs; apply asset_stage, never invent an equipment mass or useful life. Mandatory aggregation calculation: Native cohort ledger first; eligible input expansion only; original Q once via normalize_once; waste/direct outputs no supplier call | Item(s) | Each job, interval or movement | Original cohort period plus linked historical/event stages | Actual performing site/operator | per declared reference flow | Calibrated readings, exact stage/unit boundaries and versioned original records; ghg-product-2011 |
| cp_followup_event | followup | Finite internal make-good/reconciliation event register (nonexchange) | nonexchange_event | event ID; original cohort ID and Q; contractual deadline; pending scope; actual correction/report timestamps; actual performing cp_followup_electricity and cp_followup_desktop and other resource protocols; forecast version; incremental completion; matched forecast scope; unique settlement key | Read actual finite contract and actual performing internal work logs; link every actual resource row, no purchased-session substitute. Apply actual_replace; retain actual/pending status and original Q. | event register, no exchange unit | Each event and settlement | Contract start through finite deadline | Actual internal performing process | Event status only; actual resources aggregate in owned protocols; one original-Q normalization | Signed contract, dated execution, de-duplicated version/settlement keys; ghg-product-2011 |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| pool | All shared rows | For a known positive pool P and finite nonnegative drivers w_i with finite sum(w)>0, q_i=P*w_i/sum(w). Known P=0 gives q_i=0 without division; unknown/invalid blocks. Transfer failed/idle responsibility to evidenced final cohorts. | P; w_i; beneficiary and responsibility evidence | Allocated native q_i | ghg-product-2011 |
| asset_stage | desktop; followup_desktop; offset_press | Before every branch require finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original finalized history and finite signed V components. Valid d=0 preserves R,V,C without division even C=0. Positive d requires C>0. Native branch D=R*d/C, R_next=R-D; mutually exclusive carried branch D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known zero burden/vector bypasses division after validation but positive use still decrements C. Capacity revision only changes future C; preserve manufacture histories, settle retirement residual by actual responsibility. | N0; R; V; C; d; immutable stage history; responsible cohorts | D or D_V; conserved remaining state | ghg-product-2011 |
| stock_stage | printing_paper; black_ink | On one compatible gross/component basis define total_consumed=useful_use+process_spoilage+other_actual_consumed, with every other actual consumed destination identified. Physical opening+new_receipts+transfer_in+return_in=total_consumed+irreversible_unused_loss+transfer_out+return_out+closing. All physical operands are finite nonnegative; record actual transfer/return source, destination, direction and paired segment ID on the same basis, without overlap with new receipts, consumption or loss. A return or transfer preserves its original manufacture stage and never creates fresh manufacture eligibility. Original manufacture N0 reconciles finalized portion plus eligible native R or carried V stages; no duplication between stages. Charge eligible native useful consumption plus process spoilage plus other actual consumption plus irreversible unused loss once; direct waste outputs make no additional manufacture calls. Carried loss posts its original vector, finalized stock movement has zero new calls. Separate historically physically consumed quantity from merely finalized manufacture. | batch; opening; new_receipts; useful_use; process_spoilage; other_actual_consumed and destinations; irreversible_unused_loss; transfer_in and transfer_out; return_in and return_out; source and destination and direction and paired segment ID; closing; original manufacture stage histories | Eligible native consumption plus loss or directly posted carried vector | ghg-product-2011 |
| custody_balance | All waste rows and specific treatment | For each original generating cohort ID and Q and exact stream on one compatible quantity basis: onsite_close=onsite_open+new_generation-dispatch+A_on; transit_close=transit_open+dispatch-receipt+A_tr; operator_close=operator_open+receipt-completion+A_op. For each other actual movement segment j record finite nonnegative m_j, source, destination, direction, paired segment ID, timestamp and original cohort ID/Q. With I(condition)=1 when true and 0 otherwise, for compartment c, A_c=sum_j(m_j*I(destination_j=c)-m_j*I(source_j=c)); A_on,A_tr,A_op are these signed adjustments for onsite, transit and operator. Each segment is exclusively either base dispatch/receipt/completion or an adjustment, with a unique record/classification and nonoverlap check; do not post both. An internal movement debits its source and credits its destination by the same compatible quantity and segment ID, so its sum(A)=0. External inflow/outflow or actual loss requires an explicitly identified boundary/source/destination and measured quantity, plus evidenced fate or an exact unknown-fate gap; external net=sum(A)=external_in-external_out. Thus total_close=total_open+new_generation-completion+external_in-external_out. Internal returns, external custody movements and unknown fates do not automatically create new waste, air emissions, manufacture calls or completed treatment. Validate all operands/adjustments and nonnegative intermediate/closing compartments; unknown quantity blocks closure. Historical openings are not new generation. Completion remains separately evidenced stage-specific actual treatment with compatible completed-input S, never inferred from receipt or an adjustment. | original cohort ID; Q; exact stream and compatible quantity basis; three openings; new generation; dispatch; receipt; separately evidenced completion and compatible completed-input S; movement m_j and timestamp; source and destination and direction; paired segment ID and base-or-adjustment classification and nonoverlap evidence; A_on and A_tr and A_op; external boundary and actual or unknown fate | Three closing compartments and actual completed stage input | ghg-product-2011 |
| actual_replace | Treatment and cp_followup_event | Versioned matched settlement: retain prior actuals; new incremental actual replaces only its matched remaining forecast scope once using a unique key. Remaining pending scope stays scenario-labelled. Later completion uses material already received without redispatch, retains original cohort ID and Q, and is not divided by asset lifetime. | original cohort ID; Q; event/stream ID; version; matched forecast; incremental actual; settlement key | Actual plus separately labelled remaining scenario, no overlap | ghg-product-2011 |
| normalize_once | All upstream inputs and environmental vectors | After cohort allocation, eligible upstream product/service input contributes (q_native/S)*compatible supplier vector, S finite positive and scope/unit matched. Add direct elementary and carried vectors without supplier calls; sum cohort contributions then divide original Q once. Reference output fixed 1; waste generation outputs and finalized physical movements have zero supplier calls. | allocated eligible q_native; compatible S and inclusions; supplier vector; direct/carried vectors; original Q | Environmental vector per one accepted print-space unit | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | All carriers/routes | Separate functional strata and actual control/delivery conditions; preserve original IDs and Q, exact supplier boundaries and all gaps | Contracts, proofs, logs; un-cpc-2025; ghg-product-2011 |
| dq_ranges | Every amount | No empirical range adopted: exact compatible multi-source evidence is unresolved for each resource intensity/yield/emission/treatment result. Collect actual values and report uncertainty; synthetic arithmetic is not a default | Owned protocols, supplier verification; ghg-product-2011 |
| dq_units | Every card/protocol | Require property and unit and exact process ownership simultaneously; count support only establishes count. Keep signed vector components distinct from physical nonnegative quantities | Actual supplier and meter boundaries; ghg-product-2011 |

### Synthetic non-unit example — candidate arithmetic only

These are invented ledger test values, not observed factors, recipes, ranges or recommended lifetimes. Cohort A has original ID A and Q=2 equivalent accepted units: each specifies a 100 cm2 black advertisement, one agreed print run, actual accepted copies stated in the contract, quality, region, period and finite 30-day make-good deadline. The illustrative internal-print route covers all A's actual included stages; purchaser pickup excludes distribution with explicit partial-study disclosure. Purchased printing, heat and potable-water usage are evidenced zero for this synthetic operation, not category defaults. All ad-specific printing here is exclusively attributable to A; no whole-publication/editorial pool is assumed. Sales, print, shared-office and follow-up electricity periods do not overlap.

Cohort B has original ID B and Q=1 accepted distinct service unit. Paper stage P has original N0=20 kg: 4 kg physically removed earlier for A (3.51 useful paper, 0.09 printed-spoilage substrate and 0.40 unprinted loss), with manufacture already posted as 8 u, eligible native opening R=16 kg, no carried vector. Opening physical paper is 16 kg, not 20 kg. Current total consumed native stock 10 kg (useful_use8 kg paper substrate plus process_spoilage2 kg printed-spoilage substrate), irreversible unprinted loss 1 kg, closing 5 kg: 16=8+2+1+5. Other actual consumed destinations, new receipts and directed transfers/returns are zero in this paper interval. Current eligible manufacture is total consumed10 plus unused loss1=11 kg, including process spoilage once; cumulative manufacture history becomes 15 kg finalized plus 5 kg native remaining. Prior 8 u remains in A's history. Compatible paper supplier S=5 kg and vector 10 u gives 11/5*10=22 u new. A different already-finalized stock stage cannot be relabelled eligible native; its physical movements make zero new calls and its existing posting remains in its original cohort history.

Ink batch I has native opening 0, receipt 0.40 kg gross mixture, useful adhered 0.20, ink on printed waste 0.05, unused discarded 0.05 and closing 0.10 kg: 0.40=0.20+0.05+0.05+0.10. No air/other loss occurs in this synthetic measured fate ledger; real unknown fate would remain a gap. Total consumed ink0.25 kg=useful_use0.20+process_spoilage0.05; other actual consumed destinations and directed transfers/returns are zero. Eligible manufacture0.30 kg=total consumed0.25+unused loss0.05, with no extra manufacture call from waste outputs; supplier S=0.50 kg, vector 5 u gives 3 u. Gross printed waste=2.00 kg substrate+0.05 kg ink=2.05 kg, independently weighed; useful print=8+0.20=8.20 kg. Combined physical check 16.40=8.20+2.05+1.00+0.05+5.00+0.10 kg. No fabricated ink fraction is used. An earlier distinct ink stage had original0.01 kg, fully consumed on the historical printed waste and already posted0.1 u to A; it has no remaining stock or new call. Historical printed opening0.10=paper0.09+ink0.01 kg. This preserves original histories for both old waste streams.

Desktop original N0=1 Item(s), finalized 0.25, eligible R=0.75, C=30 h, actual total d=6 h: sales desktop d=4 draws0.10 (R=0.65,C=26), followed by followup_desktop d=2 draws0.05 (R_next=0.60,C_next=24); total D=0.15; 0.25+0.15+0.60=1. Supplier S=2 Item(s), vector 80 u gives 0.15/2*80=6 u new. Original finalized desktop0.25 was assigned to B,Q=1 as10 u and is not erased: total manufacture40 u=prior B10+A current6+native remaining potential24. The native remaining0.60 Item(s) has not been expanded. Press manufacture has fully expanded N0=1, native R=0, original carried 15 u, prior finalized draw 3 u and remaining V=12 u, C=8 h,d=2 h: D_V=3 u,V_next=9 u,C_next=6; 3+3+9=15 u. No press manufacture supplier call occurs. Both current resource draws belong to A; prior press3 u belongs to B,Q=1, while remaining9 u retains prospective responsibility. B's represented ledger is prior desktop10+prior press3+shared electricity8/10*5=17 u, divided by original B Q=1 once. Every finalized history retains its actual beneficiary.

Alternative future branches after that press draw: a prospective evidenced capacity revision changes C from 6 to 12 h while preserving N0=1,R=0,prior finalized history 6 u,V=9 u. Later d=3 gives 2.25 u and remaining 6.75 u,C=9. This is separate from immediate retirement, which assigns all 9 u residual to evidenced responsible final cohorts and leaves no reuse. Neither alternative is included in A's base total below. Valid d=0,C=0,R=0.60 preserves state without division; d=1,C=0 is invalid. Negative/nonfinite or overdraw states block even when burden is zero. Valid known-zero R with d>0 still decrements C.

A shared electricity pool 40 MJ has drivers A=6,B=2,failed/idle=2: 24,8,8 MJ. Failure/idle responsibility is evidenced to A, so final A=32 and B=8; 40=32+8. No zero-output account remains a sink. Sales electricity 6 MJ, print 18 MJ, A shared 32 MJ and final finite-duty 3 MJ are distinct. A's 59 MJ at compatible S=10 MJ, vector 5 u gives 29.5 u. cp_followup_event E belongs to original A,Q=2,deadline30 days: v1 forecast3 MJ; v2 actual1 MJ and actual desktop1 h (D=0.025,R=0.625,C=25) plus remaining forecast2 MJ and1 h; v3 adds incremental actual2 MJ and desktop1 h (D=0.025,R=0.60,C=24) and removes only those matched forecasts. Total actual3 MJ and2 h desktop (D=0.05), pending0, keys E-v2 and E-v3 used once with distinct resource subkeys. Own reporting and correction logs match cp_followup_electricity and the 2 h cp_followup_desktop draw above; no purchased session is created.

In both phases of base U/W and the base unused-ink waste ledger all other movement segments and A_on,A_tr,A_op are explicitly zero; all external inflows/outflows/losses are zero. Unprinted waste U belongs to original A,Q=2. Phase1 onsite opening0.40 kg + new1.00 - dispatch1.20 = closing0.20; transit0+1.20-receipt1.00=0.20; operator0+1.00-completion0.60=0.40. Total1.40=completed0.60+pending0.80. At phase2 dispatch only remaining onsite0.20, receive0.40 (old transit0.20+new0.20), complete incremental0.80 (operator opening0.40+receipt0.40); all closings0. Total completed1.40 kg. Historical opening0.40 is not generated again and has the same explicit original A,Q=2.

Printed waste W is distinct: original A,Q=2, onsite opening0.10 kg + new gross2.05 - dispatch2.00 =0.15; transit0+2.00-receipt1.80=0.20; operator0+1.80-completion1.50=0.30. Total2.15=1.50+0.65. Phase2 dispatch0.15, receive0.35, incremental completion0.65; all three closings0. Do not redispatch the1.80 already received. Gross-input dry-stage supplier S=4 kg, vector8 u gives U1.40/4*8=2.8 u and W2.15/4*8=4.3 u. Forecasts for U0.80 and W0.65 are replaced by those incremental actuals once, prior actuals retained. Synthetic outputs close U1.40=1.30 bales+0.06 dust+0.04 rejects and W2.15=2.00 bales+0.10 dust+0.05 rejects kg. Their downstream fates remain explicit gaps: dry shredding is not proof of final recycling. Unused ink waste0.05 kg remains onsite (opening0+generation0.05-dispatch0=0.05; transit/operator0); actual treatment technology/S is unresolved, no treatment or air emission invented.

Isolated paired-return challenge, outside A/B totals: historical printed waste cohort C,Q=2 has opening compartments (onsite,transit,operator)=(1,0,2) kg gross, total3 kg. No new generation, base dispatch, base receipt or completion occurs. Return segment CR1, operator→transit, measured0.30 kg, gives (A_on,A_tr,A_op)=(0,+0.30,-0.30) and intermediate (1,0.30,1.70), total3. Segment CR2 of the same return, transit→onsite, measured0.30 kg, gives (+0.30,-0.30,0) and final (1.30,0,1.70), total3. Pair source-debit/destination-credit entries by CR1 and CR2 respectively, retaining parent return ID CR, original C/Q and identical gross basis; both segments are adjustments only and absent from dispatch/receipt/completion. Aggregate adjustments (+0.30,0,-0.30) sum0, external in/out0, new waste0, treatment0, new manufacture/supplier calls0. No source quantity or unknown fate is converted to air. This is only a separate custody test; it does not alter original A/B manufacture histories or represented environmental totals.

The single abstract test component u is a declared finite signed environmental-vector unit, not a physical quantity, emission species or real factor. A's represented base total is prior paper8 + prior ink0.1 + new paper22 + ink3 + desktop6 + carried press3 + electricity29.5 + U treatment2.8 + W treatment4.3 =78.7 u; one final division by original Q=2 gives39.35 u/unit. Other original histories and hypothetical future branches are outside this sum. Ink-waste treatment and shredded-output downstream remain unquantified gaps, so this is a closed represented-ledger demonstration with incomplete environmental route coverage, not a passing full inventory.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_delivery | Reference and function | Require actual print-space control, contract function/magnitude/quality/period and compatible accepted output Q>0. Separate booked, printed, circulated, delivered, accepted and audience exposure; price, publication count and forecast impressions do not establish the reference function. [un-cpc-2025; ghg-product-2011] | un-cpc-2025; ghg-product-2011 |
| v_accounts | All process rows | Require exact atomic identity, property and unit, process-owned protocol, supplier S and inclusions simultaneously where applicable; record every exact UUID/route/factor gap. Reconcile native/carried/finalized manufacture, actual stock loss, all beneficiaries and retirement; reject double expansion/normalization and invalid domains before zero branches. [ghg-product-2011] | ghg-product-2011 |
| v_custody | Waste and finite duties | Verify each of onsite, transit and operator-pending compartments; opening waste retains original cohort ID and Q and is not generated twice. Gross printed-waste kg cannot be replaced by paper-substrate kg. Actual completion requires operator-specific stage evidence and compatible completed-input S; receipts prove custody only. Replace only matched pending forecasts with incremental actual once; preserve unresolved outputs/fates and report manual review honestly. [ghg-product-2011] | ghg-product-2011 |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground print-space service inventory with explicit boundary and unresolved scope disclosure |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible declared print-space service studies after applicable review; retain source identity and functional strata |
| excluded_use | Universal carrier equivalence, exposure/sales guarantees, whole-publication attribution, automatic waste credits or unqualified complete-LCA/compliance claims |
| required_metadata | Original cohort ID and Q; all functional qualifiers; reference and supplier S/unit/property/inclusions; stock/asset/custody/event histories; sources and versions |
| required_quality_disclosure | Exact unresolved identities, amounts, ranges, downstream routes, actual/pending/scenario status, partial-study exclusions and uncertainty |
| update_trigger | Changed delivery/control, route, supplier inclusion, measured performance, stock/manufacture history, finite duty or actual treatment evidence |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes, 30 June2025, complete original PDF pp429–432; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf ; retrieved2026-12-02 | Category and neighboring function boundaries only, not environmental factors |
| ghg-product-2011 | official_guidance | WRI/WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), original PDF pp30,33,38,44,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf ; retrieved2026-12-03 | General service unit, transparent boundary and allocation principles only. Detailed ledgers/algorithms are explicitly authored candidate policy; no resource factors, recipes or lifetimes |
