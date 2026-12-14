---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-televisions-radios-video-cassette-recorders-and-r-c43d84fa
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Rental of home entertainment equipment and pre-recorded audio media

## 1. Scope and Applicability

This category covers cross-brand non-financial leasing, renting or hiring of electrical/electronic home entertainment equipment: stereo systems, amplifiers, speakers, tape decks, televisions, radios, VCRs and similar equipment; and pre-recorded audio records, sound cassettes, audio CDs and similar accessories. An audio-only disc and a video/game disc are distinguished by actual recorded function, not carrier name.

Rental duration does not affect classification under the parent division; the hour package is an authored measurement convention, not a classification threshold.

Keep separate strata for display (LED LCD, OLED, CRT, CCFL LCD and other actual technologies), audio amplification/reproduction, broadcast reception, magnetic/optical playback or recording, and physical audio-content access. Neither TV-only coverage nor exclusion of all media represents this category. A duty can be a precisely specified functional set; its component assets and bundled accessories do not multiply output.

Pre-recorded video tapes/discs and video games are outside this category under CPC 73220; commercial radio/television/telecommunication equipment belongs to the commercial-equipment boundary; financial leasing, equipment sales, standalone repair, broadcasting and streaming-content services are different outputs. Necessary actual purchased support remains an input, not excluded merely because its supplier has another classification.

The display report supports historical component repair, polymer/flame-retardant separation and dismantling considerations only. It supplies no audio/media-wide inventories, rental lifetimes, guarantee defaults, current law, fixed recycling rates or automatic avoided-production credits. Audio/media, legacy CRT/CCFL and other technology quantities and actual treatment routes require configuration-specific primary evidence; missing evidence is a disclosed gap rather than removal from scope.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-televisions-radios-video-cassette-recorders-and-r-c43d84fa |
| classification_refs | CPC 3.0:73210 |
| covered_products | Home AV equipment and pre-recorded audio media/accessories across brands; all functional strata in section 1 |
| excluded_products | Pre-recorded video/game media (73220); commercial telecom equipment; financial leases; standalone sale, repair, broadcast/streaming outputs |
| representative_product | One declared functional rental duty, not one fixed brand, model or technology |
| production_route | Owned or evidenced purchased-subrental supply with actual assets, qualified availability, operation/repair and fates |
| market_state | Operational home entertainment equipment or playable physical audio media made available without transfer of ownership |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fulfilled availability of one explicitly specified home-entertainment function or physical-audio-content duty |
| How much | One qualified duty for one elapsed hour; separate same-stratum denominator Q, not viewing hours or number of contracts |
| How well | Declared compatible configuration, actual capability and acceptance quality; display size/resolution/luminance, acoustic reproduction/recording specifications, broadcast standard or media title/format/playability as applicable |
| How long or cycle | 3600 elapsed seconds within the stated half-open observation window; trace actual time zone and UTC endpoints; no fixed-month/year duration |
| reference_flow_link | rental_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fulfilled home-entertainment rental duty-hour package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum and promised duty composition; asset/media identifiers and actual technology/material/chemistry; performance and quality acceptance including content/format where relevant; fulfilled availability intervals and physical conflict/replacement records; observation window time zone endpoints and elapsed calendar convention; owned versus purchased subrental slices and supplier boundary; actual powered use modes and user responsibility; asset original reference capacity phases postings and idle capacity; period versus completed-life/prospective-life boundary and obligations; repair replacement packaging transport and actual end-of-life route |

Declare all qualifiers in foreground metadata. The count property counts this explicitly defined package; it does not establish an official service identity or a universal item/time equivalence. Equipment duty and content duty may form one declared basket only with a reproducible composition and no duplicate component output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| duty_measure | rental_output | Qualified duration and package count | s; Item(s) | Q=sum_s union(fulfilled qualified intervals for duty s)/ (3600 s/package). Clip actual endpoints and union replacements for each promised duty; count distinct simultaneous multi-asset duties only when each has independent physical capability. No zero or unknown Q normalization. |
| energy_measure | op_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter kWh*3.6=MJ; measured W times seconds /3600000=kWh. Sum actual disjoint device-state durations and support pools before attribution. No nominal operating-hour default. |
| native_units | all inventory rows | Original native exchange dimensions | Item(s); kg; h; t km; vehicle km | Counts, media rental periods, repair events, mass and distance are not interchangeable. Measure native original asset quantities, shipments and actual feeds; convert only with observed dimensions and compatible supplier R. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable original equipment/media and support-asset manufacture references, used-asset prior postings, actual service procurement and the observed duty window |
| starting_condition_role | Foreground service inventory with explicitly included full-life asset and obligation shares |
| product_classification_scope | Home entertainment equipment and pre-recorded audio scope in UNSD CPC 73210 parent/leaf and adjacent exclusions |
| recursive_input_rule | Purchased same-category subrental is one separately evidenced supplier service at compatible R; do not recursively recreate its included owned manufacture or claim zero upstream burden |
| upstream_dataset_requirement | Verified supplier scope/configuration, original physical R>0, manufacture/use/treatment cut, attribution basis and evidence; absent data remain gaps |
| disclosure | Function strata, observation/lifetime/scenario distinction, Q, actual use responsibility, capital phases/idle, uncovered participant support, technologies and pending fates |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_lifecycle | all processes | Include manufacture of rented equipment, media and necessary accessories, support assets, delivery/returns, cleaning/testing, repairs, actual operation, attributable support and retirement. Preserve full-life responsibility across owners/users; a used asset is not automatically burden-free. The PCR explicitly includes capital although the cited product-GHG standard does not require all such non-attributable flows. | ghg-product-2011 |
| b_use | operation | Include actual electricity and other evidenced physical use necessary for the qualified rental function wherever paid by lessor or lessee, with measured/surveyed use modes and scenario limits. Do not infer all customer household electricity, broadband, content viewing, travel or independent purchases are caused by rental. Add specific service/activity rows for actual incremental attributable participant activity and mark unresolved quantities. | ghg-product-2011 |
| b_overlap | all inventory rows | Supplier reference R must be finite, positive and unit/configuration compatible. Choose one owner for each manufacture, use, repair, transport, treatment and residue boundary; disaggregate only uncovered portions. Whole-asset supplier vectors retain original asset size/reference, never the attributed slice as R. No duplicate component inventories, supplier-contained electricity, fuel, empty travel, emissions or treatment. | ghg-product-2011 |
| b_future | capital; repair; retirement | Declare observed period, completed whole life or prospective full life. Future maintenance/replacement/retirement obligations require evidenced quantities/scenarios and uncertainty or explicit gaps. Allocate native lifetime obligations to all responsible beneficiaries with compatible lifetime capacity before matching period Q; do not load all retirement into retirement-year customers. Replace a prior scenario with actual outcome or a conserved versioned delta, never add both. | ghg-product-2011 |
| b_routes | retirement | Treatment cards are conditional authored candidates, not proof of route occurrence or current technology availability. Match actual feed, moisture, coating, polymer, additives, lamp state and component-removal cut. Cover all actual recovered fractions and downstream rejects, slag/dust, ash/APC residues, wastewater and sludge within supplier scope or separate exact cards/gaps. Dispatch does not establish actual treatment. No automatic recycling credit or unverified hazardous release assumption. | jrc-displays-2020 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| capital | Owned equipment, media and support capital | required | Always assess owned assets; if none demonstrate purchased-only supply | Owned equipment, media and support capital | native original asset quantities and phased capacity |
| service | Contracted availability and purchased support | required | All fulfilled and unsuccessful promised duties | Contracted availability and purchased support | Q qualified duty-hour packages; native purchased service |
| operation | Operation, cleaning, packaging and administration | required | Collect actual activity or evidenced absence by row | Operation, cleaning, packaging and administration | native MJ or kg |
| repair | Component replacement | conditional | Actual replacement or prospective obligation | Component replacement | native items by configuration |
| logistics | Delivery, collection and empty repositioning | conditional | Actual attributable movement | Delivery, collection and empty repositioning | loaded t km separate from empty vehicle km |
| retirement | Waste custody and actual treatment | required | Assess actual and future asset/media/consumable fates; document absence/pending | Waste custody and actual treatment | kg dispatched separate from compatible kg actually treated |

