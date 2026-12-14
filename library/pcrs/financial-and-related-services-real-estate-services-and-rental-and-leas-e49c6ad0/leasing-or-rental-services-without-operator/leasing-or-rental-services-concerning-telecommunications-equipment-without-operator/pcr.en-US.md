---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-telecommunications-equipment-without-operator
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Telecommunications-equipment rental services without operator

## 1. Scope and Applicability

This cross-provider, cross-brand category covers non-financial rental/hiring of commercial radio, commercial television and telecommunications equipment, and telephones, fax machines, pagers and cellular telephones without an operator. Separate compatible functional strata below are mandatory: a smartphone is not a proxy for a transmitter, router, fax or basic handset. The list of concrete cards initializes a conditional inventory, not an exhaustive market bill of materials. Unlisted actual technologies (including commercial receiving, relay, satellite or switching equipment) remain in category and require specific cards, compatible supplier evidence and identity gaps.

Financial leasing, provision of telecommunications/broadcast content or transmission with an operator, computer rental and home-entertainment equipment rental are separate products. Bundled ancillary maintenance, delivery, insurance and data service are decomposed according to actual responsibility; insurance money is not a physical exchange. Customer-independent content creation, general business production and unrelated communications are not automatically assigned to equipment rental. Conversely the physical equipment, operation/charging, necessary network support and lifetime obligations cannot be omitted merely because the product is called a service.

| stratum | Function and compatibility |
| --- | --- |
| radio | Commercial radio broadcast transmitter. RF power, frequency band, modulation, channels, antenna and cooling boundary |
| television | Commercial television broadcast transmitter. broadcast standard, channel capacity, RF power, encoder and cooling boundary |
| router | Telecommunications network router. port count, reserved bandwidth, protocol, resilience and network boundary |
| telephone | Wired telephone terminal. line/interface, voice quality, power and service compatibility |
| fax | Facsimile machine. transmission standard, page format, printing technology and speed |
| pager | Radio pager. receive/transmit capability, band, coverage and message mode |
| feature | Cellular feature phone. network generation, supported voice/message functions and battery configuration |
| smartphone | Smartphone. network generation, operating-system support, functions, display and battery configuration |

JRC2020 is historical smartphone material-efficiency evidence only. No sample device mass, lifetime, charging, traffic, market distribution or recovery fraction is a category default. Commercial broadcast/network, basic handset, pager and fax quantities and actual treatment technologies require foreground/supplier evidence; no independently acquired ITU L.1410 text is claimed. These gaps constrain completeness, not category scope.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-telecommunications-equipment-without-operator |
| classification_refs | CPC 3.0:73125; un-cpc3-2025 |
| covered_products | All functions specified in section 1 with compatible separate strata |
| excluded_products | Financial leasing; operator-led transmission; computer rental; home-entertainment rental |
| representative_product | One fulfilled declared equipment duty; no representative brand or universal device |
| production_route | Owned or purchased subrental equipment, configuration, availability, user operation, return, refurbishment and retirement |
| market_state | Working configuration offered without operator, new/refurbished/used provenance disclosed |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fulfilled availability of one declared contractual telecommunications-equipment duty without operator within one compatible functional stratum |
| How much | One service item representing 1 h of that fulfilled duty, not 1 h of staff work, traffic or a count of machines |
| How well | Specified function/capacity/interface, physical configuration, maintained usable availability and contractual response/quality; independent capacities are explicit |
| How long or cycle | Exactly 3600 elapsed seconds per reference service item; observation window W uses UTC half-open intervals [start,end), actual leap/calendar timestamps and clipped endpoints |
| reference_flow_link | service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | One-hour fulfilled telecommunications-equipment rental duty without operator |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum and complete promised duties; capacity and quality/interface specification; device configuration and component/chemistry boundary; duty and physical asset identifiers and substitution history; ownership/subrental and supplier included scope; observation window timestamps and fulfilled intervals; use/charging/network responsibility and actual use profile; capital life capacity phase and prior postings; period/completed-life/prospective scenario boundary; maintenance and retirement obligation allocation; geography data quality gaps and waste-treatment custody |

The reference product UUID remains unresolved; the verified count support proves count units only, not service identity or time equivalence. Each data package declares every qualifier. H is the sum across independent promised duties of the union of actual usable fulfilled intervals clipped to W, divided by 3600 s/h. Replacement and overlapping spare intervals for the same promise are unioned, not added. A physical device cannot satisfy incompatible overlapping promises; a divisible router requires evidenced ports/reserved capacity and aggregate limits. Maintained idle-but-usable rented duty counts; failed, suspended, cancelled/unstarted, unavailable and returned intervals do not. Failed preparation and idle fleet burdens still enter complete attribution populations. Reversals correct the original duty ledger without negative fictitious output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| duty_hour | reference duty | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | H=sum(union clipped fulfilled seconds)/(3600 s/h); Q=H/(1 h/Item(s)); finite Q>0 is mandatory. Unknown or zero Q blocks normalized inventory, preserving raw burdens. Never add unlike strata Q without compatible equivalence evidence. |
| energy_conversion | electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | B_MJ=3.6 B_kWh; verified flow identity specifies no grid, voltage, provider or factor. Supplier reference R must match. |
| typed_units | all native quantities | actual compatible property | declared native unit | Count, h, GB, kg, m2, t km, vehicle km and passenger km are distinct. All conversions precede attribution. Money, rent, discount and asset value are not physical quantities; unknown conversion/reference prevents expansion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared original/used owned equipment and purchased compatible subrent at verified supplier delivery boundary; include attributable upstream, operation, support and lifecycle obligations |
| starting_condition_role | Physical entry point, not a burden-free cut; prior-burden/cut-off convention and supplier scope are explicit |
| product_classification_scope | un-cpc3-2025 CPC3.0:73125 |
| recursive_input_rule | Purchased same-category subrental is a pinned compatible supplier service expanded once, not recursively reconstructed alongside owned manufacture for the same slice |
| upstream_dataset_requirement | Positive finite unit-compatible R, original product size/configuration, source/version, geography/time, allocation and included/excluded use/maintenance/transport/end-of-life |
| disclosure | Separate observed-period inventory, completed-lifetime inventory and prospective full-life scenarios; uncertainty and unresolved strata/treatment/identity gaps remain explicit |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_physical | all equipment | Include original manufacture/construction, replacement/refurbishment, actual use/charging/cooling, transport, storage and support with actual responsibility. Supplier boundary ledger prevents repeated battery, component, electricity, network, freight or treatment inventory. Direct customer equipment use needed for the declared duty is assigned; unrelated independent output is disclosed separately. | ghg-product-2011 |
| b_future | lifecycle obligations | For prospective full-life studies include supported future maintenance, replacements and retirement treatment; absence of a defensible obligation is a gap, not zero. Assign each native obligation to all responsible lifetime beneficiaries and idle/failed capacity before each matching Q. Observed-period and completed-life versions retain their own cut; do not dump all retirement into its event period. Actual obligations replace scenarios or reconcile versioned deltas. | ghg-product-2011 |
| b_routes | conditional technology | Occurrence and absence require actual records. Authored treatment candidates are not evidence that any specific plant performs them. Match feed chemistry/configuration, moisture, removal cut and technical residues. Preserve alternatives as specific added cards/gaps; unknown direct emissions and uncovered wastewater/sludge/ash routes cannot become zero or automatic avoided-production credits. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | Owned equipment acquisition and capital attribution | conditional | Owned physical equipment supplies the rental duty; acquired used equipment retains disclosed prior-burden convention | physical duty lifecycle stage | original physical asset and capacity ledger |
| subrent | Purchased subrental | conditional | A third-party equipment rental supplies a specific duty slice | physical duty lifecycle stage | supplier native rental reference |
| operation | Availability, configuration and equipment use | required | All fulfilled duties; actual power and network responsibility are resolved | physical duty lifecycle stage | fulfilled compatible duty hours H |
| logistics | Delivery, return and collection logistics | conditional | Actual delivery, return, repair transfer or necessary incremental participant travel occurs | physical duty lifecycle stage | loaded t km and empty vehicle km separately |
| repair | Maintenance, refurbishment and consumables | conditional | Actual technology-specific replacement, cleaning or printing consumption occurs | physical duty lifecycle stage | native consumed component or material |
| support | Rental support and shared facilities | required | Contracting, scheduling, inspection, storage and attributable business support | physical duty lifecycle stage | disjoint attributable service/capital/energy |
| endoflife | Retirement, waste custody and treatment | conditional | Waste is generated, held, dispatched or actually treated; future obligations assessed separately | physical duty lifecycle stage | disjoint waste dispatch and actual treatment ledgers |

