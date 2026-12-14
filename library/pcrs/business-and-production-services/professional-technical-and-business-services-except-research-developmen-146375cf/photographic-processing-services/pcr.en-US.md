---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.photographic-processing-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Photographic processing services

## 1. Scope and Applicability

Use the complete third-party photographic processing category: negative development and picture printing/enlargement; black-and-white and colour processing/printing from film or digital media; slide/negative duplicates and reprints; amateur and commercial film development; slide preparation; film copying; conversion of photographs and films to other media. Exclude motion-picture processing and audiovisual post-production 9613; distinguish photography bundled with taking images (8381) and restoration/retouching (83815). UN supports identity only. `un-cpc-2025`

This is an authored candidate method requiring actual foreground evidence; it is cross-provider and is not limited to a machine, photo size, order package or chemistry. Route examples below do not narrow category coverage. Different functional strata and quality scopes are not interchangeable comparisons.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.photographic-processing-services |
| classification_refs | CPC 3.0 83820 (classification context only) |
| covered_products | Third-party negative development; black-and-white/colour printing and enlargement from film/digital media; duplicates/reprints; amateur/commercial film development; slides; film copying; photograph/film media conversion |
| excluded_products | Motion-picture processing/post-production 9613; image-taking bundles 8381; standalone restoration/retouching 83815; photocopying 85932; ownership/licensing of client originals |
| representative_product | One accepted processing order with documented functional scope; no fixed photo package |
| production_route | Wet silver-halide development/printing; dry digital printing; scanning/slide copying/media conversion, each conditional on actual operations |
| market_state | Accepted delivered service with specified physical/digital outputs and finite agreed follow-up |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Process client photographs/film/media to specified outputs |
| How much | One accepted order; dataset declares input frames/files, output number/area/format and selected functional stratum |
| How well | Declared colour/monochrome, resolution, density/colour acceptance criteria, output medium and privacy/custody requirements |
| How long or cycle | Receipt to acceptance plus explicitly finite contracted corrections, retention and return deadline; no default years |
| reference_flow_link | completed_order |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted photographic processing order |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum and input media; input frames/files and output counts/area/format; colour and quality acceptance; actual route and chemistry; location and interval; delivery and custody/authorization; finite follow-up and deadline; original cohort ID and original Q |

Q counts accepted orders of the same declared scope; mixed orders require stratification and explicit causal allocation. Count property/unit support does not verify the unresolved service-product UUID.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_reference | accepted order | Number of items | Item(s) | Original Q must be finite positive; one reference flow is 1 Item(s). Qualifier equivalence is required before pooling. |
| measure_electricity | electricity inputs | `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh = 3.6 MJ; integrated W*h/1000 is kWh, then multiply by3.6. No unit compatibility establishes a flow identity. |
| measure_mass | chemicals and wastes | Mass | kg | Measure net supplied product, components and gross waste separately; measured density/composition is required for conversions. No default recipe or density. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Client originals/media in documented custody; actual existing equipment and stocks with original histories |
| starting_condition_role | Declared service entry condition, not assumed zero upstream burden |
| product_classification_scope | Complete photographic processing category, independent of provider |
| recursive_input_rule | Purchased same-category processing is one separately identified compatible supplier input; do not recurse through already-expanded history or include same output twice |
| upstream_dataset_requirement | Verified actual supplier boundary, property/unit, geography/time, positive compatible S and environmental vector version; unknown remains gap |
| disclosure | Current and historical resource ownership; optional actual routes; finite duties; incomplete chemistry and downstream routes; study boundary and exclusion justification |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_category | declared service scope | Use the complete third-party photographic processing category: negative development and picture printing/enlargement; black-and-white and colour processing/printing from film or digital media; slide/negative duplicates and reprints; amateur and commercial film development; slide preparation; film copying; conversion of photographs and films to other media. Exclude motion-picture processing and audiovisual post-production 9613; distinguish photography bundled with taking images (8381) and restoration/retouching (83815). UN supports identity only. | `un-cpc-2025` |
| boundary_resources | declared service scope | Declare wet silver-halide, dry digital-print and scanning/media-conversion strata independently, with actual output dimensions, counts, colour, media and quality. Include attributable receipt/storage/processing/rework/verification/delivery resources, actual logistics and finite agreed corrections. Candidate policy includes attributable equipment manufacture and measured shared overhead beyond the GHG standard minimum; it does not claim full standard conformance. No default recipe, yield, device life, credit or legal classification. Missing actual fuels, other inks, colour-developer/bleach/stabilizer constituents, printer/scanner/server assets, hosting, network, packaging, transport, cleaning chemicals, refrigerants and downstream routes require exact atomic supplementary cards before a complete study. | `ghg-product-2011` |
| boundary_custody | declared service scope | Document custody and authorized operation separately: receipt of originals gives no automatic right to discard, duplicate, publish or retain them. Record owner instructions, returns and retention deadlines; returned/archived nonwaste originals are not waste generation. No assigned manufacture for client originals solely from custody. For each waste use original generating ID and Q, and independent onsite/transit/operator openings; closing onsite = opening + new generation - dispatch + signed onsite adjustments; transit = opening + dispatch - receipt + signed transit adjustments; operator pending = opening + receipt - completion + signed operator adjustments. Each adjustment needs source, destination, direction, time, parent AND segment IDs and exclusive base/adjustment classification. Paired internal debits/credits cancel; external loss fate stays explicit. Validate nonnegative intermediate compartments; no redispatch on final completion. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| processing | Receipt, processing, verification and delivery | conditional | actual declared operation | foreground performing process | original accepted cohort Q |
| followup | Finite internal corrective processing and reporting | conditional | actual declared operation | foreground performing process | original accepted cohort Q |
| treatment | Actual outsourced fixer recovery | conditional | actual declared operation | foreground performing process | original accepted cohort Q |

### Process: Receipt, processing, verification and delivery (`processing`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`processing_electricity`)

Actual processing or separately timed internal follow-up electricity; no overlap between resource intervals.


Mandatory quantity and attribution rule for this row (original text preserved verbatim): q_native = measured kWh * 3.6 * attributable driver share, before eligible supplier expansion; calc_total applies once.

This row processing_electricity shall execute calc_electricity and calc_total through its owned protocol cp_processing_electricity, including every original guard, history and responsibility requirement. e_cohort is only the same original cohort's unnormalized native quantity before supplier expansion (MJ); e_display=e_cohort/Q is a derived final per-reference quantity display only. The display shall not feed supplier expansion or be divided by Q again. Allocate cohort-native quantities first, expand only eligible upstream product/service inputs against compatible S, retain direct quantities, carried vectors and this original reporting cohort's prior postings once, then divide the final sum by original Q once. Carried D_V is not e_cohort; it remains a direct posting under the original rule with zero new supplier calls.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: e_display = e_cohort / Q; e_cohort is this row's attributable unnormalized original-cohort native quantity in MJ; final per-reference display only.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_processing_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_processing_electricity)
  - Upper: max(H_processing_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for processing_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer, complete system (`processing_desktop`)

Conditional actual desktop manufacture capacity draw; full physical configuration and supplier scope required. No new purchase does not prove absence.


Mandatory quantity and attribution rule for this row (original text preserved verbatim): Eligible native q_native = D only under calc_asset; carried D_V posts directly, finalized movements make zero new supplier calls.

This row processing_desktop shall execute calc_asset and calc_total through its owned protocol cp_processing_desktop, including every original guard, history and responsibility requirement. D_cohort is only the same original cohort's unnormalized native quantity before supplier expansion (Item(s)); D_display=D_cohort/Q is a derived final per-reference quantity display only. The display shall not feed supplier expansion or be divided by Q again. Allocate cohort-native quantities first, expand only eligible upstream product/service inputs against compatible S, retain direct quantities, carried vectors and this original reporting cohort's prior postings once, then divide the final sum by original Q once. Carried D_V is not D_cohort; it remains a direct posting under the original rule with zero new supplier calls.

- Selected flow: Desktop computer, complete system
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_display = D_cohort / Q; D_cohort is this row's attributable unnormalized original-cohort native quantity in Item(s); final per-reference display only.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_processing_desktop`
- Sources: `ghg-product-2011`