Every card is conditional on real occurrence, except the required reference output. An absent exchange needs evidence, not a fabricated zero. Listed assets are specific starting candidates: actual other equipment, active speakers, alternative media substrates, battery chemistry, repair parts or fates require additional equally specific cards. Important amount ranges are unresolved and must come from compatible foreground collection; no source-free numerical screening range is used to imply coverage.

### Process: Owned equipment, media and support capital (`capital`)

#### Inputs

##### Product flows

###### LED-backlit LCD television (`asset_led_tv`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


LED-backlit LCD display duty; record panel size/resolution, luminance and power modes

- Selected flow: LED-backlit LCD television
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_led_tv)
  - Upper: max(H_asset_led_tv)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_led_tv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### OLED television (`asset_oled_tv`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


OLED display duty; distinguish panel construction and ageing

- Selected flow: OLED television
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_oled_tv)
  - Upper: max(H_asset_oled_tv)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_oled_tv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### CRT television (`asset_crt_tv`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


CRT display duty; retain leaded glass and actual hazardous components

- Selected flow: CRT television
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_crt_tv)
  - Upper: max(H_asset_crt_tv)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_crt_tv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### CCFL-backlit LCD television (`asset_ccfl_tv`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


CCFL display duty; identify lamp mercury and intact/broken state

- Selected flow: CCFL-backlit LCD television
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_ccfl_tv)
  - Upper: max(H_asset_ccfl_tv)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_ccfl_tv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Stereo audio amplifier (`asset_amplifier`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Home stereo amplification duty; record output specification and loading

- Selected flow: Stereo audio amplifier
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_amplifier)
  - Upper: max(H_asset_amplifier)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_amplifier
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passive loudspeaker (`asset_speaker`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Passive acoustic reproduction duty; active speakers need a separate configuration-specific card

- Selected flow: Passive loudspeaker
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_speaker)
  - Upper: max(H_asset_speaker)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_speaker
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Home radio receiver (`asset_radio`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Broadcast audio reception duty; record reception standard and powered configuration

- Selected flow: Home radio receiver
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_radio)
  - Upper: max(H_asset_radio)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_radio
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Home audio cassette deck (`asset_tape_deck`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Audio cassette reproduction/recording duty; disclose actual mechanism

- Selected flow: Home audio cassette deck
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_tape_deck)
  - Upper: max(H_asset_tape_deck)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_tape_deck
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Home video cassette recorder (`asset_vcr`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Video cassette playback/recording equipment duty; rented pre-recorded video content is outside this category

- Selected flow: Home video cassette recorder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_vcr)
  - Upper: max(H_asset_vcr)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_vcr
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Home audio compact-disc player (`asset_cd_player`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Audio compact-disc playback duty; other similar players remain in scope with specific additional cards

- Selected flow: Home audio compact-disc player
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_cd_player)
  - Upper: max(H_asset_cd_player)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_cd_player
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Phonograph record player (`asset_turntable`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Audio record reproduction duty; record drive/pickup configuration

- Selected flow: Phonograph record player
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_turntable)
  - Upper: max(H_asset_turntable)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_turntable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pre-recorded PVC audio phonograph record (`asset_vinyl_record`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Audio-content physical-media availability duty; verify actual substrate, title, duration and condition

- Selected flow: Pre-recorded PVC audio phonograph record
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_vinyl_record)
  - Upper: max(H_asset_vinyl_record)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_vinyl_record
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pre-recorded PET-backed audio cassette (`asset_audio_cassette`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Audio-content physical-media availability duty; record tape coating, case and spool scope

- Selected flow: Pre-recorded PET-backed audio cassette
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_audio_cassette)
  - Upper: max(H_asset_audio_cassette)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_audio_cassette
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pre-recorded polycarbonate audio compact disc (`asset_audio_cd`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Audio-content physical-media availability duty; record coating and case scope; video/game discs are separate

- Selected flow: Pre-recorded polycarbonate audio compact disc
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_audio_cd)
  - Upper: max(H_asset_audio_cd)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_audio_cd
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Infrared remote control (`asset_remote`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Accessory necessary to the declared main duty; no extra duty output when bundled

- Selected flow: Infrared remote control
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_remote)
  - Upper: max(H_asset_remote)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_remote
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Insulated copper audio interconnect cable (`asset_cable`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Accessory for the declared system; count original length/configuration consistently

- Selected flow: Insulated copper audio interconnect cable
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_cable)
  - Upper: max(H_asset_cable)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rental-equipment warehouse building (`asset_warehouse`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Owned storage/support building; original building reference and actual occupied/idle capacity

- Selected flow: Rental-equipment warehouse building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_warehouse)
  - Upper: max(H_asset_warehouse)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_warehouse
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rental-administration desktop computer (`asset_computer`)

Mandatory quantity derivation: From cp_capital, apply phase_capital to original native N0 and evidenced phase drivers; native attributable B -> normalize_once B/Q -> supplier_expansion once at original compatible R. No life, mass or utilisation default.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Owned administration hardware; distinguish other clients and idle capacity

- Selected flow: Rental-administration desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_computer)
  - Upper: max(H_asset_computer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_computer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Contracted availability and purchased support (`service`)

#### Inputs

##### Product flows

###### LED-backlit LCD television subrental service (`subrental_tv`)

Mandatory quantity derivation: From cp_service, independently collect accepted native service hours/events, subdivide duties then native_attribution only if shared; B -> normalize_once B/Q -> supplier_expansion once at compatible service R. No owned-capital amortisation.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Only externally purchased LCD television rental hours; other subrental functions require independent specific rows. Mutually exclusive with owned manufacture for the same duty slice.

- Selected flow: LED-backlit LCD television subrental service
- Flow property / unit: Duration / h
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subrental_tv)
  - Upper: max(H_subrental_tv)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for subrental_tv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Stereo amplifier repair service (`outsourced_repair`)

Mandatory quantity derivation: From cp_service, independently collect accepted native service hours/events, subdivide duties then native_attribution only if shared; B -> normalize_once B/Q -> supplier_expansion once at compatible service R. No owned-capital amortisation.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Only purchased amplifier repair events with an evidenced positive supplier reference and specified repair content. For other outsourced equipment repairs add specific cards.

- Selected flow: Stereo amplifier repair service
- Flow property / unit: Repair event count / repair event
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_outsourced_repair)
  - Upper: max(H_outsourced_repair)
  - Unit: repair event
  - Basis: Per reference flow, independently screened by qa_matched_records for outsourced_repair
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Fulfilled home-entertainment rental duty-hour package (`rental_output`)

