---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-photography-services
status: candidate
content_maturity: authored_methodology
translation_status: canonical
language: en-US
sync_with: pcr.zh-CN.md
---

# Other photography services

## 1. Scope and Applicability

This PCR covers the complete provider-independent category of other photography services, explicitly including microfilming. It is a candidate method for constructing declared foreground service datasets, not a method limited to a single machine, supplier or software. Microfilming produces microform images; document-to-film and COM configurations require actual specified output quality. Residual other-photography functions must establish their own compatible subject/use stratum. Classification is identity evidence only.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-photography-services |
| classification_refs | CPC 3.0:83819 |
| covered_products | Other photography services across providers, brands and physical/digital configurations; explicit microfilming and evidenced residual photographic commissions |
| excluded_products | Photocopying/duplicating85932; separately classified portrait83811, advertising83812, event83813, specialty83814, restoration/retouching83815, standalone processing83820; standalone archive operation84520; medical imaging93196 |
| representative_product | One accepted commission of document microfilming with declared original extent, microform output, acceptance quality and finite delivery/custody obligations; exemplar only |
| production_route | Actual original preparation, photographic capture/COM, technology-specific processing, QC and physical/digital delivery; other residual routes remain eligible with their own evidence and atomic resources |
| market_state | Contracted service accepted with explicit output extent and quality; no universal lifetime or recipe |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide a declared other-photography function; microfilming preserves readable and retrievable microform images of specified source records |
| How much | One accepted commission with declared pages/frames/original extent; cohort Q finite positive accepted commissions within one compatible stratum |
| How well | Contracted medium, completeness, order, readability, fidelity and retrieval/archival QA actually accepted; no assumed common resolution or life |
| How long or cycle | Declared capture-to-acceptance interval plus explicitly bounded custody, delivery, retention and finite follow-up duty period; future scope disclosed |
| reference_flow_link | accepted_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted other-photography commission |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | subject and use; source extent and condition; actual route and configuration; physical and digital deliverables; accepted image quality and retrieval; original ownership and custody; delivery retention and finite duty period; geography and time |

Declare every qualifier and original cohort ID/Q in the data package; count support does not establish service-flow identity. Reference product UUID remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output fixed1; retain original positive Q. All nonreference amounts remain cohort-native before supplier expansion and calc_total; do not mix film m with service count. |
| energy_conversion | capture_electricity; wet_electricity; delivery_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measured kWh *3.6=MJ; power W*h/1000=kWh before conversion. Energy unit group 93a60a57-a3c8-11da-a746-0800200c9a66 supports this conversion only, not supplier identity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt of customer-owned source originals or identified input files and original equipment/stock histories; no prior manufacture is reset |
| starting_condition_role | Declared service foreground starting fact, with upstream attributable resources separately represented |
| product_classification_scope | Other photography including microfilming; external classification supports identity only |
| recursive_input_rule | Use a compatible independently bounded same-category supplier dataset once; identify inclusions and stop unresolved recursion as a gap |
| upstream_dataset_requirement | Verified product identity, physical property and unit, compatible finite positive supplier S, geography and time, process and supplier boundary, manufacture state and original histories |
| disclosure | Declare actual technical routes and every inclusion/exclusion/gap; do not claim full LCA, legal archival compliance or environmental superiority from a partial foreground method |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_scope` | Declare a provider-independent commissioned photographic service, including explicit microfilming of source documents and COM where applicable; other residual photography requires its own evidenced subject/use and compatible quality stratum. Do not restrict the category to the example camera, silver-gelatin route or digital software. Photocopying is excluded; portraits, advertising/event/specialty photography, restoration/retouching and standalone processing/conversion for others follow their distinct categories. Digital scanning alone never replaces microfilming. UN supports identity only. | `un-cpc-2025` |
| `boundary_resources` | Candidate authored boundary includes actual intake/original custody, preparation, capture, processing, QC/rework, physical and digital delivery, attributable facilities and transport, resource manufacture and actual waste obligations. Source originals remain customer-owned custody unless contractually transferred/discarded; filming does not authorize destruction or a reuse credit. Include actual standby/idle/failed work responsibility and supported upstream inputs; uncertain resources remain named gaps. No universal empirical recipe or life factor follows from classification or the general carbon source. | `ghg-product-2011` |
| `boundary_routes` | Inventory cards are conditional exemplars, not an exhaustive recipe or category limit. Actual non-silver film, dry/diazo/vesicular routes, alternative developers/fixers, duplicated generations, scanner/reader equipment, physical transport, site heat/fuels, refrigerants, cleaning materials and their precise wastes/emissions require distinct atomic cards and owned protocols or explicit gaps before a complete result. Do not add a generic mixed-material selector or silently set these to zero. Do not infer fossil CO2 from a fuel name; collect fossil/biogenic carbon origin and species fates separately if combustion is present. | `ghg-product-2011` |
| `boundary_fates` | Record waste generation, onsite custody, transit, operator pending and actual completion separately. Opening waste retains its original generating cohort ID and Q; later actual treatment is allowed without generating it again. Received mass is not completed-input treatment. Actual route inputs replace their matched scenario or post a versioned delta once; pending scope stays visible. This does not authorize a generic durable-lifetime fraction for treatment. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| capture | Intake, original custody and photographic capture | required | All accepted commissions; physical filming or other evidenced residual photography route | foreground service process | original cohort Q; reference output1 Item(s) |
| wet | Photochemical processing | conditional | Actual in-house wet film processing; external processing is a separate purchased input | foreground service process | original cohort Q; reference output1 Item(s) |
| delivery | Quality control, delivery and finite follow-up | required | All commissions; include actual physical and digital resources and finite contract duties | foreground service process | original cohort Q; reference output1 Item(s) |
| treatment | Completed fixer silver recovery procurement | conditional | Actual measured completed-input electrolytic silver recovery of segregated spent ammonium-thiosulfate fixer | foreground service process | original cohort Q; reference output1 Item(s) |

### Process: Intake, original custody and photographic capture (`capture`)

#### Inputs

##### Product flows

###### Alternating current (`capture_electricity`)

Read calibrated submeter, or integrate measured power over disjoint actual intervals; reconcile site meter and custody facility HVAC. Missing heat/fuel/refrigerant routes are explicit gaps.

Mandatory original cohort-native amount, formula and guard instruction for row capture_electricity (retained verbatim): Use measured cohort energy E_MJ via calc_energy and calc_pool, then calc_expand; no pre-division by Q.

Mandatory native accounting linkage for this row: `calc_pool`, `calc_energy`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_capture_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_capture_electricity)
  - Upper: max(H_capture_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for capture_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Document microfilm camera (`camera_asset`)

Reconcile serial-linked original purchase/manufacture and physical transfer without cloning R. Read actual use counters/time logs, prior postings and resource inclusions. Apply all state guards before each branch; no assumed mass/life.

Mandatory original cohort-native amount, formula and guard instruction for row camera_asset (retained verbatim): Record actual guarded native D from calc_asset, then calc_expand once; carried D_V posts directly once, finalized manufacture movements make zero calls. No pre-division by Q.

Mandatory native accounting linkage for this row: `calc_asset`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Document microfilm camera
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_camera_asset`
- Sources: `ghg-product-2011`

###### Document microfilming service (`outsourced_microfilming`)

Read actual supplier accepted work and declared scope, remove included foreground duplicates; unresolved same-category suppliers cannot recurse indefinitely.

Mandatory original cohort-native amount, formula and guard instruction for row outsourced_microfilming (retained verbatim): Record actual compatible cohort-native service activity; subdivide or use calc_pool where shared, then calc_expand once. Exclude resources already included elsewhere, post only this-cohort carried/prior vectors directly once; no pre-division by Q.

Mandatory native accounting linkage for this row: `calc_pool`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Document microfilming service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_outsourced_microfilming`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_outsourced_microfilming)
  - Upper: max(H_outsourced_microfilming)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for outsourced_microfilming
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Unexposed polyester-base silver-gelatin microfilm (`film_stock`)

Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste.

Mandatory original cohort-native amount, formula and guard instruction for row film_stock (retained verbatim): Conditional on the actual named grade/chemistry. Use calc_stock to derive eligible cohort-native useful use plus spoilage plus irreversible unused loss, then calc_expand once; carried vectors post directly and finalized manufacture movements make zero calls. No pre-division by Q.

Mandatory native accounting linkage for this row: `calc_stock`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

Current consumed-portion accounting for this row: execute complete calc_stock through same-ID protocol cp_film_stock; link each actual useful/spoiled/irreversibly lost quantity to its original manufacturing subportion and quantity/signed-vector basis, with separate native/carried/finalized eligibility. Draw only the existing carried vector of that actual consumed subportion and retain M_next/V_next; unused closing or transferred balances cannot be relabelled into premature finalization. M and m use film length m; no assumed conversion to waste kg. Missing trustworthy mapping requires methodology review and no complete branch claim.

- Selected flow: Unexposed polyester-base silver-gelatin microfilm
- Flow property / unit: Length / m
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_film_stock`
- Sources: `ghg-product-2011`; `nara-microfilm-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_film_stock)
  - Upper: max(H_film_stock)
  - Unit: m
  - Basis: Per reference flow, independently screened by qa_matched_records for film_stock
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded polyester-base silver-gelatin microfilm (`film_waste`)

Weigh segregated gross waste, match manifests, dispatch/receipt/completion records and each paired adjustment. Retained customer originals and useful film remain nonwaste custody until actual discard designation. Film length substrate is not gross silver-bearing waste kg.

Mandatory original cohort-native amount, formula and guard instruction for row film_waste (retained verbatim): Measure newly waste-designated gross quantity for the cohort; calc_custody. No supplier expansion of this output.

Mandatory native accounting linkage for this row: `calc_custody`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Discarded polyester-base silver-gelatin microfilm
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow waste-generation display a_display = a_cohort/Q; a_cohort is measured gross waste newly designated by the original generating cohort; opening custody and transfers are not new generation, and this output makes zero supplier calls. a_display must not re-enter native accounting or be divided by Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_film_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_film_waste)
  - Upper: max(H_film_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for film_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Photochemical processing (`wet`)

#### Inputs

##### Product flows

###### Alternating current (`wet_electricity`)

Calibrated dedicated meter or measured load-time model; reconcile against capture and delivery meters, no chemistry-based energy default.

Mandatory original cohort-native amount, formula and guard instruction for row wet_electricity (retained verbatim): Measure processing, washing, drying and dedicated ventilation energy; calc_energy then calc_pool then calc_expand, with no pre-division by Q.

Mandatory native accounting linkage for this row: `calc_pool`, `calc_energy`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_wet_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wet_electricity)
  - Upper: max(H_wet_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for wet_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Roll microfilm wet processor (`processor_asset`)

Reconcile serial-linked original purchase/manufacture and physical transfer without cloning R. Read actual use counters/time logs, prior postings and resource inclusions. Apply all state guards before each branch; no assumed mass/life.

Mandatory original cohort-native amount, formula and guard instruction for row processor_asset (retained verbatim): Record actual guarded native D from calc_asset, then calc_expand once; carried D_V posts directly once, finalized manufacture movements make zero calls. No pre-division by Q.

Mandatory native accounting linkage for this row: `calc_asset`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Roll microfilm wet processor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_processor_asset`
- Sources: `ghg-product-2011`

