---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-advertising-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Other advertising services

## 1. Scope and Applicability

This PCR covers other advertising services across brands, suppliers and physical/digital means: aerial advertising; delivery of free samples and other advertising material; point-of-sale demonstration and presentation; and sales promotion where no orders are taken. Each dataset declares its actual functional stratum and contracted delivery, rather than claiming that one specimen inventory represents every route. The coffee-sample/leaflet/point-of-sale route below is a specific candidate example, not a category restriction. [un-cpc-2025]

Exclude modelling agencies and stand-alone advertising mailing; distinguish complete campaign planning/concept/execution (83611), direct-to-consumer campaign development/organization (83612), separate media placement/brokerage (83620) and sale of space/time (8363). Actual purchased inputs bundled into the declared promotion remain attributable with their own boundaries. The UN 30Jun2025 source p430 prints mailing cf.85953, whereas its p458 labels envelope addressing, stuffing, sealing, metering and mailing as85934; retain the semantic exclusion and disclose this source-internal cross-reference conflict, without resolving it by altering classification truth. Advertising revenue, orders, impressions and conversion are neither automatic service delivery measures nor environmental credits. [un-cpc-2025]

GHG Product Standard 2011 supports general service magnitude/duration/quality, transparent life-cycle boundaries and allocation hierarchy, not a universal advertising route. Its GHG scope does not establish complete multi-impact LCA compliance. The following asset, stock, event and waste ledgers are explicit authored candidate policy implementing traceability and conservation; no numerical intensity, fuel, recipe, dose, useful life, customer response, recycling yield or avoided burden is prescribed. [ghg-product-2011]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-advertising-services |
| classification_refs | CPC3.0 83619; classification context only. This field does not authorize a mapping; accepted relations are owned by classifications/mappings/. |
| covered_products | Aerial advertising, free-sample/material delivery, point-of-sale demonstration/presentation, sales promotion without order-taking |
| excluded_products | Modelling agencies; independent mailing; distinct full campaign/direct-marketing/media-space services outside actual bundled input scope |
| representative_product | One completed contracted promotion service with declared stratum; example: dry roasted ground coffee samples and printed leaflets at point of sale |
| production_route | Contract definition; preparation; actual execution/material handover; acceptance; finite included follow-up and waste settlement |
| market_state | Completed, accepted service; identifiable uncompleted work never increases output count |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivery of the declared other-advertising function under one specified contract |
| How much | One completed accepted service; original cohort has finite positive Q completed services of the same specification |
| How well | Meets declared delivery/acceptance tests; sample handover or aerial execution evidence is required; no sales effectiveness promise |
| How long or cycle | Actual contracted execution dates/duration plus one finite included follow-up window; no perpetual support |
| reference_flow_link | other_advertising_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed other advertising service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum and no-order-taking scope; contract deliverables and acceptance tests; venue/airspace and geography and dates; duration and material grades and actual sample quantities; technology and supplier boundaries and exclusions; original cohort Q and failure responsibility; finite included follow-up deadline and pending obligations; asset/stock histories and waste custody/completion |

All required qualifiers must appear in dataset metadata, process notes, reference-flow comment or equivalent foreground-package fields; missing qualifiers make the reference incomplete. Count-property/unit support does not establish service flow identity. Count cards use verified Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`; electricity cards use verified Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`. All remaining flow/property/unit-group identities stay unresolved as listed in manifest metadata.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| completed_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is exactly 1 Item(s). Count only completed accepted deliveries in original Q>0; no order/impression conversion. cp_output records Q and exact specification. |
| electricity_conversion | delivery_power, followup_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Metered kWh times3.6 gives MJ; validated W*h/1000 gives kWh, then times3.6. Include conversion uncertainty and no overlapping meters. |
| material_basis | coffee_sample, ldpe_pouch, printed_leaflet | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated tare/net weights by grade and manufacture stage; no mixture/component substitution or count-to-mass default. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Contract specification and measured opening physical stock/asset/waste accounts with stage histories; upstream manufacture remains attributable once |
| starting_condition_role | Foreground operational boundary with transparent upstream manufacturing and downstream obligations, not burden-free starting stock |
| product_classification_scope | All83619 functional strata; selected route cards are conditional exemplars |
| recursive_input_rule | A purchased same-category service needs a disjoint supplier boundary and finite positive compatible reference; do not recurse into the same output or double count its resources |
| upstream_dataset_requirement | Match flow, grade, property/unit, technology, geography/time and manufacture/service stage; disclose missing supplier coverage; count support does not identify a service |
| disclosure | Original Q, actual/pending versions, all beneficiaries, supplier inclusions, physical fates, aerial gaps and excluded customer-product use |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_scope | Include attributable planning/execution electricity, specific consumed/lost samples and materials including their manufacture, reusable equipment manufacture shares and actual operational use, declared logistics, finite included internal follow-up and waste handling. Excluded independent services may still be actual upstream inputs with separate compatible boundaries. | ghg-product-2011 |
| boundary_aerial | Keep aerial advertising in scope. cp_aerial is a nonexchange route register. An actual aerial dataset is incomplete until aircraft/propulsion, energy grade/origin, take-off/cruise/loiter/return/ground phases, supporting assets, exact transport/display duty and species-specific emissions with compartments are evidenced and atomic cards added. No assumed aircraft fuel, electric aircraft, generic flight-hour factor or copied CO2 formula for non-CO2 species is allowed. FossilCO2 needs actual fossil carbon and measured/modelled fraction reachingCO2; biogenic carbon, CO and other fates are separate. | ghg-product-2011 |
| boundary_customer | Sample manufacture and attributable delivered-sample fate are not removed merely because samples are free or client-owned. Recipient use/brewing and customer production/sales outside the specified promotion require separate declared scenario or study and explicit gap; no free sample manufacturing credit, sales gain credit or automatic avoided purchase. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| promotion | Contracted promotion delivery | required | All declared routes | foreground | Q original-cohort completed services |
| materials | Sample and advertising-material preparation | conditional | Actual physical sample/material route | foreground | Q original-cohort completed services |
| assets | Reusable equipment responsibility | conditional | Actual attributable equipment | foreground | Q original-cohort completed services |
| aerial | Aerial advertising route | conditional | Aerial function selected; evidence gap blocks quantitative completion | foreground | Q original-cohort completed services |
| logistics | Promotion logistics | conditional | Actual travel/freight; example route requires verified technology | foreground | Q original-cohort completed services |
| followup | Finite internal completion and reporting | conditional | Included finite contract duty with original cohort | foreground | Q original-cohort completed services |
| waste | Waste generation, custody and actual treatment | conditional | Actual waste or historical original-cohort stored waste | foreground | Q original-cohort completed services |

