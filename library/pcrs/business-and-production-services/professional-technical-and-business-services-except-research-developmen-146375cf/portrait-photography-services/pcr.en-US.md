---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.portrait-photography-services
status: candidate
content_maturity: authored_methodology
language: en-US
sync_with: pcr.zh-CN.md
---

# Portrait photography services

## 1. Scope and Applicability

This category covers complete customer-specified portrait photography commissions across providers, camera models and delivery formats. One commission can include multiple persons, subjects, visits, images and prints. Classifier evidence supports category scope only; the accounting guards, resource protocols and conserved ledgers below are explicit authored methodology choices based on general life-cycle principles, not empirical universal defaults. Actual data and compatible supplier studies are required.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.portrait-photography-services |
| classification_refs | CPC 3.0 83811 |
| covered_products | Passport/ID, infant/child, family/military, studio fashion and corporate portrait commissions; persons or other subjects; studios/client offices/homes and other actual locations; physical and digital routes |
| excluded_products | Advertising/PR commissions 83812; live-event coverage 83813; specialty photography 83814; separately sold restoration/retouching 83815; standalone photographic processing 83820 |
| representative_product | One accepted family portrait commission with specified digital images and physical prints; illustrative, not a universal basket |
| production_route | Specification, setup, capture, image selection/processing, specified development/printing, delivery/acceptance and finite follow-up; actual in-house or subcontracted stages |
| market_state | Delivered accepted commission with declared remaining finite contractual duties |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide agreed portrait images of the specified persons/subjects |
| How much | One complete accepted commission with explicit image and print deliverable counts and sizes |
| How well | Agreed framing, resolution, colour, identity-photo requirements where applicable and acceptance criteria; no default legal compliance claim |
| How long or cycle | Actual preparation/capture/processing/delivery period and finite archive/correction/deletion deadline |
| reference_flow_link | portrait_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Portrait photography commission |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | subject and portrait purpose; studio or actual client location; capture technology and visit/coverage duration; accepted image count and format; print count dimensions substrate and processing route; quality and acceptance specification; delivery method and geography; finite archive correction and deletion duties |

Every qualifier is mandatory metadata. Count property and unit support do not establish the unresolved service-flow identity. Original cohort Q counts equivalent accepted commissions, not arbitrary images; retain failed and cancelled activity responsibility.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | Reference output is exactly 1 Item(s); original Q must be finite positive and equivalent in specification. |
| energy_conversion | electricity inputs | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh*3.6=MJ; measured W*h/1000=kWh. Energy unit group 93a60a57-a3c8-11da-a746-0800200c9a66; provider, voltage and generation factor remain unspecified. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Agreed portrait specification and subjects at actual custody/location; opening original resource histories |
| starting_condition_role | Service specification and entrusted subject, not automatic manufacture of the subject |
| product_classification_scope | CPC 3.0 83811 |
| recursive_input_rule | Subcontract portrait segment recorded once with compatible S and disclosed inclusion; do not recreate the same segment recursively |
| upstream_dataset_requirement | Actual compatible S, property and unit, completed/reference boundary, technology, place/time, included resources and uncertainty |
| disclosure | Functional strata, original Q and history, supplier inclusions, actual/forecast duties, explicit partial-life-cycle boundary and missing routes |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| category_scope | all relevant processes | Cover portrait commissions for persons and other subjects at studios or client offices/homes, including passport/ID, infants/children, family/military, studio fashion and corporate pictures across brands, models and providers. Development/printing generally included to specification must remain within the declared portrait commission. Distinguish advertising/PR photography 83812, live-event coverage 83813, specialty photography 83814, standalone restoration/retouching 83815 and standalone third-party processing 83820; purpose and contract determine adjacent cases, not the presence of a person. | `un-cpc3-2025` |
| attributable_boundary | all relevant processes | Collect specification, setup, capture, selection/editing, actual development/printing, proofing/rework, delivery, administration and finite contracted archive/correction/deletion, including failed and idle resources. Include attributable capital and facility resources as this candidate policy; GHG general guidance does not itself mandate every capital item. Digital delivery includes actual endpoint hardware, local storage, network and hosting, irrespective of new purchasing. Physical output includes actual packaging, freight and supplier processing resources. | `ghg-product-2011` `itu-l1410-2024` |
| route_gaps | all relevant processes | The atomic cards are concrete route starters, not a universal technology recipe. Internal wet processing/printing requires actual separate film/paper, each developer/bleach/fixer/stabilizer or ink, water grade, energy, equipment, effluent/residue and species-specific emissions with actual chemistry and fate; do not substitute purchased services for internal work. Black-and-white film, other film sizes, thermal-dye printing, detachable-camera bodies, flashes/batteries, props, makeup, costumes, cleaning, tap water, heat, refrigerants, backup fuel, customer travel, local backup, freight and other actual materials each need specific cards and owned protocols or exact named gaps. Never infer absence from no invoice. No invented default composition, lifetime, mass, factor, range, yield or credit. | `ghg-product-2011` `itu-l1410-2024` |
| once_only_boundary | all relevant processes | Purchased inclusive stage and local resource records are mutually exclusive for the same resource/interval. Client photographs/subjects are entrusted informational/physical subjects, not a reason to recreate their entire history. Original photo intellectual-property production/licensing and downstream advertising or customer display/use/end-of-life require their own scope; disclose this delivery-and-finite-duty inventory as partial where those final-product stages are excluded. No avoided-impact claim without a separate justified comparison. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| capture | Specification, preparation and portrait capture | required | All commissions; actual route resources | service production | per reference flow |
| post | Image processing and photographic production | required | All commissions; actual route resources | service production | per reference flow |
| delivery | Delivery, acceptance and finite follow-up | required | All commissions; actual route resources | service production | per reference flow |
| residual | Waste custody and actual treatment | conditional | Actual waste designation or treatment | service production | per reference flow |