Every card keeps native attributable quantity B distinct from expanded environmental vector I. Convert raw records, attribute once, divide B/Q once, then expand compatible supplier once; the chosen order is post-Q expansion. Do not invert supplier vectors to construct capital counts. A card is conditional on its exact technology; add actual specific inputs/outputs not listed, with identity and range evidence gaps. No empirical numerical ranges are established for this broad class; important-flow range evidence remains unresolved rather than a fabricated default.

### Process: Owned equipment acquisition and capital attribution (`assets`)

#### Inputs

##### Product flows

###### asset_radio Commercial radio broadcast transmitter (`asset_radio`)

Mandatory quantity derivation: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on this actual stratum. Declare RF power, frequency band, modulation, channels, antenna and cooling boundary. A different equipment configuration requires its own specific card and supplier dataset, not the smartphone inventory.

- Selected flow: Commercial radio broadcast transmitter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_radio)
  - Upper: max(H_asset_radio)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_radio
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### asset_television Commercial television broadcast transmitter (`asset_television`)

Mandatory quantity derivation: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on this actual stratum. Declare broadcast standard, channel capacity, RF power, encoder and cooling boundary. A different equipment configuration requires its own specific card and supplier dataset, not the smartphone inventory.

- Selected flow: Commercial television broadcast transmitter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_television)
  - Upper: max(H_asset_television)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_television
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### asset_router Telecommunications network router (`asset_router`)

Mandatory quantity derivation: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on this actual stratum. Declare port count, reserved bandwidth, protocol, resilience and network boundary. A different equipment configuration requires its own specific card and supplier dataset, not the smartphone inventory.

- Selected flow: Telecommunications network router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_router)
  - Upper: max(H_asset_router)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### asset_telephone Wired telephone terminal (`asset_telephone`)

Mandatory quantity derivation: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on this actual stratum. Declare line/interface, voice quality, power and service compatibility. A different equipment configuration requires its own specific card and supplier dataset, not the smartphone inventory.

- Selected flow: Wired telephone terminal
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_telephone)
  - Upper: max(H_asset_telephone)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_telephone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### asset_fax Facsimile machine (`asset_fax`)

Mandatory quantity derivation: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on this actual stratum. Declare transmission standard, page format, printing technology and speed. A different equipment configuration requires its own specific card and supplier dataset, not the smartphone inventory.

- Selected flow: Facsimile machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_fax)
  - Upper: max(H_asset_fax)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_fax
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### asset_pager Radio pager (`asset_pager`)

Mandatory quantity derivation: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on this actual stratum. Declare receive/transmit capability, band, coverage and message mode. A different equipment configuration requires its own specific card and supplier dataset, not the smartphone inventory.

- Selected flow: Radio pager
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_pager)
  - Upper: max(H_asset_pager)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_pager
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### asset_feature Cellular feature phone (`asset_feature`)

Mandatory quantity derivation: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on this actual stratum. Declare network generation, supported voice/message functions and battery configuration. A different equipment configuration requires its own specific card and supplier dataset, not the smartphone inventory.

- Selected flow: Cellular feature phone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_feature)
  - Upper: max(H_asset_feature)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_feature
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### asset_smartphone Smartphone (`asset_smartphone`)

Mandatory quantity derivation: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on this actual stratum. Declare network generation, operating-system support, functions, display and battery configuration. A different equipment configuration requires its own specific card and supplier dataset, not the smartphone inventory.

- Selected flow: Smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Native original asset count N0 times conserved phase residual fraction r times target capacity driver d/C gives B; divide B by matching Q once and expand the original compatible device supplier vector once. Supplier-contained battery, packaging, manufacturing and transport are not added again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_smartphone)
  - Upper: max(H_asset_smartphone)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_smartphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Purchased subrental (`subrent`)

#### Inputs

##### Product flows

###### subrent_radio Rental of commercial radio broadcast transmitter without operator (`subrent_radio`)

Mandatory quantity derivation: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on purchased subrental of the specified configuration and fulfilled slice; supplier responsibility is contractually verified.

- Selected flow: Rental of commercial radio broadcast transmitter without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subrent`
- Sources: ghg-product-2011

###### subrent_television Rental of commercial television broadcast transmitter without operator (`subrent_television`)

Mandatory quantity derivation: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on purchased subrental of the specified configuration and fulfilled slice; supplier responsibility is contractually verified.

- Selected flow: Rental of commercial television broadcast transmitter without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subrent`
- Sources: ghg-product-2011

###### subrent_router Rental of telecommunications network router without operator (`subrent_router`)

Mandatory quantity derivation: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on purchased subrental of the specified configuration and fulfilled slice; supplier responsibility is contractually verified.

- Selected flow: Rental of telecommunications network router without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subrent`
- Sources: ghg-product-2011

###### subrent_telephone Rental of wired telephone terminal without operator (`subrent_telephone`)

Mandatory quantity derivation: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on purchased subrental of the specified configuration and fulfilled slice; supplier responsibility is contractually verified.

- Selected flow: Rental of wired telephone terminal without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subrent`
- Sources: ghg-product-2011

###### subrent_fax Rental of facsimile machine without operator (`subrent_fax`)

Mandatory quantity derivation: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on purchased subrental of the specified configuration and fulfilled slice; supplier responsibility is contractually verified.

- Selected flow: Rental of facsimile machine without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subrent`
- Sources: ghg-product-2011

###### subrent_pager Rental of radio pager without operator (`subrent_pager`)

Mandatory quantity derivation: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on purchased subrental of the specified configuration and fulfilled slice; supplier responsibility is contractually verified.

- Selected flow: Rental of radio pager without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subrent`
- Sources: ghg-product-2011

###### subrent_feature Rental of cellular feature phone without operator (`subrent_feature`)

Mandatory quantity derivation: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on purchased subrental of the specified configuration and fulfilled slice; supplier responsibility is contractually verified.

