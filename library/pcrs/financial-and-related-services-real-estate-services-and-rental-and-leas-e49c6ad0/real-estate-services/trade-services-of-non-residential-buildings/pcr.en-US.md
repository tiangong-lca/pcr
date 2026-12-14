---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.trade-services-of-non-residential-buildings
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Trade services of non-residential buildings

All rules apply to own-account non-residential building-and-associated-land transfers from seller trading stock, covering factories, offices, warehouses, theatres, hotels, primarily non-residential mixed uses and agricultural/forestry/similar properties with buildings. Stratify freehold/leasehold, whole building/qualified unit and new/retained/refurbished history. Fixed-asset disposal, vacant-land-only, primarily residential, time-share and fee/contract reference products are outside this category. The result covers the complete trading service and physical property stage to handover; independent downstream building-use/end-of-life scenarios remain separate.

## 1. Scope and Applicability

This cross-provider category covers own-account sales of non-residential buildings with their associated land when the seller holds the property as trading stock. Include factories, offices, warehouses, theatres, hotels, agricultural and forestry properties with buildings, comparable non-residential properties, and buildings with multiple uses that are primarily non-residential. Both freehold and leasehold transfers are covered. Whole buildings and separately conveyable non-residential units are distinguished by the delivered legal/physical interest; this operational extension to units requires confirmation of the actual building interest, not inference from a deed count. A mixed-use building remains one delivered asset with disjoint constituent-use strata. An agricultural/forestry property without a building is not silently included as a building sale. [un-cpc3-2025]

The primary result is the completed trading service with the attributable physical property delivered at handover: acquisition/construction history, associated site works and land, preparation, holding, marketing, due diligence, closing, and seller obligations necessary to complete this sale. It is a property-to-handover product stage plus the complete trading-service lifecycle; it is not a whole-building cradle-to-grave result. Supply downstream building-use/end-of-life scenarios separately when the study needs them. Exclude vacant-land-only sales, residential-dominant property, time-share property, seller fixed-asset disposals, fee/contract brokerage, management or appraisal as the reference product, pure financial leasing, and construction-only contracts. Actual purchased appraisal or construction serving an included sale remains an upstream input. Exclude buyer business production, hotel accommodation, manufacturing, farming, forestry harvest, unrelated occupant travel and future independent fit-out from this trading result; demonstrate the functional boundary rather than attributing all buyer activities. [un-cpc3-2025; ghg-product-2011]

No single office prototype represents this class. Stratify new-build versus retained/refurbished stock, use and technical requirements (industrial process-support space, storage, office, assembly/entertainment, hotel, agricultural/forestry and other uses), whole building versus unit, fitted versus shell, freehold versus leasehold, area/capacity, land/site works, age/condition and geography. A dataset covers only its declared compatible stratum. All applicable subclass products remain eligible; missing evidence blocks a complete result for that stratum, not its classification eligibility. RICS supplies built-asset carbon structure across building types, not empirical defaults or a universal full-impact method. [rics-wlca-2024]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.trade-services-of-non-residential-buildings |
| classification_refs | CPC 3.0 72122; exact scope correspondence. Mapping acceptance is governed separately by the canonical classification mapping and its recorded decision; it is not methodology approval. |
| covered_products | Own-account trading-stock transfers of non-residential buildings and associated land, including qualified separately conveyable interests, all included use types |
| excluded_products | Vacant land only; primarily residential buildings; time-share; seller fixed-asset disposals; reference fee/contract services; financial leasing; construction-only output |
| representative_product | One qualified non-residential property interest delivered by a seller from trading stock; no standard floor area or building mass |
| production_route | Acquire or develop stock; retain history; prepare/hold and market; complete verified conveyance; fulfil sale-specific obligations |
| market_state | New, existing or refurbished property; declared freehold/leasehold, fit-out, use, area and condition at handover |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete an own-account transfer of a declared non-residential building interest with its associated land interest from trading stock |
| How much | One completed separately conveyable qualified property interest; Q is the count of such nonreversed delivered interests in the homogeneous cohort, not deeds, money, area or years |
| How well | Documented title/right and land share; accepted handover, use/condition/fit-out, measured area/capacity and seller completion obligations. Compare only functionally compatible strata |
| How long or cycle | One acquisition/development-to-completed-handover trading cycle with actual holding dates and separately tracked post-handover seller obligations. Legal leasehold term is a qualifier, not Q time; no default asset life |
| reference_flow_link | property_transfer |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Own-account transfer of a non-residential building interest with associated land |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | seller trading-stock evidence; whole building/unit and interest fraction; use strata and primary-use test; building identity and measured area/capacity/method; associated land geometry/share/site works; freehold/leasehold and remaining legal term; new/retained/refurbished history and residual burden convention; fit-out/condition; geography; acquisition/handover/obligation dates; cohort/window and reversal rules; supplier boundary/original reference; physical allocation; capital lifetime-capacity evidence; exclusions and uncertainty |

When constructing a foreground package, declare all required qualifiers substantively in metadata, process notes or reference-flow comments. Reference product UUID is unresolved; count property/unit-group support does not establish usable product identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_reference | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_completion. One original whole-property contract is not multiple outputs merely because there are several deeds. A portfolio counts actual separately conveyable delivered interests; an undivided fraction must retain its fraction and cannot be pooled with a full building. No conversion to m2 or area-time without a new explicitly measured reference definition. |
| native_dimensions | all inventory rows | Original supplier property and units | source native unit | Apply calc_stage and the typed calc_vector paths. Keep raw quantities, physical/native balances, fresh attributable native B, actual treated T, direct elementary L, carried total vector J and normalized amounts distinct. R is the compatible original supplier reference, never an attributed sold-unit area. Direct elementary/reference outputs are not supplier-expanded, and carried J is not native B. Count support verifies no service identity or area/time equivalence. |
| time_units | all inventory rows | Elapsed time and actual calendar intervals | s; h; calendar year | Use half-open intervals [start,end), timezone and observation window W. Clip every interval to W; seconds/3600=h; calendar-year land occupation divides elapsed seconds by actual seconds in each touched year (365 or 366 days). Digital GB=10^9 bytes, GiB=2^30 bytes. Never replace actual billing months by 30 days. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Verified trading-stock building interest and associated land; declare new/retained/refurbished history, physical scope, source burden and prior postings, with unresolved history explicit |
| starting_condition_role | Foreground entry is not a burden-free cut-off; bounded upstream datasets preserve original physical asset/site origins |
| product_classification_scope | All CPC3.0 72122 building uses, modelled in functionally compatible strata; trading stock rather than fixed-asset disposal |
| recursive_input_rule | Link same-category upstream data once at a documented acquisition boundary; verify original reference, inherited remainder and contained work/services. If unavailable, expose the gap rather than invent a recursive chain |
| upstream_dataset_requirement | Building/site physical inventory or inspectable source vectors plus actual procured services/utilities/materials/capital/treatment, with native reference, temporal/geographic/technical scope and overlap matrix |
| disclosure | Disclose inherited, incremental, holding, trading and future-obligation layers, exclusions, unsold/failed/idle balances and completeness. Primary result ends at handover; future buyer use/end-of-life scenarios are separate |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_product | property trading service | The delivered building and associated land cannot be reduced to closing administration. Require cp_property original construction/acquisition vectors, actual preparation and holding flows and a complete scope matrix. Source RICS retrofit exclusion of previous manufacture concerns a refurbishment-project A1-A5 boundary; it does not establish zero inherited burden for all property sales. New stock includes construction and relevant site preparation once. Retained stock uses documented inherited unposted physical-asset burden and prior postings; unknown history is a gap, not zero. [rics-wlca-2024; ghg-product-2011] | `un-cpc3-2025`, `rics-wlca-2024`, `ghg-product-2011` |
| boundary_layers | property trading service | Separate building fabric/services, transferred fit-out, land/site works, holding operations, trading administration and after-sale obligations. For each component choose supplier-contained or explicit foreground expansion, never both. The illustrative cards are conditional specific exchanges, not an exhaustive material bill. Add an atomic card/protocol/identity-gap entry for every actual omitted concrete exchange, including each additional fuel, heat supply, material, specialist equipment, outsourced survey/appraisal, waste and emission. A generic unlisted-flow bundle or presumed absence is prohibited. [rics-wlca-2024] | `un-cpc3-2025`, `rics-wlca-2024`, `ghg-product-2011` |
| boundary_future | property trading service | Include sale-specific warranties/remediation and commissioned disposal to the extent necessary to fulfil the completed service; keep observed, accrued and prospective obligations separate. Independent buyer occupancy and future building demolition are outside the primary handover result; supply compatible separate scenarios with explicit remaining period where needed. Never merge a future whole-life forecast with a period inventory or advertise this result as whole-building all-impact cradle-to-grave. Relevant land conversion, contamination remediation and site works cannot be excluded because land has a market value. [ghg-product-2011; rics-wlca-2024] | `un-cpc3-2025`, `rics-wlca-2024`, `ghg-product-2011` |