### Process: Contracted promotion delivery (`promotion`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`delivery_power`)

Collect preparation and actual demonstration/lighting electricity under cp_delivery_power; allocate pool before supplier expansion; exclude separately metered follow-up.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Collect preparation and actual demonstration/lighting electricity under cp_delivery_power; allocate pool before supplier expansion; exclude separately metered follow-up.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_power)
  - Upper: max(H_delivery_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Completed other advertising service (`other_advertising_output`)

1 Item(s); link cp_output. Original Q counts only completed accepted services; delayed internal work keeps original Q.

- Selected flow: Completed other advertising service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_output`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Sample and advertising-material preparation (`materials`)

#### Inputs

##### Product flows

###### Roasted ground coffee, dry (`coffee_sample`)

Conditional actual dry coffee sample route only. Use an actual unpackaged dry roasted-ground-coffee supplier boundary including attributable cultivation, drying, roasting and grinding to its declared gate and excluding the separately counted pouch and leaflet; if the actual purchased complete sample includes packaging, expand that matched complete sample once and suppress overlapping pouch/leaflet manufacture. Collect physical distributed/consumed/lost/returned/retained mass and stage account cp_coffee. Eligible native manufacture portion includes irreversible unused loss; physical movement of already-posted manufacture is nonexpandable.

- Selected flow: Roasted ground coffee, dry
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual dry coffee sample route only. Use an actual unpackaged dry roasted-ground-coffee supplier boundary including attributable cultivation, drying, roasting and grinding to its declared gate and excluding the separately counted pouch and leaflet; if the actual purchased complete sample includes packaging, expand that matched complete sample once and suppress overlapping pouch/leaflet manufacture. Collect physical distributed/consumed/lost/returned/retained mass and stage account cp_coffee. Eligible native manufacture portion includes irreversible unused loss; physical movement of already-posted manufacture is nonexpandable.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_coffee`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_coffee_sample)
  - Upper: max(H_coffee_sample)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for coffee_sample
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Low-density polyethylene monolayer pouch, unprinted (`ldpe_pouch`)

Conditional only where actual pouch specification confirms LDPE monolayer. Weigh empty net pouches and reject/unused-loss portions; other polymers, labels and closures require separate actual cards. cp_pouch; stock_stage.

- Selected flow: Low-density polyethylene monolayer pouch, unprinted
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional only where actual pouch specification confirms LDPE monolayer. Weigh empty net pouches and reject/unused-loss portions; other polymers, labels and closures require separate actual cards. cp_pouch; stock_stage.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_pouch`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ldpe_pouch)
  - Upper: max(H_ldpe_pouch)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ldpe_pouch
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Printed leaflet on uncoated woodfree chemical-pulp-based paper (`printed_leaflet`)

Collect finished net leaflet mass, grade and supplier printing inclusion under cp_leaflet. Woodfree means chemical-pulp-based; no invented zero mechanical-pulp fraction. Matched supplier includes actual paper and printing once; internal printing needs separate evidenced ink/energy cards.

- Selected flow: Printed leaflet on uncoated woodfree chemical-pulp-based paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Collect finished net leaflet mass, grade and supplier printing inclusion under cp_leaflet. Woodfree means chemical-pulp-based; no invented zero mechanical-pulp fraction. Matched supplier includes actual paper and printing once; internal printing needs separate evidenced ink/energy cards.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_leaflet`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printed_leaflet)
  - Upper: max(H_printed_leaflet)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printed_leaflet
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Reusable equipment responsibility (`assets`)