- Selected flow: Rental of cellular feature phone without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subrent`
- Sources: ghg-product-2011

###### subrent_smartphone Rental of smartphone without operator (`subrent_smartphone`)

Mandatory quantity derivation: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on purchased subrental of the specified configuration and fulfilled slice; supplier responsibility is contractually verified.

- Selected flow: Rental of smartphone without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Collect purchased compatible fulfilled rental hours h_s, not invoice money; convert to native one-hour service items h_s/(1 h/Item(s)), attribute only unallocated shared quantities once, then B/Q and one compatible supplier expansion. No owned manufacture card for the same duty slice; reconcile any supplier-excluded logistics, use or end-of-life.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subrent`
- Sources: ghg-product-2011

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Availability, configuration and equipment use (`operation`)

#### Inputs

##### Product flows

###### use_electricity Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`use_electricity`)

Mandatory quantity derivation: Meter kWh by actual on/standby/off modes, convert 3.6 MJ/kWh; isolate supplier-contained and independently user-owned activity. Disjoint attribution yields native B MJ, B/Q then one electricity-supply expansion; no default charging or traffic factor.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on actual equipment power/charging, transmitter cooling or configuration/testing electricity assigned to the duty. Include user-operated use where caused by the declared rental function; disclose operator/customer responsibility.

The JRC source supports only historical smartphone component/use/system-boundary distinctions when this card concerns smartphones; it does not verify actual NMC chemistry, current quantities, other equipment strata or actual treatment acceptance.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Meter kWh by actual on/standby/off modes, convert 3.6 MJ/kWh; isolate supplier-contained and independently user-owned activity. Disjoint attribution yields native B MJ, B/Q then one electricity-supply expansion; no default charging or traffic factor.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: jrc-smartphone-2020; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_use_electricity)
  - Upper: max(H_use_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for use_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### network_data Managed IP data-transfer service (`network_data`)

Mandatory quantity derivation: Actual transferred bytes/10^9 gives GB, GiB uses 2^30 bytes; record service direction and interval. Attribute complete native supplier quantities once to B, B/Q and expand only a GB-compatible supplier vector excluding already-owned router and power scope. A traffic-only dataset cannot represent positive reserved zero-traffic capacity; add a specific compatible reserved-capacity card or explicit gap.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on network/data service included in or necessarily assigned to the declared duty; independent customer communications outside the supplied function are separately disclosed. Supplier must define reserved and traffic scope.

The JRC source supports only historical smartphone component/use/system-boundary distinctions when this card concerns smartphones; it does not verify actual NMC chemistry, current quantities, other equipment strata or actual treatment acceptance.

- Selected flow: Managed IP data-transfer service
- Flow property / unit: Actual compatible property; support UUIDs unresolved / GB
- Amount rule: Actual transferred bytes/10^9 gives GB, GiB uses 2^30 bytes; record service direction and interval. Attribute complete native supplier quantities once to B, B/Q and expand only a GB-compatible supplier vector excluding already-owned router and power scope. A traffic-only dataset cannot represent positive reserved zero-traffic capacity; add a specific compatible reserved-capacity card or explicit gap.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: jrc-smartphone-2020; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_data)
  - Upper: max(H_network_data)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for network_data
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### service_output One-hour fulfilled telecommunications-equipment rental duty without operator (`service_output`)

Mandatory quantity derivation: Q=H/(1 h/Item(s)); normalized reference output=1 Item(s). This output is excluded from supplier-vector summation.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Reference output for one compatible stratum and contractual duty configuration.

- Selected flow: One-hour fulfilled telecommunications-equipment rental duty without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: un-cpc3-2025; ghg-product-2011

##### Waste flows

##### Elementary flows

### Process: Delivery, return and collection logistics (`logistics`)

#### Inputs

##### Product flows

###### loaded_freight Road freight transport by diesel delivery van (`loaded_freight`)

Mandatory quantity derivation: Each leg payload kg/1000 times loaded km gives t km. Apply purpose/load attribution once only if not already target-specific, giving B; B/Q then expand compatible t km supplier once.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on actually loaded equipment delivery/return; specify vehicle/load/distance and supplier empty-return inclusion.

- Selected flow: Road freight transport by diesel delivery van
- Flow property / unit: Actual compatible property; support UUIDs unresolved / t km
- Amount rule: Each leg payload kg/1000 times loaded km gives t km. Apply purpose/load attribution once only if not already target-specific, giving B; B/Q then expand compatible t km supplier once.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_loaded_freight)
  - Upper: max(H_loaded_freight)
  - Unit: t km
  - Basis: Per reference flow, independently screened by qa_matched_records for loaded_freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### empty_van Empty running of diesel delivery van (`empty_van`)

Mandatory quantity derivation: Measured empty vehicle km, attributed once by disjoint trip purpose if shared, gives B vehicle km; B/Q and one vehicle-km-compatible expansion. Never add km to t km or add supplier-contained empty running.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on actual positive empty/repositioning travel excluded from freight supplier; it cannot disappear because payload is zero.

- Selected flow: Empty running of diesel delivery van
- Flow property / unit: Actual compatible property; support UUIDs unresolved / vehicle km
- Amount rule: Measured empty vehicle km, attributed once by disjoint trip purpose if shared, gives B vehicle km; B/Q and one vehicle-km-compatible expansion. Never add km to t km or add supplier-contained empty running.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_empty_van)
  - Upper: max(H_empty_van)
  - Unit: vehicle km
  - Basis: Per reference flow, independently screened by qa_matched_records for empty_van
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### participant_travel Passenger transport by electric urban rail (`participant_travel`)

Mandatory quantity derivation: Actual passenger km times evidenced incremental rental purpose fraction once gives B; B/Q then compatible passenger-km expansion. Do not apply vehicle occupancy again to supplier passenger km; optional independent trips are disclosed separately.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on evidenced necessary incremental participant collection/return travel using this mode; other actual modes require specific cards.

- Selected flow: Passenger transport by electric urban rail
- Flow property / unit: Actual compatible property; support UUIDs unresolved / passenger km
- Amount rule: Actual passenger km times evidenced incremental rental purpose fraction once gives B; B/Q then compatible passenger-km expansion. Do not apply vehicle occupancy again to supplier passenger km; optional independent trips are disclosed separately.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: ghg-product-2011

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Maintenance, refurbishment and consumables (`repair`)

#### Inputs

##### Product flows

###### repair_nmc_pack Lithium nickel manganese cobalt oxide smartphone battery pack (`repair_nmc_pack`)

Mandatory quantity derivation: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Only actual verified NMC pack including declared cells, casing and protection circuit; other lithium chemistries require separate supply/waste/treatment cards and evidence gaps.

The JRC source supports only historical smartphone component/use/system-boundary distinctions when this card concerns smartphones; it does not verify actual NMC chemistry, current quantities, other equipment strata or actual treatment acceptance.