###### Aqueous hydroquinone photographic developer (`developer`)

Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Water uses a calibrated water meter; measure actual bath composition, make-up, replenishment, residual and recovered transfers. These are optional actual routes, never a recipe; other developer/fixer grades need distinct cards or named gaps.

Mandatory original cohort-native amount, formula and guard instruction for row developer (retained verbatim): Conditional on the actual named grade/chemistry. Use calc_stock to derive eligible cohort-native useful use plus spoilage plus irreversible unused loss, then calc_expand once; carried vectors post directly and finalized manufacture movements make zero calls. No pre-division by Q.

Mandatory native accounting linkage for this row: `calc_stock`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

Current consumed-portion accounting for this row: execute complete calc_stock through same-ID protocol cp_developer; link each actual useful/spoiled/irreversibly lost quantity to its original manufacturing subportion and quantity/signed-vector basis, with separate native/carried/finalized eligibility. Draw only the existing carried vector of that actual consumed subportion and retain M_next/V_next; unused closing or transferred balances cannot be relabelled into premature finalization. M and m use supplied developer gross-solution kg, separate from active-component mass and bath/waste totals. Missing trustworthy mapping requires methodology review and no complete branch claim.

- Selected flow: Aqueous hydroquinone photographic developer
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_developer`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_developer)
  - Upper: max(H_developer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for developer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aqueous ammonium-thiosulfate photographic fixer (`fixer`)

Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Water uses a calibrated water meter; measure actual bath composition, make-up, replenishment, residual and recovered transfers. These are optional actual routes, never a recipe; other developer/fixer grades need distinct cards or named gaps.

Mandatory original cohort-native amount, formula and guard instruction for row fixer (retained verbatim): Conditional on the actual named grade/chemistry. Use calc_stock to derive eligible cohort-native useful use plus spoilage plus irreversible unused loss, then calc_expand once; carried vectors post directly and finalized manufacture movements make zero calls. No pre-division by Q.

Mandatory native accounting linkage for this row: `calc_stock`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

Current consumed-portion accounting for this row: execute complete calc_stock through same-ID protocol cp_fixer; link each actual useful/spoiled/irreversibly lost quantity to its original manufacturing subportion and quantity/signed-vector basis, with separate native/carried/finalized eligibility. Draw only the existing carried vector of that actual consumed subportion and retain M_next/V_next; unused closing or transferred balances cannot be relabelled into premature finalization. M and m use supplied fixer gross-solution kg, separate from active-component mass and bath/waste totals. Missing trustworthy mapping requires methodology review and no complete branch claim.

- Selected flow: Aqueous ammonium-thiosulfate photographic fixer
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fixer`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fixer)
  - Upper: max(H_fixer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fixer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Glacial acetic acid (`stop_acid`)

Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Water uses a calibrated water meter; measure actual bath composition, make-up, replenishment, residual and recovered transfers. These are optional actual routes, never a recipe; other developer/fixer grades need distinct cards or named gaps.

Mandatory original cohort-native amount, formula and guard instruction for row stop_acid (retained verbatim): Conditional on the actual named grade/chemistry. Use calc_stock to derive eligible cohort-native useful use plus spoilage plus irreversible unused loss, then calc_expand once; carried vectors post directly and finalized manufacture movements make zero calls. No pre-division by Q.

Mandatory native accounting linkage for this row: `calc_stock`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

Current consumed-portion accounting for this row: execute complete calc_stock through same-ID protocol cp_stop_acid; link each actual useful/spoiled/irreversibly lost quantity to its original manufacturing subportion and quantity/signed-vector basis, with separate native/carried/finalized eligibility. Draw only the existing carried vector of that actual consumed subportion and retain M_next/V_next; unused closing or transferred balances cannot be relabelled into premature finalization. M and m use the supplied glacial-acetic-acid product kg, not an assumed diluted-bath or component amount. Missing trustworthy mapping requires methodology review and no complete branch claim.

- Selected flow: Glacial acetic acid
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_stop_acid`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_stop_acid)
  - Upper: max(H_stop_acid)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for stop_acid
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable mains water (`wash_water`)

Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Water uses a calibrated water meter; measure actual bath composition, make-up, replenishment, residual and recovered transfers. These are optional actual routes, never a recipe; other developer/fixer grades need distinct cards or named gaps.

Mandatory original cohort-native amount, formula and guard instruction for row wash_water (retained verbatim): Conditional on the actual named grade/chemistry. Use calc_stock to derive eligible cohort-native useful use plus spoilage plus irreversible unused loss, then calc_expand once; carried vectors post directly and finalized manufacture movements make zero calls. No pre-division by Q.

Mandatory native accounting linkage for this row: `calc_stock`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

Current consumed-portion accounting for this row: execute complete calc_stock through same-ID protocol cp_wash_water; link each actual useful/spoiled/irreversibly lost quantity to its original manufacturing subportion and quantity/signed-vector basis, with separate native/carried/finalized eligibility. Draw only the existing carried vector of that actual consumed subportion and retain M_next/V_next; unused closing or transferred balances cannot be relabelled into premature finalization. M and m use actual supplied-water volume m3, with any mass conversion requiring measured compatible evidence. Missing trustworthy mapping requires methodology review and no complete branch claim.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m3
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_wash_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_water)
  - Upper: max(H_wash_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Spent aqueous hydroquinone photographic developer (`developer_waste`)

Weigh segregated gross waste, match manifests, dispatch/receipt/completion records and each paired adjustment. Retained customer originals and useful film remain nonwaste custody until actual discard designation. Film length substrate is not gross silver-bearing waste kg.

Mandatory original cohort-native amount, formula and guard instruction for row developer_waste (retained verbatim): Measure newly waste-designated gross quantity for the cohort; calc_custody. No supplier expansion of this output.

Mandatory native accounting linkage for this row: `calc_custody`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Spent aqueous hydroquinone photographic developer
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow waste-generation display a_display = a_cohort/Q; a_cohort is measured gross waste newly designated by the original generating cohort; opening custody and transfers are not new generation, and this output makes zero supplier calls. a_display must not re-enter native accounting or be divided by Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_developer_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_developer_waste)
  - Upper: max(H_developer_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for developer_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Silver-bearing spent aqueous ammonium-thiosulfate fixer (`fixer_waste`)

Weigh segregated gross waste, match manifests, dispatch/receipt/completion records and each paired adjustment. Retained customer originals and useful film remain nonwaste custody until actual discard designation. Film length substrate is not gross silver-bearing waste kg.

Mandatory original cohort-native amount, formula and guard instruction for row fixer_waste (retained verbatim): Measure newly waste-designated gross quantity for the cohort; calc_custody. No supplier expansion of this output.

Mandatory native accounting linkage for this row: `calc_custody`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Silver-bearing spent aqueous ammonium-thiosulfate fixer
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow waste-generation display a_display = a_cohort/Q; a_cohort is measured gross waste newly designated by the original generating cohort; opening custody and transfers are not new generation, and this output makes zero supplier calls. a_display must not re-enter native accounting or be divided by Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fixer_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fixer_waste)
  - Upper: max(H_fixer_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fixer_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Silver-bearing photographic wash wastewater (`wash_waste`)

Weigh segregated gross waste, match manifests, dispatch/receipt/completion records and each paired adjustment. Retained customer originals and useful film remain nonwaste custody until actual discard designation. Film length substrate is not gross silver-bearing waste kg.

Mandatory original cohort-native amount, formula and guard instruction for row wash_waste (retained verbatim): Measure newly waste-designated gross quantity for the cohort; calc_custody. No supplier expansion of this output.

Mandatory native accounting linkage for this row: `calc_custody`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Silver-bearing photographic wash wastewater
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow waste-generation display a_display = a_cohort/Q; a_cohort is measured gross waste newly designated by the original generating cohort; opening custody and transfers are not new generation, and this output makes zero supplier calls. a_display must not re-enter native accounting or be divided by Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_wash_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_waste)
  - Upper: max(H_wash_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Silver, to fresh water (`silver_water`)

Use representative accredited laboratory assay and calibrated discharge water meter; model only with chemical-specific validated basis and uncertainty. Record no air emission by difference.

Mandatory original cohort-native amount, formula and guard instruction for row silver_water (retained verbatim): Only actual foreground discharge with species/compartment, measured concentration and calibrated flow: calc_species. Do not repeat emissions inside a treatment supplier. Unmeasured fate is a gap, not zero.

Mandatory native accounting linkage for this row: `calc_species`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Silver, to fresh water
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow direct-emission display a_display = a_cohort/Q; a_cohort is actual direct-emission cohort mass determined by this row's mandatory species-and-compartment measurement instructions; supplier calls are zero. a_display must not re-enter native accounting or be divided by Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_silver_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_silver_water)
  - Upper: max(H_silver_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for silver_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Quality control, delivery and finite follow-up (`delivery`)

#### Inputs

##### Product flows

###### Alternating current (`delivery_electricity`)

Read calibrated meter or measured disjoint power-time intervals; separate task examination, reporting and file-transfer loads; reconcile supplier-covered hosting electricity.

Mandatory original cohort-native amount, formula and guard instruction for row delivery_electricity (retained verbatim): Measure quality-control reading, digitization if contracted, actual internal follow-up and delivery/storage intervals; calc_energy then calc_pool then calc_expand without pre-dividing by Q.

Mandatory native accounting linkage for this row: `calc_pool`, `calc_energy`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_electricity)
  - Upper: max(H_delivery_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop workstation (`workstation_asset`)

Reconcile serial-linked original purchase/manufacture and physical transfer without cloning R. Read actual use counters/time logs, prior postings and resource inclusions. Apply all state guards before each branch; no assumed mass/life.

Mandatory original cohort-native amount, formula and guard instruction for row workstation_asset (retained verbatim): Record actual guarded native D from calc_asset, then calc_expand once; carried D_V posts directly once, finalized manufacture movements make zero calls. No pre-division by Q.

Mandatory native accounting linkage for this row: `calc_asset`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_workstation_asset`
- Sources: `ghg-product-2011`

###### Managed digital-file object storage service (`hosting`)

Read actual provider usage logs and service boundary; no new purchase does not mean hardware absent. Identify resources already included elsewhere, finalized with prior-cohort history, genuinely absent, or unresolved, individually.

Mandatory original cohort-native amount, formula and guard instruction for row hosting (retained verbatim): Record actual compatible cohort-native service activity; subdivide or use calc_pool where shared, then calc_expand once. Exclude resources already included elsewhere, post only this-cohort carried/prior vectors directly once; no pre-division by Q.

Mandatory native accounting linkage for this row: `calc_pool`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Managed digital-file object storage service
- Flow property / unit: Service activity / GB*h
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hosting`
- Sources: `ghg-product-2011`

###### Fixed-network data transfer service (`network`)

Read actual provider usage logs and service boundary; no new purchase does not mean hardware absent. Identify resources already included elsewhere, finalized with prior-cohort history, genuinely absent, or unresolved, individually.

Mandatory original cohort-native amount, formula and guard instruction for row network (retained verbatim): Record actual compatible cohort-native service activity; subdivide or use calc_pool where shared, then calc_expand once. Exclude resources already included elsewhere, post only this-cohort carried/prior vectors directly once; no pre-division by Q.

Mandatory native accounting linkage for this row: `calc_pool`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Fixed-network data transfer service
- Flow property / unit: Service activity / GB
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_network`
- Sources: `ghg-product-2011`

###### Polypropylene microfilm reel (`reel`)

Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste.

Mandatory original cohort-native amount, formula and guard instruction for row reel (retained verbatim): Conditional on the actual named grade/chemistry. Use calc_stock to derive eligible cohort-native useful use plus spoilage plus irreversible unused loss, then calc_expand once; carried vectors post directly and finalized manufacture movements make zero calls. No pre-division by Q.

Mandatory native accounting linkage for this row: `calc_stock`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

Current consumed-portion accounting for this row: execute complete calc_stock through same-ID protocol cp_reel; link each actual useful/spoiled/irreversibly lost quantity to its original manufacturing subportion and quantity/signed-vector basis, with separate native/carried/finalized eligibility. Draw only the existing carried vector of that actual consumed subportion and retain M_next/V_next; unused closing or transferred balances cannot be relabelled into premature finalization. M and m use the actual polypropylene reel product kg. Missing trustworthy mapping requires methodology review and no complete branch claim.

- Selected flow: Polypropylene microfilm reel
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_reel)
  - Upper: max(H_reel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for reel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Corrugated cardboard microfilm shipping box (`box`)

Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste.

Mandatory original cohort-native amount, formula and guard instruction for row box (retained verbatim): Conditional on the actual named grade/chemistry. Use calc_stock to derive eligible cohort-native useful use plus spoilage plus irreversible unused loss, then calc_expand once; carried vectors post directly and finalized manufacture movements make zero calls. No pre-division by Q.

Mandatory native accounting linkage for this row: `calc_stock`, `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

Current consumed-portion accounting for this row: execute complete calc_stock through same-ID protocol cp_box; link each actual useful/spoiled/irreversibly lost quantity to its original manufacturing subportion and quantity/signed-vector basis, with separate native/carried/finalized eligibility. Draw only the existing carried vector of that actual consumed subportion and retain M_next/V_next; unused closing or transferred balances cannot be relabelled into premature finalization. M and m use the actual corrugated-cardboard box product kg. Missing trustworthy mapping requires methodology review and no complete branch claim.

- Selected flow: Corrugated cardboard microfilm shipping box
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_box`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_box)
  - Upper: max(H_box)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for box
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted other-photography commission (`accepted_output`)