## 6. Process Inventory Structure

All cards retain their physical quantity and provenance under calc_stage. Environmental final summation uses only the disjoint typed paths in calc_vector: fresh supplier product inputs P, owned actual treatment T, direct elementary E and carried already-expanded inherited burden H. Waste dispatch is a physical ledger quantity, not treated quantity; reference output is excluded from environmental summation. Except the reference output, occurrence is determined from actual records. Absence requires evidence; actual additional specific exchanges require added cards and cannot be treated as zero.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| stock | Acquisition and inherited property history | required | Every included sale | disjoint foreground stage | Original native asset reference and residual ledger |
| prepare | Seller preparation and physical alteration | conditional | Actual preparation, repair, construction or land conversion | disjoint foreground stage | Measured component/work quantities |
| hold | Holding property and service operations | required | Actual holding and trading premises operation | disjoint foreground stage | Measured utilities, stocks and land area-time |
| trade | Marketing, due diligence and closing support | required | All sale activity, including failed/idle shares and owned capital | disjoint foreground stage | Actual service procurement, activity and raw capacity |
| handover | Completed conveyance and fulfilment | required | Qualified handover and necessary sale-specific obligations | disjoint foreground stage | Q completed property interests |

### Process: Acquisition and inherited property history (`stock`)

#### Inputs

##### Product flows

###### Non-residential building asset at acquisition (`property_stock`)

Mandatory quantity derivation: calc_stock: native original-asset quantity B_stock/Q; a transferred unit may be a measured fraction of one original whole asset, not one new whole-building vector

Original collection and normalization context: per reference flow


Includes acquired building and documented associated site/land burden from upstream history; physical rights and source scope are mandatory. No acquisition price is exchanged as mass.

- Selected flow: Non-residential building asset at acquisition
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_property`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Seller preparation and physical alteration (`prepare`)

#### Inputs

##### Product flows

###### Ready-mixed concrete (`concrete`)

Mandatory quantity derivation: calc_material then calc_stage: attributable consumed and lost concrete B_concrete/Q, only seller works not already in property/construction supplier

Original collection and normalization context: per reference flow


Conditional actual installation, extension or repair; retained fabric is not newly purchased concrete.

- Selected flow: Ready-mixed concrete
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_prepare`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

###### Steel reinforcing bar (`rebar`)

Mandatory quantity derivation: calc_material then calc_stage: B_rebar/Q in kg with unused unposted stock carried forward

Original collection and normalization context: per reference flow


Conditional steel reinforcement in seller work; collect grade and source.

- Selected flow: Steel reinforcing bar
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_prepare`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

###### Water-based acrylic exterior paint (`paint`)

Mandatory quantity derivation: calc_material then calc_stage: B_paint/Q; formulated product mass, not dry polymer mass

Original collection and normalization context: per reference flow


Conditional actual product; other coating chemistries need their own atomic cards.

- Selected flow: Water-based acrylic exterior paint
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_prepare`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paint)
  - Upper: max(H_paint)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paint
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

###### Transformation to industrial land (`land_transform`)

Mandatory quantity derivation: calc_land then calc_stage: actual once-only converted area B_transform/Q, with separate from-land flow added for the actual origin category

Original collection and normalization context: per reference flow


Conditional industrial-site conversion absent from upstream property vector; other land classes require separate named flows. Land sale itself is not transformation.

- Selected flow: Transformation to industrial land
- Flow property / unit: Area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_land_prepare`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

#### Outputs

##### Product flows

##### Waste flows

###### Waste concrete (`waste_concrete`)

Mandatory quantity derivation: calc_waste then calc_stage: measured dispatch B_waste_concrete/Q; generated and stored mass reconciled separately

Original collection and normalization context: per reference flow


Actual seller preparation/demolition waste not already in supplier; one downstream treatment owner.

- Selected flow: Waste concrete
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_prepare`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_concrete)
  - Upper: max(H_waste_concrete)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_concrete
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Holding property and service operations (`hold`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Mandatory quantity derivation: calc_stage: B_electricity=3.6 times attributable kWh; b=B_electricity/Q. Include actual held-stock and trading-site electricity once, with disjoint site records

Original collection and normalization context: per reference flow


Provider and voltage are unspecified identity fields, not permission to use an arbitrary grid factor. Exclude supplier-contained electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meter`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Natural gas (`natural_gas`)

Mandatory quantity derivation: calc_fuel then calc_stage: keep net physical gas supply separate; only unposted consumed/lost child B_fuel enters fresh P/Q expansion, while documented consumed posted J enters H/Q without fresh manufacture; retain volume-to-mass conditions

Original collection and normalization context: per reference flow


Conditional heating/commissioning fuel; upstream supply includes losses and waste, while combustion uses only burned gas.

- Selected flow: Natural gas
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_natural_gas)
  - Upper: max(H_natural_gas)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for natural_gas
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`water`)

Mandatory quantity derivation: calc_stage: attributable metered water B_water/Q with leak and stock reconciliation

Original collection and normalization context: per reference flow


Include actual holding/preparation/trading premises water; no universal wastewater fraction.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meter`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (`r134a`)

Mandatory quantity derivation: calc_refrigerant then calc_stage: provenance-traced consumed external gas B_r134a/Q; no new manufacture for internally recovered or already-posted gas

Original collection and normalization context: per reference flow


Conditional R134a equipment servicing; commissioning charge within imported charged equipment is tracked separately from cylinder stock.

- Selected flow: 1,1,1,2-Tetrafluoroethane
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

##### Waste flows

##### Elementary flows

###### Occupation, industrial area (`land_occupation`)

Mandatory quantity derivation: calc_land then calc_stage: actual industrial land area-time B_land/Q during attributed holding; area and each calendar interval measured

Original collection and normalization context: per reference flow


Conditional industrial land; other actual land categories need their own cards. Exclude already supplier-contained occupation and buyer independent occupation.

- Selected flow: Occupation, industrial area
- Flow property / unit: Area-time / m2*year
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_land_hold`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

#### Outputs

##### Product flows

##### Waste flows

###### Municipal wastewater (`wastewater`)

Mandatory quantity derivation: calc_waste then calc_stage: measured sewer discharge B_wastewater/Q, or documented specific balance with uncertainty

Original collection and normalization context: per reference flow


Treatment expands once at named receiver; no automatic equivalence with tap-water intake.

- Selected flow: Municipal wastewater
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_hold`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater)
  - Upper: max(H_wastewater)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste 1,1,1,2-tetrafluoroethane for treatment (`waste_r134a`)