###### Photographic film processing machine (`processor_asset`)

Conditional actual wet-film processor with evidenced configuration; other actual equipment requires its own atomic card.


Mandatory quantity and attribution rule for this row (original text preserved verbatim): q_native = eligible D from calc_asset; never a whole machine from mere commissioning.

This row processor_asset shall execute calc_asset and calc_total through its owned protocol cp_processor_asset, including every original guard, history and responsibility requirement. D_cohort is only the same original cohort's unnormalized native quantity before supplier expansion (Item(s)); D_display=D_cohort/Q is a derived final per-reference quantity display only. The display shall not feed supplier expansion or be divided by Q again. Allocate cohort-native quantities first, expand only eligible upstream product/service inputs against compatible S, retain direct quantities, carried vectors and this original reporting cohort's prior postings once, then divide the final sum by original Q once. Carried D_V is not D_cohort; it remains a direct posting under the original rule with zero new supplier calls.

- Selected flow: Photographic film processing machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_display = D_cohort / Q; D_cohort is this row's attributable unnormalized original-cohort native quantity in Item(s); final per-reference display only.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_processor_asset`
- Sources: `ghg-product-2011`

###### Hydroquinone (`hydroquinone`)

Conditional chemically identified developer constituent; no universal developer recipe.

Mandatory stock calculation linkage: this row hydroquinone shall execute calc_stock and calc_total through its owned protocol cp_hydroquinone, including actual original-portion attribution, physical/vector residuals, all-beneficiary guards and methodology-review conditions. Carried D_V is a direct vector posting, not native supplier quantity.

- Selected flow: Hydroquinone
- Flow property / unit: Mass / kg
- Amount rule: q_native = eligible unexpanded portion of useful use + process spoilage + irreversible unused loss, on the same chemical/component basis; carry finalized history once. Under this row's owned stock protocol: carried D_V is only the actual consumed/lost original portion's attributable vector, posted directly with the retained physical/vector remainder and no new supplier call.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hydroquinone`
- Sources: `ghg-product-2011`

###### Sodium sulfite, anhydrous (`sodium_sulfite`)

Conditional actual anhydrous reagent, including documented bath replenishment.

Mandatory stock calculation linkage: this row sodium_sulfite shall execute calc_stock and calc_total through its owned protocol cp_sodium_sulfite, including actual original-portion attribution, physical/vector residuals, all-beneficiary guards and methodology-review conditions. Carried D_V is a direct vector posting, not native supplier quantity.

- Selected flow: Sodium sulfite, anhydrous
- Flow property / unit: Mass / kg
- Amount rule: q_native = eligible unexpanded portion of useful use + process spoilage + irreversible unused loss, on the same chemical/component basis; carry finalized history once. Under this row's owned stock protocol: carried D_V is only the actual consumed/lost original portion's attributable vector, posted directly with the retained physical/vector remainder and no new supplier call.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sodium_sulfite`
- Sources: `ghg-product-2011`

###### Sodium carbonate, anhydrous (`sodium_carbonate`)

Conditional actual developer alkali; hydrate identity cannot be silently substituted.

Mandatory stock calculation linkage: this row sodium_carbonate shall execute calc_stock and calc_total through its owned protocol cp_sodium_carbonate, including actual original-portion attribution, physical/vector residuals, all-beneficiary guards and methodology-review conditions. Carried D_V is a direct vector posting, not native supplier quantity.

- Selected flow: Sodium carbonate, anhydrous
- Flow property / unit: Mass / kg
- Amount rule: q_native = eligible unexpanded portion of useful use + process spoilage + irreversible unused loss, on the same chemical/component basis; carry finalized history once. Under this row's owned stock protocol: carried D_V is only the actual consumed/lost original portion's attributable vector, posted directly with the retained physical/vector remainder and no new supplier call.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sodium_carbonate`
- Sources: `ghg-product-2011`

###### Sodium thiosulfate, pentahydrate (`sodium_thiosulfate`)

Conditional actual fixer constituent; other fixing salts need separate cards.

Mandatory stock calculation linkage: this row sodium_thiosulfate shall execute calc_stock and calc_total through its owned protocol cp_sodium_thiosulfate, including actual original-portion attribution, physical/vector residuals, all-beneficiary guards and methodology-review conditions. Carried D_V is a direct vector posting, not native supplier quantity.

- Selected flow: Sodium thiosulfate, pentahydrate
- Flow property / unit: Mass / kg
- Amount rule: q_native = eligible unexpanded portion of useful use + process spoilage + irreversible unused loss, on the same chemical/component basis; carry finalized history once. Under this row's owned stock protocol: carried D_V is only the actual consumed/lost original portion's attributable vector, posted directly with the retained physical/vector remainder and no new supplier call.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sodium_thiosulfate`
- Sources: `ghg-product-2011`

###### Acetic acid (`acetic_acid`)

Conditional actual stop-bath constituent; measured concentration and actual grade required.

Mandatory stock calculation linkage: this row acetic_acid shall execute calc_stock and calc_total through its owned protocol cp_acetic_acid, including actual original-portion attribution, physical/vector residuals, all-beneficiary guards and methodology-review conditions. Carried D_V is a direct vector posting, not native supplier quantity.

- Selected flow: Acetic acid
- Flow property / unit: Mass / kg
- Amount rule: q_native = eligible unexpanded portion of useful use + process spoilage + irreversible unused loss, on the same chemical/component basis; carry finalized history once. Under this row's owned stock protocol: carried D_V is only the actual consumed/lost original portion's attributable vector, posted directly with the retained physical/vector remainder and no new supplier call.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acetic_acid`
- Sources: `ghg-product-2011`

###### Ammonium iron(III) ethylenediaminetetraacetate (`ferric_edta`)

Conditional actual colour bleach constituent. A commercial mixture is not interchangeable with its single active ingredient; actual co-formulants and exact complex identity are gaps until declared.

Mandatory stock calculation linkage: this row ferric_edta shall execute calc_stock and calc_total through its owned protocol cp_ferric_edta, including actual original-portion attribution, physical/vector residuals, all-beneficiary guards and methodology-review conditions. Carried D_V is a direct vector posting, not native supplier quantity.

- Selected flow: Ammonium iron(III) ethylenediaminetetraacetate
- Flow property / unit: Mass / kg
- Amount rule: q_native = eligible unexpanded portion of useful use + process spoilage + irreversible unused loss, on the same chemical/component basis; carry finalized history once. Under this row's owned stock protocol: carried D_V is only the actual consumed/lost original portion's attributable vector, posted directly with the retained physical/vector remainder and no new supplier call.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ferric_edta`
- Sources: `ghg-product-2011`

###### Deionized water (`deionized_water`)

Conditional actual supplied deionized water for bath mixing or washing; tap water requires its own separate card.