- Selected flow: Lithium nickel manganese cobalt oxide smartphone battery pack
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair`
- Sources: jrc-smartphone-2020; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_nmc_pack)
  - Upper: max(H_repair_nmc_pack)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_nmc_pack
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### repair_lead_battery Valve-regulated lead-acid telecommunications backup battery (`repair_lead_battery`)

Mandatory quantity derivation: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Only actual stationary lead-acid backup configuration; casing/electrolyte/cells and original-asset inclusion reconciled.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Valve-regulated lead-acid telecommunications backup battery
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_lead_battery)
  - Upper: max(H_repair_lead_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_lead_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### repair_display LCD smartphone display module (`repair_display`)

Mandatory quantity derivation: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Only actual LCD display replacement; OLED/other modules remain separate specific cards or gaps.

The JRC source supports only historical smartphone component/use/system-boundary distinctions when this card concerns smartphones; it does not verify actual NMC chemistry, current quantities, other equipment strata or actual treatment acceptance.

- Selected flow: LCD smartphone display module
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair`
- Sources: jrc-smartphone-2020; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_display)
  - Upper: max(H_repair_display)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_display
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### repair_power_supply Telecommunications AC-DC power-supply unit (`repair_power_supply`)

Mandatory quantity derivation: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual replacement power-supply unit with input/output ratings and efficiency recorded.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Telecommunications AC-DC power-supply unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_power_supply)
  - Upper: max(H_repair_power_supply)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_power_supply
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### repair_toner Black electrophotographic toner (`repair_toner`)

Mandatory quantity derivation: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual electrophotographic fax consumable; specify formulation/cartridge scope; other print technologies require their own cards.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Black electrophotographic toner
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_toner)
  - Upper: max(H_repair_toner)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_toner
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### repair_thermal_paper Thermal facsimile paper (`repair_thermal_paper`)

Mandatory quantity derivation: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual thermal-paper fax technology; thermal chemistry and coatings specified; not interchangeable with toner printing.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Thermal facsimile paper
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_thermal_paper)
  - Upper: max(H_repair_thermal_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_thermal_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### repair_cotton_wipe Single-use cotton cleaning wipe (`repair_cotton_wipe`)

Mandatory quantity derivation: cp_repair separately collects actual dry-substrate kg and parent/child prior-posting state; native supply includes only unposted consumption and irreversible loss, with no extra credit for unused return. Direct target quantities bypass another share; shared quantities are attributed once to B, then B/Q and one compatible dry-cotton-substrate supplier expansion. Ethanol solution is posted separately; dry substrate mass is not total wet waste.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on the actual cotton-substrate cleaning configuration; declare dry cotton, binder/coating and supply-packaging scope. Other actual polyester, polypropylene, cellulose substrates or reusable cloth remain in category and require separate specific supply/waste/treatment cards and identity gaps, not a default cotton substitution. If a supplier includes the substrate, retain its boundary record without duplicate supply.

- Selected flow: Single-use cotton cleaning wipe
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: cp_repair separately collects actual dry-substrate kg and parent/child prior-posting state; native supply includes only unposted consumption and irreversible loss, with no extra credit for unused return. Direct target quantities bypass another share; shared quantities are attributed once to B, then B/Q and one compatible dry-cotton-substrate supplier expansion. Ethanol solution is posted separately; dry substrate mass is not total wet waste.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_cotton_wipe)
  - Upper: max(H_repair_cotton_wipe)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_cotton_wipe
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### repair_ethanol Ethanol cleaning solution (`repair_ethanol`)