#### Inputs

##### Product flows

###### Reusable aluminium-frame point-of-sale display stand (`aluminium_stand`)

Only the native eligible manufacture draw D under asset_draw may call a compatible complete-stand supplier; physical existing-stand use is nonexpandable. Already-expanded manufacture contributes carried D_V directly. cp_stand identifies actual included components, configuration and history.

- Selected flow: Reusable aluminium-frame point-of-sale display stand
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only the native eligible manufacture draw D under asset_draw may call a compatible complete-stand supplier; physical existing-stand use is nonexpandable. Already-expanded manufacture contributes carried D_V directly. cp_stand identifies actual included components, configuration and history.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_stand`
- Sources: `ghg-product-2011`

###### Desktop computer with chassis, processor, memory and storage, excluding display (`desktop_computer`)

Conditional administration/execution desktop manufacture only; D or D_V under asset_draw, never both for the same stage. Excludes operational electricity on this row; cp_desktop specifies actual CPU, memory, storage, chassis, peripherals and supplier inclusions.

- Selected flow: Desktop computer with chassis, processor, memory and storage, excluding display
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional administration/execution desktop manufacture only; D or D_V under asset_draw, never both for the same stage. Excludes operational electricity on this row; cp_desktop specifies actual CPU, memory, storage, chassis, peripherals and supplier inclusions.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_desktop_computer)
  - Upper: max(H_desktop_computer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for desktop_computer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Aerial advertising route (`aerial`)

Aerial functionality requires actual evidence under boundary_aerial and cp_aerial before quantification; no invented fuel or emission card is installed here.

### Process: Promotion logistics (`logistics`)

#### Inputs

##### Product flows

###### Road freight by battery-electric light commercial van (`electric_van_freight`)

Conditional actual documented battery-electric van route. cp_freight uses net payload tonnes and route km with actual load/empty-return responsibility; supplier boundary must include evidenced traction electricity, vehicle/battery and road allocation. Do not add same supplier resources again; no assumed payload, charge efficiency or exhaust emission.

- Selected flow: Road freight by battery-electric light commercial van
- Flow property / unit: Transport work / t*km
- Amount rule: Conditional actual documented battery-electric van route. cp_freight uses net payload tonnes and route km with actual load/empty-return responsibility; supplier boundary must include evidenced traction electricity, vehicle/battery and road allocation. Do not add same supplier resources again; no assumed payload, charge efficiency or exhaust emission.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_freight`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electric_van_freight)
  - Upper: max(H_electric_van_freight)
  - Unit: t*km
  - Basis: Per reference flow, independently screened by qa_matched_records for electric_van_freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite internal completion and reporting (`followup`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`followup_power`)

Actual internal completion/reconciliation and report work uses cp_followup_power linked to cp_event. Keep its loads disjoint from delivery_power; include assets through original asset account draws, not invented purchased support sessions.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual internal completion/reconciliation and report work uses cp_followup_power linked to cp_event. Keep its loads disjoint from delivery_power; include assets through original asset account draws, not invented purchased support sessions.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_followup_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_power)
  - Upper: max(H_followup_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste generation, custody and actual treatment (`waste`)

#### Inputs

##### Product flows

###### Dry mechanical shredding service for clean printed uncoated paper (`paper_shredding`)

Conditional dry shredding only, from accepted dry paper feed to weighed dry paper shreds and separately measured dust/residue; includes actual shredder electricity and enclosed dust capture if supplier documents it. Excludes transport unless documented and excludes pulping/deinking, final recycling or disposal. Use completed-input supplier S; receipt alone is insufficient. Downstream shreds/dust routes remain explicit gaps until evidenced. cp_paper_treatment.

- Selected flow: Dry mechanical shredding service for clean printed uncoated paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional dry shredding only, from accepted dry paper feed to weighed dry paper shreds and separately measured dust/residue; includes actual shredder electricity and enclosed dust capture if supplier documents it. Excludes transport unless documented and excludes pulping/deinking, final recycling or disposal. Use completed-input supplier S; receipt alone is insufficient. Downstream shreds/dust routes remain explicit gaps until evidenced. cp_paper_treatment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_shredding)
  - Upper: max(H_paper_shredding)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_shredding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded dry roasted ground coffee (`coffee_waste`)

Newly discarded dry coffee only; retained/returned nonwaste samples remain custody, not waste. cp_coffee_waste preserves original generating cohort/Q and actual composition; wet brewed grounds require a distinct card. No supplier expansion on this generation output.