Mandatory quantity derivation: 1 Item(s) of the defined one-duty-hour package; Q comes from duty_hours and cp_service. Reference output is excluded from purchased/treatment inventory expansion.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


One defined function at qualified performance, physically available for one elapsed hour. Reference output is not a purchased exchange.

- Selected flow: Fulfilled home-entertainment rental duty-hour package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Operation, cleaning, packaging and administration (`operation`)

#### Inputs

##### Product flows

###### Alternating current (`op_electricity`)

Mandatory quantity derivation: From cp_operation, collect this exact native quantity, convert units, apply disjoint native_attribution only when shared; attributable B -> normalize_once B/Q -> supplier_expansion once. Already-attributed quantities bypass another share.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Actual device on/standby/off, testing, storage and attributable administration electricity; preserve separate meters and state durations. Exclude supplier-contained power.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_op_electricity)
  - Upper: max(H_op_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for op_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`water`)

Mandatory quantity derivation: From cp_operation, collect this exact native quantity, convert units, apply disjoint native_attribution only when shared; attributable B -> normalize_once B/Q -> supplier_expansion once. Already-attributed quantities bypass another share.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Only actual cleaning water crossing this boundary; cleaning wastewater is separate.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Isopropyl alcohol (`isopropanol`)

Mandatory quantity derivation: From cp_operation, collect this exact native quantity, convert units, apply disjoint native_attribution only when shared; attributable B -> normalize_once B/Q -> supplier_expansion once. Already-attributed quantities bypass another share.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Only actual cleaning consumption and irreversible loss/discard from previously unposted lots; record composition and avoid treating solvent waste as air emission.

- Selected flow: Isopropyl alcohol
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_isopropanol)
  - Upper: max(H_isopropanol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for isopropanol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polyester microfibre cleaning cloth (`cloth`)

Mandatory quantity derivation: From cp_reusable, original dry/conditioned native mass M0_kg and a conserved residual/capacity phase give reusable_mass B_kg=M0_kg*f_r*d_r/C_r; bypass consumable issue and any second native_attribution. Then normalize_once B_kg/Q -> supplier_expansion once at the original compatible mass reference R_kg. This is manufacture-burden-equivalent kg, not mass physically consumed at each issue; physical loss/retirement is tracked separately.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Reusable cleaning cloth; burden follows evidenced service capacity, actual replacement and final fate.

- Selected flow: Polyester microfibre cleaning cloth
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reusable`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloth)
  - Upper: max(H_cloth)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cloth
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Corrugated cardboard carton (`carton`)

Mandatory quantity derivation: From cp_reusable, original dry/conditioned native mass M0_kg and a conserved residual/capacity phase give reusable_mass B_kg=M0_kg*f_r*d_r/C_r; bypass consumable issue and any second native_attribution. Then normalize_once B_kg/Q -> supplier_expansion once at the original compatible mass reference R_kg. This is manufacture-burden-equivalent kg, not mass physically consumed at each issue; physical loss/retirement is tracked separately.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Trace original carton manufacture mass through repeated use; a real replacement opens a new original-mass lot, not a repurchase at each issue. Physical loss/retirement and its fate remain separate from manufacture-burden allocation.

- Selected flow: Corrugated cardboard carton
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reusable`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_carton)
  - Upper: max(H_carton)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for carton
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Low-density polyethylene wrapping film (`film`)

Mandatory quantity derivation: From cp_operation, collect this exact native quantity, convert units, apply disjoint native_attribution only when shared; attributable B -> normalize_once B/Q -> supplier_expansion once. Already-attributed quantities bypass another share.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Actual film consumed or irreversibly lost; separate stock and return lots.

- Selected flow: Low-density polyethylene wrapping film
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_film)
  - Upper: max(H_film)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for film
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Isopropyl alcohol, emission to air (`ipa_air`)

Mandatory quantity derivation: From cp_operation, independently evidenced attributable elementary mass E -> normalize_once E/Q only; no product/treatment supplier expansion and no unexplained residual as air.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Only independently evidenced solvent evaporated across the foreground air boundary; collected solution and unexplained balance residual are not emissions.

- Selected flow: Isopropyl alcohol, emission to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ipa_air)
  - Upper: max(H_ipa_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ipa_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Component replacement (`repair`)

#### Inputs

##### Product flows

###### LED-backlit LCD replacement panel assembly (`panel`)

Mandatory quantity derivation: From cp_repair, collect this exact native quantity, convert units, apply disjoint native_attribution only when shared; attributable B -> normalize_once B/Q -> supplier_expansion once. Already-attributed quantities bypass another share.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Matched replacement assembly only; no whole-television repurchase for the same repair.

- Selected flow: LED-backlit LCD replacement panel assembly
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_panel)
  - Upper: max(H_panel)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for panel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television replacement power circuit board (`power_board`)

Mandatory quantity derivation: From cp_repair, collect this exact native quantity, convert units, apply disjoint native_attribution only when shared; attributable B -> normalize_once B/Q -> supplier_expansion once. Already-attributed quantities bypass another share.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Actual compatible board replacement; supplier assembly includes embedded components.

- Selected flow: Television replacement power circuit board
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_power_board)
  - Upper: max(H_power_board)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for power_board
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television replacement main circuit board (`main_board`)

Mandatory quantity derivation: From cp_repair, collect this exact native quantity, convert units, apply disjoint native_attribution only when shared; attributable B -> normalize_once B/Q -> supplier_expansion once. Already-attributed quantities bypass another share.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Actual main-board replacement; configuration and supplier scope required.

- Selected flow: Television replacement main circuit board
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_main_board)
  - Upper: max(H_main_board)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for main_board
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rubber audio-tape drive belt (`belt`)

Mandatory quantity derivation: From cp_repair, collect this exact native quantity, convert units, apply disjoint native_attribution only when shared; attributable B -> normalize_once B/Q -> supplier_expansion once. Already-attributed quantities bypass another share.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Actual tape-mechanism repair; identify elastomer and dimensions.

- Selected flow: Rubber audio-tape drive belt
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_belt)
  - Upper: max(H_belt)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for belt
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Audio compact-disc optical pickup assembly (`pickup`)

Mandatory quantity derivation: From cp_repair, collect this exact native quantity, convert units, apply disjoint native_attribution only when shared; attributable B -> normalize_once B/Q -> supplier_expansion once. Already-attributed quantities bypass another share.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Actual compatible CD-player repair.

- Selected flow: Audio compact-disc optical pickup assembly
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pickup)
  - Upper: max(H_pickup)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for pickup
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alkaline zinc-manganese dioxide cell (`alkaline_cell`)

Mandatory quantity derivation: From cp_repair, collect this exact native quantity, convert units, apply disjoint native_attribution only when shared; attributable B -> normalize_once B/Q -> supplier_expansion once. Already-attributed quantities bypass another share.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Actual remote/radio consumable cell; chemistry and casing scope; not a lithium-ion substitute.

- Selected flow: Alkaline zinc-manganese dioxide cell
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_alkaline_cell)
  - Upper: max(H_alkaline_cell)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for alkaline_cell
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Delivery, collection and empty repositioning (`logistics`)

#### Inputs

##### Product flows

###### Road freight transport of rental equipment (`loaded_freight`)