Mandatory quantity derivation: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual equipment cleaning formulation with ethanol mass fraction, water and additives specified; absent use requires records.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Ethanol cleaning solution
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Lot balance records opening/receipt/issue/unused return/closing and prior-posting state. Previously unposted consumed children plus irreversible unused loss/discard supply, excluding already-posted transfers, yields native quantity; direct target quantities bypass shares, shared quantities yield B once. B/Q then compatible supplier expansion once; residual unposted stock carries its state forward.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_ethanol)
  - Upper: max(H_repair_ethanol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_ethanol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### repair_cardboard Corrugated cardboard box (`repair_cardboard`)

Mandatory quantity derivation: Use cp_reusable_packaging: original native dry mass M0 kg times jointly frozen remaining manufacturing-burden fraction r_box and target compatible packaging-duty driver d_box/C_box gives B kg. C_box is evidenced remaining packaging-service capacity, including all beneficiaries and failed/idle reserve; it is not equipment-rental Q. At phase opening set r_box=(M0-minus-all-prior-allocations)/M0; the remaining current-phase burden is M0*r_box minus ALL current-phase allocations. Do not subtract prior allocations again from this already-residual phase opening; carry the residual into future use. Each reuse is not new material purchase; final physical dispatch mass does not trigger full-box manufacture again. Already target-specific quantities bypass another share; B/Q once, then one compatible original box/lot supplier expansion using R_box. The cp_repair consumption-lot rule does not apply to this card.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual specific corrugated cardboard box used as returnable packaging; acquisition, replacement, reuse and final discard have distinct event IDs. Grade, coatings and original dry mass M0 per box or homogeneous lot are measured. Single use is a special case only with evidenced C_box=1; no universal reuse lifetime is assumed.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Corrugated cardboard box
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Use cp_reusable_packaging: original native dry mass M0 kg times jointly frozen remaining manufacturing-burden fraction r_box and target compatible packaging-duty driver d_box/C_box gives B kg. C_box is evidenced remaining packaging-service capacity, including all beneficiaries and failed/idle reserve; it is not equipment-rental Q. At phase opening set r_box=(M0-minus-all-prior-allocations)/M0; the remaining current-phase burden is M0*r_box minus ALL current-phase allocations. Do not subtract prior allocations again from this already-residual phase opening; carry the residual into future use. Each reuse is not new material purchase; final physical dispatch mass does not trigger full-box manufacture again. Already target-specific quantities bypass another share; B/Q once, then one compatible original box/lot supplier expansion using R_box. The cp_repair consumption-lot rule does not apply to this card.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reusable_packaging`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_cardboard)
  - Upper: max(H_repair_cardboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_cardboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### ethanol_air Ethanol emitted to air (`ethanol_air`)

Mandatory quantity derivation: Measured/validated mass balance of ethanol species after water/additive separation and non-emitted wipe/liquid dispatch reconciliation gives direct attributable B kg. B/Q is direct elementary inventory without a supplier expansion; cp_repair is the sole release owner.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Conditional on independently evidenced actual cleaning evaporation; unexplained liquid balance residual is not assumed to be air.

- Selected flow: Ethanol emitted to air
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Measured/validated mass balance of ethanol species after water/additive separation and non-emitted wipe/liquid dispatch reconciliation gives direct attributable B kg. B/Q is direct elementary inventory without a supplier expansion; cp_repair is the sole release owner.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol_air)
  - Upper: max(H_ethanol_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Rental support and shared facilities (`support`)

#### Inputs

##### Product flows

###### support_electricity Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`support_electricity`)

Mandatory quantity derivation: Meter kWh to MJ by 3.6, exclude operation/supplier-contained electricity; complete shared driver population includes failed orders, nonrental functions and idle capacity. One attribution gives B, then B/Q and one electricity expansion.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual rental administration, warehouse and testing support power outside other supplier boundaries.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Meter kWh to MJ by 3.6, exclude operation/supplier-contained electricity; complete shared driver population includes failed orders, nonrental functions and idle capacity. One attribution gives B, then B/Q and one electricity expansion.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### warehouse Rental warehouse building (`warehouse`)

Mandatory quantity derivation: Original constructed floor area A0 times frozen residual fraction r times target area-time/capacity area-time gives B m2; supplier reference uses ORIGINAL A0 and matching whole-building scope. B/Q then one compatible building expansion; separate utility excluded from capital supplier only.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual occupied capital building including disclosed structure/services/construction and end-of-life; no universal floor-area lifetime.

- Selected flow: Rental warehouse building
- Flow property / unit: Actual compatible property; support UUIDs unresolved / m2
- Amount rule: Original constructed floor area A0 times frozen residual fraction r times target area-time/capacity area-time gives B m2; supplier reference uses ORIGINAL A0 and matching whole-building scope. B/Q then one compatible building expansion; separate utility excluded from capital supplier only.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: ghg-product-2011

###### cloud Managed virtual server-hour service (`cloud`)

Mandatory quantity derivation: Collect actual provisioned hours using seconds/(3600 s/h); reconcile busy/idle/reserved intervals and supplier power/assets. Only unallocated shared native hours receive one complete driver share; B/Q then one matching hour supplier expansion. Discounted pricing is not evidence of reservation.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual rental booking/configuration/data-erasure IT support; CPU/RAM/storage/location/reserved availability declared.

- Selected flow: Managed virtual server-hour service
- Flow property / unit: Actual compatible property; support UUIDs unresolved / h
- Amount rule: Collect actual provisioned hours using seconds/(3600 s/h); reconcile busy/idle/reserved intervals and supplier power/assets. Only unallocated shared native hours receive one complete driver share; B/Q then one matching hour supplier expansion. Discounted pricing is not evidence of reservation.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud)
  - Upper: max(H_cloud)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Retirement, waste custody and treatment (`endoflife`)

#### Inputs

##### Product flows

###### depollution_electricity Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`depollution_electricity`)

Mandatory quantity derivation: cp_endoflife records removal-job ID and before/after meter kWh, converts by3.6 to MJ; only unallocated shared quantities receive one attribution to B. B/Q then one matching energy-reference supplier expansion; exclude removal/sorting power already included by any supplier.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual generator-side electricity for battery removal BEFORE the equipment/component custody cut, separate from operating/testing and downstream mechanical-sorting supplier electricity. Manual work with no electricity requires records; actual dismantling tools, consumables and other conditioning burdens require specific added cards or explicit gaps, not assumed zero.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: cp_endoflife records removal-job ID and before/after meter kWh, converts by3.6 to MJ; only unallocated shared quantities receive one attribution to B. B/Q then one matching energy-reference supplier expansion; exclude removal/sorting power already included by any supplier.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_depollution_electricity)
  - Upper: max(H_depollution_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for depollution_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### treatment_device Mechanical sorting service for battery-removed telecommunications WEEE (`treatment_device`)

Mandatory quantity derivation: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actually contracted mechanical sorting line accepting the measured battery-removed device/board mix and specified moisture AFTER foreground battery removal. This supplier reference excludes battery removal and the removed battery mass; do not add a second depollution burden. It owns sorting energy, emissions and downstream board/metal/polymer routes. Actual other removed components, direct releases and uncovered residues need specific cards or explicit gaps; whole devices before removal cannot use this feed reference.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Mechanical sorting service for battery-removed telecommunications WEEE
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_device)
  - Upper: max(H_treatment_device)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_device
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### treatment_nmc Hydrometallurgical treatment service for NMC battery packs (`treatment_nmc`)

Mandatory quantity derivation: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual licensed accepted NMC chemistry/pack scope, discharge/dismantling, electrolyte/black-mass cut and wet-feed basis; supplier covers wastewater, leach residues and air or separately identifies actual uncovered routes.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Hydrometallurgical treatment service for NMC battery packs
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_nmc)
  - Upper: max(H_treatment_nmc)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_nmc
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### treatment_lead Secondary-lead smelting service for lead-acid batteries (`treatment_lead`)

Mandatory quantity derivation: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual accepted lead-acid feed with acid neutralization, lead capture, slag/dust and casing ownership; no assumed lead recovery efficiency or recycling credit.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Secondary-lead smelting service for lead-acid batteries
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_lead)
  - Upper: max(H_treatment_lead)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_lead
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### treatment_paper Hydropulping recycling service for thermal paper (`treatment_paper`)

Mandatory quantity derivation: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Only if actual facility accepts specified coating chemistry and moisture; evidence identifies reject sludge and wastewater ownership. Otherwise actual alternative specific route or gap is required.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Hydropulping recycling service for thermal paper
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_paper)
  - Upper: max(H_treatment_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### treatment_wipe Hazardous-waste incineration service for ethanol-contaminated cotton wipes (`treatment_wipe`)

Mandatory quantity derivation: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual accepted wet wipe/solvent concentration and calorific basis; verified incinerator plus flue-gas control and ash/disposal boundary, no automatic energy credit.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Hazardous-waste incineration service for ethanol-contaminated cotton wipes
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_wipe)
  - Upper: max(H_treatment_wipe)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_wipe
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### treatment_plastic Hazardous-waste incineration service for brominated ABS residue (`treatment_plastic`)

Mandatory quantity derivation: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual accepted bromine/additive content, moisture and thermal process with acid-gas control; residues/scrubber water/ash fate owned once. Mechanical recycling is not assumed feasible.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Hazardous-waste incineration service for brominated ABS residue
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Native actual treated feed T kg from treatment acceptance/completion evidence is distinct from dispatch D. Disjoint attributable B T plus separately tagged future obligation share is normalized B/Q and expanded once with matching kg/feed supplier reference. Pending treatment is a gap or tagged scenario; actual result replaces that scenario or posts a versioned delta, never adds it again.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_plastic)
  - Upper: max(H_treatment_plastic)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_plastic
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### waste_device Waste battery-removed telecommunications equipment (`waste_device`)

Mandatory quantity derivation: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual specific equipment stratum, board/metal/polymer composition and removed battery cut documented; no mixed undocumented stream.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Waste battery-removed telecommunications equipment
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_device)
  - Upper: max(H_waste_device)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_device
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### waste_nmc Waste NMC smartphone battery pack (`waste_nmc`)

Mandatory quantity derivation: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Same actual NMC pack scope as supply; intact/damaged state and electrolyte/fire precautions identified.

The JRC source supports only historical smartphone component/use/system-boundary distinctions when this card concerns smartphones; it does not verify actual NMC chemistry, current quantities, other equipment strata or actual treatment acceptance.

- Selected flow: Waste NMC smartphone battery pack
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: jrc-smartphone-2020; ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_nmc)
  - Upper: max(H_waste_nmc)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_nmc
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### waste_lead Waste lead-acid telecommunications battery (`waste_lead`)

Mandatory quantity derivation: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Same actual lead-acid cells/electrolyte/casing scope; no co-mingled lithium batteries.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Waste lead-acid telecommunications battery
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_lead)
  - Upper: max(H_waste_lead)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_lead
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### waste_paper Waste thermal facsimile paper (`waste_paper`)

Mandatory quantity derivation: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual thermal chemistry/coatings disclosed; route acceptance independently verified.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Waste thermal facsimile paper
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_paper)
  - Upper: max(H_waste_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### waste_wipe Ethanol-contaminated cotton cleaning wipe (`waste_wipe`)

Mandatory quantity derivation: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual wipe plus retained liquid mass, ethanol composition and sampling cut recorded separately from air.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Ethanol-contaminated cotton cleaning wipe
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_wipe)
  - Upper: max(H_waste_wipe)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_wipe
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### waste_plastic Brominated flame-retardant ABS residue (`waste_plastic`)

Mandatory quantity derivation: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.

Original collection and normalization context: per 1 Item(s) reference service; native B/Q once, expansion or ledger role as this card


Actual identified BFR-ABS sorted residue not already inside WEEE supplier treatment; bromine/additives characterized.

This is an authored conditional candidate. The GHG citation supports general lifecycle/boundary/attribution principles only, not this specific chemistry, technology or facility acceptance. Actual supplier/operator feed, technology and residue-scope evidence remains to be collected.

- Selected flow: Brominated flame-retardant ABS residue
- Flow property / unit: Actual compatible property; support UUIDs unresolved / kg
- Amount rule: Primary measured custody dispatch D kg is the waste ledger, not a treatment service or elementary emission. Reconcile generation G + opening stored - closing stored - reuse/other evidenced exits = D, with timestamps; do not adjust measured D again. Attribute future/lifetime obligations before matching Q; reported D/Q never expands a supplier.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_endoflife`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_plastic)
  - Upper: max(H_waste_plastic)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_plastic
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | native exchanges | Use process subdivision and direct metering first. Already attributable native quantities bypass another share. A zero shared pool bypasses division; a positive pool requires finite nonnegative complete drivers and positive denominator including all other services, failed work and idle capacity. Drivers cannot exceed evidenced capacity. Rental revenue is not a universal physical driver. | ghg-product-2011 |
| a_capital | owned equipment and building | Freeze original native quantity N0, phase opening residual fraction r and total remaining capacity C together. Phase beneficiary shares d_i/C are finite nonnegative and sum with failed/idle reserve to at most 1. B_i=N0*r*d_i/C; retire the residual N0*r minus ALL current-phase allocations, not only earlier phases. Revise life by versioned restatement or conserved new remaining phase: subtract all prior postings from original only once and refreeze residual and capacity together. No default mass/life; native original reference cannot be replaced by supplier environmental vector or target leased size. | ghg-product-2011 |
| a_recovery | return reuse and treatment | Return/repair does not create a second original manufacture posting. Separate physical reuse transfer, waste dispatch, actual treatment and recovered saleable products. Any co-product allocation requires stated compatible function and method; recycling labels or scrap income confer no automatic negative burden. Scenarios and actual treatment cannot coexist as additive fates. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assets | assets | process-owned specific rows | equipment provenance and phase ledger | serial ID, stratum, N0, original supplier R/scope, prior postings, r, capacity intervals/ports, all beneficiary drivers, retirement, life revision | Inspect actual configuration and supplier provenance; reconcile serial-register opening/acquisition/transfer/retirement; independently establish remaining physical capacity and phase history Mandatory derivation and reconciliation before delivery: Native N0*r*d/C, with phase conservation and whole-history reconciliation separate Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); capacity h or compatible port h | per event; period reconciliation | W and separate lifetime/obligation versions | actual supplier, device and site | per reference flow | asset record, supplier cut, life/capacity evidence, all phase postings |
| cp_subrent | subrent | process-owned specific rows | purchased rental contract and fulfilment ledger | supplier, configuration, duty slice, purchased h, included assets/use/freight/repair/treatment, positive R and unit | Match supplier acceptance, actual usable intervals and contractual promises; reconcile cancelled/failed and duplicates against owned duty ledger Mandatory derivation and reconciliation before delivery: Purchased h/(1 h/Item(s)); disjoint native attribution B, not owned capital allocation Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | h; Item(s) of 1 h service | per event; period reconciliation | W and separate lifetime/obligation versions | actual supplier, device and site | per reference flow | actual supplier contract, interval proof, included-scope matrix and R |
| cp_operation | operation | process-owned specific rows | duty fulfilment, energy and network log | promise ID, asset ID, start/end/timezone, capacity, usable/failed state, substitution intervals, meter kWh, modes, bytes, reserved capacity, supplier cut | Union same-duty replacement intervals after clipping, check physical conflicts and shared port limits; read calibrated meters and network counters by exact interval Mandatory derivation and reconciliation before delivery: H=union seconds/(3600 s/h); Q=H/(1 h/Item(s)); unit conversion then disjoint B for resources; native and supplier-expanded quantities remain distinct Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | s; h; Item(s); kWh; MJ; bytes; GB | per event; period reconciliation | W and separate lifetime/obligation versions | actual supplier, device and site | per reference flow | contract, test/fault log, serial/port schedule, meter calibration, counter and provider basis |
| cp_logistics | logistics | process-owned specific rows | leg and incremental travel records | trip/leg ID, loaded kg, loaded km, empty vehicle km, mode, passenger km, purpose, supplier empty coverage, attribution state | Reconcile dispatch/return weights with route odometers; obtain actual empty running and only necessary incremental participant trips Mandatory derivation and reconciliation before delivery: Loaded kg/1000*loaded km; empty km and passenger km remain separate B; no second load/purpose share Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; t km; vehicle km; passenger km | per event; period reconciliation | W and separate lifetime/obligation versions | actual supplier, device and site | per reference flow | weighbridge/courier leg record, odometer, passenger ticket, empty-return supplier boundary |
| cp_repair | repair | process-owned specific rows; excludes repair_cardboard reusable branch | component lot, cleaning and release record | equipment/component IDs, chemistry, scope, raw units, opening, receipt, issue, unused return, consumed, loss/discard, closing, prior-posted state, ethanol fraction, independently measured air and wipe/liquid exits; dry cotton-substrate kg, solution kg, ethanol/water/additive masses, wet-wipe retained liquid kg, pre/post-custody cut, unique release-event ID | Track parent/child lots and actual installed consumption; distinguish prior posted transfers and new supply. Independently measure releases and retained non-emitted material at one custody cut; separately weigh dry substrate and wet custody stream, sample composition and independently measure pre-custody air release. Post-custody releases belong only to treatment supplier Mandatory derivation and reconciliation before delivery: Conserve each lot and posting state; consumed plus unposted irreversible losses yields supply B; direct ethanol-air B is not supplier expanded; waste exits link endoflife without duplicate release; wet wipe=dry cotton substrate+retained non-emitted liquid; ethanol-air is independently measured. Upstream solution and substrate post once each; air or dispatched liquid is not another input/second release. Reusable boxes use only cp_reusable_packaging Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s); species kg | per event; period reconciliation | W and separate lifetime/obligation versions | actual supplier, device and site | per reference flow | repair invoice/BOM, scales, chemistry sheet, stock/reuse history, air method and custody measurement; dry/wet weighing, species/custody sampling and treatment boundary proof |
| cp_support | support | process-owned specific rows | shared facility and service record | meter kWh, building A0, r, phase remaining area-time C, all beneficiary area-time d, IT seconds/configuration, own/supplier cut and attribution state | Meter support separately; inspect original building supplier scope; collect provisioned server intervals and complete shared beneficiaries including failed work and idle capacity Mandatory derivation and reconciliation before delivery: Convert then share once B; building uses A0*r*d/C; server seconds/(3600 s/h); exclude provider-contained power/assets Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | MJ; m2; m2 h; s; h | per event; period reconciliation | W and separate lifetime/obligation versions | actual supplier, device and site | per reference flow | calibration, building/capacity evidence, phase postings, provision logs and supplier boundary |
| cp_endoflife | endoflife | process-owned specific rows | waste custody, actual treatment and obligation register | stream ID, specific chemistry/stratum, G, opening/closing stored, dispatch D, treatment T, timestamp, moisture, depollution cut, plant technology, residue ownership, scenario version, lifetime beneficiaries/capacity; whole-device kg before removal, removed battery kg/chemistry, other removed components/evidenced loss kg, battery-removed device kg, removal job/meter kWh, common custody cut, proof supplier reference excludes battery removal | Weigh dispatch independently of treatment acceptance; read actual treatment/custody records and facility scope; map uncovered actual residues to new specific cards/gaps; assess future obligations with evidence; at one battery-removal job cut weigh whole device, removed battery and remaining equipment separately; reconcile removal power and downstream supplier scope Mandatory derivation and reconciliation before delivery: Separate D ledger and actual T supplier B, reconcile storage rather than modify D twice; allocate native lifetime obligations across responsible users before Q; actual replaces scenario; whole mass=battery-removed device+removed battery+other removed components+independently evidenced losses. Only battery-removed feed enters treatment_device; removed batteries enter matching separate cards. Removal posts once; sorting supplier does not remove batteries again. Releases after wet-cotton-wipe custody acceptance belong to its incineration supplier; for depollution_electricity, validate start/end meter readings and any reset/rollover, then native E_MJ=(meter_end_kWh-minus-meter_start_kWh)*3.6 MJ/kWh. Exclude electricity already contained by removal/sorting suppliers before attribution. Apply c_native once to this native energy using its complete evidenced driver ledger; directly attributable meter quantities bypass another share. B_MJ/Q is normalized once, followed by one compatible positive-energy-reference supplier expansion; do not re-add supplier-contained removal/sorting electricity Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg wet feed; kg dry/species separately; native obligation units; kWh; MJ | per event; period reconciliation | W and separate lifetime/obligation versions | actual supplier, device and site | per reference flow | custody tickets, actual plant acceptance/completion, feed/technology evidence, residue matrix and obligation version ledger; common-cut weights/speciation and removal/sorting responsibility matrix; removal-job start/end meter readings and timestamps, calibration and reset/rollover reconciliation, attribution-ledger reference and supplier electricity-boundary evidence |
| cp_reusable_packaging | repair | repair_cardboard original manufacturing burden | reusable-box original-mass and cross-period capacity ledger | box/lot ID, grade/coating, original dry M0 kg, original supplier R_box/unit/included scope, opening/acquisition/replacement/dispatch dates, prior manufacturing-burden allocations, r_box, capacity tests/history, remaining C_box, each target/other/failed/idle d_box, current-phase postings, physical closing stock and damage/retirement | Weigh original dry box/lot; define compatible packaging duties by evidenced protection/load/environment requirements; reconcile cross-period service capacity and all beneficiaries with actual custody records and tests/history; keep physical mass and manufacturing-burden-share ledgers separate Mandatory derivation and reconciliation before delivery: Freeze r_box and C_box>0 together; native B=M0*r_box*d_box/C_box; finite nonnegative drivers sum at most C_box; carry M0*r_box minus ALL current-phase allocations into future use. Revise life by restatement or conserved refreeze. B/Q once then one supplier expansion; physical discard is not manufacture again Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg dry box; compatible packaging-duty cycles or other proven capacity unit | acquisition/each packaging duty/reuse/damage/retirement; reconcile each period | W and cross-period original-box lifetime phases | actual box, warehouse and supplier | per reference flow | scale/moisture records, supplier R_box and boundary, complete duty/beneficiary/idle ledger, capacity/quality evidence, prior/current postings and future-residual reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_duty | reference duty | For compatible stratum k, H_k=sum_d duration_seconds(union(actual usable intervals for duty d) intersect W)/(3600 s/h); Q_k=H_k/(1 h/Item(s)). Check physical/capacity conflicts before summation; Q_k>0. | duty ID; asset ID; usable interval; W; capacity | H_k h and Q_k Item(s) | ghg-product-2011 |
| c_native | native attribution | Convert raw x to compatible native N first. Direct target N gives B=N. Shared positive pool N uses B=N*d_target/sum_all d, including failed/idle/other beneficiaries, with finite nonnegative drivers and 0<=d_target<=sum_all d. Zero N bypasses driver division; unknown positive denominator is unresolved. | raw x; conversion; attribution state; all drivers | native attributable B by unit | ghg-product-2011 |
| c_capital | owned capital and obligations | Phase B_i=N0*r*d_i/C. Freeze r and C together, C>0, N0 finite positive, 0<=r<=1, d_i>=0 and sum d_i<=C. Current phase retirement residual=N0*r-sum all current-phase B_i. Life revision uses conserved remaining native fraction with all prior and current postings reconciled exactly once, or versioned restatement. Full-life native obligation O0 uses a separately justified responsibility-capacity ledger across all lifetime beneficiaries, including past, future, failed and idle capacity. Preserve prior obligation postings or restate them with versioned evidence. A new phase freezes remaining native obligation O_remaining=O0-minus-prior-obligation-postings with remaining responsibility capacity C_O together; d_O_i denotes the responsibility driver for beneficiary i; assign O_remaining*d_O_i/C_O before each Q, where all remaining drivers are complete, finite, nonnegative and capped. Do not silently substitute capital capacity C for C_O without evidence. Preserve observed and scenario ledgers. | N0; r; C; all d_i; prior postings; O0; prior obligation postings; C_O; d_O_i; obligation version | native B and conserved residual; native obligation shares | ghg-product-2011 |
| c_expand | typed total inventory | For disjoint purchased-product set P and actual/scenario-owned treatment set T, I=sum_j in P union T [(B_j/Q)/R_j]*I_supplier,j + sum direct e [B_e/Q] + inherited attributable unnormalized expanded I_total/Q + inherited already-normalized compatible I_norm. R_j>0, finite and unit-compatible with B_j/Q. The two inherited sets are disjoint and basis-tagged; unknown basis blocks use. Never reexpand inherited vectors, divide normalized vectors again, include reference output, or expand waste dispatch D. Direct e retains species/compartment. Scenario treatment is replaced/delta-reconciled when actual arrives. | B_j; Q; R_j; I_supplier; direct B_e; inherited basis; treatment version | I per reference service item with completeness/gaps | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