Match contract, item/frame register, original return/custody receipt and actual image-quality acceptance. Microfilm requires actual microform delivery; scanning alone is not microfilming. Record film generations and source/delivery format.

Mandatory original cohort-native amount, formula and guard instruction for row accepted_output (retained verbatim): 1 Item(s) reference output; original cohort has finite positive Q accepted commissions of the declared stratum; calc_total normalizes the cohort once.

Mandatory native accounting linkage for this row: `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Accepted other-photography commission
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_accepted_output`
- Sources: `un-cpc-2025`; `ghg-product-2011`; `nara-microfilm-2025`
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

### Process: Completed fixer silver recovery procurement (`treatment`)

#### Inputs

##### Product flows

###### Electrolytic silver recovery of spent ammonium-thiosulfate fixer (`fixer_recovery`)

Require completion certificate and measured gross input; declare transport, storage, electrolysis, recovered silver, residual liquid and cathode/sludge boundaries and quantities. Dispatch or receipt records alone do not establish the actual completed-recovery quantity and do not establish that it is zero. Determine actual completion from a completion certificate and measured completed-input quantity; without that evidence, retain completion as unknown/pending rather than treating it as zero. No default yield, avoided-silver credit or downstream treatment.

Mandatory original cohort-native amount, formula and guard instruction for row fixer_recovery (retained verbatim): Eligible q_native is gross segregated fixer input whose electrolytic silver recovery is actually completed, with matched original cohort ID/Q. Apply calc_expand using completed-input S; subsequent residues and effluent routes stay explicit.

Mandatory native accounting linkage for this row: `calc_expand`, `calc_total`. The per-reference display below does not replace this linkage or any of its conditions. The finite measurement check establishes display-denominator consistency only; it does not automatically validate complex formulas, conditions, original data or methodology.