Mandatory quantity derivation: From cp_logistics, apply freight_separation in this card's native unit; already trip-attributed quantities bypass another share; native B -> normalize_once B/Q -> supplier_expansion once. Do not add supplier-contained empty travel.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Purchased loaded freight; record shipment mass excluding vehicle and segment distance. Declare whether supplier covers empty return.

- Selected flow: Road freight transport of rental equipment
- Flow property / unit: Goods transport (mass*distance) / t km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_loaded_freight)
  - Upper: max(H_loaded_freight)
  - Unit: t km
  - Basis: Per reference flow, independently screened by qa_matched_records for loaded_freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Empty light-van repositioning service (`empty_van`)

Mandatory quantity derivation: From cp_logistics, apply freight_separation in this card's native unit; already trip-attributed quantities bypass another share; native B -> normalize_once B/Q -> supplier_expansion once. Do not add supplier-contained empty travel.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Only actual empty van legs outside freight-supplier scope; compatible distance supplier required. No loaded mass multiplier.

- Selected flow: Empty light-van repositioning service
- Flow property / unit: Vehicle distance / vehicle km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_empty_van)
  - Upper: max(H_empty_van)
  - Unit: vehicle km
  - Basis: Per reference flow, independently screened by qa_matched_records for empty_van
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste custody and actual treatment (`retirement`)

#### Inputs

##### Product flows

###### Manual dismantling and depollution service for waste LED-backlit LCD television (`treat_lcd`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_lcd_tv; actual route evidence is mandatory, not established by the historical source. Whole weighed LED LCD television before dismantling; supplier closure includes panel, PCB, polymers, metals and actual residues.

- Selected flow: Manual dismantling and depollution service for waste LED-backlit LCD television
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_lcd)
  - Upper: max(H_treat_lcd)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_lcd
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mercury-lamp removal and dismantling service for waste CCFL LCD television (`treat_ccfl`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_ccfl_tv; actual route evidence is mandatory, not established by the historical source. Whole CCFL television with intact/broken lamp evidence; mercury lamp recovery/residual closure must be explicit.

- Selected flow: Mercury-lamp removal and dismantling service for waste CCFL LCD television
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_ccfl)
  - Upper: max(H_treat_ccfl)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_ccfl
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### CRT separation and depollution service for waste CRT television (`treat_crt`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_crt_tv; actual route evidence is mandatory, not established by the historical source. Whole CRT television; separate panel/funnel leaded glass, phosphor dust and PCB; verify downstream glass route and hazardous residue closure.

- Selected flow: CRT separation and depollution service for waste CRT television
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_crt)
  - Upper: max(H_treat_crt)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_crt
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Manual dismantling service for waste stereo amplifier (`treat_amp`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_amplifier; actual route evidence is mandatory, not established by the historical source. Actual amplifier feed with transformer, PCB and casing inventory; copper/metal/plastic fractions and unrecovered residue remain assigned.

- Selected flow: Manual dismantling service for waste stereo amplifier
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_amp)
  - Upper: max(H_treat_amp)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_amp
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Manual dismantling service for waste home VCR (`treat_vcr`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_vcr; actual route evidence is mandatory, not established by the historical source. Actual VCR feed; motor, tape transport, PCB and casing with downstream residues.

- Selected flow: Manual dismantling service for waste home VCR
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_vcr)
  - Upper: max(H_treat_vcr)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_vcr
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical material-recovery service for waste PVC phonograph record (`treat_vinyl`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_vinyl; actual route evidence is mandatory, not established by the historical source. Verified PVC disc without separately removed sleeve; actual grinding/sorting and compatible additives; contaminants/rejects require a downstream owner.

- Selected flow: Mechanical material-recovery service for waste PVC phonograph record
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_vinyl)
  - Upper: max(H_treat_vinyl)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_vinyl
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical separation and polymer-recovery service for waste audio CD (`treat_cd`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_audio_cd; actual route evidence is mandatory, not established by the historical source. Polycarbonate audio CD with measured coating and label scope, case excluded when separately posted; actual delamination/sorting residues.

- Selected flow: Mechanical separation and polymer-recovery service for waste audio CD
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_cd)
  - Upper: max(H_treat_cd)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_cd
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Controlled incineration service for waste PET audio tape (`treat_tape`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_cassette; actual route evidence is mandatory, not established by the historical source. PET tape fraction after documented case/spool removal; metal coating and moisture measured; case/spool and ash/APC residue closure required. Whole cassette cannot use tape-only reference.

- Selected flow: Controlled incineration service for waste PET audio tape
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_tape)
  - Upper: max(H_treat_tape)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_tape
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Copper-smelter recovery service for waste television PCB (`treat_pcb`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_pcb; actual route evidence is mandatory, not established by the historical source. Removed measured television PCB accepted by actual copper-smelter route; metallic fractions, slag, dust and offgas treatment are supplier-owned or explicit gaps.

- Selected flow: Copper-smelter recovery service for waste television PCB
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_pcb)
  - Upper: max(H_treat_pcb)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_pcb
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical and hydrometallurgical recovery service for waste alkaline cell (`treat_alkaline`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_alkaline; actual route evidence is mandatory, not established by the historical source. Actual alkaline Zn/MnO2 cell, not lithium-ion; verify plant acceptance, electrolyte wastewater, filter cake and metal output closure.

- Selected flow: Mechanical and hydrometallurgical recovery service for waste alkaline cell
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_alkaline)
  - Upper: max(H_treat_alkaline)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_alkaline
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pulping-recycling service for waste corrugated carton (`treat_carton`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_carton; actual route evidence is mandatory, not established by the historical source. Actual moisture/contamination and accepted paper fraction; rejects/sludge fate covered.

- Selected flow: Pulping-recycling service for waste corrugated carton
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_carton)
  - Upper: max(H_treat_carton)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_carton
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical recycling service for waste LDPE film (`treat_film`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_film; actual route evidence is mandatory, not established by the historical source. Actual single-polymer LDPE film after sorting, contamination/moisture recorded; washing wastewater/reject closure.

- Selected flow: Mechanical recycling service for waste LDPE film
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_film)
  - Upper: max(H_treat_film)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_film
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Controlled incineration service for waste isopropyl-alcohol solution (`treat_solvent`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_solvent; actual route evidence is mandatory, not established by the historical source. Actual collected non-air solvent solution with water content; plant acceptance, combustion/offgas/ash/APC scope closed.

- Selected flow: Controlled incineration service for waste isopropyl-alcohol solution
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_solvent)
  - Upper: max(H_treat_solvent)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_solvent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Activated-sludge treatment with secondary clarification service for cleaning wastewater (`treat_water`)

Mandatory quantity derivation: From cp_retirement, use actual compatible kg feed treated; separate scenarios/pending, and replacement of previous scenario. Apply disjoint obligation attribution -> native B -> normalize_once B/Q -> supplier_expansion once. Close technology-specific residues without another supplier expansion of already-contained fate.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Authored conditional technology candidate for waste_wastewater; actual route evidence is mandatory, not established by the historical source. Only actual conventional aerobic activated-sludge treatment followed by secondary clarification, for accepted wet cleaning wastewater with measured COD, IPA/other solvent content, moisture and toxicity. Verify operator acceptance and compatible R in kg accepted wet influent; no assumed solvent concentration limit or removal efficiency. Supplier scope must own aeration/clarification, treated effluent and its discharge inventory, waste activated sludge/scum and their actual treatment; uncovered effluent, sludge or residues require exact cards/gaps. Actual alternative treatment technologies remain in scope with separate exact candidate cards and evidence, never automatically represented by this route.