These stage equations are authored accounting rules applying the cited functional/boundary/allocation principles; the sources do not prescribe their numerical coefficients. Synthetic nonunit checks (not observations): one duty runs [0,7200)s on asset A and [5400,10800)s on replacement B, so union H=3 h and Q=3 Item(s), not 3.5; a compatible second independent duty of 1.5 h stays a separate promise (and incompatible stratum stays separate denominator). Capital N0=2 devices, prior posting=0.5 device leaves r=0.75; revised remaining capacity is measured as two independently usable devices times 60 h = C=120 device h, target 2 devices times 15 h = d=30 device h. B=2*0.75*30/120=0.375 device. Another current-phase posting 0.525 leaves retirement residual 1.5-0.375-0.525=0.6 device; original reconciliation 0.5+0.375+0.525+0.6=2. If matching target duty Q=30, B/Q=0.0125 device/Item(s). If separately evidenced remaining responsibility capacity C_O=120 device h and target d_O=30 device h, a remaining native future treatment obligation O_remaining=18 kg after prior obligation postings assigns 4.5 kg before Q. It is not the full-life original obligation and is not all charged to retirement-period users; prior users retain their earlier shares or a versioned restatement.

Further dimensional checks: purchased supplier-fulfilled subrent 7.5 h (including separately evidenced usable backup reservation) creates 7.5 upstream one-hour service items and with downstream Q=3 yields 2.5 supplier service items/Item(s), without an owned-manufacture allocation. Backup does not increase the downstream promised-duty Q. Loaded 240 kg over50 km gives12 t km; separately evidenced20 empty vehicle km excluded by that supplier remain20 vehicle km, not32 t km. Direct target18 kWh converts64.8 MJ; Q=3 gives21.6 MJ/Item(s), supplier R=3.6 MJ gives6 supplier references. Waste opening2 kg + generation9 kg - closing4 kg = dispatch7 kg while only5 kg has actual treatment; remaining2 kg is pending, not a second5 or forced7 treated. New unposted component lot10 kg, consumption6, unused return3, irreversible discard1 posts7 kg supply once; the3 kg unposted return remains stock, not an extra output credit.

