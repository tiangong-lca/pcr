---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.child-day-care-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Child day-care services

## 1. Scope and Applicability

This PCR covers the whole cross-provider/brand category of daytime shelter and elementary play-related teaching to small children in nursery-school day care. Actual equivalent care arrangements are assessed by supplied function, not one brand, age band, diagnosis, curriculum, toy or building name. The UN leaf does not list infants or disability-specific examples; do not infer a universal eligibility age from it. Declare actual jurisdictional eligibility, children’s needs and provider responsibilities and stratify actual care function, quality, duration and delivery state (`un-cpc-2025`).

Early-childhood development and pre-primary education 92110/92120 provide educational content and explicitly exclude 93510; distinguish actual teaching-oriented functions rather than classify every nursery/kindergarten as social day care. Disability-purpose non-residential services 93492 separately include daytime shelter/play-related teaching to children and young people with disabilities; actual specialized function needs review, while a diagnosis alone does not reclassify an inclusive day-care service. Round-the-clock social accommodation 93302, clinical 931/nursing functions, independent parent/child guidance 93520 and ordinary lodging are distinct. Day camps are expressly excluded by 93510 with cross-reference 63130; an ordinary supervised outdoor play period within ongoing day care does not automatically become a camp. The 63130 overnight-bundle wording does not erase that express exclusion; ambiguous mixed services require functional review.

Actual daytime care may include handover, supervision, hygiene, meals, rest/sleep and play/development communication according to delivered scope and local requirements. These are foreground questions, not a universal programme, age limit, staff ratio, menu, sleep schedule, course length or dose. Environmental equivalence requires matching needs and actual quality/safety; equal child-hours do not establish development, safeguarding or clinical outcomes. No shorter care, assumed development success or avoided future care receives credit.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.child-day-care-services |
| classification_refs | CPC 3.0 five levels: 9 Community, social and personal services → 93 Human health and social care services → 935 Other social services without accommodation → 9351 Child day-care services → 93510 Child day-care services. Whole semantic category; accepted mapping is separate governance. |
| covered_products | Actual daytime shelter and elementary play-related teaching to small children in nursery-style day care across providers/brands and qualifying delivery arrangements. |
| excluded_products | Education-oriented 92110/92120/92 outputs, disability-specialized 93492 function, residential 93302, independent clinical/nursing or 93520 counselling, ordinary lodging and express day-camp exclusion; separate mixed responsibilities. |
| representative_product | One actually delivered child-hour of defined day care with matching eligibility, needs, quality and continuous-care responsibility state. |
| production_route | Actual eligibility/needs and care agreement → effective guardian/provider handover → ongoing daytime shelter, elementary play-related support and actual hygiene/food/rest/outdoor care → effective release or inter-provider handover → attributable preparation, facility/readiness, supplies and waste responsibility. |
| market_state | Delivered child-care time, not a booked place, building/cot, staff shift, lesson, guardian participation or developmental outcome. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide daytime shelter and elementary play-related teaching to an actually eligible small child with declared care needs, responsibility window and quality. |
| How much | 1 Item(s) = one child-hour of delivered day care; Q is actual matching-function eligible child-seconds divided by 3600 seconds per hour. Actual partial hours remain fractional; Q is finite positive, not bookings, adult tasks, staff or bed counts. |
| How well | Declare actual jurisdiction/eligibility/age, care and communication/development needs, mixed-age/inclusion arrangements, supervision/safety/hygiene/food-rest-play quality and family/guardian participation, staff capability and actual education/clinical interfaces; no universal intensity or successful-development default. |
| How long or cycle | Fixed one-hour equivalents within actual continuous responsibility from effective handover to release. Track partial arrival/departure, supervised outdoor/sleep/meal/play states, other-provider takeover, cancellation/no-show, preparation, reserved capacity and closure separately. Ongoing care is not limited to staff-contact or lesson minutes. |
| reference_flow_link | care_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Child day-care service for one child-hour |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous child/site-zone IDs and actual age/jurisdiction/eligibility; primary social-care function/needs/quality, communication/inclusion/mixed-age arrangements; effective handover/release/state timestamps and Q-eligible continuous-care windows; actual sleep/outdoor/meal/play and adult tasks, failed/cancelled preparation, closure/readiness/reservations; all children/guardians/staff/other users; food/hygiene/linen/toys/transport/communication/provider stage responsibilities; period/place, quantity state, native R/stages, stocks/WIP and all-owner asset lifetime/terminal-disposal shares. |

The default stratum counts actual delivered care within effective provider responsibility, including ordinary sleep, meals or supervised outdoor play when that same function continues. Daytime sleep is not round-the-clock accommodation. Before handover, after release or during another provider’s actual takeover, parental presence, reserved places or billing do not establish delivered care by this provider. Complementary stages do not create a second full output for the same child/function/time. Preparation, cancelled/no-show tasks, retained capacity and closed-period support remain actual burdens assigned to their evidenced responsibility pool rather than fabricated child-hours or zero. Required qualifiers belong in foreground metadata or equivalent process/reference comments.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_childcare | care_output | Number of items | Item(s) | The item is a defined one-child-hour service; eligible non-overlapping actual child-seconds/3600 gives Q once, with no booking-rounding or staff-contact proxy. |
| m_stock | diaper; soap; rice; natural_gas; laundry_detergent; disinfectant | Mass | kg | External-origin unused stock consumption differs from gross issues, internal unused returns, future stock and WIP; evidence net mass, concentration and volume/state/density bridges. |
| m_linen | bedsheet; laundry; retired_sheet | Count and mass | Item(s); kg | Separate physical circulation/current retirement, manufacture equivalents, conditioned-dry wash quantities and same-lifetime-share terminal disposal kg; no wet/dry equality or full current retirement/Q shortcut. |
| m_energy | electricity | Net calorific value | MJ | Matching measured AC kWh ×3.6; laptop DC/storage requires actual charging-loss and AC-equivalent stock bridge, not assumed efficiency or duplicate facility supply. |
| m_native | building; care_bed; laptop; toy_block; transport; meal | Native service and asset quantity | m2 year; Item(s); native unit | Actual finite positive R/lifetime must match dimension and function, quality/capacity/period/stages; a common item dimension is not functional equivalence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual child eligibility/needs, social day-care primary function, effective responsibility state and care window, unused stock/WIP, in-use/borrowed/family-provided asset historical remaining shares. |
| starting_condition_role | Entry to actual delivered day care, not manufacture of a child, parental status, an entitlement, school learning or development success. |
| product_classification_scope | Whole 93510 daytime shelter and elementary play-related teaching, with actual education/disability-specialized/residential/clinical/counselling/camp functions separated. |
| recursive_input_rule | Match actual purchased day-care support/meal/laundry/transport/asset modules to native R and covered stages; one child/function/time and one physical burden enter only once. |
| upstream_dataset_requirement | Actual food/hygiene/linen/toys/books/communication, guardian participation and declared transport, facility support/energy/building/asset lifecycle and actual waste treatment, including handover/preparation/readiness responsibilities. |
| disclosure | Actual age/eligibility/function/need-quality, continuous-care states, family/provider boundaries, all-user retained capacity and closures, stocks/WIP/history/terminal scenarios and gaps; no assumed safety/development outcome. |

Include actual care, shelter, elementary play-related support, hygiene, food, sleep/rest, outdoor supervision, handover/administration and family/guardian communication within the declared responsibility. Guardians, accompanying siblings, staff, other age groups and other services consume real resources but are not extra child-hour outputs. Household-provided food, toys, cots or linen are identified with actual upstream and handling responsibility; no institutional purchase or a free/borrowed item does not prove zero burden. Declare household commute/escort and outings boundaries explicitly, count actual responsible transport stages and retain common-leg capacity/empty-return/wait responsibility once.