- Selected flow: Activated-sludge treatment with secondary clarification service for cleaning wastewater
- Flow property / unit: Mass / kg feed treated
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_water)
  - Upper: max(H_treat_water)
  - Unit: kg feed treated
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Waste LED-backlit LCD television (`waste_lcd_tv`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste LED-backlit LCD television
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_lcd_tv)
  - Upper: max(H_waste_lcd_tv)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_lcd_tv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste CCFL-backlit LCD television (`waste_ccfl_tv`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste CCFL-backlit LCD television
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_ccfl_tv)
  - Upper: max(H_waste_ccfl_tv)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_ccfl_tv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste CRT television (`waste_crt_tv`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste CRT television
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_crt_tv)
  - Upper: max(H_waste_crt_tv)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_crt_tv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste stereo amplifier (`waste_amplifier`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste stereo amplifier
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_amplifier)
  - Upper: max(H_waste_amplifier)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_amplifier
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste home video cassette recorder (`waste_vcr`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste home video cassette recorder
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_vcr)
  - Upper: max(H_waste_vcr)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_vcr
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste PVC phonograph record (`waste_vinyl`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste PVC phonograph record
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_vinyl)
  - Upper: max(H_waste_vinyl)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_vinyl
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste PET-backed audio cassette (`waste_cassette`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste PET-backed audio cassette
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cassette)
  - Upper: max(H_waste_cassette)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cassette
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste polycarbonate audio compact disc (`waste_audio_cd`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste polycarbonate audio compact disc
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_audio_cd)
  - Upper: max(H_waste_audio_cd)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_audio_cd
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste television printed circuit board (`waste_pcb`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste television printed circuit board
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_pcb)
  - Upper: max(H_waste_pcb)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_pcb
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste alkaline zinc-manganese dioxide cell (`waste_alkaline`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste alkaline zinc-manganese dioxide cell
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_alkaline)
  - Upper: max(H_waste_alkaline)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_alkaline
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste corrugated cardboard carton (`waste_carton`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste corrugated cardboard carton
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_carton)
  - Upper: max(H_waste_carton)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_carton
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste LDPE wrapping film (`waste_film`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste LDPE wrapping film
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_film)
  - Upper: max(H_waste_film)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_film
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste isopropyl-alcohol cleaning solution (`waste_solvent`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Waste isopropyl-alcohol cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_solvent)
  - Upper: max(H_waste_solvent)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_solvent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cleaning wastewater (`waste_wastewater`)

Mandatory quantity derivation: From cp_retirement, measured dispatched native kg -> disjoint lifetime/period obligation attribution -> B -> normalize_once B/Q for a waste ledger only; NEVER supplier-expand this dispatch. Record pending storage; actual treatment uses a separate card.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Conditional actual dispatched stream with sampling/custody cut, composition, moisture and component-removal state; no burden expansion on dispatch. Other real waste requires its own specific row.