Repaired nonunit synthetic checks (not observations or lifetime defaults): original homogeneous returnable corrugated-box dry mass M0=12 kg has an originally evidenced capacity40 compatible packaging duties;10 prior duties have already allocated3 kg. The next phase jointly freezes r_box=0.75 and remaining C_box=30 duties. Target6 current duties allocate12*0.75*6/30=1.8 kg; other9 current duties allocate2.7 kg;15 future duties retain4.5 kg. Original conservation is3+1.8+2.7+4.5=12 kg. With target Q=3, supply B/Q=0.6 kg/Item(s). Reuse or final physical12 kg dispatch does not purchase12 kg manufacturing burden again. Actual damage/life revision retains phase postings and conservatively refreezes or restates with versions, never erases future residual.

At one cotton-cleaning cut, dry cotton substrate0.40 kg plus solution0.60 kg (ethanol0.42, water0.18) has independently measured pre-custody ethanol-air0.30 kg and wet-wipe custody0.70 kg=cotton0.40+retained ethanol0.12+retained water0.18. Input1.00=air0.30+wet waste0.70 kg; other exits are explicitly set to zero in this synthetic case, not category defaults. Solution supply remains0.60 kg and cotton supply0.40 kg once each. Incineration supplier reference accepts actual wet feed0.70 kg; do not post0.30 kg air again, and actual post-custody treatment releases belong to that supplier vector once.