- Selected flow: Deionized water
- Flow property / unit: Mass / kg
- Amount rule: q_native = measured supplied water mass * attributable share; no default density or wash rate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_deionized_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_deionized_water)
  - Upper: max(H_deionized_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for deionized_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Silver-halide photographic paper, unexposed (`photo_paper`)

Conditional actual wet photographic printing substrate.

Mandatory stock calculation linkage: this row photo_paper shall execute calc_stock and calc_total through its owned protocol cp_photo_paper, including actual original-portion attribution, physical/vector residuals, all-beneficiary guards and methodology-review conditions. Carried D_V is a direct vector posting, not native supplier quantity.

- Selected flow: Silver-halide photographic paper, unexposed
- Flow property / unit: Mass / kg
- Amount rule: q_native = eligible unexpanded useful use + spoilage + irreversible unused loss on matched gross product basis; finalized movements zero calls; original reporting-cohort prior vector once. Under this row's owned stock protocol: carried D_V is only the actual consumed/lost original portion's attributable vector, posted directly with the retained physical/vector remainder and no new supplier call.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_photo_paper`
- Sources: `ghg-product-2011`

###### Cyan aqueous pigment ink (`ink`)

Conditional actual digital-print ink; exact purchased grade and gross mixture basis required. Other ink colours and cartridges require separate cards and housing/charge measurements.

Mandatory stock calculation linkage: this row ink shall execute calc_stock and calc_total through its owned protocol cp_ink, including actual original-portion attribution, physical/vector residuals, all-beneficiary guards and methodology-review conditions. Carried D_V is a direct vector posting, not native supplier quantity.

- Selected flow: Cyan aqueous pigment ink
- Flow property / unit: Mass / kg
- Amount rule: q_native = eligible unexpanded useful use + spoilage + irreversible unused loss on matched gross product basis; finalized movements zero calls; original reporting-cohort prior vector once. Under this row's owned stock protocol: carried D_V is only the actual consumed/lost original portion's attributable vector, posted directly with the retained physical/vector remainder and no new supplier call.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ink`
- Sources: `ghg-product-2011`

###### Unexposed silver-halide transparency film (`slide_film`)

Conditional new slide preparation or copying stock; client originals remain custody, not new manufacture.

Mandatory stock calculation linkage: this row slide_film shall execute calc_stock and calc_total through its owned protocol cp_slide_film, including actual original-portion attribution, physical/vector residuals, all-beneficiary guards and methodology-review conditions. Carried D_V is a direct vector posting, not native supplier quantity.

- Selected flow: Unexposed silver-halide transparency film
- Flow property / unit: Mass / kg
- Amount rule: q_native = eligible unexpanded useful use + spoilage + irreversible unused loss on matched gross product basis; finalized movements zero calls; original reporting-cohort prior vector once. Under this row's owned stock protocol: carried D_V is only the actual consumed/lost original portion's attributable vector, posted directly with the retained physical/vector remainder and no new supplier call.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_slide_film`
- Sources: `ghg-product-2011`

###### Paper photographic sleeve (`sleeve`)

Conditional actual delivered sleeve; no assumed packaging format.

Mandatory stock calculation linkage: this row sleeve shall execute calc_stock and calc_total through its owned protocol cp_sleeve, including actual original-portion attribution, physical/vector residuals, all-beneficiary guards and methodology-review conditions. Carried D_V is a direct vector posting, not native supplier quantity.

- Selected flow: Paper photographic sleeve
- Flow property / unit: Mass / kg
- Amount rule: q_native = eligible unexpanded useful use + spoilage + irreversible unused loss on matched gross product basis; finalized movements zero calls; original reporting-cohort prior vector once. Under this row's owned stock protocol: carried D_V is only the actual consumed/lost original portion's attributable vector, posted directly with the retained physical/vector remainder and no new supplier call.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sleeve`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sleeve)
  - Upper: max(H_sleeve)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sleeve
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Accepted photographic processing order (`completed_order`)

Completed reference service, not one kilogram of photographs.

- Selected flow: Accepted photographic processing order
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_completed_order`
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

###### Spent silver-bearing thiosulfate fixer solution (`spent_fixer`)

Gross newly waste-designated fixer; silver component mass is not gross solution mass.

- Selected flow: Spent silver-bearing thiosulfate fixer solution
- Flow property / unit: Mass / kg
- Amount rule: q = measured new generation attributable to original cohort; zero supplier calls. Opening waste and adjustments never regenerate waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_spent_fixer`
- Sources: `epa-photo-1999`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_fixer)
  - Upper: max(H_spent_fixer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_fixer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent hydroquinone developer solution (`spent_developer`)

Gross actual developer waste, kept separate from fixer; chemistry-specific downstream treatment remains unresolved without operator evidence.

- Selected flow: Spent hydroquinone developer solution
- Flow property / unit: Mass / kg
- Amount rule: q = measured new generation attributable to original cohort; zero supplier calls. Opening waste and adjustments never regenerate waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_spent_developer`
- Sources: `epa-photo-1999`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_developer)
  - Upper: max(H_spent_developer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_developer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Silver-bearing photographic wash wastewater (`wash_effluent`)

Gross waterwash wastewater; neither retained custody nor automatic direct receiving-water discharge.

- Selected flow: Silver-bearing photographic wash wastewater
- Flow property / unit: Mass / kg
- Amount rule: q = measured new generation attributable to original cohort; zero supplier calls. Opening waste and adjustments never regenerate waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_wash_effluent`
- Sources: `epa-photo-1999`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_effluent)
  - Upper: max(H_wash_effluent)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_effluent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded processed silver-halide photographic paper (`printed_waste`)

Measured gross discarded photographic paper, separate from unprinted substrate and inkjet waste; actual refining/residue route remains a gap.