Mandatory quantity derivation: calc_refrigerant and calc_waste then calc_stage: actual waste-gas dispatch B_waste_r134a/Q; exclude recovery retained for reuse

Original collection and normalization context: per reference flow


Do not model the same recovered gas as air emission, reused input and waste dispatch.

- Selected flow: Waste 1,1,1,2-tetrafluoroethane for treatment
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r134a)
  - Upper: max(H_waste_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2_air`)

Mandatory quantity derivation: calc_fuel then calc_stage: direct E is measured net CO2 exhaust, or carbon specifically oxidized to CO2 times44/12 less captured kgCO2 once, after CO/CH4/other/residual carbon reconciliation; measured net bypasses capture subtraction

Original collection and normalization context: per reference flow


Conditional combustion; retained embodied carbon is not current exhaust. Add other actual exhaust species individually.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2_air)
  - Upper: max(H_co2_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane, fossil, to air (`methane_air`)

Mandatory quantity derivation: calc_fuel then calc_stage: direct E separately records precombustion methane loss and unburned exhaust methane, then sums their disjoint air amounts once; only exhaust methane carbon enters the combustion balance

Original collection and normalization context: per reference flow


Conditional actual leakage or exhaust methane; amount evidence and uncertainty required.

- Selected flow: Methane, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_methane_air)
  - Upper: max(H_methane_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for methane_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane, to air (`r134a_air`)

Mandatory quantity derivation: calc_refrigerant then calc_stage: equipment and cylinder atmospheric losses B_r134a_air/Q with disjoint mass boundaries

Original collection and normalization context: per reference flow


Recovered gas sent to storage/treatment is not an air emission.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Marketing, due diligence and closing support (`trade`)

#### Inputs

##### Product flows

###### Notebook computer (`notebook`)

Mandatory quantity derivation: calc_capital then calc_stage: original laptop native quantity times conserved attributable lifetime-capacity fraction B_notebook/Q

Original collection and normalization context: per reference flow


Conditional actual owned asset; includes manufacture, maintenance and retirement under compatible supplier vectors once; no default mass/life.

- Selected flow: Notebook computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

###### Office accommodation service (`office_service`)

Mandatory quantity derivation: calc_office then calc_stage: attributable measured office area-hours B_office/Q; expand only a supplier vector with matching original service reference

Original collection and normalization context: per reference flow


Conditional actual premises; office service boundary must state fabric/capital, operations and end-of-life coverage and any missing direct flows.

- Selected flow: Office accommodation service
- Flow property / unit: Area-time / m2*h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

###### Reserved virtual CPU compute service (`cloud_cpu`)

Mandatory quantity derivation: calc_digital then calc_stage: actual allocated provisioned vCPU-hours B_cpu/Q, with idle included and busy subset not added again

Original collection and normalization context: per reference flow


Conditional acquired listing/document/closing compute; a discounted tariff alone does not prove reserved capacity.

- Selected flow: Reserved virtual CPU compute service
- Flow property / unit: Compute capacity-time / vCPU*h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

###### Provisioned digital storage service (`cloud_storage`)

Mandatory quantity derivation: calc_digital then calc_stage: integral of provisioned bytes/10^9 times elapsed seconds/3600, attributed once, B_storage/Q

Original collection and normalization context: per reference flow


Conditional actual storage; provisioned, used and replicated volumes must be identified without overlap.

- Selected flow: Provisioned digital storage service
- Flow property / unit: Data capacity-time / GB*h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

###### Digital data transmission service (`cloud_network`)

Mandatory quantity derivation: calc_digital then calc_stage: measured distinct transmitted bytes/10^9 attributed once, B_network/Q; reserved network capacity is a different source unit

Original collection and normalization context: per reference flow


Zero traffic can coexist with real reserved capacity; add a separate measured capacity-time card when that is the procured product.

- Selected flow: Digital data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`, `rics-wlca-2024`

###### Passenger transport by diesel bus (`bus_travel`)

Mandatory quantity derivation: calc_trip then calc_stage: documented passenger-km B_bus/Q for actual incremental sale-related inspection/closing journeys

Original collection and normalization context: per reference flow


Conditional actual bus trips; different modes or owned-car vehicle-km need specific separate rows, never occupancy applied twice.

- Selected flow: Passenger transport by diesel bus
- Flow property / unit: Passenger-distance / passenger*km
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trip`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bus_travel)
  - Upper: max(H_bus_travel)
  - Unit: passenger*km
  - Basis: Per reference flow, independently screened by qa_matched_records for bus_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Completed conveyance and fulfilment (`handover`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Own-account transfer of a non-residential building interest with associated land (`property_transfer`)

Mandatory quantity derivation: 1 Item(s) per reference flow; calc_completion establishes Q completed qualified interests and calc_stage normalizes the cohort once

Original collection and normalization context: per reference flow


This exact output row is the reference object; all substantive qualifiers apply. Reference product identity remains unresolved.

- Selected flow: Own-account transfer of a non-residential building interest with associated land
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_completion`
- Sources: `ghg-product-2011`, `rics-wlca-2024`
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

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_physical | all shared/asset flows | Prefer subdivision and direct meters. Allocate only residual shared amounts once using evidenced physical relationships: component quantity/load, served area with equivalent technical demand, capacity or activity time. Industrial process-support and hotel/office loads are not interchangeable per m2. Shared bases include every beneficiary, other business, unsold/failed work and idle capacity; retain residual pools and uncertainty. Sale price, rent, tax value and asset appreciation are not physical flows or universal drivers. Any unavoidable alternative relation requires explicit justification and sensitivity; no default economic allocation. [ghg-product-2011; rics-wlca-2024] | `un-cpc3-2025`, `rics-wlca-2024`, `ghg-product-2011` |
| allocate_stock | all shared/asset flows | Use calc_stock with a provenance ledger for the original building/site vector, physical share, prior consumed/posting fractions, new work and remaining burden. Full original construction is not recreated at every resale. RICS refurbishment treatment can support a separately labelled incremental refurbishment result only; it cannot silently replace an inherited-property result. Sold parts, unsold parts, internal transfers, returns, withdrawal and loss are disjoint; associated land/site works follow actual rights and physical service, never a monetary split. [rics-wlca-2024; ghg-product-2011] | `un-cpc3-2025`, `rics-wlca-2024`, `ghg-product-2011` |
| allocate_capital | all shared/asset flows | Use calc_capital with actual original asset quantity and raw lifetime-capacity denominator, not already allocated area or successful-sale hours. Record all prior and current-phase postings; an early retirement consumes only the conserved remaining fraction. Life revision either restates prior versions or preserves prior postings and allocates only remaining fraction over remaining raw capacity. A standardized RICS RSP is not evidence of capital life. Supplier-contained capital, electricity and waste cannot be added again. [rics-wlca-2024; ghg-product-2011] | `un-cpc3-2025`, `rics-wlca-2024`, `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final exchange quantity at the declared reference flow. The mandatory quantity derivation on each flow card and each protocol collection method remain normative, including every condition, calculation-rule link, raw quantity, stock balance and Q normalization. Aggregation rule identifies the delivered result basis, not the raw observation basis. Measurement-basis checks do not verify the arithmetic, empirical inputs, applicability or scientific approval of these derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | handover | reference property transfer | Trading-stock register, conveyance, acceptance and reversal records | asset/unit/right ID; seller stock classification; primary/constituent uses; floor/land area method; interest fraction; freehold/leasehold and term; closing/handover timestamps; reversal/cancellation; cohort; obligations | Reconcile title/right and accepted physical handover to seller stock; count actual interests, deduplicate deeds and portfolio rows | Item(s); dates; m2 qualifiers | Every event and revision | Full acquisition-to-fulfilment cohort; W endpoints/timezone | All selected stock and attempted sales, not only closed contracts | calc_completion; Q counts nonreversed qualified completed interests; pending/failed/idle retained in posting ledger | Signed handover and title linkage, stock reconciliation and revision trail |
| cp_property | stock | native original building and site burden | Building/source history, component survey and burden-custody ledger | original asset geometry and reference R/unit; new/retained/refurbished; source vector scope; element/site/land coverage; physical interests; inherited unposted fraction; all prior postings; additions; sales; returns; transfers; losses; closing remainder; native-fresh P or carried-expanded H mode by origin; original physical reference; attributable carried cohort-total J and its phase/child linkage | Inspect original supplier inventory/BIM/bills and physical survey; verify inherited remainder rather than substitute market price; inventory gaps remain explicit Mandatory derivation and reconciliation before delivery: calc_stock; input quantity and remaining burden reconcile independently; split new work from inherited stock Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Original Item(s), m2 or native R; fractions dimensionless | At acquisition, work, transfer and each revision | Original manufacture/source history through W and separate future obligations | Original full asset/site plus each conveyed share; all beneficiaries | per reference flow | Original dataset/reference, drawings, dated ownership/posting chain and gap register |
| cp_prepare | prepare | specific construction/repair material | Material receipts, issue/return records and installed/waste survey | chemical/product identity; lot; opening unposted stock; receipts; unused returns/transfers; consumed/install mass; losses; closing unused stock; exact supplier coverage; beneficiary drivers; posted/unposted child quantities and prior carried vector J; returned/transferred/consumed/closing vector shares | Measure actual receipts/issued and installed product; reconcile stock per chemistry and lot; split contractor-contained items Mandatory derivation and reconciliation before delivery: calc_material then calc_stage; consumed and lost child quantities posted, unused unposted stock retains provenance Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg per named product, native conversions evidenced | Every work lot and stock boundary | Preparation through handover; outstanding work separately accrued | Seller work across all served properties, lost work and idle pools | per reference flow | Invoices, weighing/volume-density records, material issue returns, supplier overlap matrix |
| cp_meter | hold | electricity and tap-water quantities | Meter interval readings and utility/site allocation records | meter and product ID; start/end/timezone; readings; multipliers; units; corrections; direct/residual flags; served areas/equipment loads; all drivers; idle/vacant uses; supplier containment | Read calibrated meters; isolate direct loads before allocating residual; identify held-stock and office meters disjointly Mandatory derivation and reconciliation before delivery: calc_stage; window-clipped native amounts with one causal share; missing readings not zero Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh to MJ; m3 | Actual billing/meter interval | All W including vacant and failed-sale periods | All served sites and other beneficiaries | per reference flow | Calibration, bills and interval completeness, residual-driver reconciliation |
| cp_fuel | hold | natural gas and each combustion/leakage emission | Fuel lot/child stock, upstream-posting, combustion-species and capture records | lot/child ID and upstream-posting state; opening/receipts/returned-in; combustor-feed/precombustion-loss/disposed; unused-return/external-transfer/closing; origin and carried total J by phase/child; gas composition; native units and pressure/temperature/density; C_feed; CO2-formed/air/captured kgC; CO/CH4/other exhaust/residual carbon; precombustion versus exhaust CH4; capture species and kgC/kgCO2; measured net/gross exhaust flag Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Reconcile measured physical gas by lot after traceable unit conversion; verify prior-posting and vector provenance before fresh expansion. Measure feed/species/capture or use tested component-specific carbon data; reconcile carbon, expose unknown history and model uncertainty Mandatory derivation and reconciliation before delivery: calc_fuel; fresh P versus carried H conserved per child; supply versus feed distinguished; CO2/CO/CH4/other/residual/capture carbon closes; net exhaust bypasses capture subtraction Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. Reconcile source-specific releases with the net total on the same boundary. | kg gas/child; kgC by species/residual; kgCO2; kg CO; kg CH4; carried vector units separate | Supply/stock and measured combustion intervals | Whole W plus opening prior-posting and burden history; holding/service premises separate | Every served combustion source, losses and other beneficiaries | per reference flow | Meter/test/capture/species records, child physical and carried-vector ledgers, carbon balance and all emitted-species coverage |
| cp_refrigerant | hold | R134a product, atmospheric loss and waste | Equipment charge and distinct cylinder/recovery provenance ledgers | E and C opening/closing kg; C unused/recovered subaccounts; paired transfer IDs; charged-equipment imports/exports; external/direct/recovered charges; evidenced air and non-emitted discard per boundary; actual external dispatch and pending stock; child posting states; original J and previous/new owner | Weigh calibrated cylinders and equipment service records; reconcile each mass boundary and track retained recovered gas independently Mandatory derivation and reconciliation before delivery: calc_refrigerant; partial child consumption posts only previously unposted consumed mass; recovered storage and waste disjoint Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg R134a per equipment/cylinder lot | Every charge, recovery, transfer, retirement and stock count | Complete W plus opening/import history and closing stock | Every relevant equipment and cylinder boundary | per reference flow | Scale logs, charge sheets, cylinder IDs, recovery receipts, prior-posting ledger |
| cp_waste_prepare | prepare | specific dispatched waste and downstream treatment | Waste tickets, storage stock and receiver treatment records | named waste/species; generated; opening stored; received internally; dispatch; closing stored; moisture/unit; receiver; treatment quantity; vector R; supplier/treatment owner; receiver opening/received/actually-treated/closing/transferred; in-transit; batch/phase; actual A_t and original R_t; pending obligation/scenario and replacement ID | Use actual scale or sewer meter dispatch; reconcile stock separately; verify whether receiver vector already includes transport/treatment Mandatory derivation and reconciliation before delivery: calc_waste; measured dispatch ledger and actual receiver-treated A_t separate; only owned A_t enters T; pending scenario replaced, not added to matching actual Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg for solid/gas waste; m3 wastewater | Every dispatch and stock interval | Whole W with opening and closing stored waste | Every seller work/holding waste route, not supplier-contained duplicate | per reference flow | Tickets, sewer records, stock reconciliation and receiver scope |
| cp_waste_hold | hold | specific dispatched waste and downstream treatment | Waste tickets, storage stock and receiver treatment records | named waste/species; generated; opening stored; received internally; dispatch; closing stored; moisture/unit; receiver; treatment quantity; vector R; supplier/treatment owner; receiver opening/received/actually-treated/closing/transferred; in-transit; batch/phase; actual A_t and original R_t; pending obligation/scenario and replacement ID | Use actual scale or sewer meter dispatch; reconcile stock separately; verify whether receiver vector already includes transport/treatment Mandatory derivation and reconciliation before delivery: calc_waste; measured dispatch ledger and actual receiver-treated A_t separate; only owned A_t enters T; pending scenario replaced, not added to matching actual Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg for solid/gas waste; m3 wastewater | Every dispatch and stock interval | Whole W with opening and closing stored waste | Every seller work/holding waste route, not supplier-contained duplicate | per reference flow | Tickets, sewer records, stock reconciliation and receiver scope |
| cp_capital | trade | notebook original asset and lifetime fraction | Asset register, raw capacity schedule and versioned postings | actual original quantity; original vector R/scope; life evidence; raw lifetime capacity C; all beneficiary/failed/idle/future capacity; target raw use c; prior postings P; current-phase postings; revision/retirement; remaining fraction | Inspect asset and use logs, engineering/service/retirement evidence; establish capacity before attribution; revise conserved remainder, not a new whole asset Mandatory derivation and reconciliation before delivery: calc_capital then calc_stage; subtract all prior and current-phase allocations before retirement remainder Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); raw h or documented capacity unit; fractions | Every allocation interval and life revision/retirement | Original manufacture through full service life, W postings distinguished | All users/idle of original asset, including other business | per reference flow | Original quantity/source, raw capacity basis, usage logs and complete phase ledger |
| cp_office | trade | office area-time service | Office plan, actual occupancy/availability and supplier service definition | original supplied area; target served area; start/end/timezone; actual interval h; all users/idle; allocated flags; supplier reference R unit/amount; capital/energy/waste coverage | Measure defined area and clipped service intervals; inspect original supplier reference before conversion; physical demand differences require subdivision Mandatory derivation and reconciliation before delivery: calc_office then calc_stage; already attributed area-hours bypass another share Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m2*h; original supplier unit retained | Every service/billing interval | Whole W including idle/unsold activity | All served users and areas | per reference flow | Area plan, service records and boundary-overlap matrix |
| cp_digital | trade | separate compute, storage and network procurement | Provisioning/billing exports, telemetry and supplier service inventory | service ID; raw timestamp/unit; vCPU provisioned/idle/busy; provisioned/used/replicated bytes; distinct transferred bytes; reserved network capacity unit; exact billing endpoints; beneficiary allocation flags; original R and supplier scope | Integrate actual provisioned capacity and disjoint measured traffic; inspect original bill/telemetry units and supplier containment of power/assets Mandatory derivation and reconciliation before delivery: calc_digital then calc_stage; each already attributed product bypasses share; no energy/assets added if in supplier Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | vCPU*h; GB*h; GB; actual native reservation units | Actual telemetry and calendar billing interval | Whole W including zero-traffic reserved intervals | All provisioned beneficiaries/idle and failed work | per reference flow | Immutable exports, endpoint/unit reconciliation, supplier scope and allocation ownership |
| cp_trip | trade | incremental passenger travel | Trip tickets, route, purpose and occupancy records | actual mode; person/trip ID; km; passenger count; vehicle-km or passenger-km flag; purpose share; incremental counterfactual; supplier coverage | Reconcile actual sale-specific travel, including failed visits; distinguish source passenger and vehicle distance before any conversion Mandatory derivation and reconciliation before delivery: calc_trip then calc_stage; occupancy/purpose shares apply once only Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | passenger*km or distinct vehicle*km | Every journey | All relevant W journeys and obligations | Participants necessary to sell/close; independent buyer operation excluded | per reference flow | Tickets, route evidence, purpose/counterfactual and supplier boundary |
| cp_land_prepare | prepare | specific land transformation and occupation | Cadastral/site maps, land-use history and dated holding records | original parcel and share; actual from/to category; area; conversion date; management; site works; held start/end/timezone; supplier containment; all served rights | Inspect site geometry and documented use/change; distinguish title transfer from physical transformation and ongoing occupation Mandatory derivation and reconciliation before delivery: calc_land then calc_stage; exact category-specific additional cards required; no land-value allocation Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m2; m2*year using actual calendar years | Each conversion and holding interval | Historical conversion scope disclosed; W holding clipped | Associated parcel/site works for all rights; agricultural/forest activity separated | per reference flow | Maps, dated land records, source overlap and physical share evidence |
| cp_land_hold | hold | specific land transformation and occupation | Cadastral/site maps, land-use history and dated holding records | original parcel and share; actual from/to category; area; conversion date; management; site works; held start/end/timezone; supplier containment; all served rights | Inspect site geometry and documented use/change; distinguish title transfer from physical transformation and ongoing occupation Mandatory derivation and reconciliation before delivery: calc_land then calc_stage; exact category-specific additional cards required; no land-value allocation Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m2; m2*year using actual calendar years | Each conversion and holding interval | Historical conversion scope disclosed; W holding clipped | Associated parcel/site works for all rights; agricultural/forest activity separated | per reference flow | Maps, dated land records, source overlap and physical share evidence |
| cp_postings | handover | typed stage ownership and all burden pools | Quantity lineage, stock, phase and supplier-boundary posting ledger | row/native unit; raw-to-native conversion; raw capacity/driver; direct/allocated flag; B; Q cohort; original R/unit/vector; supplier component owner; opening/acquired/new/sold/unsold/returned/lost/reversed/failed/idle pools; obligations observed/accrued/scenario; disjoint P/T/E/H membership by component/origin; fresh B; actual treated A; direct L; carried unnormalized cohort-total J; reference-output and dispatch exclusions; scenario-to-actual replacement ID | Trace each quantity to source and one stage owner; verify vector references and every posting phase; reconcile all open/closed cohorts | Each row native unit; Item(s) Q; expanded vector dimensions separate | Each posting and version | Full lifetime/cohort ledger with bounded W result | All beneficiaries/stock and exceptions, including Q=0 windows | calc_stage; calc_vector; conservation equations and stage flags checked before output | Linked source records, scope matrix, phase reconciliation and gap/reversal audit trail |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_completion | property_transfer | Q=sum of one for each unique qualified, completed, nonreversed interest in cohort. Multiple deeds for the same interest count once; several separately conveyable properties count separately. Pending, cancelled and failed attempts have zero completed output but retain actual burdens. Same-window reversal removes the original output and returns only unconsumed inherited stock burden; irreversible service work stays in failed/shared pools. Cross-window reversal requires versioned original-cohort restatement or explicit conserved phase ledger, never an unexplained negative current Q. | cp_completion; cp_postings; right IDs; dates; reversals | Q in Item(s), cohort and exception pools | un-cpc3-2025; ghg-product-2011 |
| calc_stage | all inventory rows | For each row k, convert raw records x to native a_k using documented units first. B_k=sum direct/already-attributed a_k plus sum residual shared a_k*(d_target/D_all), with disjoint direct/residual records. D_all includes every beneficiary, failed activity and idle capacity in the same raw driver unit; no second share on direct/already-attributed amounts. Use cp_postings to carry unsold stock and failed/idle pools: B_open+B_acquired+B_new=B_completed+B_close+B_external_transfer+B_irrecoverable_loss with reversals linked to original phases; completed B includes its disclosed causal failed/idle share. If Q>0, b_k=B_completed,k/Q once; Q missing or nonpositive blocks b. Do not divide a supplier vector or b again as if it were B. | raw x; conversion; direct flags; d_target; D_all; native B; Q; cp_postings | Native B per completed cohort and b per reference flow, with all uncompleted pools | ghg-product-2011 |
| calc_vector | all inventory rows | Assign each component/origin quantity exactly one typed path before summation. P contains supplier product inputs requiring fresh upstream expansion, excluding already-posted/carried portions. T contains only treatment records owned by this dataset and their actual treated native amount A_t, not dispatched waste quantity; omit supplier-contained treatment. E contains direct elementary totals L_e (including direct emissions and land exchanges) in their own vector coordinates. H contains attributable already-expanded carried cohort-total vectors J_h with documented original source and prior posting; H is not a per-reference value, source factor or fresh native product input. Reference product output, waste dispatch and internal transfer records are excluded from P/T/E/H as environmental contributions; they retain physical ledgers, and treatment/elementary contributions arise only from their distinct T/E records. For Q>0 use only I_ref=sum_(p in P)[(B_p/Q)/R_p*V_p]+sum_(t in T)[(A_t/Q)/R_t*V_t]+(sum_(e in E)[L_e*coordinate_e]+sum_(h in H)[J_h])/Q. Every R>0 is the compatible original native supplier reference; V is its source vector. Every environmental amount is divided by Q once; direct E has no supplier expansion, H has neither fresh expansion nor a second Q division, and reference output has none. A source for one original2400m2 building keeps R=1 original building Item(s); conveyed600m2 of a technically comparable original component gives B=0.25 original building Item(s), never R=600m2. A source with R=2400m2 instead uses measured original-area-compatible B. Never substitute attributed area for original R, feed expanded I or J back as native B, or include the same component/origin in more than one path. Pending treatment has a separate labelled obligation scenario, never actual T; when actual treatment is obtained replace the corresponding scenario entry, not add both. | B_p in P; actual A_t in T; direct L_e in E; carried cohort-total J_h in H; Q; compatible original R/unit; V; cp_property; cp_postings; cp_waste_prepare; cp_waste_hold; cp_refrigerant | Typed environmental I_ref, distinct physical ledgers and separately labelled pending-treatment scenario; reference output excluded | ghg-product-2011; rics-wlca-2024 |
| calc_stock | property_stock | For each original component/site source, store native original quantity N0, inherited unposted fraction F_open and exact source vector/R. Reconcile F_open+F_new+F_return=F_conveyed+F_close+F_transfer+F_loss; all fractions refer to the same original source, are nonnegative and cannot exceed available remainder. F_conveyed uses actual conveyed physical scope; technically different components and land/site works are subdivided before sharing. Native B_stock=sum N0*F_conveyed, converted to that source unit; incremental work has separate origins. Record previously assigned/manufacture/usage shares and physical/ledger transfer, never assume every retained building starts at F=0 or F=1. Unknown inherited history blocks a complete result; a separately labelled incremental result cannot masquerade as complete. Returned unconsumed unposted fractions retain origin; already consumed/posted service is not reversed into new asset manufacture. For each original component/origin record either a native supplier-reference path P for the still-unposted quantity or a carried already-expanded attributable total J_h in H. Record the physical fraction and total J independently; a previously expanded inherited vector is conserved and passed through H without re-expansion. Do not include that same origin in native fresh B_stock and H. | cp_property; cp_postings; N0; source R; inherited/new/returned and prior-posted fractions; physical share; inherited carry-mode; original physical reference; carried total J_h | Source-typed fresh B_stock in P or carried J_h in H, physical closing stock and full history gaps | rics-wlca-2024; ghg-product-2011 |
| calc_material | concrete; rebar; paint | For each specific material lot: S_open+receipts=installed_or_consumed+loss_or_waste+unused_return+external_transfer+S_close. Native procurement B is attributable consumed+loss/waste quantities from previously unposted stock, not all purchases; prior upstream postings stay attached and are not recreated. Unused unposted material transfers retain burden lineage. Net purchases that deduct unused returns cannot also credit them as outputs. Waste mass has its own actual dispatch/treatment path. Apply calc_stage after this native balance. Already-posted child mass retains its documented consumed/returned/transferred/closing share of carried cohort-total vector J in H; only still-unposted consumed/lost child quantity enters fresh supplier expansion P. Unknown prior-posting provenance is a gap, not fresh manufacture or zero. | cp_prepare; lot mass; opening/receipt/closing; consumed/lost/returned; posting flag; documented carried J and child shares | Fresh native material B in P, carried consumed J in H and unposted/posted remainder before Q | ghg-product-2011; rics-wlca-2024 |
| calc_fuel | natural_gas; co2_air; methane_air | Track each fuel lot/child on one kg boundary: S_open+receipts+returned_in=combustor_feed+precombustion_loss+disposed+unused_return+external_transfer+S_close. Net supplied to current consumption is the left side minus closing/unused_return/external_transfer; it is not all combustor feed or completely oxidized fuel. Each opening/receipt/return/transfer/consumed/lost/closing child records upstream-posting state and burden origin. Only attributable consumed/lost/disposed mass not previously posted forms fresh B_fuel in P. Previously posted child mass carries its documented expanded total vector J: conserve J_open+J_received=J_consumed_lost+J_unused_return+J_external_transfer+J_close and route only attributable consumed/lost J to H, without fresh manufacture. Unused unposted stock retains unposted origin through transfer; unknown opening history blocks completeness. Net supply that already deducts unused returns gets no second return credit. For combustion define C_feed from measured combustor-feed mass/composition, excluding precombustion leakage. Reconcile C_feed=C_CO2_formed+C_CO_exhaust+C_CH4_exhaust+C_other_carbon_exhaust+C_residual, with C_CO2_formed=C_CO2_air+C_CO2_captured, all kgC. Convert measured CO mass by12/28 and exhaust CH4 by12/16; identify each other species/residual and add actual atomic exchange rows as necessary. Carbon specifically oxidized to CO2 is C_CO2_formed, not all feed carbon; E_CO2_air=C_CO2_formed*44/12-captured_CO2_kg, converting captured kgC by44/12 first. A complete-oxidation shortcut requires affirmative evidence that non-CO2 exhaust/residual carbon is absent, never an empirical default. Measured net CO2 exhaust bypasses capture subtraction and is used once. Precombustion CH4 leakage and unburned exhaust CH4 are disjoint records; only exhaust carbon participates in the combustion balance. Apply calc_stage to native quantities and calc_vector typed P/H/E paths. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_fuel; child quantities and upstream-posting state; carried J and prior phase; supply/combustor-feed/loss balance; carbon assay; CO/CH4/other/residual carbon; captured-carbon species/unit; measured net/gross flag | Fresh native fuel B in P, consumed posted fuel J in H, direct species L in E and conserved unused stock; closed carbon balance | ghg-product-2011 |
| calc_refrigerant | r134a; r134a_air; waste_r134a | Use separate equipment E and cylinder/storage C ledgers; C retains distinct unused and recovered subaccounts. E_open+charged_equipment_in+external_charge+recovered_charge = E_close+charged_equipment_out+recovery_to_C+air_E+nonemitted_discard_E. C_open+purchases+recovery_from_E+external_stock_in = C_close+charge_to_E+unused_returns+external_stock_out+air_C+nonemitted_discard_C. Pair all internal transfers; direct external charge bypasses C. Non-emitted equipment discard is never air. Record actual external discard dispatch independently from generated discard and pending storage. Each air/discard quantity requires evidence; unexplained residual remains unresolved and cannot be declared atmospheric loss. Sum disjoint evidenced air_E+air_C once, including recovered storage loss. Only unposted consumed/lost/discarded children form fresh product B; posted children carry conserved J via H under calc_vector, removing the transferred vector from the prior stock owner. Closing/returned/transferred children retain original vector and posting state. Unknown history or unmatched balance blocks completeness. Actual waste treatment follows calc_waste, once. | cp_refrigerant; matched equipment and cylinder balances; child provenance; prior-posting flags | Native external consumed product, air loss, waste and unposted/recovered stocks | rics-wlca-2024 |
| calc_waste | waste_concrete; wastewater; waste_r134a | Keep sender measured dispatched native quantity B_dispatch as the physical waste-output ledger. Reconcile W_open+generated+received=dispatch+W_close+other_documented_transfers; never adjust measured dispatch again by stock change. Separately link receiver records by batch: receiver_open+received_dispatch=actually_treated+receiver_close+receiver_other_transfer, with transport/in-transit quantities separately reconciled. Actual attributable treatment amount A_t is the receiver actually-treated native mass/volume, possibly different from dispatch and including identified prior-window receipts; only A_t enters T in calc_vector using its compatible positive original R_t and treatment vector V_t once. Dispatch itself is never supplier-expanded as if treated. If treatment or transport is supplier-contained, omit its duplicate contribution; identify one owner for each route. Pending/in-transit/stored quantities retain an obligation record and a separate labelled scenario with declared route, quantity and uncertainty; do not present pending quantities as actual T or silently omit them. When actual treatment becomes known, replace the matching pending scenario by the linked actual record, never add scenario and actual for the same batch. Use cp_waste_prepare or cp_waste_hold according to process; recovered R134a waste additionally uses cp_refrigerant mass/provenance evidence. calc_stage preserves native dispatch/treatment separately, Q divides each final environmental contribution once. | cp_waste_prepare; cp_waste_hold; cp_refrigerant; sender measured dispatch and stocks; receiver actually-treated A_t and stocks; batch/phase linkage; pending scenario; supplier/transport/treatment owner | Physical dispatch and sender/receiver stock ledgers; separate actual A_t for T; sole treatment owner; replaceable pending scenario | rics-wlca-2024; ghg-product-2011 |
| calc_capital | notebook | For unchanged life, f_phase=c_target/C_lifetime_raw; c_target is actual raw attributable asset capacity used in the phase, C_lifetime_raw covers original full lifetime raw capacity including all beneficiaries, failed/idle and future capacity. B_asset=N_original*f_phase, with no second beneficiary share. If prior posted fraction P is preserved at life revision, set F_remaining=1-P and distribute F_remaining*c_phase/C_remaining_raw over all remaining raw capacity; record current-phase allocations as posted too. At retirement f_retire=1-P_before_phase-sum(f_current_phase), never1-P_before_phase alone; disclose assignment of failed/idle residual. Fractions sum to1 across all final owners, never exceed available remainder. Use actual quantity/life/capacity evidence; no default mass or RSP-as-life. Apply calc_stage only for Q normalization. | cp_capital; N_original; raw C/c; P; phase postings; life revision/retirement | Native B_asset and conserved remainder before Q | ghg-product-2011; rics-wlca-2024 |
| calc_office | office_service | B_office=sum disjoint served area_m2*clipped elapsed seconds/3600. If shared, derive one physical share from original full service quantities before B; already attributed records bypass share. A whole-building vector must use original building dimensions and its actual capacity-life allocation, not the sold property area or allocated office area as a replacement R. An area-time service vector must have positive reference R in the same area-time unit, with original billing period known; one month is actual calendar hours, not30 days. Supplier-contained office power/assets/waste are not separately counted. | cp_office; original and served geometry; endpoints; native R; scope | Native m2*h B_office, original reference conversion and overlap exclusions | rics-wlca-2024; ghg-product-2011 |
| calc_digital | cloud_cpu; cloud_storage; cloud_network | B_cpu=integral provisioned vCPU*dt_s/3600; busy and idle partition provisioned rather than add. B_storage=integral provisioned bytes/10^9*dt_s/3600, with replicas/used included only once according to actual supplier basis. B_network=distinct transmitted bytes/10^9; GiB converts with2^30/10^9. Respect exact calendar billing endpoints. A reservation in bandwidth*time is a separate native product with matching supplier R; zero traffic does not cancel real reserved capacity, and price discount is not reservation. Attribute once unless already allocated; retain provider idle/other beneficiary capacity in denominator. Apply calc_stage then post-Q calc_vector. | cp_digital; raw timestamps; capacity/bytes; allocation flags; source R/unit | Separate native vCPU*h, GB*h, GB B before Q | ghg-product-2011 |
| calc_trip | bus_travel | For source passenger-km, B_bus=sum passenger-km*sale-purpose share once; source already person-attributed bypasses occupancy. For source vehicle-km, use an explicitly documented conversion consistent with passenger transport dataset occupancy/reference before matching passenger-km; owned vehicle inventory remains vehicle-km or fuel-based with its own row. Never multiply/divide passenger-km by occupancy again or double count fuel in purchased transport. Include incremental necessary participant journeys and failed visits; excluded counterfactual activity needs evidence. Apply calc_stage. | cp_trip; source distance type; purpose; occupancy/reference; supplier coverage | Native actual passenger-distance B or separately modelled vehicle-distance | ghg-product-2011 |
| calc_land | land_transform; land_occupation | Transformation B is actual changed m2, with from/to flows and prior source coverage traced; a title sale does not create transformation. Occupation B=sum actual category-specific attributable area_m2*clipped elapsed seconds/seconds_in_that_calendar_year, splitting at each year boundary. Include vacant held associated land when still physically occupied; subdivision includes all rights and shared site areas once. Source-contained land/site work is not added again. Agricultural/forest production and future buyer occupation remain separate declared functions. No characterization factor, carbon-stock effect or biodiversity result follows from area alone. Apply calc_stage. | cp_land_prepare; cp_land_hold; original maps; actual use/change; all rights; calendar endpoints; source scope | Separate native transformation m2 and occupation m2*year B, no implied impact factors | rics-wlca-2024; ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

These ledger equations, stage ownership and unposted-inheritance convention are explicit PCR method design. Sources support the functional/boundary/allocation principles and do not prescribe these exact numerical equations. Complex algebra remains subject to manual review.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_scope | whole category and dataset stratum | Document all applicable UN uses and building/right/land conditions; do not assert an office sample covers hotels, factories or forest property. Evidence gaps remain stratum-specific and visible. | Classification, title/stock records, use map and applicability matrix |
| quality_history | property_stock | Source coverage must distinguish original manufacture, used/remaining inherited burden, retrofit increments, land/site work and previous postings; unknown original history cannot be called burden-free. | cp_property and complete custody/posting chain with source-native R |
| quality_quantity | all inventory rows | Use actual record units, positive reference amounts, calibrated quantities, closed stocks and disjoint stage ownership. No universal asset mass/life, price-to-physical conversion, return credit or absent-flow zero. | Protocols, original supplier datasets, raw-capacity and phase ledgers |
| quality_time | all inventory rows | Report W and full cohort/lifetime relationship, endpoints/timezone, actual calendars, failed/idle/unsold activity and separate future obligations; do not confuse period totals and completed-lifecycle totals. | Timestamp exports, cohort and stock continuity, separate scenario files |
| quality_sources | methods and supplier expansion | RICS/GHG are carbon-accounting sources used for stated qualitative roles; authored equations are this PCR method design. No empirical category range, factor, legal compliance or complete all-impact approval is inferred. Maintain independent review of allocation and inherited history. | Source-role matrix, supplier scope/reference, uncertainty and review evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_identity | all foreground packages | Reject missing qualifying building/right, trading-stock evidence, primary-use classification, land boundary, Q, dates or mandatory qualifiers. Reject mixed incompatible strata and silent office-only claims. Unresolved product or support UUID must remain explicit; no semantic equivalence inferred from matching count units. | `un-cpc3-2025`, `rics-wlca-2024`, `ghg-product-2011` |
| validate_stages | all foreground packages | Check each quantity raw-to-native-to-disjoint attribution before its declared P/T/E/H path. Verify fresh product B and owned actual treatment A alone receive compatible supplier R expansion; direct elementary L and reference output never receive it. Carried already-expanded cohort-total J enters H once without native feedback or re-expansion. Exclude reference output, dispatch and internal transfers from environmental summation while retaining physical ledgers. Each environmental contribution divides by Q once; pending treatment scenario is separate and replaced by actual. Missing/nonpositive Q or raw driver capacity blocks normalization; zero-output windows retain real stock/failed/idle burden, never zero intensity. | `un-cpc3-2025`, `rics-wlca-2024`, `ghg-product-2011` |
| validate_conservation | all foreground packages | Reconcile property/component stock, unposted burden, capital remaining fraction, fuel, refrigerant and waste independently. Measured dispatch is primary; stock balance is only a reconciliation. Verify each supplier-contained component, downstream treatment and obligation has one owner. Every conditional absence needs actual evidence; unknown is not absent. For fuel, verify posted/unposted child stock and carried J conservation across windows, distinguishing supply, combustor feed and precombustion loss. Carbon must close across formed/air/captured CO2, CO, exhaust CH4, other carbon species and residuals; precombustion CH4 is outside combustor-feed carbon. Do not assign all feed carbon to CO2 and then add unburned carbon species. Measured net CO2 gets no second capture subtraction. Resolve every cp_* reference to a declared process-owned protocol, including treatment/refrigerant evidence. | `un-cpc3-2025`, `rics-wlca-2024`, `ghg-product-2011` |
| validate_claims | all foreground packages | Retain performed/skipped checks, errors, warnings, manual-review algebra, source scope/uncertainty and remaining methodological gaps. Passing projection or finite checks is not scientific approval, UUID availability, empirical validation or RICS/GHG compliance. Independent review is required before comparative use. | `un-cpc3-2025`, `rics-wlca-2024`, `ghg-product-2011` |
| verify_fossil_origin | co2_air | PCR-defined check. Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Qualified property trading service and physical-asset-to-handover data; candidate-method output requires independent review |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Own-account trade matching declared interest, use/technology, size, history, right term and source boundary; overlap-check when combining with separate downstream building scenarios |
| excluded_use | Fixed-asset disposals, fee brokerage/management/appraisal, vacant-land-only, time-share, pure construction; comparisons across incompatible strata; burden-free existing-building claims; complete building all-impact/legal-compliance claims |
| required_metadata | All reference qualifiers, Q cohort/window, physical building/land identity, original source R/unit/scope, inherited/incremental ledger, stage owners, procurement/ownership scope, future-obligation type and chosen impact methods |
| required_quality_disclosure | Performed/skipped checks, quantity/identity gaps, original-history/supplier completeness, unsold/failed/idle balances, allocation basis, capital-life/capacity uncertainty, carbon-only source roles and scenario/measurement distinction |
| update_trigger | Title/primary-use/physical-scope change; refurbishment or source revision; handover/reversal; capital-life/retirement; utility/digital/waste route change; new evidence or resolved identity |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, actual PDF394-396. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Original721/7212/72122 definition, uses and adjacent exclusions; classification does not establish denominator or environmental burdens |
| rics-wlca-2024 | standard | RICS, Whole life carbon assessment for the built environment, 2nd edition September 2023, Version3 August 2024. Sections1.3-1.4,2.1,3.1-3.6,3.9,4.1-4.4; AppendixP offices limitation. https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | Carbon lifecycle/site/element structure across built-asset types, whole-asset and new/retained refurbishment layers, measured operations, shared-capacity scope and RSP-not-life limitation. AppendixP is offices only; responsibility overlap is not duplicate allocation. No numerical defaults, all-impact claim or full compliance adopted. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, Chapters6,7 and9; actual PDF29-33,38-39,44,64-65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General carbon-accounting principles for function/reference amount, service scope, complete/partial-lifecycle disclosure, capital/overhead scope and avoiding/physically relating allocation; no category empirical quantities or all-impact indicators. Specific ledger formulas are authored design. |