- Selected flow: Cleaning wastewater
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_wastewater)
  - Upper: max(H_waste_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Mercury, emission to air (`mercury_air`)

Mandatory quantity derivation: From cp_retirement, independently evidenced attributable elementary mass E -> normalize_once E/Q only; no product/treatment supplier expansion and no unexplained residual as air.

Original collection and normalization context: per reference flow; one qualified same-stratum duty-hour package


Only actual independently measured/justified release from broken CCFL lamps in own custody, identified by source/stream/event and compartment. Reconcile the separate contained-Hg and matching gross-stream balances in cp_retirement; dispatch contains only the measured post-release remaining Hg. Do not add supplier-contained releases, collected Hg waste or whole lamp mass, or subtract this air loss again from measured dispatch.

- Selected flow: Mercury, emission to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_mercury_air)
  - Upper: max(H_mercury_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for mercury_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_stage | all inventory rows | Each quantity has one typed owner: raw record -> native conversion -> disjoint attribution -> attributable native B -> B/Q -> optional supplier expansion. Direct/already-attributed quantities bypass shared attribution. Expanded environmental vectors I are not native B and cannot be fed back into capital or divided by Q again. | ghg-product-2011 |
| a_shared | shared pools | First subdivide by direct records. For a positive shared pool T use B=T*d_target/sum(d_all), with finite nonnegative complete drivers including all products, unsuccessful work and idle capacity; denominator positive and target bounded. Zero pool bypasses division; unknown positive pool remains unresolved. Do not allocate a second time after trip allocation or supplier allocation. Rent/revenue is not a universal physical driver. | ghg-product-2011 |
| a_capital | capital | For each original native asset quantity N0, phase p freezes both opening residual fraction f_p and remaining capacity C_p; allocate B_p,t=N0*f_p*d_p,t/C_p. Require finite N0>0, C_p>0, 0<=f_p<=1 and complete disjoint nonnegative beneficiary/idle drivers with sum(d)<=C_p. Idle is retained, not silently reassigned to fulfilled hours. Life revision uses a full versioned restatement or a conserved remaining phase, never re-amortizes the original total after previous postings. Retirement residual is N0*f_p minus ALL current-phase postings, including idle. Whole-history allocations plus residual equal N0. | ghg-product-2011 |
| a_services | service | Purchased subrental hours and repair events are independently collected native services with their own supplier R and scope. Do not run owned-capital residual allocation on purchased services. Split owned versus subrental duty slices before attribution; one fulfilled duty never receives both complete supply routes. | ghg-product-2011 |
| a_material | operation; repair | Materials use lot opening/receipt/return/closing ledgers AND child prior-posting state. Newly post upstream supply only for previously unposted consumed mass plus attributable irreversible loss/discard; partly consumed parent lots post only consumed/lost child quantity. Unused unposted remainder retains burden on transfer; previously posted internal recovery/return is not new supply. Net supply deducting unused returns cannot also grant a return output credit. Reusable cloth/carton manufacture follows a_reusable rather than this consumable path; a replacement opens a separate original-mass lot. | ghg-product-2011 |
| a_vector | all inventory rows | After native attribution use I_ref=sum_purchased[(B_i/Q)/R_i*V_i]+sum_actual_treatment[(B_j/Q)/R_j*V_j]+sum_direct[E_k/Q]+sum_inherited[H_l/Q or H_l_ref]. Purchased and treatment sets are disjoint; V is already expanded supplier inventory at declared positive R; direct elementary quantities have no supplier expansion. H_l is an unnormalized attributable expanded total; H_l_ref is already normalized at exactly compatible Q and is retained unchanged. Unknown inherited basis is unresolved. Exclude reference output and waste-dispatch ledgers from these sums. Pending treatment remains a gap or tagged scenario later replaced, never treated mass inferred from dispatch. | ghg-product-2011 |
| a_reusable | cloth; carton | Keep reusable supplies separate from consumed/lost materials. For weighed original mass M0_kg on the compatible supplier dry/conditioned basis, phase r freezes BOTH residual manufacture-burden fraction f_r and evidenced remaining service capacity C_r; B_kg=M0_kg*f_r*d_r/C_r. All inputs finite, M0_kg>0, C_r>0, f_r in [0,1]; target/other beneficiaries, failed and idle drivers are complete, disjoint, nonnegative and sum<=C_r. Native output remains manufacture-burden-equivalent kg, not physically consumed kg and not the item-capital rule. Prior-period postings plus ALL current-phase allocations and residual conserve original mass; life revision updates residual and remaining capacity together. Unallocated obligations at early loss/retirement use a conserved versioned restatement across responsible lifetime beneficiaries/idle accounts or remain an explicit attribution gap, never disappear. Repeated issue is not repurchase/reallocation; replacement opens a separate original-mass lot. No second shared fraction after this allocation. | ghg-product-2011 |

The equations are authored accounting implementations of the stated boundary and conservation logic; the cited method supports unit/boundary/allocation principles, not these exact formulae. Reuse, resale proceeds, recoverability or recovered mass alone create no avoided-primary-production credit. Any separate co-product allocation requires documented physical relation and consistent boundary.

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_capital | capital | assets | serialised asset and obligation phase ledger | asset ID; function; original N0 and supplier R; manufacture/acquisition/retirement dates; actual configuration; original life/capacity evidence; prior postings; phase f_p and C_p; start/end timestamps; all duty/failed/idle driver intervals; revision/version; future obligation records | Reconcile serial register, component/media composition and supplier manufacture scope; derive capacity and target drivers from non-overlapping elapsed intervals or independently justified wear metrics. Check prior owner burden and preserve original-size supplier reference. Freeze residual and capacity together at every revision. Mandatory derivation and reconciliation before delivery: Use phase_capital on native original N0; never reconstruct asset counts from impact vectors. Native allocated obligations have separate evidence/scenario postings; Q normalization follows once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); s; h; dimensionless fraction | At acquisition, each interval, phase revision and retirement | Complete asset history plus declared observation window and future scenarios | All actual rental and supporting assets, including idle and failed duties | per reference flow | Supplier original reference; serial custody; complete phase/idle ledger; finite capacity and conservation evidence |
| cp_service | service | duty output and purchased services | contract, acceptance, substitution and supplier-service log | duty ID; functional stratum; promised asset set; asset IDs; capability/condition test; promised and fulfilled UTC endpoints; observation window/time zone; outages/cancellations; substitution overlap; conflicting commitments; subrental provider/hours; repair service content/events; supplier R/scope | Link every promised duty to actual capable equipment/media. Union alternative replacement intervals for the SAME duty; clip to [start,end) window, subtract unfulfilled/out-of-quality intervals, and reject one physical asset covering incompatible simultaneous commitments. Independently collect purchased subrental hours and repair events from service acceptance; invoices alone do not prove physical output. Mandatory derivation and reconciliation before delivery: Q=sum over independent same-stratum duties of unioned qualified seconds/(3600 s/package); no duty multiplier for accessories/replacements. Service quantities use actual accepted h/events -> disjoint attribution -> native B -> B/Q; no owned-capital allocation. Unknown/nonpositive Q blocks normalization, zero output retains raw burden. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | s; h; Item(s); repair event | Each duty/change and service acceptance | Actual elapsed intervals, UTC; calendar years use actual leap/day lengths, no 30-day month defaults | All fulfilled, failed, cancelled, replacement, multi-asset and purchased slices | per reference flow | Capability tests; acceptance and outage logs; physical conflict audit; supplier service reference; denominator reconstruction |
| cp_operation | operation | electricity and consumed supplies; direct air release | meter, powered-mode, material-lot and solvent-custody records | meter start/end; power W and mode seconds if no meter; source/site/provider; device ID; attributable support pools and complete drivers; material lot opening/receipts/returns/closing kg; child prior-posting state; consumed/lost/discarded kg; separately captured solvent kg; independently evidenced air release; packaging reuse counts | Read matched meters or measure all powered modes and elapsed durations, including idle/test/standby where attributable. Weigh or reconcile exact lots, separating previous postings and unused transfers. Quantify actual direct IPA air release using defensible measurement or validated evaporation accounting; unexplained residual is a gap. Match sampling cut for wastewater and solvent waste. Mandatory derivation and reconciliation before delivery: Convert kWh*3.6 -> MJ, or sum W*seconds/3600000 -> kWh; then disjoint attribution once gives B, then B/Q. Consumed/lost material newly posted supply follows a_material, not gross purchases alone; reusable cloth/carton manufacture mass is allocated only by cp_reusable and a_reusable, never reposted here per issue. Direct air E/Q has no supplier expansion. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; W; s; MJ; kg | Meter interval and each lot/event | Same observation window; future operation scenarios separately tagged | Devices in lessee/lessor custody and attributable support sites | per reference flow | Calibration; state durations; provider/source disclosure; lot balances and prior postings; absence proof; independent emission evidence |
| cp_repair | repair | replacement parts | configuration-specific parts and work-order ledger | asset ID; failed component; replacement part serial/configuration; quantity; installation and removal date; supplier R/scope; in-stock unused return; posted child state; removed waste mass; future replacement evidence | Link compatible parts to real work orders; count actually consumed/lost previously unposted parts and preserve removed parts for waste custody. Split internal repair material from outsourced repair already covering the part. Match alkaline chemistry; other batteries and components require precise new cards or named gaps. Mandatory derivation and reconciliation before delivery: Native part quantities -> direct or shared attribution -> B -> B/Q -> compatible supplier expansion once. Future obligations are separately conserved over lifetime beneficiaries; actual replacements replace the forecast posting. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg | Each repair and future scenario update | Asset life with period/future distinction | Actual workshops and supplier repair coverage | per reference flow | Work order; part specification; chemistry; supplier boundary; waste transfer and forecast reconciliation |
| cp_logistics | logistics | loaded and empty movement | shipment and vehicle-segment log | segment ID; loaded/empty status; goods kg; distance km; all consignments; vehicle type; supplier reference/scope; empty-return coverage; direct prior attribution | Weigh rental goods/packaging actually on each loaded leg; use route evidence. Record uncovered empty legs separately with actual vehicle-distance supplier. For participant collection require incremental purpose/occupancy evidence and specific passenger/vehicle path; no assumed attribution of entire trip. Mandatory derivation and reconciliation before delivery: Loaded native t km=sum(kg/1000*km), then shared attribution only if not already trip/consignment attributed. Empty native vehicle km=sum uncovered empty km, no mass factor; never add km to t km. Both separate B/Q and compatible R expansion. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; km; t km; vehicle km | Each physical segment | Declared window and actual return legs | All delivery/return carriers and consignments | per reference flow | Shipment mass; route/empty logs; supplier boundary; complete beneficiaries |
| cp_retirement | retirement | waste and treatment; mercury release | waste-custody, feed-acceptance and treatment certificate | row/asset ID; condition; chemistry/material; moisture; component-removal cut; opening storage; generation; receipts; dispatch; actual treated feed; closing storage; date/plant/technology; recovered fractions; residues and supplier closure; scenario replaced; independent Hg air quantity; source/stream/event IDs; gross-stream and contained-Hg opening/generated/received/dispatch/closing quantities; paired external/component transfers; independently evidenced other non-dispatch losses; supplier-release ownership | Weigh dispatch at a documented custody cut; collect actual accepted/treated feed at compatible technology separately, with pending storage and in-transit records. Tape-only feed excludes removed case/spool; CCFL lamps/Hg, CRT glass/phosphor, PCB metallurgy, coated polymers and media need actual feed acceptance and downstream fraction evidence. Direct Hg release is measured separately, never an unexplained balance remainder. Mandatory derivation and reconciliation before delivery: Gross own-stream closing=opening+generation+receipts-measured dispatch-other paired external transfers-independently evidenced own air loss-other evidenced non-dispatch loss, all at matching stream/custody cuts. Separately, contained-Hg closing=Hg_opening+Hg_generated+Hg_received-Hg_in_measured_dispatch-Hg_other_paired_external_transfers-Hg_own_air-Hg_other_non_dispatch_loss; all Hg terms are kg Hg linked by source/stream/event IDs. Recovered Hg in dispatch is already Hg_in_measured_dispatch, never subtracted again; internal component transfers cancel within the same aggregate. Gross losses and contained-Hg losses describe the same event, not two deductions from one ledger. Downstream closing=opening+received-actually treated-other evidenced transfers/losses at its boundary. Dispatch remains the original measured quantity, never adjusted again by the balance or own Hg release; actual downstream feed/Hg uses post-release custody evidence. Supplier-contained releases are excluded from mercury_air. Native actual treatment feed (not whole dispatched mass by assumption) -> obligation attribution -> B -> B/Q -> treatment supplier expansion once; direct Hg E/Q only. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg gross waste; kg actual treated feed; kg Hg | Every dispatch, receipt, treatment and scenario replacement | Asset life and reporting window separately; pending/future tagged | Own custody and actual downstream plants; each residue owner | per reference flow | Weighbridge/custody certificates; actual plant feed/technology/receipt; treatment completion separately from dispatch; all recovery/residue closure; pending scenario registry |
| cp_reusable | operation | reusable cloth and carton manufacture-mass shares | identified reusable mass, service-opportunity and cross-period burden ledger | reusable ID; cloth/carton row ID; original dry/conditioned mass M0_kg; original supplier mass R_kg and moisture basis; acquisition/issue/return/replacement/wash/retirement events; total service-capacity evidence; prior-period postings; phase residual f_r; simultaneously frozen remaining C_r; complete target/other beneficiary/failed/idle opportunity drivers d_r; physical lost kg; paired transfer IDs; version | Weigh original cloth/carton and verify the same dry/conditioned basis as supplier inventory. Trace the same physical item through issues and returns across periods; establish total/remaining capacity from evidenced service opportunities, durable cycles or duration, with one matching driver dimension per phase, never sum cycles and hours. Independently record washing, maintenance and fate; existing water/electricity cards collect only actual attributable portions not supplier-contained. Actual detergent, purchased laundering, cloth wear release and terminal treatment require exact additional cards or explicit gaps. Mandatory derivation and reconciliation before delivery: Apply reusable_mass only to native manufacture mass; current-phase opening mass-equivalent M0_kg*f_r less ALL current-phase allocations gives closing residual, reconciled with earlier-phase postings to original M0_kg. Never count each issue/return as new mass supply; physical mass loss is separate from allocated manufacture burden. Already-attributed B_kg is divided by Q and expanded at original mass R_kg once, with no further shared attribution. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | native kg; cycles or h matching same-phase capacity; dimensionless fraction | Every issue/return/wash/loss/phase revision and period close | Complete multi-period history of the same reusable item and evidenced remaining capacity | Cleaning/storage/use sites; all beneficiary and idle accounts | per reference flow | Calibrated mass/moisture basis; reuse IDs; capacity evidence; complete beneficiary/idle ledger; prior postings and cross-period conservation; actual washing/fate evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| duty_hours | rental_output | Q=sum unioned qualified duty seconds/(3600 s/package); union substitutions within same duty, clip window, exclude unfulfilled intervals; require finite Q>0. | cp_service; fulfilled intervals | Q packages | ghg-product-2011 |
| native_attribution | all inventory rows | B=direct native quantity, or T*d_target/sum(d_all) for positive shared T; complete disjoint drivers include failed/idle. T=0 bypasses division; missing positive pool unresolved. | cp_capital; cp_service; cp_operation; cp_reusable; cp_repair; cp_logistics; cp_retirement | B in each original native unit | ghg-product-2011 |
| phase_capital | asset_led_tv, asset_oled_tv, asset_crt_tv, asset_ccfl_tv, asset_amplifier, asset_speaker, asset_radio, asset_tape_deck, asset_vcr, asset_cd_player, asset_turntable, asset_vinyl_record, asset_audio_cassette, asset_audio_cd, asset_remote, asset_cable, asset_warehouse, asset_computer | d_phase_target=d_p,t (the single driver for target beneficiary t in phase p); B_p,t=N0*f_p*d_phase_target/C_p; freeze phase residual and capacity together, all finite, N0>0 and C_p>0, f_p in [0,1], sum drivers<=C_p; residual=N0*f_p-sum ALL current-phase B. Reconcile whole history separately. | cp_capital; N0; f_p; d_phase_target; C_p | native asset B; retained idle and residual | ghg-product-2011 |
| freight_separation | loaded_freight; empty_van | Loaded=sum(m_goods_kg/1000*distance_km) t km; empty=sum uncovered empty distance km in vehicle km, separately. Apply shares only once. | cp_logistics; kg; km | two independent native exchange quantities | ghg-product-2011 |
| normalize_once | all inventory rows | x_ref=B/Q for native product/treatment/ledger quantity or E/Q for direct elementary quantity; H/Q only for unnormalized attributable expanded H; already normalized compatible H_ref unchanged; reference output=1 package. | B; E; H; H_ref; Q; cp_service | typed normalized quantity or retained vector | ghg-product-2011 |
| supplier_expansion | all inventory rows | Only disjoint purchased-product and actual-treatment x_ref expand as x_ref/R*V with finite compatible R>0 and verified supplier V. Exclude direct elementary quantities, dispatch ledger, inherited expanded vectors and reference output. Apply final typed sum a_vector; no second division or vector-to-native conversion. | x_ref; R; V; cp_capital; cp_service; cp_operation; cp_reusable; cp_repair; cp_logistics; cp_retirement | I_ref by environmental exchange and compatible dimension | ghg-product-2011 |
| reusable_mass | cloth; carton | B_kg=M0_kg*f_r*d_r/C_r; finite inputs, M0_kg>0, C_r>0, f_r in [0,1]; complete matching-dimension disjoint nonnegative drivers sum<=C_r. Phase residual=M0_kg*f_r-sum ALL current-phase B_kg; reconcile prior phases plus current allocations/residual to M0_kg. Physical loss and manufacture-burden mass-equivalent are separate; no second share. | cp_reusable; M0_kg; f_r; d_r; C_r | native manufacture-burden-equivalent B_kg and retained phase mass-equivalent | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all inventory rows | Official UUID/support chain or exact unresolved field; translated concrete names and actual configuration; no version in canonical UUID | Official direct payload and reference links; original supplier specification |
| dq_complete | all processes | Complete actual ownership and physical flows including idle/failed, customer-powered use, future obligations and uncovered residues. Missing quantities/ranges remain evidence gaps, never zeros. | Process/row occurrence matrix, native ledgers, supplier closure and scenario registry |
| dq_time | all collection protocols | Aligned elapsed interval/site/function; actual chronology, repairs, phase revisions and lifetime scenario uncertainty disclosed | Original timestamps, calibration, source scope and versioned postings |