Separate independent education, disability-purpose support, parent counselling or clinical stages by actual function and responsible provider; a referral does not prove downstream delivery. Include actual preparation/failed/cancelled tasks, retained places, support before/after opening and facility closure/standby according to their evidenced responsibility. Capital/space exists across the actual support period; opening hours or sparse staff-task logs do not delete closed-night/weekend space, security or thermal/readiness burdens. This is not a claim of round-the-clock child care.

Complete purchased meals exclude repeated covered ingredients/cooking resources; complete laundry excludes repeated own wash resources. Rental/full asset lifecycle including manufacture/end-of-life excludes split manufacture/disposal, and a native asset-service module excludes expanded lifetime vectors for those same stages. Own routes expand each actual ingredient, water/energy/formulation/device/emission separately. Actual health/nutrition support uses real records and required clinical boundaries, never an LCA-prescribed dose.

These minimal conditional atomic cards are not a universal programme or exhaustive facility list. Add each actual omitted ingredient/drinking-water/milk/formula, clothing/package/book/toy/assistive or clinical device, medication/gas/heat/fuel/electricity source, data/network/storage, transport/service, maintenance, waste and elementary pollutant before claiming completeness. Unknown applicable flow, responsibility or identity is not zero. Keep actual absence distinct from missing data (`ghg-product-2011`).

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_care | Actual daytime care and elementary play-related support | required | Actual responsibility and actual individual exchanges | Disjoint contribution to child-hour service | 1 Item(s) |
| p_food | Actual catering or own food preparation | conditional | Actual responsibility and actual individual exchanges | Disjoint contribution to child-hour service | 1 Item(s) |
| p_facility | Actual hygiene, linen, facility, transport and communication support | conditional | Actual responsibility and actual individual exchanges | Disjoint contribution to child-hour service | 1 Item(s) |
| p_waste | Actual segregated waste and wastewater handling | conditional | Actual responsibility and actual individual exchanges | Disjoint contribution to child-hour service | 1 Item(s) |

### Process: Actual daytime care and elementary play-related support (`p_care`)

#### Inputs

##### Product flows

###### Disposable child diaper (`diaper`)

Conditional actual product use with measured net-unit mass, without an age/diagnosis recipe; other hygiene products and packaging are separate.

- Selected flow: Disposable child diaper
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Conditional actual product use with measured net-unit mass, without an age/diagnosis recipe; other hygiene products and packaging are separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`

###### Liquid hand-and-body soap (`soap`)

Actual consumed whole formulation for hygiene; record concentration/density and actual stock use, not a universal daily dose.

- Selected flow: Liquid hand-and-body soap
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual consumed whole formulation for hygiene; record concentration/density and actual stock use, not a universal daily dose.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`

###### Child nap-cot frame (`care_bed`)

Actual cot-frame manufacturing equivalent with configuration and whole-owner lifetime history. Mattress and other parts are separate; a cot is not delivered child-care time.

- Selected flow: Child nap-cot frame
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual cot-frame manufacturing equivalent with configuration and whole-owner lifetime history. Mattress and other parts are separate; a cot is not delivered child-care time.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Day-care administrative laptop computer (`laptop`)

Actual laptop manufacturing equivalent for administration, child records or family coordination, with its own architecture/battery coverage and historical remaining life. Actual power/network are separate unless already covered by a full module; no compulsory device is prescribed.

- Selected flow: Day-care administrative laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual laptop manufacturing equivalent for administration, child records or family coordination, with its own architecture/battery coverage and historical remaining life. Actual power/network are separate unless already covered by a full module; no compulsory device is prescribed.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Cotton nap-cot sheet (`bedsheet`)

Fractional manufacturing-equivalent actual reusable sheet, distinct from physical purchases, opening in-use stock and repeated wash passes; borrowed or family-supplied sheets retain history.

- Selected flow: Cotton nap-cot sheet
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Fractional manufacturing-equivalent actual reusable sheet, distinct from physical purchases, opening in-use stock and repeated wash passes; borrowed or family-supplied sheets retain history.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Solid-wood toy building block (`toy_block`)

Actual reusable solid-wood block manufacturing equivalent with material/finish, measured configuration and all-owner lifetime history. Other toys/books are separate; this is neither a safety recommendation nor an age-specific prescription.

- Selected flow: Solid-wood toy building block
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual reusable solid-wood block manufacturing equivalent with material/finish, measured configuration and all-owner lifetime history. Other toys/books are separate; this is neither a safety recommendation nor an age-specific prescription.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Child day-care service for one child-hour (`care_output`)

One hour equivalent of actually delivered daytime shelter and elementary play-related teaching of specified function, needs, care window and quality; not a place, booking, lesson, adult task or developmental outcome.

- Selected flow: Child day-care service for one child-hour
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_childcare`
- Sources: `un-cpc-2025`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

### Process: Actual catering or own food preparation (`p_food`)

#### Inputs

##### Product flows

###### Prepared child meal service (`meal`)

Actual qualified complete meal portion with declared menu, texture, allergen/nutritional/cultural requirements and native supplier R/stages; exclude repeated covered ingredients/cooking. Actual family-supplied food and handling are disclosed, not assumed burden-free.

- Selected flow: Prepared child meal service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual qualified complete meal portion with declared menu, texture, allergen/nutritional/cultural requirements and native supplier R/stages; exclude repeated covered ingredients/cooking. Actual family-supplied food and handling are disclosed, not assumed burden-free.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_food`
- Sources: `ghg-product-2011`

###### Milled rice (`rice`)

Actual dry-basis ingredient consumed in an own-kitchen route, with raw/prepared moisture/yield/stock bridge; all other actual ingredients require their own rows, not this example or a default menu.

- Selected flow: Milled rice
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual dry-basis ingredient consumed in an own-kitchen route, with raw/prepared moisture/yield/stock bridge; all other actual ingredients require their own rows, not this example or a default menu.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_food`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Actual hygiene, linen, facility, transport and communication support (`p_facility`)

#### Inputs

##### Product flows

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`electricity`)

Actual matching end-use AC supply, including attributable readiness and evidenced laptop stored-energy consumption; other voltage/generation sources are separate, and full-module overlaps are removed.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable native cohort quantity / Q; Actual matching end-use AC supply, including attributable readiness and evidenced laptop stored-energy consumption; other voltage/generation sources are separate, and full-module overlaps are removed.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### Municipal tap water (`water`)

Actual measured supplied water volume and point, with all-user attribution and cooking/laundry supplier overlap removed; not automatically wastewater volume.

- Selected flow: Municipal tap water
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable native cohort quantity / Q; Actual measured supplied water volume and point, with all-user attribution and cooking/laundry supplier overlap removed; not automatically wastewater volume.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### Pipeline natural gas (`natural_gas`)

Only actual own combustion for heating/hot water or cooking, with same-state volume/density or matching energy/NCV bridge; no default gas use or efficiency.

- Selected flow: Pipeline natural gas
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual own combustion for heating/hot water or cooking, with same-state volume/density or matching energy/NCV bridge; no default gas use or efficiency.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_carriers`
- Sources: `ghg-product-2011`

###### Cotton nap-cot sheet laundering service (`laundry`)

Actual outsourced laundry matched to delivered-clean or wash-pass conditioned-dry kg and native R; internal rewashes already covered by a delivered module are not multiplied again. Own laundry and rental lifecycle overlap are excluded.

- Selected flow: Cotton nap-cot sheet laundering service
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual outsourced laundry matched to delivered-clean or wash-pass conditioned-dry kg and native R; internal rewashes already covered by a delivered module are not multiplied again. Own laundry and rental lifecycle overlap are excluded.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laundry`
- Sources: `ghg-product-2011`

###### Liquid laundry detergent (`laundry_detergent`)

Actual whole-formulation stock consumption only for own laundering outside complete laundry modules; packaging and other chemicals separate.

- Selected flow: Liquid laundry detergent
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual whole-formulation stock consumption only for own laundering outside complete laundry modules; packaging and other chemicals separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials_facility`
- Sources: `ghg-product-2011`