- Selected flow: Discarded processed silver-halide photographic paper
- Flow property / unit: Mass / kg
- Amount rule: q = measured new generation attributable to original cohort; zero supplier calls. Opening waste and adjustments never regenerate waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_printed_waste`
- Sources: `epa-photo-1999`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_printed_waste)
  - Upper: max(H_printed_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for printed_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Silver, to freshwater (`silver_discharge`)

Conditional measured direct release at an actual freshwater boundary; sewer transfers stay waste and require downstream model. Unknown fate is not freshwater or air.

- Selected flow: Silver, to freshwater
- Flow property / unit: Mass / kg
- Amount rule: q_direct = matched concentration * actual discharge volume with explicit unit conversion and cohort share; zero supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_silver_discharge`
- Sources: `epa-photo-1999`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_silver_discharge)
  - Upper: max(H_silver_discharge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for silver_discharge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite internal corrective processing and reporting (`followup`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`followup_electricity`)

Actual processing or separately timed internal follow-up electricity; no overlap between resource intervals.


Mandatory quantity and attribution rule for this row (original text preserved verbatim): q_native = measured kWh * 3.6 * attributable driver share, before eligible supplier expansion; calc_total applies once.

This row followup_electricity shall execute calc_electricity and calc_total through its owned protocol cp_followup_electricity, including every original guard, history and responsibility requirement. e_cohort is only the same original cohort's unnormalized native quantity before supplier expansion (MJ); e_display=e_cohort/Q is a derived final per-reference quantity display only. The display shall not feed supplier expansion or be divided by Q again. Allocate cohort-native quantities first, expand only eligible upstream product/service inputs against compatible S, retain direct quantities, carried vectors and this original reporting cohort's prior postings once, then divide the final sum by original Q once. Carried D_V is not e_cohort; it remains a direct posting under the original rule with zero new supplier calls.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: e_display = e_cohort / Q; e_cohort is this row's attributable unnormalized original-cohort native quantity in MJ; final per-reference display only.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

###### Desktop computer, complete system (`followup_desktop`)

Conditional actual desktop manufacture capacity draw; full physical configuration and supplier scope required. No new purchase does not prove absence.


Mandatory quantity and attribution rule for this row (original text preserved verbatim): Eligible native q_native = D only under calc_asset; carried D_V posts directly, finalized movements make zero new supplier calls.

This row followup_desktop shall execute calc_asset and calc_total through its owned protocol cp_followup_desktop, including every original guard, history and responsibility requirement. D_cohort is only the same original cohort's unnormalized native quantity before supplier expansion (Item(s)); D_display=D_cohort/Q is a derived final per-reference quantity display only. The display shall not feed supplier expansion or be divided by Q again. Allocate cohort-native quantities first, expand only eligible upstream product/service inputs against compatible S, retain direct quantities, carried vectors and this original reporting cohort's prior postings once, then divide the final sum by original Q once. Carried D_V is not D_cohort; it remains a direct posting under the original rule with zero new supplier calls.

- Selected flow: Desktop computer, complete system
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: D_display = D_cohort / Q; D_cohort is this row's attributable unnormalized original-cohort native quantity in Item(s); final per-reference display only.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_followup_desktop`
- Sources: `ghg-product-2011`

### Process: Actual outsourced fixer recovery (`treatment`)

#### Inputs

##### Product flows

###### Electrolytic silver recovery from spent thiosulfate fixer (`electrolytic_treatment`)

Conditional operator batch electrowinning: measured fixer input through pumping and cell operation to recovered cathode silver and desilvered liquid; electricity included in supplier boundary or separately recorded exactly once. Refining and liquid/residue downstream treatment are separate unresolved stages unless evidenced.

- Selected flow: Electrolytic silver recovery from spent thiosulfate fixer
- Flow property / unit: Mass of completed input / kg
- Amount rule: q_native = actual incremental completed gross fixer input for this technology; expand only q_native/S with compatible completed-input S; replace matched forecast once, receipt is not completion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_electrolytic_treatment`
- Sources: `epa-photo-1999`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electrolytic_treatment)
  - Upper: max(H_electrolytic_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for electrolytic_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Iron displacement silver recovery from spent thiosulfate fixer (`iron_treatment`)

Conditional actual steel-wool cartridge displacement: fixer inlet through iron-contact unit to silver-bearing solid and iron-bearing liquid; supplier includes measured steel wool and pumping, with no automatic refinery or final liquid treatment. It is an alternative to electrowinning for a separately identified portion, never two complete treatments for the same input.

- Selected flow: Iron displacement silver recovery from spent thiosulfate fixer
- Flow property / unit: Mass of completed input / kg
- Amount rule: q_native = actual incremental completed gross fixer input for this technology; expand only q_native/S with compatible completed-input S; replace matched forecast once, receipt is not completion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_iron_treatment`
- Sources: `epa-photo-1999`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_native | declared service scope | First subdivide actual processes and meters. Otherwise allocate each native pool using complete measured all-beneficiary causal drivers with units, failed/idle/rework responsibility and positive finite total; unknown is not zero. Native cohort quantities precede expansion. Only eligible unexpanded upstream product/service INPUT q_native may call a compatible finite positive supplier S once: (q_native/S)*E_supplier. Direct elementary outputs, waste generation, reference output, carried vectors and already-finalized physical movements make zero supplier calls. Add signed direct/carried and this reporting cohort original prior vectors once, then divide original positive finite Q once. Displayed per-reference quantities are derived displays, never a second division. | `ghg-product-2011` |
| allocation_asset | declared service scope | For every serial-linked manufacture stage validate finite nonnegative N0,R,C,d; 0<=R<=N0; 0<=d<=C; reconciled original quantity histories; finite signed V. Native R and already-expanded V are mutually exclusive portions; supplier S is distinct from V. Valid d=0 preserves all state without division even C=0. Positive d requires C>0: native D=R*d/C, R_next=R-D; carried D_V=V*d/C, V_next=V-D_V; C_next=C-d. Known-zero burden bypasses division after validation but decrements capacity for positive use. Prospective capacity revision changes C alone, preserving N0,R,V and finalized history. Actual retirement settles residual R/V once to evidenced responsible cohorts, never into an unallocated zero-output sink. Stock withdrawal/commissioning transfers lineage, not whole manufacture; no cloning R. Finalized history requires original beneficiary ID/Q, unique posting key and known quantity/vector/reference basis. Unknown history blocks cumulative totals, not by inventing historic factors. | `ghg-product-2011` |
| allocation_stock_recovery | declared service scope | Authored candidate accounting policy: on each compatible physical basis opening+additions=useful use+process spoilage+irreversible unused loss+closing plus measured signed transfers; account native manufacture of all consumed/lost portions, with finalized/carried portions excluded from new supplier calls. Gross ink/waste is not substrate/component mass. Recovery does not automatically grant avoided-silver credit. Separate recovered silver, desilvered liquid, resin/sludge and actual refining/downstream routes; no universal recovery percentage or emissions inferred from missing stock. EPA 1999 identifies historical technique examples only, not current law or actual operator performance.  Each chemical/material row and its owned protocol shall execute calc_stock, including actual original-portion carried draws, retained balances, transfer lineage and review guards; unused closing stock shall not be newly finalized.| `ghg-product-2011`; `epa-photo-1999` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completed_order | processing | accepted output | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; order manifest; acceptance and rejections; input ownership; authorized transformation; input/output media and sizes/counts/resolution; delivery; custody/return deadline; original Q; finite duties | Reconcile signed order specification, actual output and acceptance. | Item(s) | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_processing_electricity | processing | Electricity, alternating current | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; meter start/end and calibration; W and h if integration; measured kWh; complete all-beneficiary driver values and units and total; failed/idle/rework responsibility; exclusive-use evidence if applicable; physical supply boundary; voltage; actual resource intervals; supplier E_supplier and compatible S in MJ; line loss inclusions; original-cohort unnormalized derived e_cohort and raw-field lineage; final display e_display and once-only original-Q normalization lineage | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. This row processing_electricity shall execute calc_electricity and calc_total through its owned protocol cp_processing_electricity, including every original guard, history and responsibility requirement. e_cohort is only the same original cohort's unnormalized native quantity before supplier expansion (MJ); e_display=e_cohort/Q is a derived final per-reference quantity display only. The display shall not feed supplier expansion or be divided by Q again. Allocate cohort-native quantities first, expand only eligible upstream product/service inputs against compatible S, retain direct quantities, carried vectors and this original reporting cohort's prior postings once, then divide the final sum by original Q once. Carried D_V is not e_cohort; it remains a direct posting under the original rule with zero new supplier calls. | MJ | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_followup_electricity | followup | Electricity, alternating current | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; meter start/end and calibration; W and h if integration; measured kWh; complete all-beneficiary driver values and units and total; failed/idle/rework responsibility; exclusive-use evidence if applicable; physical supply boundary; voltage; actual resource intervals; supplier E_supplier and compatible S in MJ; line loss inclusions; original-cohort unnormalized derived e_cohort and raw-field lineage; final display e_display and once-only original-Q normalization lineage | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. This row followup_electricity shall execute calc_electricity and calc_total through its owned protocol cp_followup_electricity, including every original guard, history and responsibility requirement. e_cohort is only the same original cohort's unnormalized native quantity before supplier expansion (MJ); e_display=e_cohort/Q is a derived final per-reference quantity display only. The display shall not feed supplier expansion or be divided by Q again. Allocate cohort-native quantities first, expand only eligible upstream product/service inputs against compatible S, retain direct quantities, carried vectors and this original reporting cohort's prior postings once, then divide the final sum by original Q once. Carried D_V is not e_cohort; it remains a direct posting under the original rule with zero new supplier calls. | MJ | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_processing_desktop | processing | Desktop computer, complete system | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; serial and model; configuration including CPU and memory and storage and included peripherals where computing; original parent-stage and stock-to-asset mapping; N0; R; V; remaining C and capacity unit; actual d; all beneficiary drivers and units and total; failure/idle/rework responsibility; prior stage history and beneficiary/Q/posting keys; prospective revision evidence; retirement responsible cohorts and residual settlement key; original-cohort unnormalized derived D_cohort and raw-field lineage; final display D_display and once-only original-Q normalization lineage | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. This row processing_desktop shall execute calc_asset and calc_total through its owned protocol cp_processing_desktop, including every original guard, history and responsibility requirement. D_cohort is only the same original cohort's unnormalized native quantity before supplier expansion (Item(s)); D_display=D_cohort/Q is a derived final per-reference quantity display only. The display shall not feed supplier expansion or be divided by Q again. Allocate cohort-native quantities first, expand only eligible upstream product/service inputs against compatible S, retain direct quantities, carried vectors and this original reporting cohort's prior postings once, then divide the final sum by original Q once. Carried D_V is not D_cohort; it remains a direct posting under the original rule with zero new supplier calls. | Item(s) | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_followup_desktop | followup | Desktop computer, complete system | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; serial and model; configuration including CPU and memory and storage and included peripherals where computing; original parent-stage and stock-to-asset mapping; N0; R; V; remaining C and capacity unit; actual d; all beneficiary drivers and units and total; failure/idle/rework responsibility; prior stage history and beneficiary/Q/posting keys; prospective revision evidence; retirement responsible cohorts and residual settlement key; original-cohort unnormalized derived D_cohort and raw-field lineage; final display D_display and once-only original-Q normalization lineage | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. This row followup_desktop shall execute calc_asset and calc_total through its owned protocol cp_followup_desktop, including every original guard, history and responsibility requirement. D_cohort is only the same original cohort's unnormalized native quantity before supplier expansion (Item(s)); D_display=D_cohort/Q is a derived final per-reference quantity display only. The display shall not feed supplier expansion or be divided by Q again. Allocate cohort-native quantities first, expand only eligible upstream product/service inputs against compatible S, retain direct quantities, carried vectors and this original reporting cohort's prior postings once, then divide the final sum by original Q once. Carried D_V is not D_cohort; it remains a direct posting under the original rule with zero new supplier calls. | Item(s) | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_processor_asset | processing | Photographic film processing machine | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; serial and model; configuration including CPU and memory and storage and included peripherals where computing; original parent-stage and stock-to-asset mapping; N0; R; V; remaining C and capacity unit; actual d; all beneficiary drivers and units and total; failure/idle/rework responsibility; prior stage history and beneficiary/Q/posting keys; prospective revision evidence; retirement responsible cohorts and residual settlement key; original-cohort unnormalized derived D_cohort and raw-field lineage; final display D_display and once-only original-Q normalization lineage | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. This row processor_asset shall execute calc_asset and calc_total through its owned protocol cp_processor_asset, including every original guard, history and responsibility requirement. D_cohort is only the same original cohort's unnormalized native quantity before supplier expansion (Item(s)); D_display=D_cohort/Q is a derived final per-reference quantity display only. The display shall not feed supplier expansion or be divided by Q again. Allocate cohort-native quantities first, expand only eligible upstream product/service inputs against compatible S, retain direct quantities, carried vectors and this original reporting cohort's prior postings once, then divide the final sum by original Q once. Carried D_V is not D_cohort; it remains a direct posting under the original rule with zero new supplier calls. | Item(s) | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_hydroquinone | processing | Hydroquinone | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; physical opening stock; additions; useful use; process spoilage; irreversible unused loss; physical closing stock; component versus gross product basis; measured composition and density where used; incoming/outgoing paired transfers; batch IDs; original manufacture quantity; finalized quantities and beneficiary/Q/key; remaining eligible native quantity; signed carried vector; stock-to-asset parent and serial mapping ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units.  Execute calc_stock on actual original portions before calc_total; reconcile physical and ordered-vector balances, retain unused closing/transfer portions and flag missing mapping for methodology review.| kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_sodium_sulfite | processing | Sodium sulfite, anhydrous | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; physical opening stock; additions; useful use; process spoilage; irreversible unused loss; physical closing stock; component versus gross product basis; measured composition and density where used; incoming/outgoing paired transfers; batch IDs; original manufacture quantity; finalized quantities and beneficiary/Q/key; remaining eligible native quantity; signed carried vector; stock-to-asset parent and serial mapping ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units.  Execute calc_stock on actual original portions before calc_total; reconcile physical and ordered-vector balances, retain unused closing/transfer portions and flag missing mapping for methodology review.| kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_sodium_carbonate | processing | Sodium carbonate, anhydrous | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; physical opening stock; additions; useful use; process spoilage; irreversible unused loss; physical closing stock; component versus gross product basis; measured composition and density where used; incoming/outgoing paired transfers; batch IDs; original manufacture quantity; finalized quantities and beneficiary/Q/key; remaining eligible native quantity; signed carried vector; stock-to-asset parent and serial mapping ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units.  Execute calc_stock on actual original portions before calc_total; reconcile physical and ordered-vector balances, retain unused closing/transfer portions and flag missing mapping for methodology review.| kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_sodium_thiosulfate | processing | Sodium thiosulfate, pentahydrate | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; physical opening stock; additions; useful use; process spoilage; irreversible unused loss; physical closing stock; component versus gross product basis; measured composition and density where used; incoming/outgoing paired transfers; batch IDs; original manufacture quantity; finalized quantities and beneficiary/Q/key; remaining eligible native quantity; signed carried vector; stock-to-asset parent and serial mapping ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units.  Execute calc_stock on actual original portions before calc_total; reconcile physical and ordered-vector balances, retain unused closing/transfer portions and flag missing mapping for methodology review.| kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_acetic_acid | processing | Acetic acid | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; physical opening stock; additions; useful use; process spoilage; irreversible unused loss; physical closing stock; component versus gross product basis; measured composition and density where used; incoming/outgoing paired transfers; batch IDs; original manufacture quantity; finalized quantities and beneficiary/Q/key; remaining eligible native quantity; signed carried vector; stock-to-asset parent and serial mapping ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units.  Execute calc_stock on actual original portions before calc_total; reconcile physical and ordered-vector balances, retain unused closing/transfer portions and flag missing mapping for methodology review.| kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_ferric_edta | processing | Ammonium iron(III) ethylenediaminetetraacetate | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; physical opening stock; additions; useful use; process spoilage; irreversible unused loss; physical closing stock; component versus gross product basis; measured composition and density where used; incoming/outgoing paired transfers; batch IDs; original manufacture quantity; finalized quantities and beneficiary/Q/key; remaining eligible native quantity; signed carried vector; stock-to-asset parent and serial mapping ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units.  Execute calc_stock on actual original portions before calc_total; reconcile physical and ordered-vector balances, retain unused closing/transfer portions and flag missing mapping for methodology review.| kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_deionized_water | processing | Deionized water | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; calibrated water-meter readings; measured volume; water density and temperature if converting volume to kg; bath and washing intervals; all beneficiary drivers and units and total; idle/failed/rework responsibility | Use calibrated water meter or calibrated weighing; retain measured density/temperature if converting volume. | kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_photo_paper | processing | Silver-halide photographic paper, unexposed | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; physical opening stock; additions; useful use; process spoilage; irreversible unused loss; physical closing stock; component versus gross product basis; measured composition and density where used; incoming/outgoing paired transfers; batch IDs; original manufacture quantity; finalized quantities and beneficiary/Q/key; remaining eligible native quantity; signed carried vector; stock-to-asset parent and serial mapping ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units.  Execute calc_stock on actual original portions before calc_total; reconcile physical and ordered-vector balances, retain unused closing/transfer portions and flag missing mapping for methodology review.| kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_ink | processing | Cyan aqueous pigment ink | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; physical opening stock; additions; useful use; process spoilage; irreversible unused loss; physical closing stock; component versus gross product basis; measured composition and density where used; incoming/outgoing paired transfers; batch IDs; original manufacture quantity; finalized quantities and beneficiary/Q/key; remaining eligible native quantity; signed carried vector; stock-to-asset parent and serial mapping ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units.  Execute calc_stock on actual original portions before calc_total; reconcile physical and ordered-vector balances, retain unused closing/transfer portions and flag missing mapping for methodology review.| kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_slide_film | processing | Unexposed silver-halide transparency film | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; physical opening stock; additions; useful use; process spoilage; irreversible unused loss; physical closing stock; component versus gross product basis; measured composition and density where used; incoming/outgoing paired transfers; batch IDs; original manufacture quantity; finalized quantities and beneficiary/Q/key; remaining eligible native quantity; signed carried vector; stock-to-asset parent and serial mapping ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units.  Execute calc_stock on actual original portions before calc_total; reconcile physical and ordered-vector balances, retain unused closing/transfer portions and flag missing mapping for methodology review.| kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_sleeve | processing | Paper photographic sleeve | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; physical opening stock; additions; useful use; process spoilage; irreversible unused loss; physical closing stock; component versus gross product basis; measured composition and density where used; incoming/outgoing paired transfers; batch IDs; original manufacture quantity; finalized quantities and beneficiary/Q/key; remaining eligible native quantity; signed carried vector; stock-to-asset parent and serial mapping ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units.  Execute calc_stock on actual original portions before calc_total; reconcile physical and ordered-vector balances, retain unused closing/transfer portions and flag missing mapping for methodology review.| kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_spent_fixer | processing | Spent silver-bearing thiosulfate fixer solution | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; each waste original cohort ID and Q; gross waste identity and composition basis; onsite opening; transit opening; operator opening; newly generated; dispatch; receipt; actual completion; onsite/transit/operator closings; signed adjustments with source and destination and direction and time and parent AND segment IDs; exclusive base-versus-adjustment flag; paired departure/arrival; actual losses and unknown fate; operator technology and entry/exit stages; completion certificate; matched pending version and scope; incremental settlement key; recovered products and each residue destination | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. | kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_spent_developer | processing | Spent hydroquinone developer solution | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; each waste original cohort ID and Q; gross waste identity and composition basis; onsite opening; transit opening; operator opening; newly generated; dispatch; receipt; actual completion; onsite/transit/operator closings; signed adjustments with source and destination and direction and time and parent AND segment IDs; exclusive base-versus-adjustment flag; paired departure/arrival; actual losses and unknown fate; operator technology and entry/exit stages; completion certificate; matched pending version and scope; incremental settlement key; recovered products and each residue destination | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. | kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_wash_effluent | processing | Silver-bearing photographic wash wastewater | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; each waste original cohort ID and Q; gross waste identity and composition basis; onsite opening; transit opening; operator opening; newly generated; dispatch; receipt; actual completion; onsite/transit/operator closings; signed adjustments with source and destination and direction and time and parent AND segment IDs; exclusive base-versus-adjustment flag; paired departure/arrival; actual losses and unknown fate; operator technology and entry/exit stages; completion certificate; matched pending version and scope; incremental settlement key; recovered products and each residue destination | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. | kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_printed_waste | processing | Discarded processed silver-halide photographic paper | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; each waste original cohort ID and Q; gross waste identity and composition basis; onsite opening; transit opening; operator opening; newly generated; dispatch; receipt; actual completion; onsite/transit/operator closings; signed adjustments with source and destination and direction and time and parent AND segment IDs; exclusive base-versus-adjustment flag; paired departure/arrival; actual losses and unknown fate; operator technology and entry/exit stages; completion certificate; matched pending version and scope; incremental settlement key; recovered products and each residue destination | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. | kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_electrolytic_treatment | treatment | Electrolytic silver recovery from spent thiosulfate fixer | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; each waste original cohort ID and Q; gross waste identity and composition basis; onsite opening; transit opening; operator opening; newly generated; dispatch; receipt; actual completion; onsite/transit/operator closings; signed adjustments with source and destination and direction and time and parent AND segment IDs; exclusive base-versus-adjustment flag; paired departure/arrival; actual losses and unknown fate; operator technology and entry/exit stages; completion certificate; matched pending version and scope; incremental settlement key; recovered products and each residue destination | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. | kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_iron_treatment | treatment | Iron displacement silver recovery from spent thiosulfate fixer | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; each waste original cohort ID and Q; gross waste identity and composition basis; onsite opening; transit opening; operator opening; newly generated; dispatch; receipt; actual completion; onsite/transit/operator closings; signed adjustments with source and destination and direction and time and parent AND segment IDs; exclusive base-versus-adjustment flag; paired departure/arrival; actual losses and unknown fate; operator technology and entry/exit stages; completion certificate; matched pending version and scope; incremental settlement key; recovered products and each residue destination | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. | kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_silver_discharge | processing | Silver, to freshwater | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; actual silver species or analytical total-silver mapping; measured concentration and unit; matched discharge volume and unit; density if converting; sampling and discharge time; actual freshwater compartment; measured cohort share and complete driver basis; original reporting-cohort attribution; other silver in products and waste and stocks; detection limits | Reconcile traceable row-specific records and calibrated measurements; retain complete original scope and units. | kg | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |
| cp_followup_event | followup | nonexchange finite internal event register | traceable foreground record | current reporting cohort ID and original Q; original beneficiary cohort ID and original Q; source and interval ownership; actual process and supplier boundaries; row ID; property and unit; supplier S and inclusions; supplier E_supplier and vector component units/version; supplier geography and time; measured complete all-beneficiary driver values and units and total; failed/idle/rework responsibility or exclusive-use evidence; native/finalized/carried stage; prior posting key and quantity/vector basis; uncertainty; original event ID; contract deadline; work subject and use; performing resource interval; forecast version and segment; actual version; matching pending scope; incremental actual quantity; pending quantity; completion receipt; unique settlement key; cp_followup_electricity; cp_followup_desktop; actual server/hardware/hosting/network included/absent/finalized/gap evidence and supplier/account links; prior beneficiary IDs/Q and posting keys | Reconcile event versions against actual performing resource protocols, not purchased-session proxy. | event (nonexchange) | each batch and interval | complete original cohort and all linked finite-event intervals | actual site and operator/supplier boundaries | per reference flow | calibration and original invoices/logs; no fabricated defaults |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_total | all inventory rows | Allocate cohort-native quantities before expansion; B_cohort=sum eligible (q_native_j/S_j)*E_supplier_j + direct + carried + prior_reporting_cohort; result=B_cohort/Q once. Reference output=1 Item(s); no expansion of outputs/history. | current cohort ID; original Q; q_native_j; S_j; E_supplier_j; direct; carried; prior_reporting_cohort; unique posting keys | per-reference environmental vector | `ghg-product-2011` |
| calc_asset | processing_desktop; followup_desktop; processor_asset | For every serial-linked manufacture stage validate finite nonnegative N0,R,C,d; 0<=R<=N0; 0<=d<=C; reconciled original quantity histories; finite signed V. Native R and already-expanded V are mutually exclusive portions; supplier S is distinct from V. Valid d=0 preserves all state without division even C=0. Positive d requires C>0: native D=R*d/C, R_next=R-D; carried D_V=V*d/C, V_next=V-D_V; C_next=C-d. Known-zero burden bypasses division after validation but decrements capacity for positive use. Prospective capacity revision changes C alone, preserving N0,R,V and finalized history. Actual retirement settles residual R/V once to evidenced responsible cohorts, never into an unallocated zero-output sink. Stock withdrawal/commissioning transfers lineage, not whole manufacture; no cloning R. Finalized history requires original beneficiary ID/Q, unique posting key and known quantity/vector/reference basis. Unknown history blocks cumulative totals, not by inventing historic factors. | N0; R; V; C; d; original stage history; original beneficiary ID; original Q; prior posting keys; supplier S; supplier E_supplier; prospective C evidence; retirement responsibility | D or D_V and residual state | `ghg-product-2011` |
| calc_stock | each chemical and material input | Authored candidate accounting policy: on each compatible physical basis opening+additions=useful use+process spoilage+irreversible unused loss+closing plus measured signed transfers; account native manufacture of all consumed/lost portions, with finalized/carried portions excluded from new supplier calls. Gross ink/waste is not substrate/component mass. Recovery does not automatically grant avoided-silver credit. Separate recovered silver, desilvered liquid, resin/sludge and actual refining/downstream routes; no universal recovery percentage or emissions inferred from missing stock. EPA 1999 identifies historical technique examples only, not current law or actual operator performance.  Classify disjoint actual useful use, process spoilage and irreversible unused loss by original lot/manufacturing portion and mutually exclusive native/carried/finalized state. Only the pre-existing carried vector attributable to the actual consumed/lost original portion enters the current beneficiary/cohort; a new posting shall not finalize unused closing or transferred stock merely by relabeling it. Preserve already-finalized still-stocked history and original beneficiary/Q/key and quantity/vector basis. For each carried source portion record remaining physical M on this row's actual mass/component/gross-product basis and its corresponding finite signed ordered V with component identities/units and immutable original quantity/vector basis; record each actual attributed draw m, disjoint use/spoil/loss and complete all-beneficiary coverage. For an evidenced homogeneous original portion supporting proportional draws, validate finite M,m>=0 and m<=M before branching: m=0 preserves M,V without division even M=0; positive m requires M>0, D_V=(m/M)*V componentwise, M_next=M-m, V_next=V-D_V. Signed environmental V is not a nonnegative physical quantity; zero V still decrements M for positive valid m. Sequential beneficiary draws and transfers cannot exceed the source physical quantity or duplicate V. For an evidenced heterogeneous/specific-portion map, draw exactly the existing vector mapped to the actual consumed/lost original subportion and retain the physical/vector remainder; do not impose homogeneous averaging on mixtures, substitute gross solution for component mass, or interchange mass and length bases. Missing trustworthy split/map, incompatible units, inconsistent history or M=0 with unexplained residual V requires methodology review and prevents a complete result for this branch, not a zero result or invented factor. Paired returns/transfers move matched physical quantity and its existing vector by source debit/destination credit with original portion lineage/basis and unique segment keys, without a manufacturing call or cloned V; apply draws and transfer movements on their actual disjoint portions in event order. Never supplier-expand V. Consumable physical M cannot be revised as asset service capacity C; calc_asset remains unchanged. Post current D_V directly through calc_total and divide original Q only once.| physical opening; additions; useful use; process spoilage; irreversible unused loss; closing; signed transfers; component/gross basis; manufacture stage; finalized history; original beneficiary ID; original Q; posting keys; remaining native; carried vector ; calc_stock original lot/manufacturing subportion and mutually exclusive state map; carried source remaining physical M and row unit/component/gross basis; corresponding finite signed ordered V and component identities/units; immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible loss; complete all-beneficiary draw and transfer coverage; original beneficiary/cohort/Q and unique posting/segment keys; current D_V and retained M_next/V_next; paired source/destination quantity/vector debits/credits with event order; mapping/history review gaps| eligible native quantities, current carried D_V and conserved physical/vector remainder | `ghg-product-2011` |
| calc_custody | waste outputs and actual treatment inputs | Document custody and authorized operation separately: receipt of originals gives no automatic right to discard, duplicate, publish or retain them. Record owner instructions, returns and retention deadlines; returned/archived nonwaste originals are not waste generation. No assigned manufacture for client originals solely from custody. For each waste use original generating ID and Q, and independent onsite/transit/operator openings; closing onsite = opening + new generation - dispatch + signed onsite adjustments; transit = opening + dispatch - receipt + signed transit adjustments; operator pending = opening + receipt - completion + signed operator adjustments. Each adjustment needs source, destination, direction, time, parent AND segment IDs and exclusive base/adjustment classification. Paired internal debits/credits cancel; external loss fate stays explicit. Validate nonnegative intermediate compartments; no redispatch on final completion. | onsite opening; transit opening; operator opening; generation; dispatch; receipt; completion; signed adjustments; source; destination; direction; time; parent AND segment IDs; exclusive classification; original cohort ID; original Q; matched pending version; settlement keys | three custody closings and incremental completed input | `ghg-product-2011` |
| calc_electricity | processing_electricity; followup_electricity | kWh=W*h/1000 if integrated; MJ=kWh*3.6; q_native=MJ*driver_A/driver_total; retain native cohort MJ then calc_total once. | W; h; measured kWh; driver_A; all beneficiary drivers and units; driver_total; failed/idle/rework responsibility; current cohort ID; original Q; supplier S and inclusions; supplier geography and time | native cohort MJ | `ghg-product-2011` |
| calc_events | finite internal event register | Every finite internal correction/report event is a nonexchange register owned by its performing process, with contract deadline, original cohort ID/Q, forecast and actual versions, matched pending scope, resource protocol intervals and unique incremental settlement key. Actual completion replaces the matching remaining forecast once; cumulative completion never replaces remaining forecast while prior actuals remain. Electricity, actual hardware, hosting and network each need included/absent/finalized/gap evidence; no new purchase is not absence. Pending obligations remain visible, never discounted by equipment lifetime. | event ID; original cohort ID; original Q; deadline; forecast version; actual version; segment; matching pending scope; completed incremental quantity; pending quantity; performing resource protocols; unique key | actual increments and remaining duty | `ghg-product-2011` |
| calc_silver | silver_discharge | q_direct=concentration*matched discharge volume with explicit conversion and cohort share; measured species/compartment only; supplier calls=0. | concentration and unit; discharge volume and unit; species mapping; sampling and discharge time; freshwater boundary; cohort share; original cohort ID; original Q | direct silver mass | `epa-photo-1999` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_actual | all inventory rows | Require complete owned raw fields, calibrated units, actual process and supplier scope, original cohort/Q and uncertainty. No blank operand interpreted as zero. | `ghg-product-2011` |
| quality_history | history and finite duties | Immutable original beneficiary/Q/key and quantity/vector basis; separate incremental subtotal from cumulative result; retain unmatched pending duties and missing resources. | `ghg-product-2011` |
| quality_species | silver and chemicals | Chemical grade/hydration and mixture basis explicit; direct emissions need species, measurement, time and compartment; gross waste and elemental silver stay distinct. | `epa-photo-1999` |

### Synthetic conservation examples and limits

Synthetic arithmetic only, no measured industry factor, recipe or lifetime. Reporting cohort PHOTO-A has original Q=4 accepted orders of one expressly identical declared scope. Electricity pool=20 kWh: A driver=6 h, B=2 h, including 1 h A failed/rework and 1 h A idle responsibility; denominator=8 h. A native electricity=15 kWh=54 MJ. A separate internal follow-up event F-A with deadline T2 has two matched forecast segments v1: 2 and 3 kWh. Actual segment a1=2 kWh at T1 replaces only segment1; pending=3 kWh. At T2 actual a2=3 kWh replaces segment2: cumulative actual=5, pending=0; unique keys F-A/a1 and F-A/a2. No redispatch of received waste. Follow-up A electricity=18 MJ; current processing and follow-up intervals do not overlap. Supplier electricity S=9 MJ with synthetic E_supplier=2 U (U is an abstract signed environmental vector component unit, not kg CO2e); total electricity contribution=(54+18)/9*2=16 U. This represented example has unresolved actual desktop/server/hosting/network attribution, explicitly not absent; it is an electricity-only subtotal until those resources are resolved.

Separate asset challenge: synthetic processor stage N0=2 Item(s), original historical finalized quantity=0.8 Item(s) for PHOTO-A/Q=4/key hist-A, historically expanded at synthetic supplier v0 S=2 Item(s), E=10 U, giving 4 U; unchanged historical vector. R=1.2 Item(s), C=120 h, d_A=30 h and d_B=10 h sequentially. A D=0.3, R_next=0.9,C_next=90; B D=0.1,R_next=0.8,C_next=80. All draws from this same original processor manufacturing stage use its original synthetic v0 supplier S=2 Item(s), E=10 U: A new=1.5 U, B new=0.5 U; no revaluation of historic4 U. A different manufacturing technology requires a separate physical asset/manufacturing stage and lineage; it cannot replace the supplier basis of this original stage’s remainder. Original manufacture balances 0.8+0.3+0.1+0.8=2. Immediate retirement is alternative R=0.8 settlement to evidenced responsible cohorts, not reuse. Alternative prospective C=160 preserves R=0.8 and history; later d=40 gives D=0.2,R_next=0.6,C_next=120. Alternative carried account represents a separate original processor manufacturing stage with its own physical lineage, not the native stage above: original N0=2, all manufacture expanded to synthetic V_initial=8 U (its independent original v1 basis), prior draw=2 U to distinct PHOTO-C/Q=5/key hist-C; current R=0,V=6 U,C=120,d=30 gives D_V=1.5 U,V_next=4.5,C_next=90 and zero supplier calls. Do not add alternative carried and native branches. Valid zero-draw R=0.8,C=0,d=0 preserves state; positive draw fails until evidenced revision. All negative/nonfinite states fail before a zero branch.

Separate synthetic stock: PHOTO-A physical opening=10 kg unexposed photographic paper after 2 kg historical physical use; original manufacture=12 kg. Physical additions=2, useful=8, spoil=1, irreversible unused loss=1, closing=2: 10+2=8+1+1+2. Manufacturing ledger of 14 kg: historic used2 and still physically held2 had previously finalized4 kg, all benefiting PHOTO-A/Q4/key stock-hist-A, synthetic old whole-paper supplier S=2 kg,E=2 U -> prior4 U. Current consumed/lost10 kg contains finalized-held2 and unexpanded8; eligible8 kg uses distinct current synthetic whole-paper version S=2 kg,E=3 U ->12 U; remaining2 kg unexpanded. Reconcile manufacture finalized4+new8+remaining2=14. New consumption of finalized-held2 makes zero calls. The chemical/paper fate of unused loss is unknown, not air; 1 kg substrate spoilage is not 1 kg gross processed waste.

Separate fixer custody, original PHOTO-A/Q4: onsite opening1 kg, transit opening2, operator opening3; new generation10, dispatch8, receipt7, completion6. Intermediate closings onsite3, transit3, operator4 kg, total10 = opening6+generation10-completion6. Later dispatch3, receipt6, completion10 gives onsite0, transit0, operator0; second completed increment10 uses its own key and matches pending10, without redispatching already received material. Synthetic electrowinning supplier S=5 kg completed fixer input,E=4 U yields 6/5*4=4.8 U then 10/5*4=8 U. These gross fixer amounts are not silver mass; recovered silver/liquid/residue quantities and downstream fates remain unknown, so this is not a closed elemental-silver balance. Isolated paired-return challenge on a different adjustment ledger R-A/original PHOTO-R/Q3: operator2 kg, onsite0, transit0; operator return departure1 -> operator1, transit1; arrival1 -> transit0, onsite1, operator1. Same parent R-A and segment ret1, signed operator -1/transit+1 then transit-1/onsite+1, exclusive adjustment, zero generation/completion/manufacture; never pool into PHOTO-A base.

Synthetic newly represented subtotal for PHOTO-A native branch only: electricity16 + current processor1.5 + current stock12 + completed recovery12.8 =42.3 U; known PHOTO-A original historical4+4=8 U carried once -> cumulative represented50.3 U; final once-only original Q normalization=50.3/4=12.575 U per reference flow. It is a limited represented subtotal, not a complete service footprint: missing performing computer/hardware/hosting/network resources, actual other chemistry and downstream recovery outputs remain gaps. Other beneficiary histories do not enter PHOTO-A; if actual historical basis is unknown, cumulative total is unavailable.

Independent explicitly synthetic carried-paper challenge, not part of PHOTO-A or its 12.575 U subtotal: an evidenced homogeneous original source portion P-C has M=1 kg unexposed paper, native R=0 and pre-existing V=(10 xU,-2 yU), ordered components abstract_x in xU and abstract_y in yU, with an unchanged original 1 kg/vector basis. Actual current useful use=0.25 kg, spoilage=loss=0 for PHOTO-P/original Q=2/key P-C/draw1; no other beneficiary or transfer. calc_stock gives D_V=(2.5 xU,-0.5 yU), M_next=0.75 kg, V_next=(7.5 xU,-1.5 yU), zero new supplier calls; 1=0.25+0.75 and each vector component is conserved. Posting all V now and marking the still-unused 0.75 kg finalized is inadmissible, even though aggregate vector conservation alone would hold. A later paired transfer of the retained 0.75 kg moves exactly that retained vector with the same original basis, never a second current draw. m=0 preserves state; valid positive m with zero V still reduces M; an unsubstantiated heterogeneous split or M=0 with unexplained V requires methodology review rather than this homogeneous calculation. These are abstract method checks, not actual masses, factors or chemical recipes.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | declared service scope | Require every qualifier and current cohort ID/original Q. Service count support does not establish service flow identity. Reject unverified UUID adoption, incompatible S, duplicate postings, missing source/unit/boundary fields and overlap. Missing chemistry, measured direct-species fate, downstream routes, actual computing resources or finalized history remain explicit completeness gaps; no full footprint claim.  Enforce calc_stock carried-portion guards; reject premature finalization of unused stock, duplicate vector draws/transfers and invented heterogeneous mappings; unresolved quantity/vector mapping prevents a complete branch result.| `ghg-product-2011` |
| validate_events | declared service scope | Every finite internal correction/report event is a nonexchange register owned by its performing process, with contract deadline, original cohort ID/Q, forecast and actual versions, matched pending scope, resource protocol intervals and unique incremental settlement key. Actual completion replaces the matching remaining forecast once; cumulative completion never replaces remaining forecast while prior actuals remain. Electricity, actual hardware, hosting and network each need included/absent/finalized/gap evidence; no new purchase is not absence. Pending obligations remain visible, never discounted by equipment lifetime. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory candidate for a declared service scope |
| downstream_use | secondary_dataset; background_dataset after independent qualification |
| allowed_use | Attributed service modelling with complete qualifiers and disclosed gaps |
| excluded_use | Unqualified full footprint; universal photo package; avoided-silver credit; legal compliance; methodology approval; comparison across unmatched functional strata |
| required_metadata | All reference qualifiers; actual site/time/chemistry; original cohort/Q; supplier S/version/boundary; stock/assets/history; custody; finite-event resources and versions |
| required_quality_disclosure | UUID and evidence gaps; pending routes/duties; incremental/cumulative scope; resource overlap checks and uncertainty |
| update_trigger | Changed chemistry/equipment/output quality, supplier boundary, duty, new actual completion or verified identity |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC Ver.3.0 Explanatory Notes, 30 June2025, complete PDF pages413,431-434,522-524; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification identity and adjacent exclusions only; no chemical recipe, factor or LCA allocation evidence. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), read PDF pages29-31,33-40,44,62-66 (printed27-29,31-38,42,60-64); https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Read service reference, transparent boundary/process map, allocation and disclosure principles only. Detailed stock, capacity, event/custody rules are authored candidate implementation, not quoted standard requirements or full-standard conformance. |
| epa-photo-1999 | official_guidance | US EPA, RCRA in Focus: Photo Processing, EPA530-K-99-002, January1999, PDF pages1,12-15 (printed10-13); https://www.epa.gov/sites/default/files/2015-01/documents/photofin.pdf | Historical conditional silver-recovery techniques and separation of streams only; no current legal status, universal chemistry, numeric yield, factor or operator performance adopted. |