### Authored synthetic conservation examples

For one promised duty, A is qualified for 9000 s and replacement B for 6300 s with 900 s overlap. Union=14400 s, Q=14400/(3600 s/package)=4 packages, not 4.25. Two genuinely independent physical duties with the same capability may each count; one asset cannot fulfill conflicting commitments. A purchased subrental slice of 4500 s is 1.25 h; supplier R=2 h means 0.625 supplier reference before Q, not an owned-asset fraction.

Original N0=2 assets; prior closed phases posted 0.6 asset-equivalent, hence f_p=0.7. Remaining capacity is derived from 14 retained slots*300 h/slot=4200 h. Current target driver=3 slots*280 h=840 h; other beneficiaries=1960 h; idle=1400 h, sum=4200 h. Target B=2*0.7*840/4200=0.28 assets, others=0.653333..., idle=0.466666...; phase total=1.4 and residual=0 after all phase postings. History 0.6+1.4=2. If retiring after only target is posted, residual=1.4-0.28=1.12; after the other and idle postings, subtract those too. At Q=210, target native=0.001333... assets/package. Supplier V at R=2 original assets uses 0.000666...*V, not an R based on target share.

A 3600 W-hour equivalent mode log is not assumed: measured 80 W for 4500 s and 2 W for 10800 s gives (80*4500+2*10800)/3600000=0.106 kWh=0.3816 MJ. At Q=4, 0.0954 MJ/package; expand once at supplier R=1 MJ. A loaded 18 kg shipment over 35 km=0.63 t km; uncovered empty van return 14 km stays 14 vehicle km. At Q=4 these are 0.1575 t km and 3.5 vehicle km/package, never summed.