###### Sodium-hypochlorite cleaning solution (`disinfectant`)

Actual specific formulation consumed when used, with concentration basis and density; not a recommended product, clinical dose or assumed universal disinfection route.

- Selected flow: Sodium-hypochlorite cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual specific formulation consumed when used, with concentration basis and density; not a recommended product, clinical dose or assumed universal disinfection route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials_facility`
- Sources: `ghg-product-2011`

###### Day-care building area-time service (`building`)

Actual attributable area-time backed by whole-life native service R and lifecycle stages, retaining closed-period/standby space responsibility; not a full building every period.

- Selected flow: Day-care building area-time service
- Flow property / unit: Area-time / m2 year
- Amount rule: Actual attributable native cohort quantity / Q; Actual attributable area-time backed by whole-life native service R and lifecycle stages, retaining closed-period/standby space responsibility; not a full building every period.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### Child-care passenger transport service (`transport`)

Actual declared pickup/outdoor-activity/guardian-contact passenger leg, with mode, route, passenger load and empty-return/wait responsibility. Complete purchased legs exclude repeated own vehicle operations; household travel scope is explicit.

- Selected flow: Child-care passenger transport service
- Flow property / unit: Transport service / passenger km
- Amount rule: Actual attributable native cohort quantity / Q; Actual declared pickup/outdoor-activity/guardian-contact passenger leg, with mode, route, passenger load and empty-return/wait responsibility. Complete purchased legs exclude repeated own vehicle operations; household travel scope is explicit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### R134a refrigerant (`r134a_input`)

Only actual R134a external-origin batch consumption for the same system/period after future unused stock and disjoint returns/transfers; recovered internal gas is not new purchase. Remove upstream initial-fill overlap with equipment/building while keeping physical ledgers.

- Selected flow: R134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual R134a external-origin batch consumption for the same system/period after future unused stock and disjoint returns/transfers; recovered internal gas is not new purchase. Remove upstream initial-fill overlap with equipment/building while keeping physical ledgers.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ghg-product-2011`; `epa-fugitive-2020`

###### Voice telephone communication service (`voice`)

Actual connected family/guardian or provider-coordination carrier minutes, with participant responsibility and native R. A group call is not multiplied by listeners; parent counselling as an independent primary function is distinct.

- Selected flow: Voice telephone communication service
- Flow property / unit: Time / min
- Amount rule: Actual attributable native cohort quantity / Q; Actual connected family/guardian or provider-coordination carrier minutes, with participant responsibility and native R. A group call is not multiplied by listeners; parent counselling as an independent primary function is distinct.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_contact`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Fossil carbon dioxide to air (`combustion_co2`)

Actual own-combustion fossil CO2 derived from evidenced fuel/composition or applicable native factor and capture boundary; other pollutants and biogenic CO2 are separate, without avoided-care credits.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual own-combustion fossil CO2 derived from evidenced fuel/composition or applicable native factor and capture boundary; other pollutants and biogenic CO2 are separate, without avoided-care credits.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_carriers`
- Sources: `ghg-product-2011`

###### R134a to air (`r134a_air`)

Corroborated actual air release from complete stored-plus-installed actual charge mass balance, not purchases/topups or nominal full capacity alone.