At one battery-removal cut, whole device10.0 kg=removed NMC pack2.0 kg+battery-removed device8.0 kg, with other removals/losses explicitly absent in this synthetic case. The separate battery card accepts2.0 kg; mechanical-sorting supplier reference accepts only8.0 kg and excludes battery removal, never10.0 kg or a second depollution. Generator-side actual removal electricity is separately metered in depollution_electricity; actual other tools, consumables, components, losses or routes require specific added cards/evidence gaps. Where original whole-device supply includes battery manufacture, removal creates no new battery supply.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | each reference and card | One atomic flow, actual function/configuration and chemistry; verified official UUID support chain or exact unresolved field. No count support proves rental identity. | official original objects, configuration/BOM and exact identity gaps |
| dq_complete | all strata and stages | Explain conditional absence with records; reconcile owned/subrent/use/support supplier cuts and all unlisted actual rows. Important-flow ranges remain unresolved until compatible evidence; no borrowed smartphone defaults. | boundary matrix, completeness log and range gaps |
| dq_time | each dataset version | Maintain actual geography/time/technology, calibrated measurements, Q conflict checks, complete driver population and observation/lifetime/scenario separation; uncertainty and pending treatment are explicit. | source dates, calibrated raw records, conserved phase/obligation ledgers and custody |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | reference and Q | Reject missing qualifiers, incompatible merged strata, unmeasured usable intervals, overlapping physical/capacity conflicts, duplicate substitute output and nonfinite/nonpositive Q. Preserve all raw burdens if Q unavailable. | ghg-product-2011 |
| v_stages | native B and I | Check raw conversion, attribution-state flags, complete capped drivers, frozen phase residual/capacity, prior/current posting conservation, B/Q once and compatible positive R. Verify owned/subrent exclusive slices, supplier-contained cuts, inherited vector basis and no expansion of elementary/waste/output ledgers. | ghg-product-2011 |
| v_fate | obligations and treatment | Check lifetime responsibility before Q; dispatch is independently measured and actual treated feed separately evidenced. Match chemistry/technology/residues; no inferred absent route, unexplained-air residual, automatic credit or additive actual/scenario fate. Unknown identities, unsupported measurement algebra and unresolved range/stratum/treatment evidence require review and explicit incomplete scope, not methodology approval. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Qualified rental service input for matching duty stratum and included lifecycle; never universal telecommunications performance equivalence |
| allowed_use | Declared-function attribution with actual supplier and foreground records, units and uncertainty |
| excluded_use | Unqualified cross-stratum comparison, financial-leasing cash accounting, unsupported full-life or all-impact claims, automatic recycling/avoided purchase credit |
| required_metadata | All reference qualifiers; exact product/source/version; native supplier R; phase/obligation and boundary matrix; actual geography/time/technology |
| required_quality_disclosure | Performed/skipped checks, unresolved UUIDs, ranges, functional strata and treatment routes, measurements, scenario substitutions and incomplete scope; GHG sources do not establish all-impact completeness |
| update_trigger | Duty/configuration/capacity change, life revision, chemistry/supplier or electricity/network mix change, treatment evidence or replacement of scenarios |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | United Nations Statistics Division, CPC Version3.0 Explanatory Notes, 30June2025, PDF396–400; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 7312 parent and complete73125 goods boundary/exclusion; neighboring73123/73124/73129/73210 distinctions. Classification only, not inventory quantities. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, PDF29–32,37–40,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit/reference flow, life-cycle boundary/reporting and subdivision/physical allocation principles only. Product-GHG standard, not full multi-impact category quantities; detailed stage/phase/obligation equations here are authored. No source non-attributable capital exclusion or generic lifetime fallback adopted. |
| jrc-smartphone-2020 | official_guidance | Cordella M., Alfieri F., Sanfelix J., Guidance for the Assessment of Material Efficiency: Application to Smartphones,2020, EUR30068EN JRC116106 DOI10.2760/037522, PDF1–2,14–15,18–19,107–115; https://publications.jrc.ec.europa.eu/repository/bitstream/JRC116106/jrc116106_jrc_e4c_task2_smartphones_final_publ_id.pdf | Historical smartphone functional granularity and manufacture/use/repair/EoL/system-aspect distinctions. Its illustrative virtual EU smartphone, GWP simplification, proxy components, source-era technology, ideal recovery, business-support exclusion and numerical lifetimes/masses/energy/traffic/recovery shares are not category rules or actual treatment evidence. Other strata and concrete treatment technology/residue acceptance require independent supplier/foreground evidence. |