### Process: Specification, preparation and portrait capture (`capture`)

#### Inputs

##### Product flows

###### Alternating current (`capture_power`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attribute capture, preparation, charging and lighting meter intervals including failed attempts; convert kWh*3.6 to MJ, normalize once and exclude any identical supplier-inclusive interval.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_capture_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_capture_power)
  - Upper: max(H_capture_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for capture_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Digital still camera with fixed lens (`camera`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Digital still camera with fixed lens
- Flow property / unit: Number of items / Item(s)
- Amount rule: Only eligible cohort-native D from durable_account enters the manufacturing input without pre-division by Q; expand D/S with the compatible supplier environmental vector once. Add carried-vector draws and reporting-cohort prior postings once; only the final cohort expansion and normalization step divides the cohort sum by original Q. Physical commissioning/prior-finalized portions make zero new supplier calls.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_camera`
- Sources: `ghg-product-2011`

###### Interchangeable photographic lens (`lens`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Interchangeable photographic lens
- Flow property / unit: Number of items / Item(s)
- Amount rule: Only eligible cohort-native D from durable_account enters the manufacturing input without pre-division by Q; expand D/S with the compatible supplier environmental vector once. Add carried-vector draws and reporting-cohort prior postings once; only the final cohort expansion and normalization step divides the cohort sum by original Q. Physical commissioning/prior-finalized portions make zero new supplier calls.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lens`
- Sources: `ghg-product-2011`

###### LED photographic luminaire (`lamp`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: LED photographic luminaire
- Flow property / unit: Number of items / Item(s)
- Amount rule: Only eligible cohort-native D from durable_account enters the manufacturing input without pre-division by Q; expand D/S with the compatible supplier environmental vector once. Add carried-vector draws and reporting-cohort prior postings once; only the final cohort expansion and normalization step divides the cohort sum by original Q. Physical commissioning/prior-finalized portions make zero new supplier calls.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lamp`
- Sources: `ghg-product-2011`

###### Photographic studio room occupation service (`studio`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Photographic studio room occupation service
- Flow property / unit: Duration / h
- Amount rule: Actual attributable occupied and evidenced reserved-capacity hours; require actual supplier reference S in h and room boundary. Do not count a cancelled booking fee as occupation. Site-owned rooms require disaggregated resources, not a fictitious purchased service.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_studio`
- Sources: `ghg-product-2011`

###### Passenger transport by battery-electric car (`car_travel`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Passenger transport by battery-electric car
- Flow property / unit: Passenger distance / person*km
- Amount rule: Actual personnel count times attributable route distance, including return and failed visits; supplier S must match passenger-distance and include charging, vehicle and actual service scope. Other travel modes require their own atomic cards.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_car_travel`
- Sources: `ghg-product-2011`

###### Uncoated white paper photographic backdrop (`backdrop`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Uncoated white paper photographic backdrop
- Flow property / unit: Mass / kg
- Amount rule: Use stock_balance for actual useful consumption plus spoilage plus irreversible unused loss on substrate-mass basis; only unexpanded eligible manufacture makes a supplier call, carried portions post once. Reusable hanging sections require durable_account rather than repeated full manufacture.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_backdrop`
- Sources: `ghg-product-2011`

###### 35 mm colour-negative photographic film (`colour_film`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: 35 mm colour-negative photographic film
- Flow property / unit: Length / m
- Amount rule: Actual exposed useful film plus spoiled and irreversibly lost unused strip under stock_balance; actual 35 mm width and measured strip length identify this route. Preserve casing/cartridge supply separately if not included. Other films require separate identities.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_colour_film`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Image processing and photographic production (`post`)

#### Inputs

##### Product flows

###### Alternating current (`post_power`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.


Mandatory calculation and attribution requirements for this row (preserved verbatim): Meter actual selection, editing, colour management and internal correction intervals; use energy_pool including standby responsibility and exclude supplier-inclusive print/hosting electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Final per-reference quantity derived from original-cohort native records; all calculation, conservation and attribution requirements in this row description and its owned collection protocol are mandatory.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_post_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_post_power)
  - Upper: max(H_post_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for post_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer system (`desktop`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Desktop computer system
- Flow property / unit: Number of items / Item(s)
- Amount rule: Only eligible cohort-native D from durable_account enters the manufacturing input without pre-division by Q; expand D/S with the compatible supplier environmental vector once. Add carried-vector draws and reporting-cohort prior postings once; only the final cohort expansion and normalization step divides the cohort sum by original Q. Physical commissioning/prior-finalized portions make zero new supplier calls.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop`
- Sources: `itu-l1410-2024`

###### Colour-negative film development service (`develop_colour`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Colour-negative film development service
- Flow property / unit: Length / m
- Amount rule: Actual completed development of the colour-negative strip; supplier boundary from accepted exposed strip through developed negative includes chemistry, washing, drying, energy, equipment and actual effluent/residual treatment; film manufacture remains colour_film unless explicitly included once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_develop_colour`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_develop_colour)
  - Upper: max(H_develop_colour)
  - Unit: m
  - Basis: Per reference flow, independently screened by qa_matched_records for develop_colour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Chromogenic silver-halide photographic printing service (`print_chromogenic`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Chromogenic silver-halide photographic printing service
- Flow property / unit: Area / m2
- Amount rule: Actual completed print area from digital or developed-film image, including actual reprints; supplier scope includes photographic paper manufacture, exposure, chemical processing, washing, drying, energy, equipment and actual residues/effluent treatment. Do not multiply by an invented paper mass or chemical recipe.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_print_chromogenic`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_print_chromogenic)
  - Upper: max(H_print_chromogenic)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for print_chromogenic
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aqueous-pigment inkjet photographic printing service (`print_pigment`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Aqueous-pigment inkjet photographic printing service
- Flow property / unit: Area / m2
- Amount rule: Actual completed print area on the specified substrate; supplier scope includes actual paper, each ink, cleaning consumables, whole cartridge/reservoir responsibility, electricity, printer and actual waste treatment. This is one purchased printing service, not a substitute for internal resources.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_print_pigment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_print_pigment)
  - Upper: max(H_print_pigment)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for print_pigment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Delivery, acceptance and finite follow-up (`delivery`)

#### Inputs

##### Product flows

###### Digital image object-storage service (`hosting`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Digital image object-storage service
- Flow property / unit: Data storage duration / GB*day
- Amount rule: Integrate actual stored bytes and duration including backup replicas and contractual archive/deletion interval, using documented decimal GB conversion; compatible S includes storage hardware, energy, hosting overhead and stated support only. No default PUE or retention.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosting`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hosting)
  - Upper: max(H_hosting)
  - Unit: GB*day
  - Basis: Per reference flow, independently screened by qa_matched_records for hosting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Internet data-transfer service (`network`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Internet data-transfer service
- Flow property / unit: Data amount / GB
- Amount rule: Actual transferred bytes/10^9 including uploads, proofs, redelivery and failed/retried transmission; supplier S must state access/core network hardware, electricity and endpoint boundary; bytes are an allocation driver only with evidenced relation.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_network`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network)
  - Upper: max(H_network)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for network
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Corrugated fibreboard photo shipping box (`box`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Corrugated fibreboard photo shipping box
- Flow property / unit: Mass / kg
- Amount rule: Actual package stock consumed plus spoilage and irreversible unused loss under stock_balance; a reused box retains original history and only its guarded remaining manufacture draw. Separate actual protective inserts, tape, print sleeves and freight as new cards or named gaps.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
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

###### Portrait photography commission (`portrait_output`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Portrait photography commission
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_portrait_output`
- Sources: `un-cpc3-2025`

##### Waste flows

##### Elementary flows

### Process: Waste custody and actual treatment (`residual`)

#### Inputs

##### Product flows

###### Dry shredding service for unprinted white paper waste (`paper_shred`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.

- Selected flow: Dry shredding service for unprinted white paper waste
- Flow property / unit: Mass / kg
- Amount rule: Actual completed unprinted-paper input mass only; this conditional route includes receipt sorting and dry mechanical shredding with electricity and equipment to separated paper flakes, rejects and dust. It excludes pulping and subsequent flakes/reject/dust routes, which need actual specific cards or named gaps. A received-input supplier S is incompatible unless evidenced completed-input conversion is provided.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper_shred`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_shred)
  - Upper: max(H_paper_shred)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_shred
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Unprinted white paper backdrop waste (`paper_waste`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.


Mandatory calculation and attribution requirements for this row (preserved verbatim): Only newly waste-designated measured gross mass enters generation; opening stocks, custody returns and transfers do not generate again. Direct waste outputs make zero supplier calls. Preserve original generating ID/Q and stream-specific treatment gap under custody_balance.

- Selected flow: Unprinted white paper backdrop waste
- Flow property / unit: Mass / kg
- Amount rule: Final per-reference quantity derived from original-cohort native records; all calculation, conservation and attribution requirements in this row description and its owned collection protocol are mandatory.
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

###### Unprinted corrugated fibreboard box waste (`box_waste`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.


Mandatory calculation and attribution requirements for this row (preserved verbatim): Only newly waste-designated measured gross mass enters generation; opening stocks, custody returns and transfers do not generate again. Direct waste outputs make zero supplier calls. Preserve original generating ID/Q and stream-specific treatment gap under custody_balance.

- Selected flow: Unprinted corrugated fibreboard box waste
- Flow property / unit: Mass / kg
- Amount rule: Final per-reference quantity derived from original-cohort native records; all calculation, conservation and attribution requirements in this row description and its owned collection protocol are mandatory.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_box_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_box_waste)
  - Upper: max(H_box_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for box_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent colour-negative photographic film waste (`film_waste`)

This single exchange is conditional on the actual route and uses its own process-owned protocol.


Mandatory calculation and attribution requirements for this row (preserved verbatim): Only newly waste-designated measured gross mass enters generation; opening stocks, custody returns and transfers do not generate again. Direct waste outputs make zero supplier calls. Preserve original generating ID/Q and stream-specific treatment gap under custody_balance.

- Selected flow: Spent colour-negative photographic film waste
- Flow property / unit: Mass / kg
- Amount rule: Final per-reference quantity derived from original-cohort native records; all calculation, conservation and attribution requirements in this row description and its owned collection protocol are mandatory.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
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

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_order | all relevant processes | Subdivide dedicated resources first. For positive shared quantity E require finite nonnegative drivers w for all beneficiaries and a finite positive sum(w); a_i=w_i/sum(w), allocated E_i=E*a_i. Include failed/rework/idle and reserved capacity with justified responsibility to actual output cohorts; zero-output intermediate accounts are not terminal sinks. Known E=0 bypasses division; unknown E or driver is not zero. Explain causal driver, test sensitivity and document alternative justified relationships if physical allocation is infeasible. | `ghg-product-2011` `itu-l1410-2024` |
| durable_account | all relevant processes | For each original manufacturing stage preserve physical serial lineage, original N0, finalized quantities/vectors with actual beneficiary ID, original Q and unique prior posting, remaining unexpanded native R OR already-expanded signed carried V, capacity C and actual draw d. Physical guards before EVERY branch: finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original histories and finite signed V. Native and carried are exclusive for a portion; a fully carried stage has no eligible native R. d=0 makes no division and preserves R,V,C even at C=0. Positive d requires C>0. Native D=R*d/C and R_next=R-D; carried D_V=V*d/C and V_next=V-D_V; both C_next=C-d. Known zero burden bypasses division after guards but positive use decrements C. Warehouse withdrawal/commissioning only transfers the unique remaining parent burden to linked child accounts, never copies or consumes all R. Prospective capacity revision changes C only with evidence, preserving N0, history,R,V. Retirement settles residual once to actual responsible cohorts; never retire then reuse the same residual. | `ghg-product-2011` `itu-l1410-2024` |
| stock_balance | all relevant processes | On one compatible physical basis, opening+additions=useful use+process spoilage+irreversible unused loss+closing, with actual paired transfers separate. Preserve manufacture state and actual original beneficiary ID/Q/posting for each portion. Finalized/carried manufacture cannot call a supplier again; eligible unexpanded manufacture of useful use, spoilage and irreversible unused loss must all be assigned once. Physical stock consumed historically differs from manufacture finalized historically. Conservation does not establish air fate; unknown fate remains a gap. Gross ink-bearing print waste is not substrate-only paper mass. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_capture_power | capture | Alternating current | foreground_record | meter ID and calibration; start/end readings; timestamp; charging cycle; load coverage; W and h for an evidenced model; shared-pool driver for every beneficiary; inclusions and exclusions; compatible electricity supplier S, MJ reference, geography/voltage and included supply stages; original cohort ID and Q | Read calibrated plug/submeters; subtract interval readings or integrate measured power over time; reconcile with site bill without overlapping lamp/charging loads. | MJ | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_camera | capture | Digital still camera with fixed lens | foreground_record | serial and model; original parent and child stage IDs; physical stock-to-device mapping; N0 and native R or signed carried V; finalized quantities and vectors; actual beneficiary cohort ID and original Q; unique prior posting links; original capacity C0 and historical actual draw d0; remaining capacity C and actual draw d and their unit/basis; included components; compatible supplier S and inclusions; prospective revisions; remaining capacity and retirement responsibility; fixed-lens configuration and actual capture/reshoot hours; integrated lens inclusion | Reconcile original asset register, commissioning and interval logs against prior postings; commissioning transfers remaining burden without expansion; apply guarded actual draw under durable_account. No purchase during this job does not establish absence. | Item(s) | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_lens | capture | Interchangeable photographic lens | foreground_record | serial and model; original parent and child stage IDs; physical stock-to-device mapping; N0 and native R or signed carried V; finalized quantities and vectors; actual beneficiary cohort ID and original Q; unique prior posting links; original capacity C0 and historical actual draw d0; remaining capacity C and actual draw d and their unit/basis; included components; compatible supplier S and inclusions; prospective revisions; remaining capacity and retirement responsibility; lens mount and focal configuration; camera body pairing and actual mounted-use hours | Reconcile original asset register, commissioning and interval logs against prior postings; commissioning transfers remaining burden without expansion; apply guarded actual draw under durable_account. No purchase during this job does not establish absence. | Item(s) | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_lamp | capture | LED photographic luminaire | foreground_record | serial and model; original parent and child stage IDs; physical stock-to-device mapping; N0 and native R or signed carried V; finalized quantities and vectors; actual beneficiary cohort ID and original Q; unique prior posting links; original capacity C0 and historical actual draw d0; remaining capacity C and actual draw d and their unit/basis; included components; compatible supplier S and inclusions; prospective revisions; remaining capacity and retirement responsibility; LED luminaire/driver configuration and actual lighting hours; electrical use separately metered | Reconcile original asset register, commissioning and interval logs against prior postings; commissioning transfers remaining burden without expansion; apply guarded actual draw under durable_account. No purchase during this job does not establish absence. | Item(s) | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_studio | capture | Photographic studio room occupation service | foreground_record | room and booking ID; location; occupied/reserved intervals; cancellation; heating/cooling and lighting inclusion; building/capital inclusion; shared drivers; compatible supplier S and h; original cohort ID and Q | Reconcile access/booking logs and supplier room lifecycle inventory; identify local utilities already included; gaps for unmeasured client-office/home space remain explicit. | h | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_car_travel | capture | Passenger transport by battery-electric car | foreground_record | trip ID; vehicle drive type; personnel count; origin/destination; outbound/return distance; shared purpose drivers; charging/vehicle supplier inclusions; S and unit; original cohort ID and Q | Use trip diary, actual map/odometer and supplier inventory; do not combine own electricity with an inclusive car service. | person*km | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_backdrop | capture | Uncoated white paper photographic backdrop | foreground_record | lot and exact grade; original cohort ID and Q; opening physical stock; additions; useful use; process spoilage; irreversible unused loss; closing stock; measured mass/length conversion; native-eligible, finalized or carried status by portion; prior beneficiary ID/Q and posting link; carried vectors; source/destination of transfers; actual loss fate; roll width and substrate mass; used hanging section length; reusable versus consumed sections; trim gross kg | Weigh labelled roll and offcuts on calibrated scales; reconcile inventory, issue and waste designation records; preserve composition/grade without assuming pulp fractions. | kg | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_colour_film | capture | 35 mm colour-negative photographic film | foreground_record | lot and exact grade; original cohort ID and Q; opening physical stock; additions; useful use; process spoilage; irreversible unused loss; closing stock; measured mass/length conversion; native-eligible, finalized or carried status by portion; prior beneficiary ID/Q and posting link; carried vectors; source/destination of transfers; actual loss fate; 35 mm width; strip length; exposed and failed frame count; cartridge serial and casing inclusion; measured strip-to-mass relationship only if actually needed | Reconcile film rolls by lot, measured strip length and frames including failed exposures; record cartridges separately and original manufacture inclusion. No chemistry recipe is inferred from classification. | m | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_post_power | post | Alternating current | foreground_record | meter and computer ID; calibrated readings or measured W and h; editing job intervals; standby pool and beneficiaries; follow-up event ID/version; compatible electricity supplier S and MJ reference, geography/voltage and supply stages; original cohort ID and Q; supplier-inclusive exclusions | Submeter editing equipment and actual supporting loads; link incremental follow-up intervals to cp_followup and reconcile against earlier actuals. This protocol collects unnormalized native totals for the original cohort ID and Q, not raw data already scaled per reference flow. post_power shall apply the complete original amount rule preserved in the same row description and energy_pool, and shall apply expand_normalize: first allocate cohort-native quantities, expand only eligible upstream product/service inputs with compatible S once; direct waste generation makes zero supplier calls, carried vectors and reporting-cohort prior postings are retained once, and only the final sum is divided by original Q once. The per-reference aggregation_rule denotes the final reporting denominator only. | MJ | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_desktop | post | Desktop computer system | foreground_record | serial and model; original parent and child stage IDs; physical stock-to-device mapping; N0 and native R or signed carried V; finalized quantities and vectors; actual beneficiary cohort ID and original Q; unique prior posting links; original capacity C0 and historical actual draw d0; remaining capacity C and actual draw d and their unit/basis; included components; compatible supplier S and inclusions; prospective revisions; remaining capacity and retirement responsibility; CPU and memory configuration; storage and display inclusion; processing and incremental correction hours | Reconcile original asset register, commissioning and interval logs against prior postings; commissioning transfers remaining burden without expansion; apply guarded actual draw under durable_account. No purchase during this job does not establish absence. | Item(s) | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_develop_colour | post | Colour-negative film development service | foreground_record | supplier and job ID; technology; input negative length or print area; accepted completion and rejects/reprints; included film/paper/ink or chemical grade; water and energy; equipment; transport; residual and wastewater treatment scope; compatible completed-output S and unit; original cohort ID and Q | Match accepted batch completion to supplier primary inventory and declared lifecycle reference; an invoice alone does not prove resource coverage; disclose missing named chemistry, water grade or treatment route. | m | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_print_chromogenic | post | Chromogenic silver-halide photographic printing service | foreground_record | supplier and job ID; technology; input negative length or print area; accepted completion and rejects/reprints; included film/paper/ink or chemical grade; water and energy; equipment; transport; residual and wastewater treatment scope; compatible completed-output S and unit; original cohort ID and Q | Match accepted batch completion to supplier primary inventory and declared lifecycle reference; an invoice alone does not prove resource coverage; disclose missing named chemistry, water grade or treatment route. | m2 | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_print_pigment | post | Aqueous-pigment inkjet photographic printing service | foreground_record | supplier and job ID; technology; input negative length or print area; accepted completion and rejects/reprints; included film/paper/ink or chemical grade; water and energy; equipment; transport; residual and wastewater treatment scope; compatible completed-output S and unit; original cohort ID and Q | Match accepted batch completion to supplier primary inventory and declared lifecycle reference; an invoice alone does not prove resource coverage; disclose missing named chemistry, water grade or treatment route. | m2 | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_hosting | delivery | Digital image object-storage service | foreground_record | bucket/account and region; image versions; bytes over time; replicas; start/end/delete times; event versions; hardware/power/support inclusion; supplier S and GB*day; original cohort ID and Q | Export storage usage and contract logs; integrate bytes*days/10^9; disclose unmetered replicas and local backup hardware instead of assigning zero. | GB*day | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_network | delivery | Internet data-transfer service | foreground_record | transfer/session ID; endpoint; bytes; upload/download/retries; network technology and region; access/core/endpoint inclusions; idle/reserved pool allocation; compatible supplier S and GB; original cohort ID and Q | Read transfer logs and supplier network lifecycle study; account for actual endpoint equipment locally where excluded; do not infer zero network from free transfer fees. | GB | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_box | delivery | Corrugated fibreboard photo shipping box | foreground_record | lot and exact grade; original cohort ID and Q; opening physical stock; additions; useful use; process spoilage; irreversible unused loss; closing stock; measured mass/length conversion; native-eligible, finalized or carried status by portion; prior beneficiary ID/Q and posting link; carried vectors; source/destination of transfers; actual loss fate; empty box dimensions and tare kg; dispatch ID; box reuse cycle and actual damaged boxes | Weigh empty boxes and reconcile lot stock, dispatch and loss; do not use photograph mass as box mass. | kg | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_portrait_output | delivery | Portrait photography commission | foreground_record | commission/cohort ID; original accepted Q; persons/other subject and purpose; location; capture technology; number and format of accepted images and prints; print dimensions; quality criteria; actual acceptance; delivery and follow-up deadline | Match signed specification, image/print manifest, acceptance and actual delivery; one family/group commission may contain many images, not one face or file. | Item(s) | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_paper_waste | residual | Unprinted white paper backdrop waste | foreground_record | stream identity and measured gross kg; original generating cohort ID and Q; opening onsite/transit/operator amounts; new waste designation; dispatch/receipt/completion IDs and times; signed adjustment amount; source/destination/direction/time; paired parent and segment IDs; exclusive base or adjustment class; actual returns/loss fates; completed-input S and inclusions; unprinted backdrop lot; consumed/trim/lost paper separately; new waste designation gross kg; absence of ink verified | Weigh segregated stream on calibrated scale and reconcile signed consignment/custody records; film gross kg requires its own measurement, not strip length; unprinted paper is not ink-bearing print waste. This protocol collects unnormalized native totals for the original cohort ID and Q, not raw data already scaled per reference flow. paper_waste shall apply the complete original amount rule preserved in the same row description and custody_balance, and shall apply expand_normalize: first allocate cohort-native quantities, expand only eligible upstream product/service inputs with compatible S once; direct waste generation makes zero supplier calls, carried vectors and reporting-cohort prior postings are retained once, and only the final sum is divided by original Q once. The per-reference aggregation_rule denotes the final reporting denominator only. | kg | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_box_waste | residual | Unprinted corrugated fibreboard box waste | foreground_record | stream identity and measured gross kg; original generating cohort ID and Q; opening onsite/transit/operator amounts; new waste designation; dispatch/receipt/completion IDs and times; signed adjustment amount; source/destination/direction/time; paired parent and segment IDs; exclusive base or adjustment class; actual returns/loss fates; completed-input S and inclusions; box lot and tare; unprinted condition; damaged-box discard time and gross kg | Weigh segregated stream on calibrated scale and reconcile signed consignment/custody records; film gross kg requires its own measurement, not strip length; unprinted paper is not ink-bearing print waste. This protocol collects unnormalized native totals for the original cohort ID and Q, not raw data already scaled per reference flow. box_waste shall apply the complete original amount rule preserved in the same row description and custody_balance, and shall apply expand_normalize: first allocate cohort-native quantities, expand only eligible upstream product/service inputs with compatible S once; direct waste generation makes zero supplier calls, carried vectors and reporting-cohort prior postings are retained once, and only the final sum is divided by original Q once. The per-reference aggregation_rule denotes the final reporting denominator only. | kg | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_film_waste | residual | Spent colour-negative photographic film waste | foreground_record | stream identity and measured gross kg; original generating cohort ID and Q; opening onsite/transit/operator amounts; new waste designation; dispatch/receipt/completion IDs and times; signed adjustment amount; source/destination/direction/time; paired parent and segment IDs; exclusive base or adjustment class; actual returns/loss fates; completed-input S and inclusions; colour-negative film lot and measured gross waste kg; developed/exposed state; cartridge/casing separately screened | Weigh segregated stream on calibrated scale and reconcile signed consignment/custody records; film gross kg requires its own measurement, not strip length; unprinted paper is not ink-bearing print waste. This protocol collects unnormalized native totals for the original cohort ID and Q, not raw data already scaled per reference flow. film_waste shall apply the complete original amount rule preserved in the same row description and custody_balance, and shall apply expand_normalize: first allocate cohort-native quantities, expand only eligible upstream product/service inputs with compatible S once; direct waste generation makes zero supplier calls, carried vectors and reporting-cohort prior postings are retained once, and only the final sum is divided by original Q once. The per-reference aggregation_rule denotes the final reporting denominator only. | kg | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_paper_shred | residual | Dry shredding service for unprinted white paper waste | foreground_record | stream identity and measured gross kg; original generating cohort ID and Q; opening onsite/transit/operator amounts; new waste designation; dispatch/receipt/completion IDs and times; signed adjustment amount; source/destination/direction/time; paired parent and segment IDs; exclusive base or adjustment class; actual returns/loss fates; completed-input S and inclusions; actual sorting and dry mechanical shredding line; processed-input kg; separated flakes/rejects/dust quantities and downstream route gaps; no pulping inclusion | Match operator completion certificate, weighed processed input, actual technology and supplier inventory; mere dispatch or receipt is not treatment completion and no assumed recycling credit applies. | kg | Each lot, interval or completed event | Full original cohort service period and remaining duty closure | Actual site and named supplier boundary | per reference flow | Retain raw calibrated records, supplier scope/reference, version, completeness and exact named gaps |
| cp_followup | post | Finite internal correction/archive/deletion register | nonexchange_event | event ID and original cohort ID/Q; deadline; version; actual resource intervals; hardware stage C and d; inclusions/status; matched forecast; incremental completion; pending scope; unique settlement key | Read contract/task history; link actual performing post_power/desktop intervals, capture_power/camera for reshoots, hosting and network; mark absent/included/finalized-zero/unknown separately and reconcile unique forecast replacement keys | event register, not an exchange unit | Each actual task and forecast revision | Original contract through finite deadline and final settlement | Actual performing site and suppliers | event_settlement; no service exchange or lifetime fraction; actual incremental resources retain original Q | Contract, versioned task/resource logs, prior postings and unique settlement-key audit |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| energy_pool | Electricity and shared resources | Readings difference or sum(W*h/1000)=kWh; MJ=3.6*kWh. Allocate compatible cohort-native pools using allocation_order; explicit known zero bypasses division. Original Q division occurs in expand_normalize only. | interval readings; measured W; interval h; pool amount; all beneficiary drivers; inclusions | Allocated native electricity MJ and other native resource quantities | `ghg-product-2011` |
| asset_draw | All durable input rows | Apply durable_account with original-stage history and exclusive native/carried branch; physical movement is zero-call. Retain prior postings belonging to reporting cohort once in cumulative totals, without a new supplier call. | N0; native R; signed V; C; d; original histories; responsible cohort ID and Q; prior posting links | Native D or direct D_V; remaining R or V; C_next | `ghg-product-2011` `itu-l1410-2024` |
| custody_balance | Waste streams and completed treatment | For each stream and original generating ID/Q: onsite_close=onsite_open+new_generation-dispatch+A_on; transit_close=transit_open+dispatch-receipt+A_transit; operator_close=operator_open+receipt-completion+A_operator. A are measured signed actual returns/transfers/losses, with source/destination/direction/time and paired parent/segment IDs, exclusively adjustment or base. Internal debits/credits cancel and every intermediate compartment is nonnegative. Opening waste/returns do not regenerate manufacture or waste. Completion later uses received material, never redispatches it; original Q is preserved. Unknown fate remains open. | original generating ID and Q; opening compartments; new generation; dispatch; receipt; completion; signed directed adjustments; actual fates; compatible completed-input S | Three closing compartments and eligible actual completed treatment input | `ghg-product-2011` |
| event_settlement | Finite internal follow-up | cp_followup is a nonexchange event register. Original event/cohort ID/Q, contractual deadline, actual task interval and version must link performing post_power/desktop, capture_power/camera for actual reshoots, and actual hosting/network resources. Distinguish absent, supplier/account already inclusive, fully finalized/known zero remaining, and unknown. Incremental completion replaces only matched remaining forecast once by unique settlement key; do not retain that forecast or add cumulative actual again. No durable lifetime fraction is assigned to current support/treatment obligation. | event ID and original cohort ID/Q; deadline; version; actual resource intervals; hardware stage C and d; inclusions/status; matched forecast; incremental completion; pending scope; unique settlement key | Versioned actuals plus separately disclosed remaining scenario and gaps | `itu-l1410-2024` |
| expand_normalize | Eligible inputs only | First allocate native quantities to original cohort. For each eligible unexpanded upstream product/service INPUT j require finite positive compatible supplier reference S_j and matching unit/inclusions; multiply q_native,j/S_j by its environmental vector E_supplier_j once. Add direct elementary vectors and direct carried-vector draws, plus reporting-cohort prior postings once for cumulative reporting, then divide the cohort sum by finite positive original Q once. Direct elementary emissions, waste generation, reference output and physical custody movements make zero supplier calls. Actual treatment is its own route input. Signed environmental vectors are finite, not constrained nonnegative. | allocated eligible q_native; compatible S_j; E_supplier_j; direct vectors; carried draws; reporting-cohort prior postings; original Q | One environmental vector per 1 Item(s) portrait commission | `ghg-product-2011` `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| functional_equivalence | service reference | Keep actual commission, subjects, deliverable count/size/quality, route and duration strata; no universal basket | Specification and acceptance manifest |
| resource_completeness | all actual routes | Separate measured absence, supplier-inclusive stage, known-zero remaining stage and missing data; enumerate every route-specific gap and restrict result scope | Meter, asset, supplier and original-duty registers |
| lineage_and_fate | stocks, assets and waste | Preserve actual beneficiary and generating IDs/Q, original posted history, finite guards, each physical compartment and unknown fate; signed vectors separately conserved | Original stage/custody ledgers and paired records |
| source_limits | all estimates and external records | UN only classification; GHG/ITU only general principles in their stated scope; no chemical recipe, default life or quantitative range is adopted here | Cited editions, actual primary records and scenario uncertainty |


### Synthetic non-unit accounting checks

All numbers below are explicitly synthetic and not photography factors or lifetime defaults. U is an abstract signed environmental component unit; W is a second abstract component unit, not watt. The examples check represented accounts only; they do not supply a full service LCA. Original cohort A has Q=2 accepted equivalent commissions. All quantities/capacities are finite and nonnegative unless explicitly signed vectors.

Synthetic stock: uncoated paper opening=5 kg, additions=2 kg, useful use=3 kg, spoilage=1 kg, irreversible unused loss=0.5 kg, closing=2.5 kg: 7=3+1+0.5+2.5. The 4.5 kg withdrawn is unexpanded native manufacture for A; compatible supplier S=3 kg with vector 12 U gives 18 U for A and 9 U/reference. Useful 3 kg becomes newly discarded backdrop at service end; with spoilage/loss the measured segregated waste is 4.5 kg. No air fate is inferred. Remaining 2.5 kg stays native stock; no new generation or expansion from later custody movements.

Synthetic durable commissioning: parent camera stage N0=1 Item(s), original C0=50 h and prior actual d0=20 h yielded finalized 0.4 Item(s) to historical cohort H with original Q_H=4 and prior posting Hcam=4 U, remaining native R=0.6 Item(s), C=30 h. Transfer one physical fixed-lens camera into linked child with the same R=0.6 and C=30; parent transfer debit equals child credit, parent remaining ownership becomes zero and transfer makes zero calls. Child N0=1 is a locator to the same original stage, not a second acquisition. Actual A capture d=6 h draws D=0.12 Item(s), R_next=0.48,C_next=24. Compatible manufacturing S=2 Item(s),20 U yields 1.2 U for A. Later internal A follow-up d=3 h from this same remaining stage draws 0.06 Item(s),0.6 U; R_next=0.42,C_next=21. History is 0.4 H+0.12 A+0.06 A+0.42 remaining=1. Hcam belongs to H, not A. Incremental A manufacture=1.8 U and 0.9 U/reference, with zero cloned R.

Synthetic carried desktop, separate stage: N0=1 Item(s), original manufacture fully expanded as V0=(8 U,-4 W), native eligible R=0. Original capacity C0=16 h and prior actual d0=4 h yielded finalized 2 U,-1 W belonging to A with original Q=2 and posting Adesk0. Opening remaining V=(6 U,-3 W),C=12 h. Actual post/follow-up draw d=3 h gives D_V=(1.5 U,-0.75 W),V_next=(4.5 U,-2.25 W),C_next=9; zero new manufacturing calls. Incremental A is (1.5,-0.75), cumulative A including Adesk0 once is (3.5 U,-1.75 W), per reference (1.75 U,-0.875 W). Original V0=prior+D_V+remaining componentwise. d=0 with C=0,R=0.42 is a separate valid no-use branch preserving all state; positive d with C=0 is blocked. An alternative prospective C revision from 21 to 42 h preserves camera R=0.42 and history; later d=7 gives D=0.07,R_next=0.35,C_next=35. Alternative immediate retirement has synthetic record RetCamA assigning the whole native 0.42 residual to A/Q=2 once, using the same compatible supplier to obtain 4.2 U and 2.1 U/reference; R becomes zero, unused capacity21 h is retired and available C becomes zero without claiming service use. Original H/A histories remain. Those branches cannot both occur.

Synthetic waste base for A/Q=2: opening onsite=1 kg from A, transit=0.5 kg from A, operator=0.5 kg from A; Those 2 kg are old lot PaperOld, physically consumed previously, with synthetic original generating posting Aold-waste and fully expanded manufacture posting Aold-paper=8 U assigned to A/Q=2, from historical eligible 2 kg with compatible S=3 kg,12 U. Preserve both postings with zero new supply calls. PaperNew is the separate opening 5 kg plus new 2 kg stock above. Incremental new paper manufacture=18 U, cumulative A paper including Aold-paper once=26 U,13 U/reference. Do not regenerate those old 2 kg. New unprinted-paper generation=4.5 kg. Dispatch=4 kg, receipt=3.5 kg, actual completion=2 kg gives onsite=1.5,transit=1,operator=2 kg: 6.5=4.5 custody+2 completed. An isolated return challenge Rtn1 then debits operator 0.4 and credits transit 0.4: compartments (1.5,1.4,1.6); its later matching arrival debits transit 0.4 and credits onsite 0.4: (1.9,1,1.6). Direction, times and paired segment IDs are retained as adjustments only. Final existing transit receipt 1 kg then final onsite dispatch/receipt 1.9 kg yields (0,0,4.5), not redispatch of operator material. Final incremental completion=4.5 kg closes all three at zero. Total actual completion=6.5 kg with compatible S=2 kg completed-input,vector 4 U gives 13 U for A,6.5 U/reference. At the first completion, actual 2 kg gives 4 U and pending 4.5 kg forecast gives 9 U separately; final incremental actual 9 U replaces that matched remaining forecast once. Flakes, rejects and dust downstream routes remain named gaps; this dry-shredding subtotal is not complete disposal.

Synthetic finite event EvA/Q=2, deadline fixed in contract: first actual post electricity=0.6 kWh, remaining forecast=0.4 kWh. Final incremental actual=0.3 kWh replaces only forecast0.4 by key EvA-rem-v1; final actual=0.9 kWh=3.24 MJ, not 1.5 kWh. Compatible electricity supplier S=5 MJ,vector10 U gives 6.48 U for A,3.24 U/reference. Actual desktop draw is the carried stage above, not absent because no purchase. Camera event is the later 3 h draw above. Actual hosting and network are supplier-inclusive only with matched resource intervals and explicit hardware/energy scope; absent extra hosting is allowed only if verified, otherwise a named gap. Finite event example does not claim electricity alone represents all computing. Its operational subtotal excludes unresolved actual hosting/network attribution and cannot be called a full event/service total.

Synthetic non-unit print: actual completed pigment prints=0.3 m2 for A, supplier S=0.2 m2 with all specified print resources included and vector 8 U gives 12 U for A,6 U/reference; do not add ink/paper manufacture again. This print supplier cannot resolve colour-negative processing or film waste treatment. An unrelated positive shared electricity pool 12 MJ with drivers A=3 h,B=1 h allocates A=9 MJ,B=3 MJ; its intervals are separate from EvA. Supplier S=3 MJ,6 U gives A=18 U and 9 U/reference; known-zero pool bypasses division, while unknown or zero-sum drivers for positive pool block.

Synthetic base-branch represented sum for A: new paper18+old Aold-paper8+camera1.8+desktop cumulative3.5+treatment13+EvA electricity6.48+pigment prints12+separate shared electricity18=80.78 U, with desktop -1.75 W; per original Q=2 gives (40.39 U,-0.875 W). Newly represented incremental sum excludes prior Aold-paper8 and Adesk0(2 U,-1 W): (70.78 U,-0.75 W), per reference (35.39 U,-0.375 W). The camera/desktop follow-up draws are already included, not added again. Exclude Hcam4, all alternative capacity-revision/retirement branches, and the replaced forecasts. Missing full route/supplier/freight/hosting/network and downstream-treatment resources prevent either subtotal from being a full portrait LCA.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | all relevant processes | Require every qualifier, positive finite original Q, actual accepted specification and one reference output. A face, shutter actuation, digital file, print or invoice is not automatically one portrait commission; compare only equivalent functional strata and duties. | `un-cpc3-2025` `ghg-product-2011` |
| validate_accounts | all relevant processes | Check every resource row/process/protocol, actual native unit and compatible supplier S; enforce all history/capacity/stock and custody guards before branching, source attribution, no overlap and one final Q normalization. Direct emissions/waste/output and custody-only movements make zero supplier calls. Missing identity, field, route, history or positive-pool denominator is unresolved, not a pass. | `ghg-product-2011` |
| validate_completion | all relevant processes | Verify separate onsite/transit/operator balances, directed paired adjustments, actual completed treatment scope and original generating ID/Q. Keep actual versus forecast versions and unresolved remaining duties distinct; a receipt or booking is not completion. Do not infer chemistry, emissions, recycling yield or credit. Limited represented subtotals must enumerate omitted resources and cannot be advertised as a complete service result. | `ghg-product-2011` `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Portrait service foreground production inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Equivalent portrait commission service input with verified functional strata and disclosed partial-life-cycle scope |
| excluded_use | Automatic advertising/event substitute, complete consumer lifetime, unqualified comparison, default chemical recipe or avoided-impact claim |
| required_metadata | Original ID/Q, qualifiers, technology/place/time, supplier S/inclusions, asset/stock lineage, actual/forecast duties |
| required_quality_disclosure | Actual completeness, resource/identity/route gaps, source age, measurement uncertainty, allocation sensitivity and remaining responsibilities |
| update_trigger | Changed accepted specification, process technology, supplier scope, capacity evidence, actual follow-up or treatment completion |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 413,432-433. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category/neighbor identity only, not LCA boundaries or chemical recipes |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), chapter6 pp.27-31; pp.36,42,62-63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional-unit, boundary disclosure and allocation principles; conserved account/custody guards are explicit authored policy, no photography factor or default |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024), clauses7.2.2.4,7.2.3.5,7.3.2.2-7.3.3.3; printed pp.23,33-34,43-44. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT lifecycle, actual service use, hardware/network/hosting/support and allocation; not photography-specific recipes or universal equipment lives |