- Selected flow: Electrolytic silver recovery of spent ammonium-thiosulfate fixer
- Flow property / unit: Mass / kg
- Amount rule: Reference-flow display a_display = a_cohort/Q; a_cohort is this row's eligible unexpanded native cohort input quantity before supplier expansion, determined by its mandatory native instructions. a_display is a derived display only and must never re-enter as a native quantity or be divided by Q again; carried and prior-posted vectors do not create a new physical input.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fixer_recovery`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fixer_recovery)
  - Upper: max(H_fixer_recovery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fixer_recovery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_native` | Subdivide first. For each shared native pool p, retain all beneficiary drivers including failed/idle/rework; positive pool requires finite nonnegative drivers and finite positive sum. q_native_A = pool_p * driver_A / sum(driver_all); known zero pool bypasses division after validation, unknown is not zero. Reassign final failure/idle responsibility to actual responsible accepted cohorts or retain an unresolved attribution gap; a zero-output intermediate is not a final sink. These detailed guards are authored candidate policy informed by general allocation architecture. | `ghg-product-2011` |
| `allocate_manufacture` | Each original manufacture stage/portion is mutually exclusive: eligible unexpanded native R, already expanded carried signed V, or finalized prior posting. Validate finite nonnegative N0/R/C/d, 0<=R<=N0, 0<=d<=C, reconciled original histories, and finite signed V before every branch. Valid d=0 preserves all state/history without division even if C=0 and R/V remains. Positive d requires C>0. Native D=R*d/C and R_next=R-D; carried D_V=V*d/C and V_next=V-D_V; both C_next=C-d. Known-zero burden bypasses division but valid positive use decrements capacity. Physical withdrawal/commissioning alone is not full manufacture use. Preserve stock-to-asset parent/serial lineage without cloning R; prospective capacity revisions change C only, preserving N0/history/R/V. Zero remaining capacity plus positive desired draw needs evidenced prospective revision or retirement settlement. Settle retirement residual to evidenced responsible original cohorts, never erase or reuse a settled residual.  This capacity/draw policy applies to camera_asset, processor_asset and workstation_asset only; consumable stock rows use calc_stock physical M and portion-vector rules, never revisable C. | `ghg-product-2011` |
| `allocate_vectors` | Allocate cohort-native D/q first, then expand only eligible unexpanded upstream product/service INPUTS by q_native_j/S_j with finite positive compatible supplier reference S_j and documented inclusions. S_j is not carried V. Direct elementary emissions, waste outputs, reference output and already-posted physical movements make zero supplier calls. Add supplier vectors E_supplier_j*q_native_j/S_j, direct cohort vector, carried draws and this reporting cohort historical vectors once, then divide original finite positive Q once. A per-reference displayed quantity is derived reporting only. No avoided-output credit without separate justified counterfactual method. | `ghg-product-2011` |
| `allocate_event` | Finite internal follow-up is a nonexchange event register, not purchased support sessions or asset lifetime allocation. Bind original commission cohort ID/Q, contract deadline, performing process/resource protocols, actual disjoint intervals, pending scope, forecast version, matched actual increment and unique once-only settlement key. Hardware/hosting/network may be present without new purchase; record each as separately counted, already included elsewhere, fully finalized with original beneficiary history, genuinely absent, or unresolved. Use actual performing electricity and guarded equipment draws; preserve this cohort prior postings once. Replace remaining forecast only with its matching new actual increment, never a cumulative actual while retaining prior actuals. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_capture_electricity | capture | Alternating current | foreground_record | meter ID; start and end kWh; interval; camera and lighting loads; original-custody storage loads; standby and failed work; W and hours if modeled; geography and time; voltage and supplier boundary; overlap deductions; all driver records; original contributing cohort ID and original Q; current reporting cohort ID and current Q; complete measured physical driver values and units for every beneficiary including failed idle and rework; final responsible accepted cohort for each failure/idle/rework segment or explicit attribution gap; evidence if attribution is exclusive; finite positive compatible supplier S and physical property and unit; supplier geography and time and actual process/supply inclusions; unique actual interval ID and posting link | Read calibrated submeter, or integrate measured power over disjoint actual intervals; reconcile site meter and custody facility HVAC. Missing heat/fuel/refrigerant routes are explicit gaps. Mandatory retained native cohort aggregation and settlement instruction: calc_energy then calc_pool then eligible calc_expand; electricity excludes wet and delivery meters This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | MJ | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_camera_asset | capture | Document microfilm camera | foreground_record | serial and model; included components and configuration; original parent stage ID; stock-to-asset quantity mapping; N0; R; signed V and component units; exclusive native/carried/finalized state; original beneficiary cohort ID and Q; prior posting links and quantities/vectors; capacity unit; C; actual d with interval and all beneficiaries; prospective revisions; retirement responsibility; supplier S and inclusions | Reconcile serial-linked original purchase/manufacture and physical transfer without cloning R. Read actual use counters/time logs, prior postings and resource inclusions. Apply all state guards before each branch; no assumed mass/life. Mandatory retained native cohort aggregation and settlement instruction: calc_asset yields native D before expansion or directly posted carried D_V; preserve histories and residual, then calc_total divides original Q once This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | Item(s) | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_outsourced_microfilming | capture | Document microfilming service | foreground_record | supplier identity; accepted batch and exact pages/frames; film and image quality; accepted commission count; process and supplier boundaries; included film chemistry camera electricity delivery; S and inclusions; original cohort ID and Q; exclusions | Read actual supplier accepted work and declared scope, remove included foreground duplicates; unresolved same-category suppliers cannot recurse indefinitely. Mandatory retained native cohort aggregation and settlement instruction: Accepted compatible native service before expansion; reference commission cannot be assumed equal to a supplier batch This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | Item(s) | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_film_stock | capture | Unexposed polyester-base silver-gelatin microfilm | foreground_record | grade and batch; original stage and physical stock IDs; original cohort ID and Q; N0; R or signed V; manufacture state; historical physical useful use; opening; receipts; useful use; process spoilage; irreversible unused loss; closing; transfers and paired IDs; actual loss fate; prior posting links and beneficiary; supplier S and inclusions  carried original source portion ID and unchanged quantity/vector basis; remaining physical M and unit; finite signed ordered V with component identities and units; disjoint actual m_use/m_spoil/m_loss and their manufacture-state subportion links; all beneficiary original cohort IDs/Q and unique draw keys; homogeneous evidence or exact heterogeneous physical-subportion/vector map; M_next/V_next and retained/transferred portion records; paired source/destination debit/credit and parent/segment IDs; finite/zero/unit/history/map review evidence; film length m; no assumed conversion to waste kg | Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Mandatory retained native cohort aggregation and settlement instruction: calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity.  Execute the complete calc_stock current-consumed-subportion eligibility, finite M/m guards, homogeneous componentwise draw or evidenced heterogeneous map, M_next/V_next and paired transfers. Weigh/trace each actual use/loss subportion against its original manufacture vector, retain unused balances and prohibit premature whole-lot finalization. M/m must use film length m; no assumed conversion to waste kg; missing maps, incompatibility or unexplained residuals require methodology review and no complete branch result. | m | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_wet_electricity | wet | Alternating current | foreground_record | meter ID; start and end kWh; W; hours; developer processor; wash pump; dryer; ventilation; disjoint intervals; all beneficiaries and failed batches; supplier S and inclusions; original contributing cohort ID and original Q; current reporting cohort ID and current Q; complete measured physical driver values and units for every beneficiary including failed idle and rework; final responsible accepted cohort for each failure/idle/rework segment or explicit attribution gap; evidence if attribution is exclusive; finite positive compatible supplier S and physical property and unit; supplier geography and time and actual process/supply inclusions; unique actual interval ID and posting link | Calibrated dedicated meter or measured load-time model; reconcile against capture and delivery meters, no chemistry-based energy default. Mandatory retained native cohort aggregation and settlement instruction: Disjoint actual energy attributed before compatible supplier expansion This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | MJ | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_processor_asset | wet | Roll microfilm wet processor | foreground_record | serial and model; included components and configuration; original parent stage ID; stock-to-asset quantity mapping; N0; R; signed V and component units; exclusive native/carried/finalized state; original beneficiary cohort ID and Q; prior posting links and quantities/vectors; capacity unit; C; actual d with interval and all beneficiaries; prospective revisions; retirement responsibility; supplier S and inclusions | Reconcile serial-linked original purchase/manufacture and physical transfer without cloning R. Read actual use counters/time logs, prior postings and resource inclusions. Apply all state guards before each branch; no assumed mass/life. Mandatory retained native cohort aggregation and settlement instruction: calc_asset yields native D before expansion or directly posted carried D_V; preserve histories and residual, then calc_total divides original Q once This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | Item(s) | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_developer | wet | Aqueous hydroquinone photographic developer | foreground_record | grade and batch; original stage and physical stock IDs; original cohort ID and Q; N0; R or signed V; manufacture state; historical physical useful use; opening; receipts; useful use; process spoilage; irreversible unused loss; closing; transfers and paired IDs; actual loss fate; prior posting links and beneficiary; supplier S and inclusions; actual supplied formulation and concentration; gross solution and component basis; calibrated gross mass and density if volume conversion; working-bath opening and closing; fresh and recovered additions separately; measured useful transfer; spoiled and unused lost components; actual residual and destination; raw record uncertainty  carried original source portion ID and unchanged quantity/vector basis; remaining physical M and unit; finite signed ordered V with component identities and units; disjoint actual m_use/m_spoil/m_loss and their manufacture-state subportion links; all beneficiary original cohort IDs/Q and unique draw keys; homogeneous evidence or exact heterogeneous physical-subportion/vector map; M_next/V_next and retained/transferred portion records; paired source/destination debit/credit and parent/segment IDs; finite/zero/unit/history/map review evidence; supplied developer gross-solution kg, separate from active-component mass and bath/waste totals | Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Water uses a calibrated water meter; measure actual bath composition, make-up, replenishment, residual and recovered transfers. These are optional actual routes, never a recipe; other developer/fixer grades need distinct cards or named gaps. Mandatory retained native cohort aggregation and settlement instruction: calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity.  Execute the complete calc_stock current-consumed-subportion eligibility, finite M/m guards, homogeneous componentwise draw or evidenced heterogeneous map, M_next/V_next and paired transfers. Weigh/trace each actual use/loss subportion against its original manufacture vector, retain unused balances and prohibit premature whole-lot finalization. M/m must use supplied developer gross-solution kg, separate from active-component mass and bath/waste totals; missing maps, incompatibility or unexplained residuals require methodology review and no complete branch result. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_fixer | wet | Aqueous ammonium-thiosulfate photographic fixer | foreground_record | grade and batch; original stage and physical stock IDs; original cohort ID and Q; N0; R or signed V; manufacture state; historical physical useful use; opening; receipts; useful use; process spoilage; irreversible unused loss; closing; transfers and paired IDs; actual loss fate; prior posting links and beneficiary; supplier S and inclusions; actual supplied formulation and concentration; gross solution and component basis; calibrated gross mass and density if volume conversion; working-bath opening and closing; fresh and recovered additions separately; measured useful transfer; spoiled and unused lost components; actual residual and destination; raw record uncertainty  carried original source portion ID and unchanged quantity/vector basis; remaining physical M and unit; finite signed ordered V with component identities and units; disjoint actual m_use/m_spoil/m_loss and their manufacture-state subportion links; all beneficiary original cohort IDs/Q and unique draw keys; homogeneous evidence or exact heterogeneous physical-subportion/vector map; M_next/V_next and retained/transferred portion records; paired source/destination debit/credit and parent/segment IDs; finite/zero/unit/history/map review evidence; supplied fixer gross-solution kg, separate from active-component mass and bath/waste totals | Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Water uses a calibrated water meter; measure actual bath composition, make-up, replenishment, residual and recovered transfers. These are optional actual routes, never a recipe; other developer/fixer grades need distinct cards or named gaps. Mandatory retained native cohort aggregation and settlement instruction: calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity.  Execute the complete calc_stock current-consumed-subportion eligibility, finite M/m guards, homogeneous componentwise draw or evidenced heterogeneous map, M_next/V_next and paired transfers. Weigh/trace each actual use/loss subportion against its original manufacture vector, retain unused balances and prohibit premature whole-lot finalization. M/m must use supplied fixer gross-solution kg, separate from active-component mass and bath/waste totals; missing maps, incompatibility or unexplained residuals require methodology review and no complete branch result. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_stop_acid | wet | Glacial acetic acid | foreground_record | grade and batch; original stage and physical stock IDs; original cohort ID and Q; N0; R or signed V; manufacture state; historical physical useful use; opening; receipts; useful use; process spoilage; irreversible unused loss; closing; transfers and paired IDs; actual loss fate; prior posting links and beneficiary; supplier S and inclusions; actual supplied formulation and concentration; gross solution and component basis; calibrated gross mass and density if volume conversion; working-bath opening and closing; fresh and recovered additions separately; measured useful transfer; spoiled and unused lost components; actual residual and destination; raw record uncertainty  carried original source portion ID and unchanged quantity/vector basis; remaining physical M and unit; finite signed ordered V with component identities and units; disjoint actual m_use/m_spoil/m_loss and their manufacture-state subportion links; all beneficiary original cohort IDs/Q and unique draw keys; homogeneous evidence or exact heterogeneous physical-subportion/vector map; M_next/V_next and retained/transferred portion records; paired source/destination debit/credit and parent/segment IDs; finite/zero/unit/history/map review evidence; the supplied glacial-acetic-acid product kg, not an assumed diluted-bath or component amount | Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Water uses a calibrated water meter; measure actual bath composition, make-up, replenishment, residual and recovered transfers. These are optional actual routes, never a recipe; other developer/fixer grades need distinct cards or named gaps. Mandatory retained native cohort aggregation and settlement instruction: calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity.  Execute the complete calc_stock current-consumed-subportion eligibility, finite M/m guards, homogeneous componentwise draw or evidenced heterogeneous map, M_next/V_next and paired transfers. Weigh/trace each actual use/loss subportion against its original manufacture vector, retain unused balances and prohibit premature whole-lot finalization. M/m must use the supplied glacial-acetic-acid product kg, not an assumed diluted-bath or component amount; missing maps, incompatibility or unexplained residuals require methodology review and no complete branch result. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_wash_water | wet | Potable mains water | foreground_record | grade and batch; original stage and physical stock IDs; original cohort ID and Q; N0; R or signed V; manufacture state; historical physical useful use; opening; receipts; useful use; process spoilage; irreversible unused loss; closing; transfers and paired IDs; actual loss fate; prior posting links and beneficiary; supplier S and inclusions; calibrated water meter ID; start and end m3; actual water grade; bath and rinse stages; reuse and discharged volume; supplied-water supplier boundary  carried original source portion ID and unchanged quantity/vector basis; remaining physical M and unit; finite signed ordered V with component identities and units; disjoint actual m_use/m_spoil/m_loss and their manufacture-state subportion links; all beneficiary original cohort IDs/Q and unique draw keys; homogeneous evidence or exact heterogeneous physical-subportion/vector map; M_next/V_next and retained/transferred portion records; paired source/destination debit/credit and parent/segment IDs; finite/zero/unit/history/map review evidence; actual supplied-water volume m3, with any mass conversion requiring measured compatible evidence | Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Water uses a calibrated water meter; measure actual bath composition, make-up, replenishment, residual and recovered transfers. These are optional actual routes, never a recipe; other developer/fixer grades need distinct cards or named gaps. Mandatory retained native cohort aggregation and settlement instruction: calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity.  Execute the complete calc_stock current-consumed-subportion eligibility, finite M/m guards, homogeneous componentwise draw or evidenced heterogeneous map, M_next/V_next and paired transfers. Weigh/trace each actual use/loss subportion against its original manufacture vector, retain unused balances and prohibit premature whole-lot finalization. M/m must use actual supplied-water volume m3, with any mass conversion requiring measured compatible evidence; missing maps, incompatibility or unexplained residuals require methodology review and no complete branch result. | m3 | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_film_waste | capture | Discarded polyester-base silver-gelatin microfilm | waste_custody_record | chemical/physical identity and measured gross mass; original generating cohort ID and Q; opening onsite; opening transit; opening operator pending; new generation; dispatch; receipt; completed input; timestamp; actual route and operator; signed adjustment; source and destination and direction and time; paired parent and segment IDs; exclusive base-versus-adjustment flag; returned/transferred/lost amount and evidenced fate; uncertainty | Weigh segregated gross waste, match manifests, dispatch/receipt/completion records and each paired adjustment. Retained customer originals and useful film remain nonwaste custody until actual discard designation. Film length substrate is not gross silver-bearing waste kg. Mandatory retained native cohort aggregation and settlement instruction: calc_custody preserves original generating cohort ID/Q; waste generation output makes zero supplier calls; completed treatment is a separate input, not dispatch or receipt This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_developer_waste | wet | Spent aqueous hydroquinone photographic developer | waste_custody_record | chemical/physical identity and measured gross mass; original generating cohort ID and Q; opening onsite; opening transit; opening operator pending; new generation; dispatch; receipt; completed input; timestamp; actual route and operator; signed adjustment; source and destination and direction and time; paired parent and segment IDs; exclusive base-versus-adjustment flag; returned/transferred/lost amount and evidenced fate; uncertainty | Weigh segregated gross waste, match manifests, dispatch/receipt/completion records and each paired adjustment. Retained customer originals and useful film remain nonwaste custody until actual discard designation. Film length substrate is not gross silver-bearing waste kg. Mandatory retained native cohort aggregation and settlement instruction: calc_custody preserves original generating cohort ID/Q; waste generation output makes zero supplier calls; completed treatment is a separate input, not dispatch or receipt This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_fixer_waste | wet | Silver-bearing spent aqueous ammonium-thiosulfate fixer | waste_custody_record | chemical/physical identity and measured gross mass; original generating cohort ID and Q; opening onsite; opening transit; opening operator pending; new generation; dispatch; receipt; completed input; timestamp; actual route and operator; signed adjustment; source and destination and direction and time; paired parent and segment IDs; exclusive base-versus-adjustment flag; returned/transferred/lost amount and evidenced fate; uncertainty | Weigh segregated gross waste, match manifests, dispatch/receipt/completion records and each paired adjustment. Retained customer originals and useful film remain nonwaste custody until actual discard designation. Film length substrate is not gross silver-bearing waste kg. Mandatory retained native cohort aggregation and settlement instruction: calc_custody preserves original generating cohort ID/Q; waste generation output makes zero supplier calls; completed treatment is a separate input, not dispatch or receipt This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_wash_waste | wet | Silver-bearing photographic wash wastewater | waste_custody_record | chemical/physical identity and measured gross mass; original generating cohort ID and Q; opening onsite; opening transit; opening operator pending; new generation; dispatch; receipt; completed input; timestamp; actual route and operator; signed adjustment; source and destination and direction and time; paired parent and segment IDs; exclusive base-versus-adjustment flag; returned/transferred/lost amount and evidenced fate; uncertainty | Weigh segregated gross waste, match manifests, dispatch/receipt/completion records and each paired adjustment. Retained customer originals and useful film remain nonwaste custody until actual discard designation. Film length substrate is not gross silver-bearing waste kg. Mandatory retained native cohort aggregation and settlement instruction: calc_custody preserves original generating cohort ID/Q; waste generation output makes zero supplier calls; completed treatment is a separate input, not dispatch or receipt This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_delivery_electricity | delivery | Alternating current | foreground_record | meter ID; start and end kWh; W; hours; workstation and film reader; quality-control interval; internal event ID and actual resource interval; archival storage included hours; interval overlap; all beneficiaries; supplier S and inclusions; original contributing cohort ID and original Q; current reporting cohort ID and current Q; complete measured physical driver values and units for every beneficiary including failed idle and rework; final responsible accepted cohort for each failure/idle/rework segment or explicit attribution gap; evidence if attribution is exclusive; finite positive compatible supplier S and physical property and unit; supplier geography and time and actual process/supply inclusions; unique actual interval ID and posting link | Read calibrated meter or measured disjoint power-time intervals; separate task examination, reporting and file-transfer loads; reconcile supplier-covered hosting electricity. Mandatory retained native cohort aggregation and settlement instruction: Disjoint base and actual event quantities before expansion; forecasts are separately versioned This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | MJ | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_workstation_asset | delivery | Desktop workstation | foreground_record | serial and model; included components and configuration; original parent stage ID; stock-to-asset quantity mapping; N0; R; signed V and component units; exclusive native/carried/finalized state; original beneficiary cohort ID and Q; prior posting links and quantities/vectors; capacity unit; C; actual d with interval and all beneficiaries; prospective revisions; retirement responsibility; supplier S and inclusions | Reconcile serial-linked original purchase/manufacture and physical transfer without cloning R. Read actual use counters/time logs, prior postings and resource inclusions. Apply all state guards before each branch; no assumed mass/life. Mandatory retained native cohort aggregation and settlement instruction: calc_asset yields native D before expansion or directly posted carried D_V; preserve histories and residual, then calc_total divides original Q once This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | Item(s) | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_hosting | delivery | Managed digital-file object storage service | foreground_record | actual GB-hours; location and time; retention and version counts; provider hardware cooling electricity and network inclusion/gap individually; original cohort ID and Q; internal event ID and disjoint intervals; supplier S and inclusions; base scope and provider evidence | Read actual provider usage logs and service boundary; no new purchase does not mean hardware absent. Identify resources already included elsewhere, finalized with prior-cohort history, genuinely absent, or unresolved, individually. Mandatory retained native cohort aggregation and settlement instruction: Aggregate native actual use by original cohort before calc_expand, avoiding local resource duplicates This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | GB*h | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_network | delivery | Fixed-network data transfer service | foreground_record | actual bytes and unit conversion; route and time; sent received and repeat transfers; access and core network hardware electricity inclusion/gap individually; original cohort ID and Q; internal event ID and disjoint intervals; supplier S and inclusions; base scope and provider evidence | Read actual provider usage logs and service boundary; no new purchase does not mean hardware absent. Identify resources already included elsewhere, finalized with prior-cohort history, genuinely absent, or unresolved, individually. Mandatory retained native cohort aggregation and settlement instruction: Aggregate native actual use by original cohort before calc_expand, avoiding local resource duplicates This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | GB | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_reel | delivery | Polypropylene microfilm reel | foreground_record | grade and batch; original stage and physical stock IDs; original cohort ID and Q; N0; R or signed V; manufacture state; historical physical useful use; opening; receipts; useful use; process spoilage; irreversible unused loss; closing; transfers and paired IDs; actual loss fate; prior posting links and beneficiary; supplier S and inclusions  carried original source portion ID and unchanged quantity/vector basis; remaining physical M and unit; finite signed ordered V with component identities and units; disjoint actual m_use/m_spoil/m_loss and their manufacture-state subportion links; all beneficiary original cohort IDs/Q and unique draw keys; homogeneous evidence or exact heterogeneous physical-subportion/vector map; M_next/V_next and retained/transferred portion records; paired source/destination debit/credit and parent/segment IDs; finite/zero/unit/history/map review evidence; the actual polypropylene reel product kg | Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Mandatory retained native cohort aggregation and settlement instruction: calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity.  Execute the complete calc_stock current-consumed-subportion eligibility, finite M/m guards, homogeneous componentwise draw or evidenced heterogeneous map, M_next/V_next and paired transfers. Weigh/trace each actual use/loss subportion against its original manufacture vector, retain unused balances and prohibit premature whole-lot finalization. M/m must use the actual polypropylene reel product kg; missing maps, incompatibility or unexplained residuals require methodology review and no complete branch result. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_box | delivery | Corrugated cardboard microfilm shipping box | foreground_record | grade and batch; original stage and physical stock IDs; original cohort ID and Q; N0; R or signed V; manufacture state; historical physical useful use; opening; receipts; useful use; process spoilage; irreversible unused loss; closing; transfers and paired IDs; actual loss fate; prior posting links and beneficiary; supplier S and inclusions  carried original source portion ID and unchanged quantity/vector basis; remaining physical M and unit; finite signed ordered V with component identities and units; disjoint actual m_use/m_spoil/m_loss and their manufacture-state subportion links; all beneficiary original cohort IDs/Q and unique draw keys; homogeneous evidence or exact heterogeneous physical-subportion/vector map; M_next/V_next and retained/transferred portion records; paired source/destination debit/credit and parent/segment IDs; finite/zero/unit/history/map review evidence; the actual corrugated-cardboard box product kg | Measure one supplied-product basis; weigh gross product or read calibrated length/volume and batch density/width/thickness only with actual conversions. Reconcile useful use, spoilage and unused loss separately. Chemical component mass never substitutes for gross solution waste. Mandatory retained native cohort aggregation and settlement instruction: calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity.  Execute the complete calc_stock current-consumed-subportion eligibility, finite M/m guards, homogeneous componentwise draw or evidenced heterogeneous map, M_next/V_next and paired transfers. Weigh/trace each actual use/loss subportion against its original manufacture vector, retain unused balances and prohibit premature whole-lot finalization. M/m must use the actual corrugated-cardboard box product kg; missing maps, incompatibility or unexplained residuals require methodology review and no complete branch result. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_fixer_recovery | treatment | Electrolytic silver recovery of spent ammonium-thiosulfate fixer | foreground_record | chemical/physical identity and measured gross mass; original generating cohort ID and Q; opening onsite; opening transit; opening operator pending; new generation; dispatch; receipt; completed input; timestamp; actual route and operator; signed adjustment; source and destination and direction and time; paired parent and segment IDs; exclusive base-versus-adjustment flag; returned/transferred/lost amount and evidenced fate; uncertainty; actual completed-input operator and electrolytic silver-recovery technology entry/exit boundary; finite positive compatible completed-input supplier S and native physical property and unit; supplier environmental vector/factor source ID and version and reference unit; actual transport storage electrolysis and downstream inclusions or exact gaps; measured recovered-silver residual-liquid and electrode/sludge output evidence and units; original generating cohort ID and original Q; matched forecast scope and version; new actual completed-input increment and interval; unique once-only settlement key and prior posting link | Require completion certificate and measured gross input; declare transport, storage, electrolysis, recovered silver, residual liquid and cathode/sludge boundaries and quantities. Dispatch or receipt records alone do not establish the actual completed-recovery quantity and do not establish that it is zero. Determine actual completion from a completion certificate and measured completed-input quantity; without that evidence, retain completion as unknown/pending rather than treating it as zero. No default yield, avoided-silver credit or downstream treatment. Mandatory retained native cohort aggregation and settlement instruction: Settle actual event obligation against original generating Q; no durable lifetime treatment share; calc_custody then calc_expand then calc_total This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_silver_water | wet | Silver, to fresh water | foreground_record | sampling point; total/dissolved silver definition; measured concentration and detection limit; water volume; dissolved/particulate split if applicable; species and compartment; time; gross-mixture basis; treatment-supplier inclusion; other retained/recovered/unknown fates; original reporting cohort ID and original Q; current reporting cohort ID and current Q; concentration unit; sample ID and sampling interval; calibrated sampled discharge meter ID and volume and volume unit; matched concentration/sample/discharge interval and sampling-to-discharge representativeness; actual receiving compartment; original assay and meter source chain; exclusive supplier-inclusion or direct-discharge posting link | Use representative accredited laboratory assay and calibrated discharge water meter; model only with chemical-specific validated basis and uncertainty. Record no air emission by difference. Mandatory retained native cohort aggregation and settlement instruction: Direct elemental vector, zero supplier calls; preserve measured silver mass and gross wastewater separately This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | kg | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_accepted_output | delivery | Accepted other-photography commission | acceptance_record | original cohort ID and Q; subject and use; accepted pages and frames; original sizes and condition; film route and stock grade; camera and actual processing configuration; reduction ratio; accepted resolution density completeness and retrieval tests; physical and digital deliverables; original ownership and custody movements; acceptance date; geography and time; finite retention/support deadline and event IDs; failures rework and exclusions | Match contract, item/frame register, original return/custody receipt and actual image-quality acceptance. Microfilm requires actual microform delivery; scanning alone is not microfilming. Record film generations and source/delivery format. Mandatory retained native cohort aggregation and settlement instruction: Retain original accepted Q and count one reference output; never treat page count, film length or new support events as new Q This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | Item(s) | each batch, actual event and state revision | original history through actual work and subsequent settlement cutoff | actual performing site and evidenced supplier scope | per reference flow | calibration, original receipts, unique posting keys and explicit gaps |
| cp_internal_event | delivery | finite internal follow-up nonexchange register | nonexchange_event_register | original event ID; original cohort ID and Q; contract deadline; performing process; actual inspection and reporting intervals; performing cp_delivery_electricity cp_workstation_asset cp_hosting cp_network; actual resource inclusion state individually; forecast version and pending scope; matched actual increment; completion; unique settlement key; prior posting link; supplier S and inclusions | Read contract/event register and actual task logs; bind each resource to its own performing protocol. Explicitly retain hosted/local hardware and network inclusions/gaps even without new purchase; no purchased-support substitution. Mandatory retained native cohort aggregation and settlement instruction: Actual resource cohort quantities -> native allocation -> eligible supplier expansion + carried/prior vectors once -> original Q once; replace matched forecast or post delta once. This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | nonexchange event register; resources retain own protocol native units | each forecast and actual increment | original contract period through final settlement | actual performer and resource scope | per reference flow | contract, time logs, resource ledgers, forecast/actual versions, settlement key |
| cp_original_custody | capture | customer-original nonwaste custody | nonexchange_custody_register | original item ID and owner; original cohort ID and Q; received count and condition; opening onsite and offsite custody; source and destination and direction and time; paired dispatch and arrival IDs; temporary location; returned count; retained count and retention deadline; actual authorized ownership transfer or discard designation; damage and discrepancy | Read item-level custody receipts, condition images and signed return records; no purchase/manufacture burden or waste generation arises merely from custody; assign actual storage/handling resources to capture_electricity and camera/other applicable resource protocols. Mandatory retained native cohort aggregation and settlement instruction: Opening+received+paired net transfers-returned-authorized transferred/discarded=closing; each location reconciles; actual discard creates only its own waste identity once. This instruction and the same-ID raw fields continue to govern native collection, cohort attribution and settlement; the final aggregation column names only the per-reference display denominator. Raw records must not pre-divide Q; obtain a_cohort only after native operations, then derive the separate display a_display=a_cohort/Q. Never feed a_display back as a native quantity. | Item(s) | each receipt and movement | intake through return and finite custody deadline | actual custodian and location | per reference flow | original item register, custody/return signatures, authorization and discrepancy records |

### Native cohort accounting and reference-flow display interface

Raw quantities retain their actual cohort ID, original Q, native property and unit. The protocol aggregation column declares only the final per-reference display denominator; it does not relabel raw records as normalized data. The same-ID collection method and the original complex aggregation and settlement instructions retained verbatim below remain mandatory. Each flow card also retains its original amount instruction verbatim and its mandatory calculation-rule linkage. a_cohort denotes the native cohort quantity obtained under these rules; for eligible upstream product/service inputs, q_native_j=a_cohort. First apply native allocation, asset/stock draws and state validation, then expand q_native_j/S_j using a finite positive compatible supplier reference S_j. Add supplier vectors, direct-emission vectors, carried vectors and this reporting cohort's prior vectors once each, preserving the existing calc_total algorithm and dividing original Q only once at the end.

The amount-field expression a_display=a_cohort/Q is a derived display after native operations, not raw native collection. It never feeds back into q_native_j/S_j and is never divided by Q again. It is the equivalent per-reference physical exchange view of the reported result; it must not be mixed back into the cohort-total algorithm to normalize twice. Direct elementary emissions and waste-generation outputs still make zero supplier calls; completed treatment retains its original generating cohort and Q. Carried and previously posted manufacture vectors never acquire new supplier calls from a physical display. The reference output remains exactly 1 Item(s). Nonexchange original custody and finite internal events retain their original cohort ledgers, actual resources and once-only settlement duties; their protocol display denominator creates no purchased-service exchange. A finite check pass establishes this explicit display-denominator relation only, and does not automatically validate any complex formula, guard condition, actual data, UUID availability or scientific methodology.

| Owning protocol | Original native aggregation and settlement instruction retained verbatim |
| --- | --- |
| cp_capture_electricity | calc_energy then calc_pool then eligible calc_expand; electricity excludes wet and delivery meters |
| cp_camera_asset | calc_asset yields native D before expansion or directly posted carried D_V; preserve histories and residual, then calc_total divides original Q once |
| cp_outsourced_microfilming | Accepted compatible native service before expansion; reference commission cannot be assumed equal to a supplier batch |
| cp_film_stock | calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions |
| cp_wet_electricity | Disjoint actual energy attributed before compatible supplier expansion |
| cp_processor_asset | calc_asset yields native D before expansion or directly posted carried D_V; preserve histories and residual, then calc_total divides original Q once |
| cp_developer | calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions |
| cp_fixer | calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions |
| cp_stop_acid | calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions |
| cp_wash_water | calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions |
| cp_film_waste | calc_custody preserves original generating cohort ID/Q; waste generation output makes zero supplier calls; completed treatment is a separate input, not dispatch or receipt |
| cp_developer_waste | calc_custody preserves original generating cohort ID/Q; waste generation output makes zero supplier calls; completed treatment is a separate input, not dispatch or receipt |
| cp_fixer_waste | calc_custody preserves original generating cohort ID/Q; waste generation output makes zero supplier calls; completed treatment is a separate input, not dispatch or receipt |
| cp_wash_waste | calc_custody preserves original generating cohort ID/Q; waste generation output makes zero supplier calls; completed treatment is a separate input, not dispatch or receipt |
| cp_delivery_electricity | Disjoint base and actual event quantities before expansion; forecasts are separately versioned |
| cp_workstation_asset | calc_asset yields native D before expansion or directly posted carried D_V; preserve histories and residual, then calc_total divides original Q once |
| cp_hosting | Aggregate native actual use by original cohort before calc_expand, avoiding local resource duplicates |
| cp_network | Aggregate native actual use by original cohort before calc_expand, avoiding local resource duplicates |
| cp_reel | calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions |
| cp_box | calc_stock preserves physical and manufacture ledgers separately; eligible useful plus spoilage plus irreversible unused loss draws native R once, carried portion separately; no new manufacture of already-posted portions |
| cp_fixer_recovery | Settle actual event obligation against original generating Q; no durable lifetime treatment share; calc_custody then calc_expand then calc_total |
| cp_silver_water | Direct elemental vector, zero supplier calls; preserve measured silver mass and gross wastewater separately |
| cp_accepted_output | Retain original accepted Q and count one reference output; never treat page count, film length or new support events as new Q |
| cp_internal_event | Actual resource cohort quantities -> native allocation -> eligible supplier expansion + carried/prior vectors once -> original Q once; replace matched forecast or post delta once. |
| cp_original_custody | Opening+received+paired net transfers-returned-authorized transferred/discarded=closing; each location reconciles; actual discard creates only its own waste identity once. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_pool | shared upstream input pools | Validate pool and all finite nonnegative drivers; positive pool: q_native_A=pool_p*driver_A/sum(driver_all); known zero bypasses division; unknown blocks. No Q division here. | pool_p; driver_A; driver_all; responsible cohort IDs | q_native_A in native unit | `ghg-product-2011` |
| calc_asset | camera_asset; processor_asset; workstation_asset | Apply allocate_manufacture state guards and exclusive branches: d=0 unchanged; native D=R*d/C; carried D_V=V*d/C; C_next=C-d; preserve finalized history and validate before known-zero bypass. | N0; R; V; C; d; original histories; supplier S and inclusions; original beneficiary cohort ID and Q | native D or directly posted D_V and conserved remaining states | `ghg-product-2011` |
| calc_stock | film_stock; developer; fixer; stop_acid; wash_water; reel; box | Physical closing=opening+receipts+signed transfers-useful-spoilage-irreversible unused loss. Keep physical and original manufacture histories separate. Classify every actual useful/spoiled/irreversibly lost physical subportion by original lot, manufacturing portion and exclusive native/carried/finalized state before assigning its current beneficiary vector. Preserve native accounting: only eligible native use/spoil/loss draws R once; finalized movements make zero new calls and immutable original beneficiary/Q/vector postings stay unchanged. For each carried source portion bind remaining physical M and finite signed ordered V to the same unchanged original quantity/vector basis and actual row unit; record disjoint beneficiary draws m=m_use+m_spoil+m_loss and original cohort/Q/posting keys. Only the existing vector of the actual consumed/lost original subportion may post now; unused closing/transfer balances cannot be newly finalized to the current cohort by relabelling. For an evidenced homogeneous portion supporting proportional draws, require finite M,m>=0 and m<=M; m=0 preserves M,V without division even at M=0; positive m requires M>0. Componentwise D_V=(m/M)*V, M_next=M-m, V_next=V-D_V. Zero V still consumes M for valid positive m. Across all beneficiaries, disjoint draws cannot exceed the source M or duplicate any V; retain each remaining physical/vector portion. An evidenced heterogeneous/specific-portion vector map instead draws exactly the existing vector of the actual consumed/lost subportion and retains the mapped remainder; no unsupported average. Missing trustworthy split/map, incompatible units, inconsistent history or M=0 with unexplained residual V requires methodology review and prevents a complete result for this branch, never a zero result. Paired returns/transfers preserve original lot/portion lineage, basis and quantity/vector matching by source debit and destination credit; no cloned V, supplier re-expansion or manufacture call. Consumable M is physical stock, not freely revisable asset C; no C-only revision can dilute it. Film uses m, supplied chemical products use their declared product kg, and water uses m3; gross solution, component and waste bases are never substituted. Missing fate remains explicit. Draws enter calc_total directly once and only its final original Q division applies. | opening; receipts; transfers; useful; spoilage; unused loss; N0 and R or V; original histories and cohort ID and Q; source-portion M and unit; m_use/m_spoil/m_loss; all-beneficiary draw ledger; V components/original basis; homogeneous evidence or heterogeneous map; retained/paired transfers; M_next; V_next; methodology-review status | physical closing, eligible native q_native or direct D_V, and each source-portion M_next/V_next with review gaps | `ghg-product-2011` |
| calc_energy | capture_electricity; wet_electricity; delivery_electricity | E_kWh=end-start or sum(W*h)/1000 over disjoint measured intervals; E_MJ=3.6*E_kWh. Allocate native cohort energy before calc_expand, and no Q division here. | start and end kWh; measured W; h; disjoint intervals and drivers | cohort MJ before supplier expansion | `ghg-product-2011` |
| calc_custody | film_waste; developer_waste; fixer_waste; wash_waste; fixer_recovery | Onsite closing=onsite opening+new generation-dispatch+J_onsite; transit closing=transit opening+dispatch-receipt+J_transit; operator pending closing=operator opening+receipt-completion+J_operator. J are measured signed returns/transfers/loss adjustments with paired debits/credits, exclusive of base events. Validate each intermediate compartment nonnegative; opening/returns/transfers never create generation or completed treatment. Completion uses original generating cohort/Q and completed-input S. | each custody opening; new generation; dispatch; receipt; completion; signed J by compartment; paired parent and segment IDs; original cohort ID and Q | three custody closings and actual completed input; pending scope separate | `ghg-product-2011` |
| calc_expand | eligible upstream product/service input rows only | U_j=(q_native_j/S_j)*E_supplier_j; finite positive compatible S_j and documented process/supplier boundaries required. Native q is cohort quantity before Q division. Carry V directly; outputs/direct elementary flows/previously posted movements zero calls. | q_native_j; S_j; E_supplier_j; process and supplier boundaries | U_j cohort environmental vector | `ghg-product-2011` |
| calc_total | accepted_output | E_reference=(sum(U_j)+E_direct_A+E_carried_A+E_prior_A)/Q. Add each this-cohort original historical posting once without new supplier call; other cohorts history is conserved but excluded. Q is original finite positive accepted commission count. Unverified necessary scope blocks a complete total. | U_j; E_direct_A; E_carried_A; E_prior_A; Q | environmental vector per 1 accepted commission | `ghg-product-2011` |
| calc_species | silver_water | m_silver_kg=c_silver_mg_per_L*V_water_L/1000000 only on matched measured species/sample and discharge compartment. Validate concentration/volume finite nonnegative and detection uncertainty. Use no CO2 formula, no inferred missing fate, no supplier re-expansion. | silver concentration and detection limit; actual discharged volume; species and compartment; sample time; supplier inclusion | direct kg silver to declared fresh-water compartment | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Synthetic accounting examples

All following values are synthetic accounting challenges, not empirical service factors, chemical recipes, mass defaults or lifetimes. A is a hypothetical compatible stratum of Q=4 accepted commissions. EU is an explicitly abstract signed environmental component unit; EU is neither kg CO2e nor a characterized result. The represented subtotal below deliberately has named resource gaps and cannot be advertised as a complete service footprint.

Camera K original N0=1 item: synthetic prior manufacture quantity 0.2 was finalized for A/Q=4 under posting K-A-0 with known 4 EU. Its immutable historical reference is synthetic supplier version K-v0: S_old=1 item and E_old=20 EU, so 0.2/1*20=4 EU; the later compatible synthetic source version K-v1 uses the already-stated S=2 matched cameras and E_supplier=100 EU only for still-unexpanded native balances, without a new physical purchase or retroactive revaluation. All additional coefficients and projections in this history clarification are synthetic. The opening hybrid account is finalized 4 EU plus native 0.8 item; a nonposted K-v1 projection of that remaining native part is 0.8/2*100=40 EU, giving a hybrid projected stage total 4+40=44 EU. After the stated current draw, the same hybrid account is finalized 4+8=12 EU plus native 0.64 item; its nonposted residual projection is 0.64/2*100=32 EU and 12+32=44 EU. Those 40/32 EU residual projections are not posted manufacture and make no supplier call until an actual eligible draw; K-A-0 is never re-expanded. Original native R=0.8 is transferred from warehouse to linked reusable K with the same serial and parent stage; commissioning makes no manufacture call. C=100 hours and actual d=20 hours (including failed capture attributable to A) yields native D=0.16 item, R_next=0.64, C_next=80. Supplier S=2 matched cameras and E_supplier=100 EU gives 0.16/2*100=8 EU. Original-stage closure 0.2+0.16+0.64=1. Incremental K=8 EU, cumulative A K=4+8=12 EU; original prior posting stays once.

Workstation W has synthetic original N0=1 item whose manufacture is already completely expanded: eligible native R=0. Original environmental vector 24 EU comprises finalized history 12 EU for different cohort B/Q=2 under W-B-0 plus remaining carried V=12 EU. C=60 hours; A uses three disjoint intervals d=5+5+5=15 hours (base QC, event inspection, event reporting). D_V=12*15/60=3 EU, V_next=9 EU and C_next=45 hours. No new manufacturing supplier call and no B history is moved into A. Original vector closes 12+3+9=24. Alternative prospective continuation after that draw changes C only to90 hours; separate later d=18 gives1.8 EU, V_next=7.2 EU, C_next=72 and12+3+1.8+7.2=24. Alternative immediate retirement instead settles remaining9 EU to its evidenced responsible cohort(s); it cannot also continue using that settled residual. Valid d=0 at C=0 preserves remaining R/V without division; positive desired use at C=0 blocks. A fully finalized zero V still validates all physical guards and decrements capacity on actual positive use.

Film F original manufacture N0=12 m: historical useful physical consumption 2 m belongs to A/Q=4 under F-A-0, finalized 3 EU; its immutable historical reference is synthetic supplier version F-v0, S_old=4 m and E_old=6 EU, so 2/4*6=3 EU. The later compatible synthetic source version F-v1 uses the already-stated S=4 m and E_supplier=8 EU only for still-unexpanded native balances, without a new physical receipt or retroactive revaluation. All additional coefficients and projections in this history clarification are synthetic. The opening hybrid account is finalized 3 EU plus native 10 m; its nonposted F-v1 residual projection is 10/4*8=20 EU, giving a hybrid projected stage total 3+20=23 EU. After the stated current draw, the same hybrid account is finalized 3+16=19 EU plus native 2 m; its nonposted residual projection is 2/4*8=4 EU and 19+4=23 EU. These 20/4 EU residual projections are not posted manufacture and make no supplier call until an actual eligible draw; F-A-0 is never re-expanded. The unchanged physical/native record follows:  measured opening physical stock10 m and eligible native R=10 m remain. New receipts0; useful delivery6 m, process spoilage1 m, irreversible unused loss1 m, closing2 m:10=6+1+1+2. Eligible native8 m includes useful, spoilage and unused loss, so R_next=2 m; stage closure2+8+2=12. Supplier S=4 m and E_supplier=8 EU gives8/4*8=16 EU newly represented; cumulative A film=3+16=19 EU. Spoiled film gross discard is separately weighed0.12 kg;1 m substrate is not0.12 kg by assumed conversion. The unused lost1 m has unknown physical fate; its upstream manufacture is included, its fate remains an explicit gap and is not assumed air or film-waste generation.

Spent fixer custody for original generating A/Q=4 is synthetic: opening onsite1 kg, transit0.5 kg and operator pending0.5 kg were already generated under unique prior custody records A-W0-1/2/3; no new manufacture or generation is inferred. New actual gross generation7 kg, dispatch6 kg, receipt5.5 kg and actual completed electrolysis4 kg yield onsite2, transit1 and operator pending2 kg. Intermediate closure: opening2+new7=completed4+2+1+2=9 kg, all compartments nonnegative. Later complete operator-held2 kg without dispatching it again: cumulative completion6, operator0, onsite2, transit1. Final base-event steps dispatch the remaining onsite2, receive the previous transit1 plus new dispatch2, then complete3: final cumulative dispatch8, receipt8.5, completion9; onsite0, transit0, operator0. At the penultimate state,12 EU actual plus a versioned6 EU forecast for remaining3 kg is provisional18 EU; final completed3 kg produces6 EU actual replacing that matched forecast once, not adding another6 to18. No opening stock is regenerated. Supplier S=3 kg completed fixer input and E_supplier=6 EU gives partial8 EU, later4 EU and final6 EU =18 EU actual recovery. Booking/receipt is not completion. Silver product, residual solution and electrode/sludge require measured supplier outputs and actual downstream routes; these synthetic kg balances do not prove chemical recovery yield, emissions, downstream treatment or a credit.

Isolated paired-return challenge H/Q=2 is distinct from A: opening onsite0/transit0/operator1 kg already generated for H, no new generation. Return0.4 kg departs operator to transit with parent H-R and departure segment H-R-d: J_operator=-0.4 and J_transit=+0.4, giving0/0.4/0.6. Arrival segment H-R-a transfers the same0.4 from transit to onsite: J_transit=-0.4 and J_onsite=+0.4, giving0.4/0/0.6. Each paired net is0; total1 kg persists; no supplier calls or completed treatment. Do not also enter these adjustments as base dispatch/receipt. External losses need actual destination/fate and uncertainty, not a balancing air entry.

Finite internal event E for A/Q=4 has contract deadline, unique event/settlement key E-v1 and owned cp_internal_event. Initial actual inspection: delivery electricity1 kWh ->3.6 MJ, supplier S=7.2 MJ/E_supplier=4 EU gives2 EU; W uses5 h from its carried stage gives1 EU; hosting5 GB*h with S=10 GB*h/E_supplier=2 EU gives1 EU; network2 GB with S=4 GB/E_supplier=2 EU gives1 EU. Actual represented subtotal5 EU plus matched remaining forecast3 EU=8 EU projected, with pending reporting scope explicit. Final reporting increment uses2 kWh ->7.2 MJ ->4 EU, another W5 h ->1 EU, hosting5 GB*h ->1 EU, network2 GB ->1 EU, giving7 EU new actual. Replace only remaining forecast3 with new7: final actual5+7=12 EU; versioned delta7-3=4 makes8+4=12. Never add cumulative12 to retained5. W base QC5 h plus event5+5=15 h matches its draw. Actual task hardware is present, not absent because no new purchase; base and event resource intervals are disjoint.

A represented cumulative subtotal: a synthetic shared base pool15 kWh with finite nonnegative drivers A2 and B1 yields A15*2/3=10 and B5 kWh before any supplier expansion; the A base is capture6+wet2+delivery2=10 kWh. A base disjoint electricity10 kWh plus event1+2 =13 kWh ->46.8 MJ; supplier S7.2 MJ/E4 EU yields26 EU. Total W carried3 EU; hosting base10 plus event5+5=20 GB*h yields4 EU; network base4 plus event2+2=8 GB yields4 EU. New represented vector=K8+film16+electricity26+W3+hosting4+network4+fixer recovery18=79 EU. A prior K4 and film3 are added once:79+7=86 EU; original Q4 divided only at the end gives represented21.5 EU/commission. B prior12 stays outside A, no vector double expansion. This is an incomplete subtotal: actual film processor, film reader/digitizer, developer/fixer/stop chemistry manufacture, water, film-waste treatment, downstream silver recovery residues, HVAC, packaging and transport are unmeasured necessary-scope gaps in this synthetic case. Additional rows do not prove their values are zero; a full total remains unavailable. No direct air or silver emission is inferred, and the unused film fate remains unknown.

Separate carried-consumable challenge S is expressly synthetic authored-policy arithmetic and is not added to the original A subtotal of 21.5 EU/commission. An evidenced homogeneous developer source portion has M=1 kg supplied gross solution, native R=0 and original already-expanded ordered V=(10 xU,-2 yU), where X and Y are distinct abstract environmental components with units xU and yU, not chemical masses or measured factors. S/Q=2 actually uses m=0.25 kg, with zero spoilage/unused loss and identified source/subportion/key S-draw-1: D_V=(2.5 xU,-0.5 yU), M_next=0.75 kg, V_next=(7.5 xU,-1.5 yU), zero new supplier calls. Only the original manufacture portion actually used as 0.25 kg may be finalized now; posting all V and merely relabelling the unused 0.75 kg as current finalized manufacture is inadmissible. A distinct later paired-transfer challenge debits 0.25 kg and its evidenced vector (2.5 xU,-0.5 yU) from that remainder and credits the destination with the same original portion/basis and parent/segment keys; the source retains 0.50 kg/V=(5 xU,-1 yU), with no manufacture or cloned vector. m=0 preserves accounts without division; known zero V still decrements M for valid positive m. Overdraw m>M, incompatible units, M=0 with unexplained V or a heterogeneous portion without a trustworthy map requires methodology review, never zero or a default average. This kg example cannot replace film_stock m, chemical-component/bath/waste bases or any original native example, and does not change the existing distinction between receipt and completed treatment.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | all commissions | Retain subject and use, source-original ownership, item/frame extent, film format/generation and actual camera/processing configuration, original cohort ID and Q, geography and time. Stratify incompatible fidelity, medium or service duration; no cross-brand default is imposed. | Contract; item/frame register; acceptance and custody receipts |
| quality_archive | microfilming stratum | Specify actual readability, completeness, order, reduction, resolution, density, residual-chemical/processing QA, retrieval and retention requirements with acceptance tests and corrective work. NARA2025 is a historical US federal archival profile only; its film grade, numerical quality criteria and retention labels are not universal recipes or asset lives. Digital delivery records format, pixel/color fidelity, checksums and access; it does not substitute for required microform. | Actual specification and lab/quality records; nara-microfilm-2025 applicability statement |
| quality_completeness | all resource rows and obligations | Prove each actual resource inclusion or precise gap, process ownership, physical property and unit, compatible supplier S and inclusions, native/carried/finalized state and original histories. Unknown is never not_applicable; reconcile all intervals and custody compartments. No complete service result while necessary gaps remain. | Meters; stock/asset histories; supplier boundaries; original event links and gap register |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_reference` | Require finite positive original Q, compatible required qualifiers and exact 1 Item(s) reference output link accepted_output. Pages/frames/film length and support events do not change Q; service UUID remains unavailable until identity is verified. | `ghg-product-2011` |
| `validate_accounts` | Reject nonfinite/negative physical states, double manufacture expansion, pre-dividing cohort q then dividing again, unsupported supplier references, erased beneficiary histories, double event settlement and negative custody compartments. Retain manual review for complex unresolved measurement relationships and named identity/route gaps. | `ghg-product-2011` |
| `validate_custody_quality` | Check actual image acceptance and original custody separately from waste designation; every waste route must have its own physical identity, stage and original generating cohort/Q. Completed treatment requires actual completion with compatible input boundary. Never infer legal disposal approval, clinical validity or environmental advantage from a classification, archive quality label or synthetic example. | `un-cpc-2025`; `ghg-product-2011`; `nara-microfilm-2025` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Declared foreground inventory for an accepted other-photography commission; incomplete inputs prohibit a complete footprint claim |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible stratum-specific service studies after resolving identity, resource and scientific-review gaps |
| excluded_use | Clinical decisions; authorization to destroy originals; universal film recipe/lifetime; automatic cross-medium comparison; unsupported avoided impacts |
| required_metadata | All reference qualifiers; original cohort ID and Q; actual routes and process/supplier boundaries; physical and manufacture histories; signed vector units; finite event/custody versions |
| required_quality_disclosure | Actual field measurements, supplier S, unresolved identities and resource/fate gaps, uncertainty, completeness and pending obligations; no approval implied |
| update_trigger | Changed medium, quality, chemistry, configuration, supplier, geography/time, custody fate, finite duty completion or prospective capacity revision |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | UNSD CPC3.0 Explanatory Notes,30 June2025; division83,838/8381/83819 and neighbors,85932 and84520. Classification identity only. |
| ghg-product-2011 | standard | https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | GHG Protocol Product Life Cycle Accounting and Reporting Standard2011; printed28/31/36/42/62-63: service functional reference, disclosed boundary and general allocation hierarchy only. Detailed stock/assets/custody/event algorithm and synthetic values are authored candidate policy, not source prescriptions or full standard/all-impact compliance. |
| nara-microfilm-2025 | official_guidance | https://www.govinfo.gov/content/pkg/CFR-2025-title36-vol3/pdf/CFR-2025-title36-vol3-sec1238-14.pdf | 36 CFR1238.12/14/16,7-1-2025 edition, printed690-691; historical US federal agency profile for the permanent/unscheduled record cases in1238.14(a), with quality/film-processing context and temporary-copy distinction only; incorporated ISO/ANSI texts were not independently obtained or claimed read. No universal compliance, recipe, emission factor or equipment lifetime asserted. |