- Selected flow: R134a to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Corroborated actual air release from complete stored-plus-installed actual charge mass balance, not purchases/topups or nominal full capacity alone.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ghg-product-2011`; `epa-fugitive-2020`

### Process: Actual segregated waste and wastewater handling (`p_waste`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded cooked-rice food waste (`food_waste`)

Actual specific segregated cooked-rice waste with moisture/preparation-state/net mass and destination; other food compositions are separate, and upstream losses remain consumed.

- Selected flow: Discarded cooked-rice food waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual specific segregated cooked-rice waste with moisture/preparation-state/net mass and destination; other food compositions are separate, and upstream losses remain consumed.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Used disposable child diaper waste (`used_diaper`)

Actual wet net waste mass, retained fluids and jurisdiction-specific hazard/treatment route; not equal to dry purchased diapers or automatically clinical infectious waste.

- Selected flow: Used disposable child diaper waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual wet net waste mass, retained fluids and jurisdiction-specific hazard/treatment route; not equal to dry purchased diapers or automatically clinical infectious waste.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Discarded cotton nap-cot sheet (`retired_sheet`)

Already attributed split-lifecycle disposal dry kg: each sheet’s same supported all-user manufacture share times evidenced terminal dry-net mass/composition/fate. Keep current physical retirement/loss independently; do not add its full current amount or another share. Full-lifecycle/rental end-of-life and split disposal are exclusive; unknown terminal actuals require a supported disclosed scenario.

- Selected flow: Discarded cotton nap-cot sheet
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Already attributed split-lifecycle disposal dry kg: each sheet’s same supported all-user manufacture share times evidenced terminal dry-net mass/composition/fate. Keep current physical retirement/loss independently; do not add its full current amount or another share. Full-lifecycle/rental end-of-life and split disposal are exclusive; unknown terminal actuals require a supported disclosed scenario.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Day-care facility domestic wastewater to treatment (`wastewater`)

Actual measured collected wastewater volume/quality and destination, with on-site treatment resources and direct pollutants separate when applicable; not assumed equal to water input.

- Selected flow: Day-care facility domestic wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable native cohort quantity / Q; Actual measured collected wastewater volume/quality and destination, with on-site treatment resources and direct pollutants separate when applicable; not assumed equal to water input.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

##### Elementary flows

## 7. Allocation and Co-product Handling

Assign child-specific supplies and exclusive stages directly, subdivide meters/tasks/zones/assets, and share only an unallocated native pool B: A_j=B×w_j/W with finite positive W=sum(w_j) and finite nonnegative weights. Already attributed amounts do not receive another share. Distinct care-task, meal, dry-laundry and space-capacity-time relationships require evidence; child headcount or staff hours are not a universal allocator. Fixed matched child-hours are the final denominator, not a physical-allocation shortcut for every pool.

Close every pool across all children/needs/age strata, accompanying family/guardians, staff, visitors, other programmes and actual periods. Retain preparation/cancellation/no-show, empty capacity, closed periods and actual building/readiness responsibility rather than assume no resource use when children are absent. Zero-Q responsibility remains for review without inventing delivered time. One journey/call/meal enters once for its actual beneficiaries, not once per participant. Full purchased/rental modules and repeated own/split stages are exclusive. Asset/linen manufacture and split terminal disposal use the same all-owner lifetime share/history; physical stock movement differs from lifecycle attribution. Economic allocation is a disclosed sensitivity only when physical relationships cannot be established (`ghg-product-2011`).

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_childcare | p_care | actual child-care time and quality | eligibility/handover/state/task records | pseudonymous child/zone IDs; actual jurisdiction/age/eligibility/primary function; care/development/communication/inclusion/mixed-age needs and actual quality/safety, family/guardian and clinical/education interfaces; effective handover/release/sleep/meal/play/supervised-outdoor/other-provider takeover start-end seconds, actual responsibility and Q-states; partial arrivals/departures/no-show/cancelled/failed preparation/reserved-vacant/closed readiness; adult tasks and all-user space-capacity-time | Segment effective responsibility events into non-overlapping child intervals and reconcile guardian/other-provider handover; continuous care is not staff contact, lessons or billing, and complete outputs are not duplicated | s; h; Item(s) | each event and complete period | full delivery/preparation/closed-readiness support period | all child states and facility users | per reference flow | effective handover, finite positive Q, state strata and complete capacity ledger |
| cp_materials | p_care | diaper; soap | batch stock/measurement | specific product/formulation/concentration basis; external-origin unused opening/receipts/closing/disjoint unused returns/transfers; count/net-unit kg, gross/tare, liquid L/same-state temperature/density; actual use/loss/packaging/quantity state/beneficiaries | Reconcile batch stock/actual use with calibrated weighing or evidenced net quantity/density; separate whole formulation from active ingredient/container/waste. Use only applicable fields for p_care. Link shared records by source ID and count each quantity once across processes. | kg; L; Item(s) | each use and stock period | matched service period | actual care/hygiene/laundry responsibility | per reference flow | consumption not purchases; future stock and actual losses retained |
| cp_materials_facility | p_facility | laundry_detergent; disinfectant | batch stock/measurement | specific product/formulation/concentration basis; external-origin unused opening/receipts/closing/disjoint unused returns/transfers; count/net-unit kg, gross/tare, liquid L/same-state temperature/density; actual use/loss/packaging/quantity state/beneficiaries | Reconcile batch stock/actual use with calibrated weighing or evidenced net quantity/density; separate whole formulation from active ingredient/container/waste. Use only applicable fields for p_facility. Link shared records by source ID and count each quantity once across processes. | kg; L; Item(s) | each use and stock period | matched service period | actual care/hygiene/laundry responsibility | per reference flow | consumption not purchases; future stock and actual losses retained |
| cp_food | p_food | actual meals and each ingredient | menu/batch/kitchen/stock records | actual menu/texture/nutritional/allergen/cultural requirements and net portion; children/family/staff/other users; each product all-unused opening/external receipts/closing/disjoint unused external returns/transfers; gross issues/internal unused returns and destinations; opening/closing WIP and future prepared meals disjoint from unused stocks; each ingredient net mass/package/inedible/moisture/raw-prepared inputs/added water/yield/served-eaten-waste fates; family-supplied food upstream/handling responsibility; supplier native R/function/stages and actual kitchen resources/quantity state | Inventory all unused stock without internal returns as new external receipts; keep WIP/future finished batches separate and close actual recipe/yield states, not gross issues or all future meal preparation charged to current delivery | kg; Item(s) | each meal batch and stock period | full purchase/preparation/serving period plus opening/closing WIP | all meal users/losses | per reference flow | evidenced consumed stocks and WIP, full-module/own-stage exclusivity, no universal menu/portion |
| cp_laundry_care | p_care | linen issue, return and circulation | piece/batch linen and laundry manifests | linen ID/material, opening all clean/in-use/in-wash pieces, new purchase/borrow/rental-in, closing all usable/in-use/in-wash, returns/transfers/physical retirements/loss; internal wash circulation; conditioned-dry kg/piece and supplier dry-mass convention/evidenced wet-moisture bridge; dispatched/accepted-clean/rewash passes/all users; actual R delivered-clean kg versus wash-pass kg and linen-rental/manufacture versus operation scope; lifetime-driver links; sheet j ID linked to lifetime f_j, cohort, evidenced terminal dry mass/composition/fate, or supported scenario ID/source/uncertainty when not yet known | Count physical textiles and match native laundry basis; internal circulation is not purchase. Retain actual rewash/loss/lifetime shares rather than treating purchases as current use; keep current physical retirement/loss as a separate quantity/fate ledger, not direct current-Q lifecycle disposal; bridge split end-of-life using the same lifetime shares. Use only applicable fields for p_care. Link shared records by source ID and count each quantity once across processes. | Item(s); kg dry; cycles | each circulation/wash/stock period | full circulation history/service period | all textiles/users | per reference flow | separate physical/manufacture-equivalent/laundered quantities; evidenced dry/wet basis; physical retirement distinct from already attributed lifecycle disposal kg |
| cp_laundry | p_facility | laundry | piece/batch linen and laundry manifests | linen ID/material, opening all clean/in-use/in-wash pieces, new purchase/borrow/rental-in, closing all usable/in-use/in-wash, returns/transfers/physical retirements/loss; internal wash circulation; conditioned-dry kg/piece and supplier dry-mass convention/evidenced wet-moisture bridge; dispatched/accepted-clean/rewash passes/all users; actual R delivered-clean kg versus wash-pass kg and linen-rental/manufacture versus operation scope; lifetime-driver links; sheet j ID linked to lifetime f_j, cohort, evidenced terminal dry mass/composition/fate, or supported scenario ID/source/uncertainty when not yet known | Count physical textiles and match native laundry basis; internal circulation is not purchase. Retain actual rewash/loss/lifetime shares rather than treating purchases as current use; keep current physical retirement/loss as a separate quantity/fate ledger, not direct current-Q lifecycle disposal; bridge split end-of-life using the same lifetime shares. Use only applicable fields for p_facility. Link shared records by source ID and count each quantity once across processes. | Item(s); kg dry; cycles | each circulation/wash/stock period | full circulation history/service period | all textiles/users | per reference flow | separate physical/manufacture-equivalent/laundered quantities; evidenced dry/wet basis; physical retirement distinct from already attributed lifecycle disposal kg |
| cp_assets | p_care | care_bed; laptop; bedsheet; toy_block | physical/whole-life allocation ledger | asset ID/configuration/capacity/provenance, purchases/in-use/borrow/lease/donation/transfer/retirement; actual native R/unit/function/stages; measured physical-unit net kg/components; same-unit cohort/lifetime driver such as service/readiness h or actual cycles; pre-entry/all-user-period cumulative/remaining shares; readiness/idle/replacement/early retirement/projected scenario; sheet j manufacture and split end-of-life share the same all-user f_j, cohort history, evidenced terminal dry kg/composition/fate or supported scenario, and full-lifecycle/rental end-of-life coverage flag; for the administrative laptop only, actual architecture/battery manufacture coverage, actual service-readiness driver and charging measurement links, not another device’s fields  ; cot/block/sheet/laptop own architecture, all-owner history and same manufacture/terminal shares; no assumed batteries for unpowered products; family-supplied/borrowed assets do not reset life| Verify provenance/prior allocations; borrowing/moving does not reset manufacturing life. Allocate on evidenced same-unit complete history and reconcile actual retirement; sheet split-lifecycle disposal uses that same f_j, cohort without additionally charging full current physical retirement to this cohort. Use only applicable fields for p_care. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; native driver | each asset event/period | whole life or disclosed projected scenario | all owners/users/periods | per reference flow | finite positive life/R; allocated plus remaining shares conserved; lifetime disposal shares conserve terminal mass |
| cp_assets_facility | p_facility | asset use and shared lifetime drivers in p_facility | physical/whole-life allocation ledger | asset ID/configuration/capacity/provenance, purchases/in-use/borrow/lease/donation/transfer/retirement; actual native R/unit/function/stages; measured physical-unit net kg/components; same-unit cohort/lifetime driver such as service/readiness h or actual cycles; pre-entry/all-user-period cumulative/remaining shares; readiness/idle/replacement/early retirement/projected scenario; sheet j manufacture and split end-of-life share the same all-user f_j, cohort history, evidenced terminal dry kg/composition/fate or supported scenario, and full-lifecycle/rental end-of-life coverage flag; for the administrative laptop only, actual architecture/battery manufacture coverage, actual service-readiness driver and charging measurement links, not another device’s fields  ; cot/block/sheet/laptop own architecture, all-owner history and same manufacture/terminal shares; no assumed batteries for unpowered products; family-supplied/borrowed assets do not reset life| Verify provenance/prior allocations; borrowing/moving does not reset manufacturing life. Allocate on evidenced same-unit complete history and reconcile actual retirement; sheet split-lifecycle disposal uses that same f_j, cohort without additionally charging full current physical retirement to this cohort. Use only applicable fields for p_facility. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; native driver | each asset event/period | whole life or disclosed projected scenario | all owners/users/periods | per reference flow | finite positive life/R; allocated plus remaining shares conserved; lifetime disposal shares conserve terminal mass |
| cp_facility | p_facility | water/energy/building/transport | meter/zone/supplier records | AC kWh/measurement point/period, water opening-closing readings/unit-factor or direct m3; zone m2/actual start-end seconds/supplier-year seconds/whole-life area-time; all-beneficiary occupied/reserved capacity-area-time; actual passenger route/mode/km/load/actual passenger capacity/h/empty-return/wait responsibility and supplier native R/stages; own-versus-outsourced scope/quantity state; child/family-guardian/escort and day-care outing purpose/responsible legs/other-provider handover; laptop actual AC charging point, usable battery opening-closing state/evidenced DC-to-AC charging-loss bridge, future unused stored energy/module overlap; laptop-only B_ACeq_open/close_MJ, actual_AC_charging_MJ/disjoint external transfers, charge-batch losses/DC-state conversion evidence  ; partial attendance/preparation/cancelled/no-show/closed-night-weekend/retained-space readiness and all mixed-age children/family/staff/other programmes; actual water volume=(closing_reading-opening_reading)×evidenced_unit_factor with reset/replacement segments reconciled| Subdivide meters/space-time and reconcile full facility/all users/native supplier R; transport uses actual route/function/load rather than default km per child-hour | MJ; m3; m2 year; native transport unit | meter interval/each transport leg | full preparation/delivery/closure/readiness/capital support period | complete facility and all transport beneficiaries | per reference flow | retained readiness/vacancy, positive R/all-user closure |
| cp_carriers_food | p_food | cooking fuel and its share of combustion emissions | stock/meter/composition records | each fuel phase/composition/moisture, all storage/use-system unused opening/receipts/closing/disjoint unused returns/transfers; liquid L/kg-L density, gas reported-state m3/same-state kg-m3 density/absolute P/T; energy MJ/matching NCV_MJ-kg; fossil C mass fraction/oxidation, same-unit CO2/C molar masses or applicable factor/native unit/capture destinations; all users/stages/quantity state; fuel grade and period, meter location, stock changes, burner or engine input, pre-combustion losses by species and destination, supporting readings and conversions | Reconcile all stock/meter states, internal filling not purchase; derive actual release from composition/applicable factors without default NCV/efficiency/leakage. Use only applicable fields for p_food. Link shared records by source ID and count each quantity once across processes. | kg; L; m3; MJ | each batch/closed combustion period | full kitchen/heating/hot-water/readiness period | all fuel users/systems | per reference flow | consumption not purchase; matched state/basis, negative residual reviewed |
| cp_carriers | p_facility | natural_gas; combustion_co2 | stock/meter/composition records | each fuel phase/composition/moisture, all storage/use-system unused opening/receipts/closing/disjoint unused returns/transfers; liquid L/kg-L density, gas reported-state m3/same-state kg-m3 density/absolute P/T; energy MJ/matching NCV_MJ-kg; fossil C mass fraction/oxidation, same-unit CO2/C molar masses or applicable factor/native unit/capture destinations; all users/stages/quantity state; fuel grade and period, meter location, stock changes, burner or engine input, pre-combustion losses by species and destination, supporting readings and conversions | Reconcile all stock/meter states, internal filling not purchase; derive actual release from composition/applicable factors without default NCV/efficiency/leakage. Use only applicable fields for p_facility. Link shared records by source ID and count each quantity once across processes. | kg; L; m3; MJ | each batch/closed combustion period | full kitchen/heating/hot-water/readiness period | all fuel users/systems | per reference flow | consumption not purchase; matched state/basis, negative residual reviewed |
| cp_cooling | p_facility | each actual refrigerant | stock/installed/batch maintenance ledger | actual species S_open C_open P_new T_in S_close C_close O_return O_export O_other D_inside kg; external-origin unused B_ext_open B_ext_close U_return U_transfer_out kg; installation/removal actual charge/internal recovery/equipment movement/initial-fill overlap; same-system/period all beneficiaries/quantity state | Close actual stored/installed masses/disjoint external movements, internal recovery not purchase; topups alone do not determine leakage | kg | each movement/maintenance/balance period | complete matched system/support period | all cooling/storage/beneficiaries | per reference flow | separate external consumption/air release; negative/unknown residual reviewed |
| cp_waste | p_waste | each waste/wastewater | segregated measurement/manifests | specific waste composition/hazard/net-gross-tare kg/wet-dry-moisture/body-fluid basis, ingredient/preparation loss destinations, physical textile retirement/loss and treatment already in lifecycle module; wastewater flow-time or measured volume/cycles/m3/quality, actual destination/treatment R/unit/stages/on-site releases/quantity state; separate current physical sheet-retirement/loss ID/date/measured dry kg, each j terminal dry kg/composition/fate measured or supported-scenario source/uncertainty, same lifetime f_j, cohort, fate-specific already attributed A_disposal_cohort_kg, native treatment R and end-of-life coverage | Use calibrated weighing and reconcile kitchen/consumable/physical-textile fates; measure wastewater rather than equating water input; complete treatment modules and repeated on-site treatment exclusive; service split-lifecycle disposal uses already attributed lifetime-share times terminal-dry-mass kg, not current physical retirement kg; no repeated share or additional full retirement amount | kg; m3 | each disposal stream/period | full downstream treatment/historical tails | all actual waste responsibility | per reference flow | current physical retirement distinct from lifecycle equivalents; no repeated treatment/releases; same lifetime shares, native q/R and sole/Q disposal closure |
| cp_contact | p_facility | family/guardian and inter-provider communication | actual contact/supplier records | pseudonymous child/case/call ID, participant roles/purpose, actual connected start-end seconds/group-call carrier legs; voice/video/data architecture and actual native R-minutes/network-endpoint coverage; device/AC links/actual responsibility/quantity state | Reconcile actual call/supplier metering/all beneficiaries; one carrier call is not multiplied by family/staff participants, and missing records differ from unperformed contact | s; min | each actual contact | actual service/contact-support period | all child/family-guardian/provider participants | per reference flow | positive matching R, restricted private evidence, no default duration |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_state | all inventory rows | Label raw unallocated cohort B, already attributed cohort A or already per-reference I. Only B receives one evidenced w/W to obtain A; A divides by matching-function/state Q once. I is not shared or divided again. Q, W, native R, density/life and conversion denominators are finite positive, quantities finite nonnegative; missing/negative/unexplained residual is review, not clamping. | cp_childcare; all protocols | native quantity per reference flow | ghg-product-2011 |
| calc_care_time | care_output | For each child and actual responsibility state k, T_eligible_seconds=sum(end_k_seconds-start_k_seconds), Q=T_eligible_seconds/3600. Intervals are finite nonnegative/non-overlapping; fixed hours are 3600 seconds without billing rounding. Effective-handover-to-release continuous care of the same function includes actual sleep/meal/play/supervised-outdoor states, separately declared rather than reduced to staff contact/lessons. Pre-handover/post-release, other-provider actual takeover, bare reservations, no-shows/cancellation and vacancy do not enter this provider Q; actual preparation/failure/capacity-readiness resources retain an evidenced responsibility pool. Guardian presence, adult tasks/staff shifts, lessons, cot capacity and development results are separate without conversion to Q; one child/function/time has one complete output across providers. | cp_childcare; child/state IDs; actual start-end seconds; eligibility; effective responsibility/handover | actual child-seconds and fixed one-child-hour equivalents Q | un-cpc-2025; ghg-product-2011 |
| calc_stock | diaper; soap; rice; laundry_detergent; disinfectant |For each specific externally supplied product, consumed_native = unused_open + external_receipts - unused_close - disjoint_unused_returns - disjoint_unused_transfers. Terms use one native unit and are finite nonnegative; internal issues are not new purchases. Missing/negative/unexplained residual requires review. Count-to-kg = count × evidenced_net_unit_kg; liquid kg = volume_L × same_product_density_kg_per_L, with finite positive density and declared temperature/phase; net = gross - tare. Active ingredient is formulation kg × fraction only for an evidenced mass fraction, not a substitute for whole formulation; volume percent is not assumed mass fraction. Reconcile losses/packaging/waste separately, then apply the quantity-state rule. All-unused opening/closing includes stores, point-of-use and internally returned unused remnants. An internal return already included in closing stock is not deducted again; gross issue/return ledgers only reconcile physical movements. WIP/future finished goods are disjoint from unused stock and follow calc_food without repeated closing deduction. | cp_materials; cp_materials_facility; cp_food; stocks/count/net mass/volume/density/concentration | product kg per reference flow | ghg-product-2011 |
| calc_food | meal; rice; food_waste | For each external ingredient or unused prepared meal, C_native=unused_open+external_receipts-unused_close-disjoint_unused_external_returns-disjoint_unused_external_transfers in one native kg/portion definition. All unused stocks include stores/kitchen/internal returned unused remnants; internal issues/returns create no new purchases or repeated deductions, and gross issues are not net consumption. Actual discarded losses remain consumed. Unused stocks and WIP/future finished batches are disjoint. By batch on each ingredient-origin input-equivalent kg basis, W_open+C_input=W_close+G_served+L_waste_or_release; an internal unused return already in unused_close is not a second return term. W_close retains future-period responsibility rather than charging all future preparation to current delivery. Bridge raw/prepared/future finished states to the same ingredient-input-equivalent using actual recipes/added water/other ingredients/yield/moisture composition, not cooked kg offsetting dry rice kg. Deduct inedible/package mass only once on the actual supply net-mass basis. Only current delivery and attributable loss inputs follow quantity-state attribution and sole/Q; actual kitchen energy/water are separate. Complete meals match menu/quality/portion/native R and exclude repeated covered own ingredient/cooking stages. Family-provided food is not zero because unpurchased: disclose physical upstream/handling responsibility; no universal calories/menu/meals per child-hour. | cp_food; cp_materials; cp_materials_facility; all-unused stocks/disjoint external returns/transfers; gross issues/internal returns; WIP/future batches; recipe/moisture/yield; native R | ingredient kg or qualified native meal portions per reference flow | ghg-product-2011 |
| calc_linen | bedsheet; laundry; retired_sheet | Physical textiles in one piece definition: opening_all_states + new_external_pieces + borrowed_or_rented_in = closing_all_states + disjoint_returns_or_transfers_out + physical_retirements + documented_loss. Opening/closing include clean/in-use/in-wash; internal clean returns are not new pieces. Dispatched or accepted-clean dry kg = sum(actual_pieces × evidenced_same_article_conditioned_dry_kg_per_piece), or direct weighing on the same basis. Wet kg needs a measured moisture/conditioning bridge, not an assumed dry/wet ratio. For supplier R in accepted-clean delivered kg use actual accepted-clean kg; for wash-pass kg use actual per-pass dry kg including rewashes. A delivered module already containing internal rewashes is not multiplied by rewash count again. Physical retired kg is measured separately and manufacturing equivalents follow the lifetime rule; complete rental lifecycle excludes repeated manufacture/end-of-life. Here physical_retirements and documented_loss are current physical stock/fate records, not direct current-Q service-lifecycle disposal. In the split route, retired_sheet uses already attributed cohort kg bridged from each sheet’s same lifetime f_j, cohort and terminal dry mass/composition/fate; calc_waste specifies disposal/native-R scaling. Do not additionally add full current physical retirement. | cp_laundry_care; cp_laundry; cp_assets; cp_assets_facility; all-state stock; pieces; dry mass; supplier basis; rewash; retirement; cp_waste; f_j, cohort; terminal dry kg/composition/fate; supported scenario | separate physical pieces, laundry dry kg and independent physical retired kg; lifecycle disposal bridged separately by lifetime | ghg-product-2011 |
| calc_assets | care_bed; laptop; toy_block; bedsheet; retired_sheet |For each actual asset f = u_cohort/u_lifetime with identical driver definition/unit, finite positive life and finite nonnegative cohort driver; manufacturing-equivalent items = f × 1 physical item, not assumed supplier R=1. A kg-referenced R needs measured same-configuration net kg/item to bridge equivalents, not invented bed mass. Use evidenced service/readiness h or matching cycles without adding unlike drivers. Borrowed/leased/donated/moved assets retain prior all-owner/user allocated and remaining shares; free price/new institution does not reset manufacture. Record purchases/in-use/retirement separately. Cumulative all-user/period shares≤1, allocated plus remaining conserved, complete actual life including readiness/idle/early retirement closes to 1. Projected life is a disclosed scenario reconciled at retirement, not repeated full manufacture each period. For an item lost/retired before usable life, directly assign one physical manufacture and disjoint end-of-life to the evidenced responsible pool and close its ledger without zero-life division or invented life 1. For sheet j, f_j, cohort is exactly the same supported all-user lifetime share used for manufacture. Split end-of-life uses the same history/remaining shares, not another disposal allocation. Evidence terminal dry mass/composition/fate by measurement or, when not yet known, a supported scenario with disclosed source/uncertainty. Reconcile history and remaining shares together at actual end-of-life rather than charging the retirement-period cohort the full amount. Across the complete actual life sum(f_j, cohort)=1 and fate-specific allocated disposal kg close to that item’s evidenced terminal dry kg. Preserve the zero-usable-life loss/retirement exception: directly assign one evidenced physical manufacture and end-of-life to its responsible pool; terminal mass/fate still need measurement or a supported scenario, without invented weight, life or disposal route. Cot frames, wooden blocks, sheets and laptops each retain their own architecture and same-definition lifetime driver; unpowered cot frames/wooden toys do not acquire assumed batteries. For every actual split-end-of-life asset, likewise use the same manufacture f_j, cohort times evidenced terminal dry-net mass/composition/fate to obtain attributed disposal kg, followed by calc_waste native q/R and sole/Q; add each actual omitted asset-waste row atomically rather than placing it in cotton-sheet waste. | cp_assets; cp_assets_facility; cp_laundry_care; cp_laundry; actual same-unit lifetime driver; net kg/item; historical/remaining shares; R; cp_waste; same f_j, cohort; terminal dry kg/composition/fate; supported scenario | manufacturing-equivalent items per reference flow and native supplier bridge | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year) for disjoint declared day-care/support zones and periods including attributable readiness. Area and elapsed duration are finite nonnegative; seconds_per_supplier_year is a finite positive supplier-declared time convention. Supplier reference R_m2year must be finite positive in the same area-time dimension and cover declared building manufacture, maintenance and end-of-life amortized over an evidenced whole-life service denominator. Scaling = A_service_m2year / R_m2year; then normalize the service quantity by Q once. Do not charge the full building manufacture in every year. A supplier referenced to one building, one year or another dimension requires a separately evidenced area/lifetime bridge before use. Record and remove supplier-contained utilities already metered elsewhere. | cp_facility; zone area; timestamps; seconds_per_supplier_year; R_m2year; whole-life area-time denominator | m2 year per reference flow; dimensionless supplier scaling | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | Use a single closed boundary and period for storage S and installed charge C, all in kg. E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside. P_new is externally procured free refrigerant; T_in is other external inflow including charge arriving in equipment. External outputs O_return, O_export and O_other are mutually exclusive dispatch categories; recovery/export is counted once. D_inside is verified destruction/transformation inside this boundary only; externally destroyed exported gas remains one external output, not a second D_inside deduction. Top-up from storage into equipment and recovery from equipment to retained storage are internal transfers: neither is P_new nor an external output. New installation charge remains in C_close; recovered gas retained on site remains in S_close. Record installation, replacement and decommissioning with the same terms. All masses are finite nonnegative; missing terms, a negative residual or any unexplained residual require review, never clamp to zero or infer leakage from top-ups alone. Only a reconciled, corroborated atmospheric release is assigned once to declared beneficiaries and divided by Q. For the separate r134a_input upstream quantity, use an external-origin batch consumption bridge: B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg. B_ext_open/B_ext_close are unused externally supplied batch stock available for future withdrawal, separately identified from internally recovered refrigerant. U_return and U_transfer_out are disjoint unused returns/external transfers, not amounts already subtracted in B_ext_close. Internal recovery and recharging create no new purchase and never enter P_new. Reconcile batch IDs and stock movements with the physical S+C ledger, but do not substitute this consumption bridge for that release balance. Assign only the resulting current-period externally supplied consumption, including its attributable losses, to beneficiaries of the same system and period, then divide by Q once; purchased stock still on hand belongs to future consumption, not the current child-care cohort. Missing, negative or unexplained batch residuals require review. If an initial-charge manufacture burden is already in an equipment/building supplier inventory, exclude that overlapping upstream burden from this input while retaining the complete physical batch and S+C quantity ledger; any separately modelled initial-charge manufacture follows the evidenced capital-life allocation once. | cp_cooling; S_open; C_open; P_new; T_in; S_close; C_close; disjoint external outputs; D_inside; asset and maintenance ledger  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg; | separate externally supplied consumed kg and verified atmospheric-release kg per reference flow | ghg-product-2011; epa-fugitive-2020 |
| calc_carriers | natural_gas | For each fuel consumed_kg = unused_open_kg + external_receipts_kg - unused_close_kg - disjoint_unused_returns_or_transfers_kg, including all unused storage/use-system stock; internal filling is not purchase. Liquid kg = measured_L × same_state_density_kg_per_L; gas kg = volume_m3_at_reported_state × density_kg_per_m3_at_same_state. Retain actual/standard reported-volume T/absolute P/composition/moisture and density evidence rather than mixing standard and actual quantities. For energy measurement kg = measured_MJ / matching_NCV_MJ_per_kg with finite positive NCV on the matching net-calorific/moisture basis; routes are exclusive. Density is finite positive, no default NCV/efficiency; apply quantity-state controls to actual consumption. Use net fuel consumption for supply only. Reconcile actual combustion separately under calc_combustion. | cp_carriers_food; cp_carriers; stocks; liquid/gas state; volume/density; measured energy/NCV | fuel kg per reference flow | ghg-product-2011 |
| calc_combustion | combustion_co2 | For each on-site gas use, reconcile each fuel and period separately before allocation. On a common mass basis, consumed_kg = burned_kg + noncombustion_loss_kg. Keep the full net consumption in fuel supply burdens. Use measured burner or engine input without a second deduction, or derive burned_kg by subtracting verified disjoint pre-combustion losses from net consumption. Reconcile transfers and reusable returns in stock first. Track leaks, spills and venting once by actual species and destination, separating recovery, treatment and release. Require finite nonnegative terms. Flag missing evidence or imbalance for review without assuming zero losses or inferring combustion from an unexplained residual. For both carbon and factor routes set m_fuel_kg = burned_kg and use only the corresponding burned energy for E_fuel_MJ. Use one evidenced route per fuel. Carbon route: for a fuel measured as energy, m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg on the matching net-calorific and moisture basis; for measured burned mass use it directly. m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C). Alternatively use a verified applicable EF_kgCO2_per_MJ × E_fuel_MJ or EF_kgCO2_per_kg × m_fuel_kg with matching native basis. Do not add alternative routes. Fuel amounts/factors are finite nonnegative; NCV and molar masses finite positive, with both molar masses in the same mass-per-mole unit; fossil-carbon and oxidation fractions lie between zero and one. Retain composition/factor provenance, technology, geography/year, capture boundary and uncertainty; no default carbon fraction or factor is supplied. For the carbon route, formed CO2 minus verified captured/exported or retained CO2 gives atmospheric release; a net-release factor already including capture must not be reduced again. Capture destinations and any negative or unexplained balance require reconciliation. Keep biogenic CO2 separate and avoid upstream supplier combustion duplication. Allocate the actual own-combustion kg pool and divide by Q once. | cp_carriers_food; cp_carriers; net consumption; pre-combustion losses and destinations; burned mass or corresponding energy; NCV; fossil carbon; oxidation; molar masses or applicable factor | fossil CO2 kg per reference flow | ghg-product-2011 |
| calc_energy | electricity | Matching measured AC MJ = kWh ×3.6. Submeter or physically attribute all facility users including night readiness/vacancy responsibility; remove energy already inside full meal/laundry modules. Already attributed quantities receive no repeated share and only cohort quantities divide by Q once. Other voltage or own generation requires actual separate supply/fuel/releases. For battery-powered administrative laptops, reconcile measured matching AC charging and unused stored-energy records with actual service energy. DC-only data need matched usable-battery opening/closing, actual charging-loss and AC-supply bridge, without assumed 100% efficiency or assigning all future unused charge to this period. Unknown bridges require review; call minutes do not imply electricity. Laptop consumed AC-equivalent MJ = B_ACeq_open_MJ + actual_AC_charging_MJ - B_ACeq_close_MJ - disjoint_external_energy_transfers_MJ. B_ACeq is a traceable upstream AC-equivalent unused-energy ledger carrying actual charge-batch/loss evidence, not relabelled DC battery MJ. Internal charging/discharging creates no new supply; closing stocks carry their associated charging losses with evidenced DC-state conversion. Negative/unexplained residual requires review. Only the resulting consumed cohort quantity follows quantity-state attribution and one/Q. Laptop charging already inside the facility meter is not added again: for one boundary/period/meter-point and the same raw unallocated quantity state, facility service AC MJ = total_meter_MJ - included_laptop_AC_charging_receipts_MJ + laptop_consumed_AC_equivalent_MJ. Other loads and laptop energy are disjoint components before quantity-state attribution/normalization. An equivalent whole-boundary stock adjustment is also applied only once, without mixing attributed quantities into raw pools. | cp_facility; actual AC kWh; all-user scope; supplier overlap; laptop B_ACeq_open/close_MJ, actual AC charging MJ, disjoint external energy transfers, batch-loss/DC-state bridge | MJ per reference flow | ghg-product-2011 |
| calc_supplier | meal; laundry; transport; all actual supplier components | Require finite positive actual R_native matching native unit AND child-care-time function/need/quality, meal type/portion, dry-textile quality/laundry convention, transport mode/load/route or asset capacity and covered stages. Shared Item(s) does not equate meals, journeys, beds and child-hours. Raw/already attributed cohort path: supplier vector × A_native/R_native then /Q once; already per-reference path: vector × I_native/R_native without another /Q. Paths are exclusive. Native service modules and expanded lifetime vectors are exclusive, as are complete purchased modules and repeated internal ingredient/energy/asset/end-of-life stages. For passenger-km/vehicle-km/h transport R derive matching quantities from actual same-leg distance×real passenger load or actual vehicle legs/time, not assumed occupancy or per-child-hour coefficients; retain empty-return/wait responsibility. | cp_food; cp_laundry_care; cp_laundry; cp_assets; cp_assets_facility; cp_facility; actual native R/function/stages | dimensionless semantic/native supplier multiplier | ghg-product-2011 |
| calc_waste | food_waste; used_diaper; retired_sheet; wastewater | Measure each actual waste net_kg = gross_kg - tare_kg on calibrated matching boundaries. Wet diaper waste includes actual retained body fluid, not inferred solely from dry input and not repeated discharged sewage; evidence food-state/moisture/cooking yield. For retired_sheet, current physical retirement/loss dry kg remains only in the independent stock/fate ledger. In the service-lifecycle split route, for each compatible composition/fate r derive A_disposal_cohort, r_kg = sum_j(f_j, cohort × m_terminal_j, r, dry_kg). f_j, cohort is the same supported all-user lifetime share used for manufacture; m_terminal is evidenced terminal dry mass/composition assigned to that fate. Masses are finite nonnegative and fate splits close to each j terminal dry mass. If actual terminal data are not yet known, use a supported scenario with disclosed source/uncertainty; missing evidence requires review, not fresh-sheet mass or zero substitution. A is already attributed cohort disposal: do not apply another share or add full current physical retirement. Match actual composition/fate and finite positive dry-mass native R_r, then treatment inventory vector × (A_disposal_cohort, r_kg / R_r_kg), followed by /Q once. If already using normalized card I_r = A_disposal_cohort, r_kg/Q, use vector × I_r/R_r_kg without another /Q; paths are exclusive. Non-kg native R needs a separately evidenced dimensional bridge. Full-lifecycle/rental modules already containing end-of-life exclude this split disposal vector while the physical fate ledger remains. Preserve the calc_assets zero-usable-life loss/retirement responsibility exception by assigning the evidenced terminal quantity once without zero-life f division. Wastewater m3 = sum(flow_m3_per_s × measured_elapsed_s) or measured volume×cycles, exclusive routes with quality, not assumed water input. Other wastes match actual treatment R/unit/quality/fate; complete external treatment excludes repeated own resources/releases. | cp_waste; cp_assets; cp_assets_facility; cp_laundry_care; cp_laundry; cp_food; net/gross/tare; moisture; same f_j, cohort; terminal dry mass/composition/fate; supported scenario/source; actual flow/time; native R_r | separate attributed lifecycle sheet-disposal dry kg and other waste kg or wastewater m3 per reference flow | ghg-product-2011 |
| calc_contact | voice | Actual connected minutes = sum(unique_connected_seconds)/60, with actual carrier legs, finite nonnegative seconds and finite positive compatible supplier R_min. Do not multiply a group call by participants; separate actual carrier legs count once within supplier scope. Scale already attributed cohort minutes by native q/R then sole/Q; already per-reference quantities receive no further /Q and call shares are not repeated. Voice minutes do not imply video/data/storage or laptop electricity; add each actual distinct service. | cp_contact; actual seconds; participant/carrier IDs; native R/scope | min per reference flow and native supplier multiplier | ghg-product-2011 |

Child-care-time, stock, linen, asset, native-supplier and physical-balance equations are authored foreground controls, not source-prescribed day-care quantities or clinical prescriptions. EPA capacity means proper full-charge nominal capacity, not actual installed C without measurement/evidenced uncertain bridge. No purchased-gas shortcut/default leakage/GWP, menu/staff ratio/life or global age is adopted.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | care_output | Whole daytime shelter/elementary play-related teaching stratified by actual age/eligibility/needs/quality, with education/disability-specialized/residential/clinical/counselling/camp functions distinct, not names or diagnoses alone. | un-cpc-2025; cp_childcare |
| dq_time | care_output | Separate effective-handover-to-release continuous seconds, partial arrival/departure/sleep/outdoor/takeover, cancelled/no-show preparation and vacancy; adult tasks/places do not replace Q and same-function time is not duplicated. | cp_childcare; ghg-product-2011 |
| dq_allusers | all common pools | Close all children/family-guardians/staff-visitors/other programmes and preparation/closure/capacity-readiness responsibility; contact/transport is not duplicated by participants. | cp_childcare; cp_facility; ghg-product-2011 |
| dq_physical | food/linen/assets/energy | Evidence consumed stocks/current physical fates, borrowed remaining life/all-owner history, dry/wet and gas states, native R and single normalization. | cp_food; cp_laundry_care; cp_laundry; cp_assets; cp_assets_facility; cp_carriers_food; cp_carriers; cp_cooling |
| dq_complete | published dataset | Add every actual omitted atomic flow, retain missing eligibility/time/history/supplier identity for review, restrict sensitive child evidence; unknown is not zero. | cp_materials; cp_materials_facility; cp_waste; ghg-product-2011 |

## 9. Validation Rules

Require one care_output for a defined child-hour, finite positive actual matching-function Q and consistent handover/state/time evidence. Check actual small-child eligibility, primary function/needs/quality and jurisdiction rather than infer classification from age, diagnosis or nursery/kindergarten branding alone. Review education/disability-specialized/residential/clinical/counselling/camp interfaces. Continuous care, partial arrival/departure, sleep/outdoor/meal/play, takeover, preparation/no-show/cancellation and retained capacity remain distinct; adult task or booked-place counts do not replace child-seconds. No duplicate complete output for one child/function/time across providers and no referral-as-delivery assumption.

Close mixed-age children, guardians/companions, staff/visitors/other programmes and preparation/closed-period/standby capacity responsibility. Verify gross issues/internal returns versus net consumed unused stocks, future stock and disjoint WIP/finished-food input-equivalent bridge; do not charge future goods or deduct an internal return twice. Confirm actual meal quality/native R, physical linen/dry-laundry conventions, all-owner borrowed/cot/toy/laptop history and remaining lifetime. Split terminal disposal uses the same manufacture share times evidenced terminal dry-net mass/composition/fate, then native q/R and sole/Q; independent current physical retirement is not an added full service-lifecycle burden. Full/rental end-of-life and split routes are exclusive and zero-usable-life loss retains evidenced direct responsibility without invented mass/life.

Match device-specific architecture and actual AC/DC/charging-loss stocks, native building area-time, transport legs/load, fuel phase/NCV/fossil carbon/capture and full stored-plus-installed refrigerant balance plus external-batch consumption; negative/unexplained residuals need review, not zero-clamping. Confirm q/R uses actual finite positive R with matching unit/function/quality/stages; only raw unassigned pools receive one all-user share and cohort quantities divide by Q once. Add every actual omitted atomic resource/waste/release, retain unverified identities and missing applicable data explicitly. Environmental checks do not approve safety/clinical/legal practice or establish development success. Sources: `un-cpc-2025`; `ghg-product-2011`; `epa-fugitive-2020`.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Day-care LCA with matching primary function, actual child eligibility/needs/quality, continuous-care responsibility and fixed child-hour extent. |
| allowed_use | Studies with actual delivery/preparation/readiness, family/provider interfaces, whole-facility/all-user attribution and native supplier/lifecycle evidence. |
| excluded_use | Clinical/legal/safety authorization, development-outcome claims or credit for less care; unmatched hours/brands/age labels as rankings; bookings or staff tasks as delivery, zero family resources or burden-free borrowed assets. |
| required_metadata | All reference qualifiers, actual function/age/jurisdiction/needs/quality and Q states; family/provider handover, all-user preparation/closure/readiness, stocks/WIP/whole-life terminal shares, native R/stages and quantity state. |
| required_quality_disclosure | Functional and jurisdiction/quality uncertainty, missing household/support/resources/identities, future WIP/stock or borrowed-asset history, terminal/lifetime scenarios, unassigned capacity and supplier coverage. |
| update_trigger | Changes to actual eligibility/needs/function/quality, care windows/handover/family arrangements, preparation/closures, resources/suppliers/assets or terminal scenarios/evidence. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF 354–356, 498–500, 506, 508–512; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole 93510 daytime shelter/elementary play-related teaching and express day-camp exclusion; actual education/disability-specialized/residential/clinical/parent-counselling/lodging boundaries. No global eligibility age, ratio, intensity or successful-development numbers adopted. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General unit-of-analysis, lifecycle, data and physical-allocation method. Child-time/stock/WIP/lifetime-terminal/native-R equations are declared foreground controls, not empirical day-care factors or global child-care prescriptions. |
| epa-fugitive-2020 | official_guidance | US EPA, Fugitive Emissions Guidance(December 2020), PDF 11–12, 15; https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Stored/acquired/disbursed refrigerant and nominal-capacity balance context; actual charge and external-origin unused-batch consumption controls separately authored. No default leakage/GWP or purchased-gas shortcut. |