- Selected flow: Discarded dry roasted ground coffee
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly discarded dry coffee only; retained/returned nonwaste samples remain custody, not waste. cp_coffee_waste preserves original generating cohort/Q and actual composition; wet brewed grounds require a distinct card. No supplier expansion on this generation output.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_coffee_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_coffee_waste)
  - Upper: max(H_coffee_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for coffee_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded unprinted monolayer LDPE pouches (`ldpe_waste`)

Newly waste-designated empty LDPE mass under cp_ldpe_waste; identify contamination and do not substitute coffee mass for pouch mass. Actual downstream treatment needs its own technology card and completion evidence; currently unresolved.

- Selected flow: Discarded unprinted monolayer LDPE pouches
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly waste-designated empty LDPE mass under cp_ldpe_waste; identify contamination and do not substitute coffee mass for pouch mass. Actual downstream treatment needs its own technology card and completion evidence; currently unresolved.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ldpe_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ldpe_waste)
  - Upper: max(H_ldpe_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ldpe_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded printed uncoated woodfree chemical-pulp-based paper leaflets (`paper_waste`)

Newly discarded leaflet mass under cp_paper_waste. Opening stored paper retains original generating Q; do not generate it again. Generation is distinct from dispatch, receipt and completed shredding. No default yield or recycling credit.

- Selected flow: Discarded printed uncoated woodfree chemical-pulp-based paper leaflets
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly discarded leaflet mass under cp_paper_waste. Opening stored paper retains original generating Q; do not generate it again. Generation is distinct from dispatch, receipt and completed shredding. No default yield or recycling credit.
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

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_pool | Subdivide by actual resource/process before allocating. For a positive shared pool U, use finite nonnegative physical driver h_j for every beneficiary, including other clients, failed/reworked work and responsible idle capacity; H=sum(h_j)>0, U_j=U*h_j/H and sum(U_j)=U. Known zero U bypasses division after validating records; unknown is not zero. Trace failed/idle accounts to actual responsible completed output cohorts or retain a blocking responsibility gap; zero-output intermediate accounts are not final sinks. Revenue/conversion is not a default driver. [ghg-product-2011] | ghg-product-2011 |
| asset_draw | For each original manufacture stage preserve finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C and reconciled finalized/remaining histories; carried vector V has finite signed components in declared units. Stage modes are exclusive: finalized (no new manufacture); eligible unexpanded native (D=R*d/C,R_next=R-D); already-expanded carried (D_V=V*d/C,V_next=V-D_V, native R=0 for that stage). Validate before every branch. Valid d=0 makes no division and preserves history/R/V/C even C=0 with remaining burden. Positive d requires C>0. Known-zero burden/vector bypasses division but decrements C by valid d. Every draw sets C_next=C-d. Native D alone may expand via compatible complete-asset supplier S; carried D_V posts directly once. C-only prospective capacity revision preserves N0, finalized history, R and every V component; no copying R from a different stage. Retirement assigns all residual R/V to evidenced responsible cohorts without later reuse of that retired branch. [ghg-product-2011; authored candidate ledger] | ghg-product-2011 |
| stock_stage | Keep physical and manufacture ledgers separate for each specific stock stage. Physical closing=opening+new receipts-distributed/used-returned-irreversibly lost; retained stock is a closing compartment. Opening is physically remaining stock, not N0 minus merely finalized manufacture. Split each drawn manufacture stage into finalized, native-eligible, or carried mutually exclusive portions; eligible upstream quantity includes both actual use/distribution and irreversible unused loss, with separately carried vector if manufacture already expanded. A physical move with manufacture posted/carried makes zero new supplier calls. Unknown loss fate remains a gap, not inferred air. Preserve returned stock ownership and all original cohorts. | ghg-product-2011 |
| once_expand | Allocate cohort-native quantities first. Only eligible upstream product/service INPUT q_native may call a compatible supplier vector E_S with finite positive reference S: E_up=(q_native/S)*E_S. Flow grade, property/unit, complete-item/service scope and supplier inclusions must match. Add direct elementary cohort emissions and carried vectors once, then divide total original cohort vector by finite positive original Q exactly once. Reference output remains1. Waste generation and direct elementary outputs make zero supplier calls; actual specific treatment is a separate input. Native inventory quantities, expanded vectors and supplier S have distinct units and records. No sales/brand/customer-conversion or speculative recycling credit. [ghg-product-2011; authored candidate ledger] | ghg-product-2011 |
| event_waste | Finite internal duties use nonexchange cp_event linked to actual performing-process resources, original Q, deadline, forecast version, incremental completion and unique settlement key. Actuals replace only the matched remaining forecast or post a versioned delta once; pending scope stays explicit. Waste generation, onsite stock, transit, operator pending, completion and downstream fate are separate. For each original cohort: onsite_close=onsite_open+new_generation-dispatch; transit_close=transit_open+dispatch-receipt; operator_close=operator_open+receipt-completion. Record other returns/transfers/losses separately. Historical waste keeps historical Q; no second generation or redispatch of material already received. Current treatment never automatically acquires asset-lifetime fractions. Actual finite treatment duties are event obligations, not generic durable lifetime waste obligations. Receipt is not completion; actual matched completion replaces the same scenario once. [ghg-product-2011; authored candidate ledger] | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_output | promotion | completed output | foreground_record | contract ID; stratum; specification; acceptance tests; dates; completed count Q; failure/rework account; original cohort; finite follow-up deadline | Reconcile signed acceptance with actual delivery logs and count uniquely completed services | Item(s) | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per reference flow; Original finite positive Q completed services; retain original Q at later settlement | Acceptance and original-cohort linkage |
| cp_delivery_power | promotion | preparation and execution electricity | foreground_record | meter ID; opening/closing kWh; W; hours h; preparation/display/lighting intervals; overlap map; grid supplier; all beneficiary h_j; H; failures/idle destination; original Q | Read calibrated electricity meters or validated power-time integration; reconcile venue bill and submeter scope Mandatory aggregation calculation: per reference flow; allocate native MJ by allocation_pool then once_expand per original Q | kWh; MJ | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Calibration; time coverage; pool closure and supplier scope |
| cp_coffee | materials | dry coffee stock and manufacture | foreground_record | lot; roast/grind/dry grade; net kg and tare; physical opening; new receipts; delivered; used; lost; returned; retained; loss fate; manufacture N0; finalized portion; native portion; carried V and units; original Q; supplier S | Calibrated net weighing and lot movement/manufacturing-stage reconciliation; collect recipient use/fate separately Mandatory aggregation calculation: per reference flow; stock_stage; attributable eligible manufacture and carried portions before once_expand; delivered coffee itself is not a second output functional unit | kg | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Lot supplier boundary; weighing; finalized/manufacture history; fate gaps |
| cp_pouch | materials | empty LDPE pouch manufacture | foreground_record | lot; actual monolayer LDPE specification; empty tare/net kg; opening; new receipts; packed; discarded unused; returned; retained; native/finalized/carried manufacture; contamination; original Q; S | Weigh empty pouch lots on calibrated scale and reconcile issue/reject ledger; no coffee-mass substitution Mandatory aggregation calculation: per reference flow; stock_stage then once_expand; separate pouch from coffee manufacture | kg | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Resin/structure declaration and empty net weighing |
| cp_leaflet | materials | finished printed leaflet manufacture | foreground_record | paper grade; chemical-pulp basis; coating status; printing specification; supplier included ink/energy; net kg; physical opening/receipt/handout/loss/return/closing; stage history; Q; S | Calibrated finished-leaflet net weighing and print-supplier boundary read; no assumed pulp composition Mandatory aggregation calculation: per reference flow; stock_stage before supplier expansion; no separate ink if already included | kg | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Grade certificate and printing supplier scope |
| cp_stand | assets | display stand original manufacture | foreground_record | asset ID; aluminium frame; shelves/panels/fasteners inclusion; net mass/configuration; original N0; finalized draws; native R or carried V and units; remaining capacity C; actual d; all cohort beneficiaries; failed/idle responsibility; revision/retirement; S; original Q | Inspect actual complete stand configuration and original procurement/manufacture ledger; log evidenced stand-hours and prospective remaining capacity Mandatory aggregation calculation: per reference flow; asset_draw using one consistent capacity basis; once_expand only native D | Item(s); stand*h | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Original N0/R/history reconciliation and retirement responsibility |
| cp_desktop | assets | desktop original manufacture | foreground_record | asset ID; CPU model; memory capacity; storage technology/capacity; chassis; display excluded; actual peripheral inclusions; N0; finalized history; R or V units; C; d; all beneficiaries including follow-up; idle/failure destinations; revision/retirement; S; Q | Read actual component/configuration and supplier manufacture boundary; maintain activity-hour asset ledger disjoint from operational power Mandatory aggregation calculation: per reference flow; asset_draw; performing-process d includes preparation and internal reports without overlap | Item(s); computer*h | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Configuration, historic draws, capacity revision evidence |
| cp_aerial | aerial | nonexchange aerial route register | nonexchange_register | original contract/cohort Q; aircraft ID; propulsion technology; fuel/energy grade and origin; phase time/activity; take-off/cruise/loiter/return/ground scope; payload/banner; support assets; fossil carbon and fraction toCO2; biogenic carbon; CO/other fates; species and compartments; measurement/model basis; supplier included stages; unresolved fields | Read operator primary records and independently verify actual technology/species basis before adding atomic exchanges; current example contains no aerial activity or assumed zero | nonexchange; declared physical units | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per reference flow; Do not calculate unknown aerial route; bind evidence/gaps to actual original Q | Operator, phase-boundary and species evidence pending |
| cp_freight | logistics | electric-van road freight | foreground_record | operator; battery-electric technology; vehicle class; payload kg; actual km; shared/empty return; original cohorts; energy/vehicle/battery/road inclusions; S; input/reference match; time/geography | Reconcile weighed consignment, vehicle logs and actual supplier boundary; tonne-km=sum(payload kg/1000*km), then allocate empty responsibility explicitly Mandatory aggregation calculation: per reference flow; native attributable transport work before once_expand; other actual technology needs a distinct card | t*km | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Vehicle proof, consignment and compatible supplier coverage |
| cp_followup_power | followup | actual internal follow-up electricity | foreground_record | event ID/version; examination/check meter kWh or W*h; reporting meter kWh or W*h; performing intervals; resource row; all beneficiaries; matched forecast; original Q; supplier S; overlap check with cp_delivery_power | Read actual performing-resource electricity; examination and reporting are separately measured and summed once Mandatory aggregation calculation: per reference flow; event actual native electricity; pool allocation before once_expand and original Q normalization | kWh; MJ | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Meter calibration, event completion and disjoint time intervals |
| cp_event | followup | nonexchange finite internal event register | nonexchange_register | original event/contract/cohort ID; performing process followup; original Q; fixed deadline; examination/report duties; actual resource protocols cp_followup_power/cp_desktop; forecast version; incremental completion; matched remaining forecast; pending scope; completion evidence; unique settlement key | Contract-linked event ledger, not an exchange or purchased session; audit resource/forecast replacement keys | nonexchange; event ID | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per reference flow; event_waste; retain original Q; actual replaces matching remaining forecast once | Contract deadline; version chain; actual resource evidence |
| cp_coffee_waste | waste | coffee_waste generation and custody | foreground_record | original generating cohort and Q; actual composition/state; newly discarded kg; nonwaste retained/returned quantity; onsite opening; transit opening; operator opening; dispatch kg/time; receipt kg/time; completed kg/time; actual other returns/transfers/losses; destination technology; scenario/actual version and settlement key | Calibrated stream-specific weighing plus linked dispatch, receipt and completion evidence; weigh coffee_waste independently Mandatory aggregation calculation: per reference flow; event_waste three compartment balances by original Q; generation output has zero supplier calls | kg | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Stream weighing; chain of custody; operator completion, not receipt only |
| cp_ldpe_waste | waste | ldpe_waste generation and custody | foreground_record | original generating cohort and Q; actual composition/state; newly discarded kg; nonwaste retained/returned quantity; onsite opening; transit opening; operator opening; dispatch kg/time; receipt kg/time; completed kg/time; actual other returns/transfers/losses; destination technology; scenario/actual version and settlement key | Calibrated stream-specific weighing plus linked dispatch, receipt and completion evidence; weigh ldpe_waste independently Mandatory aggregation calculation: per reference flow; event_waste three compartment balances by original Q; generation output has zero supplier calls | kg | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Stream weighing; chain of custody; operator completion, not receipt only |
| cp_paper_waste | waste | paper_waste generation and custody | foreground_record | original generating cohort and Q; actual composition/state; newly discarded kg; nonwaste retained/returned quantity; onsite opening; transit opening; operator opening; dispatch kg/time; receipt kg/time; completed kg/time; actual other returns/transfers/losses; destination technology; scenario/actual version and settlement key | Calibrated stream-specific weighing plus linked dispatch, receipt and completion evidence; weigh paper_waste independently Mandatory aggregation calculation: per reference flow; event_waste three compartment balances by original Q; generation output has zero supplier calls | kg | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Stream weighing; chain of custody; operator completion, not receipt only |
| cp_paper_treatment | waste | completed dry paper shredding | foreground_record | operator and dry mechanical technology; original finite duty ID; contract deadline; pending scope; forecast version; original waste cohort/Q; opening operator kg; accepted kg; completed dry input kg; time; dry shreds kg; captured dust kg; residue kg; unaccounted kg; downstream destination/gaps; supplier completed-input S; actual/scenario match and settlement key | Read operator completion/feed/output weights and technology/supplier boundary; receipt alone does not activate treatment input Mandatory aggregation calculation: per reference flow; actual completed compatible input before once_expand; preserve generating Q and all downstream gaps | kg | per event and period close | original contract window and later settlement | actual site/operator and all beneficiaries | per declared reference flow | Completion certificate, weighed feed/outputs, technology and supplier S match |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| pool_native | delivery_power | For positive U and validated H>0: U_j=U*h_j/H; close all beneficiaries before expanding the allocated native input. | native pool U; all finite nonnegative h_j; positive H; original cohort Q | cohort-native U_j | ghg-product-2011 |
| energy_native | delivery_power, followup_power | MJ=kWh*3.6; kWh=sum(W*h)/1000 only where validated; keep preparation/examination/reporting disjoint. | meter kWh; validated W; duration h; coverage map | cohort-native MJ before supplier expansion | ghg-product-2011 |
| supplier_expand | all inventory rows | Eligible upstream product/service inputs only: E_up=(q_native/S)*E_S, S>0 finite and compatible; outputs make zero supplier calls. Direct/carried vectors post once; total original cohort vector/Q once. | eligible input q_native; compatible supplier S; supplier vector E_S; direct cohort vector; carried cohort vector; original Q | environmental vector per one reference service | ghg-product-2011 |
| asset_account | aluminium_stand, desktop_computer | Apply asset_draw validated modes and zero-draw branch; native D=R*d/C or carried D_V=V*d/C exclusively; C_next=C-d; capacity revision preserves original histories and all remaining burdens. | N0; finalized history; R; finite signed V; C; d; stage mode; retirement responsibility | native D or carried D_V and conserved remaining account | ghg-product-2011 |
| stock_account | coffee_sample, ldpe_pouch, printed_leaflet | physical_close=opening+receipts-distributed-used-returned-lost, with mutually exclusive destinations; stage-native manufacture or carried vector assigned to used/distributed and irreversible unused loss; finalized movement gets no new manufacture. | physical opening; receipts; distributed; used; returned; lost; manufacture mode/history; original Q | physical stock and exclusive manufacture responsibility | ghg-product-2011 |
| waste_custody | coffee_waste, ldpe_waste, paper_waste, paper_shredding | onsite_close=onsite_open+generation-dispatch; transit_close=transit_open+dispatch-receipt; operator_close=operator_open+receipt-completion; reconcile other transfers separately; treatment quantity is compatible actual completed input, not generation or receipt. | original Q; compartment openings; new generation; dispatch; receipt; incremental completion; other transfers; matched scenario version | separate conserved custody and once-only actual treatment input | ghg-product-2011 |
| finite_event | followup_power | Retain prior actuals; replace only matching remaining forecast with incremental completion under unique key; use cp_followup_power and asset account actual d; keep unperformed duties pending. | cp_event original ID; original Q; deadline; prior actual; remaining forecast; incremental actual; resource protocols; unique settlement key | versioned actual and pending original-cohort vectors | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | all inventory rows | Resolve actual product/grade/technology and compatible supplier boundary before quantitative use; blank flow/support UUIDs are exact identity gaps, not selections. | Actual original objects; specifications; supplier reference |
| scope | all inventory rows | Collect full dates/site, actual/pending status, all shared beneficiaries and original Q; unknown values never become zero. | Original contract and versioned ledger |
| fates | all inventory rows | Physical custody closure does not establish fate, species or treatment completion; disclose gaps independently. No universal factors or default yields. | Species/operator evidence and gap register |

### Synthetic arithmetic audit (not an industry default)

All numbers below are illustrative, not collected performance or verified supplier factors. Let B be one explicitly abstract signed environmental-vector component in abstract unit uB; it is not kgCO2, a physical flow or a claimed impact. Every supplier vector below is synthetic on its stated compatible reference. Original promotion cohort A has Q=2 completed identical services. All actual routes absent from this example, including aerial, remain not assessed rather than assumed zero for other datasets.

A positive native electricity pool U=36MJ has all beneficiaries: A delivery h=2, other completed cohort B h=3, failed/idle work h=1 attributed by responsibility evidence to completed cohort C (Q_C=1). H=6, allocations A=12MJ, B=18MJ, C=6MJ; no zero-output sink. Compatible electricity supplier S=6MJ, E_S=3uB yields A6uB, B9uB, C3uB, sum18uB. This allocates native resources before expansion and does not use revenue.

Dry coffee original manufacture N0=10kg is physically wholly remaining at opening, although manufacture for4kg was finalized earlier (2kg of those4 assigned A,2kg assigned B); remaining6kg native eligible. Current physical issue6kg comprises4kg distributed,1kg actually used in POS dry demonstration and1kg irreversibly discarded unused; retained physical closing4kg. Stage-tagged issue includes finalized4kg (physical movement gives no new calls) plus native2kg (1kg distributed and1kg discarded unused). Remaining native4kg+finalized6kg=original10kg. Compatible dry-coffee supplier S=2kg,E_S=8uB gives additional8uB for native2kg, including loss manufacture4uB. Historical finalized contribution A=8uB and B=8uB remains; it is not erased. New cohort A total coffee component16uB includes its historical8 and current8, each once; historical B8 remains on B. Current discarded1kg is dry coffee waste, not an assumed air release. Distributed coffee/recipient brewing/use fate is unresolved, not closed by inventory arithmetic. Physical loss and direct species fate are different ledgers.

Alternative carried-stock stage: original N0=4kg coffee manufacture was all expanded once into V=16uB, native R=0. Physical issue1kg plus irreversible unused loss1kg draws carried8uB, leaving physical2kg,V=8uB,R=0. No coffee supplier call occurs on this branch. This is an alternative to the native-stage example, not another A input.

Aluminium stand stage N0=1Item(s), historical finalized0.2, R=0.8Item(s), C=80stand*h. Current A d=20 gives D=0.2Item(s), R_next=0.6,C_next=60; compatible complete-stand supplier S=2Item(s),E_S=20uB gives A2uB. History0.2+current0.2+remaining0.6=1. In a distinct hypothetical continued-use branch, revise only remaining C from60 to120 while retaining N0=1,history0.4,R=0.6; later d=30 yields D=0.15,R=0.45,C=90. In a separate immediate-retirement branch, allocate all remaining0.6 to evidenced responsible original cohorts (illustratively A0.3 and B0.3), close R=0, and never continue using that retired branch. Neither hypothetical branch enters A base total below.

Desktop carried stage has original N0=1Item(s), all original manufacture already expanded, native R=0, finalized vector history10uB, remaining V=20uB,C=100computer*h. A preparation/execution d=10 draws2uB; finite internal examination d=5 and report d=5 draw1uB each. Total A d=20, carried4uB, C_next=80,V_next=16; original30uB=history10+A4+remaining16. A C-only revision cannot create native R from the stand account. A valid no-draw state d=0,C=0,R=0.6 preserves R and history without division; a positive draw from that state is blocked pending evidenced prospective revision or retirement. Known-zero burden with C=10,d=2 keeps burden0 and C_next=8 only after state validation.

Finite internal event E is an internal check and report for original A,Q=2,contract deadline30days. v1 pending scoped forecast is1kWh examination plus1kWh report and desktop d=5+5 (forecast only). v2 records incremental examination actual1kWh=3.6MJ with keyE/check/v2, desktop draw1uB; remaining forecast is only report1kWh and desktop d=5. v3 replaces that remaining forecast with incremental report actual1kWh and desktop draw1uB under keyE/report/v3, retaining v2 actuals. Final actual follow-up2kWh=7.2MJ; compatible electricity S=6MJ,E_S=3uB gives3.6uB. No purchased support session, doubled cumulative actual, or overlapping delivery meter is used; finite event asset draws are already in desktop4uB above. Final pending E scope is zero only with completion records; beyond-contract customer support remains excluded/disclosed.

For paper waste original A,Q=2: onsite opening1kg historical stored waste plus newly discarded3kg, dispatch3kg, receipt2kg, first incremental completion1kg. Onsite closing1+3-3=1kg; transit0+3-2=1kg; operator pending0+2-1=1kg. At final settlement dispatch only the onsite1kg (cumulative dispatch4); receive the transit1kg plus new dispatch1kg (cumulative receipt4); complete incremental3kg (cumulative completion4). All three closings are0, without regenerating the opening1kg or redispatching prior received2kg. For compatible completed-input dry-shredding supplier S=2kg,E_S=4uB, first actual1kg posts2uB and remaining forecast3kg is6uB; final incremental3kg posts6uB replacing only that forecast, total8uB once on original Q. Custody receipt4kg alone never posts treatment. Illustrative measured first/final shredding outputs total3.9kg shreds+0.1kg captured dust=4kg; downstream shreds/dust fate remains an explicit gap. Coffee waste1kg and LDPE waste0.1kg are separate generated streams with onsite closing1kg and0.1kg respectively, no dispatch/receipt/completion assumed, and treatment gaps; they do not inherit the paper route.

A base-cohort included component sum at final E and paper completion is electricity6+coffee16+stand2+desktop carried4+follow-up electricity3.6+completed shredding8=39.6uB; divide original Q2 exactly once gives19.8uB/reference service. Reference output remains1Item(s). This is a deliberately partial abstract vector example: pouch/leaflet manufacture, freight, delivered sample use/fate, coffee/LDPE waste treatment and shredded outputs downstream remain explicit unquantified scope. It is not a complete environmental footprint and cannot be reported as such. The stand continued-use/retirement and carried-stock alternatives are excluded from39.6.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validation_reference | Require one reference output=1 Item(s), finite positive original Q and all eight qualifiers; reject sales/impression equivalence and incomplete actual route. | ghg-product-2011 |
| validation_accounts | Validate physical domains/history before every zero/native/carried branch, all shared-pool beneficiaries, native/supplier dimensional match, stock loss responsibility and retirement residual. Any unresolved final failure/idle destination, aerial route, emission fate or downstream route stays explicit and prevents claiming complete coverage. | ghg-product-2011 |
| validation_versions | Reconcile all three waste compartments with opening balances, original Q and incremental completions. Audit finite internal event resource rows and once-only forecast replacements; do not redispatch prior receipts or normalize twice. Report checks performed/skipped and unresolved uncertainty. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Partial attributable service-inventory dataset; complete scope only after stated gaps are closed |
| downstream_use | secondary_dataset; background_dataset when applicability and verified supplier boundaries match |
| allowed_use | Declared same-specification promotion service modelling with original Q and transparent coverage |
| excluded_use | Sales effectiveness, brand valuation, automatic carbon neutrality, credit generation, complete aerial modelling without actual evidence |
| required_metadata | All eight qualifiers; route technology; all original account/event IDs; actual/pending versions; supplier references and boundaries |
| required_quality_disclosure | Identity gaps; actual data coverage; unmeasured fates/species; supplier and downstream gaps; scenarios separately; candidate-method uncertainty |
| update_trigger | Contract/route/technology/grade change; new evidence; capacity revision; stock loss; retirement; actual completion replacing pending forecast |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30Jun2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Original PDF429–431,458–462: classification identity only and internal cross-reference limitation |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard,2011; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Original PDF30,33,38,44,64–65: service reference, transparent boundary and general allocation principles; PCR ledgers are authored candidate policy, not source advertising rules or quantitative factors |