A previously unposted IPA lot opens at 5 kg, receives 3 kg, returns 1 kg unused and closes at 4 kg: net receipts=3-1=2 kg, available mass before subtracting closing stock=5+2=7 kg, and consumed/lost mass=7-4=3 kg; 7 kg is not net receipts. If 0.4 kg IPA content of that 3 kg is captured in solution (total wet solution mass is collected separately) and 2.6 kg is independently evidenced air release, new upstream supply posts 3 kg; do not turn the captured 0.4 kg into extra input or air. Dispatch of 12 kg waste with 8 kg actually treated leaves 4 kg pending downstream (opening zero, no other transfers); only 8 kg expands actual treatment. At Q=20 the dispatch ledger is 0.6 kg/package and treatment is 0.4 kg feed/package; the 4 kg gap is not assumed zero treatment.

A reusable cleaning-cloth lot has original dry mass M0_kg=2.4 kg and evidenced capacity 120 service opportunities. Period 1 has target 30, other beneficiaries 20 and idle 10 opportunities, posting 0.6, 0.4 and 0.2 kg manufacture-burden-equivalent respectively: 1.2 kg posted and 1.2 kg remains, not 1.2 kg physically consumed. At revision, updated evidence freezes BOTH f_r=0.5 and remaining C_r=90 opportunities. Period 2 target driver derives from 4 actual slots*7 uses=28 opportunities, others=32 and idle=30, totaling 90. Target B=1.2*28/90=0.373333... kg, others=0.426666... kg and idle=0.4 kg, allocating the remaining 1.2 kg; whole history 1.2+1.2=2.4 kg. At target Q=14 packages this is 0.026666... kg/package; supplier R_kg=original 2.4 kg expands once as 0.011111...*V. Physical mass, actual washing and final fate stay separate; no default life or washing intensity is implied.

A hypothetical closed own-custody batch begins with gross waste 100 kg containing 0.005 kg Hg, with no additional receipts or transfers. Independently measured own air release is 0.0002 kg Hg and actual post-release dispatch is 99.9998 kg gross containing 0.0048 kg Hg. Gross closing=100-99.9998-0.0002=0 kg; contained-Hg closing=0.005-0.0048-0.0002=0 kg. These exact illustrative quantities assume sufficient measurement resolution, not a required practical precision or emission factor. At Q=40, direct own Hg is 0.000005 kg/package; supplier treatment uses actual accepted feed and its contained 0.0048 kg Hg, with no second deduction from dispatch or duplicate supplier release. Other witnessed losses would have their own non-overlapping terms, not be presumed air.

These invented values test dimensions, once-only posting and conservation only; they are not empirical defaults or full automated semantic validation.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | reference product | Verify functional stratum, technology/content and all qualifiers; do not pool non-equivalent function-hour outputs without a justified functional basket. | ghg-product-2011 |
| v_q | rental_output | Reconstruct Q from unioned clipped qualified duty intervals and actual physical resources. Replacements/accessories cannot create extra output; simultaneous incompatible commitments fail. Unknown/nonpositive Q blocks normalized results while raw/idle/failed burdens remain. | ghg-product-2011 |
| v_types | all inventory rows | Check raw/native/B/Q/R/vector dimensions, source boundary and once-only attribution/expansion. Preserve unexpanded dispatch ledgers and direct elementary emissions; validate inherited vector basis. Do not interpret a finite checker manual_review as methodological approval. | ghg-product-2011 |
| v_capacity | capital | Reconcile prior and current phase beneficiary/idle postings, residual and capacity with actual raw interval evidence; all inputs finite, fraction bounded, capacity positive. Future obligations and actual replacements/fates use versioned replacement, not duplication. | ghg-product-2011 |
| v_evidence | all inventory rows | Every conditional row has occurrence/absence evidence. Unlisted actual technologies, consumables, fuels, support, alternative battery chemistry, repairs, emissions and waste require new atomic rows/protocols and exact identity gaps. No invented empirical defaults. All UUID-bearing names and support chains require official evidence; count support alone does not establish rental identity. | ghg-product-2011 |
| v_fate | retirement | Reconcile custody, actual feed technology/composition and supplier-contained residues. Positive dispatch without actual treatment is pending; preserve an explicit gap or tagged scenario. A route candidate, recyclability label or historical study cannot prove actual fate, release or credit. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Auditable same-function home-entertainment rental service model when producer evidence and independent review permit use |
| allowed_use | Compatible declared function, quality, time, ownership and lifecycle scope with explicit uncertainty |
| excluded_use | Unqualified cross-function comparison, automatic methodology approval, finance/sales, video/game-content rental and zero-burden claims from missing data |
| required_metadata | All qualifiers, exact Q reconstruction, native/supplier dimensions, official identities or exact gaps, site/time, capital phases, source hashes and boundary ownership |
| required_quality_disclosure | Evidence roles/limits; actual versus scenario/pending inventory; range/identity/technology/residue gaps; performed and skipped checks and incompleteness |
| update_trigger | Function, equipment/media technology, supplier boundary, ownership/capacity life revision, real repairs/use/fate or evidence changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF396–400; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification parent/leaf and adjacent 731/732 boundaries only; no physical quantities or LCA method |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF29–32,37–40,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional/reference unit, process map, declared lifecycle and allocation principles. Product-GHG method only, not all-impact LCA completeness; no exact authored equations, asset defaults or numerical scenarios adopted |
| jrc-displays-2020 | official_guidance | Vidal-Abarca, Dodd and Wolf, Revision of EU Ecolabel Criteria for Electronic Displays (previously Televisions), Final Technical Report: Final criteria, September 2020, JRC121693, DOI10.2760/483848, PDF1–3,9–10,44–45,49–56; https://publications.jrc.ec.europa.eu/repository/bitstream/JRC121693/jrc121693_final_tr_displays_with_identifiers.pdf | Historical display repairable components, polymers/additives compatibility, dismantling and residue concerns; not audio/media routes, actual current fates, regulatory thresholds, lifetime/guarantee defaults, recovery rates or credits. Conditional route cards require independent actual operator evidence |
