---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.other-social-services-with-accommodation-for-children
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Other social services with accommodation for children

## 1. Scope and Applicability

This PCR covers round-the-clock residential social assistance for children and youths across providers, institutions and brands. UN examples include orphanages, protection homes, homes supporting children with emotional impairments and juvenile correction homes; no single brand, institution or predicament represents the category. Classify by actual institutional primary function/responsible stages and stratify actual age/eligibility, protection/development needs, communication/family or guardian participation, education interfaces, actual quality/intensity and delivered scope, without global age, staffing, stay-duration or success-rate defaults (`un-cpc-2025`).

Condition-specific treatment/convalescent or substance-use residential functions 93301, young-disabled residential care 93222, hospital 9311/non-hospital accommodation-medical 93210, education 92, ordinary lodging and public correctional administration/prison operations 91280 have distinct functions. Diagnosis, emotional difficulty, family background, judicial status or facility name alone does not classify a service. Subdivide mixed institutions’ actual social-care, clinical, education and public-administration responsibilities; uncertain function needs review. Ordinary student residences or holiday camps do not automatically become this class.

UN statistical institution examples establish LCA scope only, not endorsement of institutional placement, confinement or punishment or clinical/legal authority. The UN alternative-care Guidelines provide individual-needs/family-contact/resource context within their own scope; paragraph 30 expressly excludes children deprived of liberty for alleged, accused or recognized law infringement, so they are not a common programme for all juvenile correction homes. Their broader family-care/hospital/boarding-education contexts do not replace this CPC boundary. This PCR does not decide placement appropriateness or a child’s best interests, and environmental units do not equate protection, development, rehabilitation or family-reunification outcomes.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.other-social-services-with-accommodation-for-children |
| classification_refs | CPC 3.0 five levels: 9 Community, social and personal services → 93 Human health and social care services → 933 Other social services with accommodation → 9330 Other social services with accommodation → 93302 Other social services with accommodation for children. Whole semantic scope; accepted mapping is separate governance. |
| covered_products | Children/youth round-the-clock residential social assistance including all UN examples and actual equivalent functions across providers/brands/predicaments. |
| excluded_products | Independent 93301 condition-specific residential treatment,93222 young-disabled care, medical accommodation/inpatient care, teaching outputs, ordinary lodging, non-residential support and correctional administration/prison functions; separate actual unlike functions. |
| representative_product | One child/youth’s24-hour-equivalent actual residential social-care time with matching function, delivery state, protection/development/communication needs and quality. |
| production_route | Actual need/eligibility/responsibility records → admission/handover → round-the-clock residence/social care, family contact and actual development support → school/outings or inter-provider/family handover → attributable food/hygiene/linen, facility readiness and waste handling. |
| market_state | Delivered qualified resident-time service, not a bed, judicial status, placement decision, educational attainment or rehabilitation success. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide round-the-clock residential social care of declared quality/protection-development scope to an actually eligible child or young person. |
| How much | 1 Item(s) =24 h equivalent resident-care time; Q is actual eligible resident-seconds within the same function/state divided by 86400 seconds per resident-day. Actual partial days may be fractional; Q is finite positive, not placements, beds, school attendance, guardians or staff-task counts. |
| How well | Declare actual age/eligibility, protection/development/health/communication support needs, child/family/guardian participation, care/education/clinical interfaces, staff capability and actual quality/safety. Equal time does not equate unlike predicaments or outcomes. |
| How long or cycle | Fixed 24 h equivalents from actual start/end/responsibility states. Record on-site presence, school/outings/family visits with actual continuing care responsibility, handover to another provider/family, bare bed-hold and vacancy separately. Declare Q-eligible states and actual supplied scope per dataset rather than infer time from billing or legal-status labels. |
| reference_flow_link | resident_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Child residential-social-care resident-day service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous child/youth/facility-zone IDs and actual age/eligibility; primary function/protection-development-communication needs/quality; admission/departure/school-outing/family-contact/responsibility-handover timestamps and Q-eligible states; actual care/education liaison/staff tasks; parents/guardians/siblings/other residents/staff/visitors/all beneficiaries; contact travel/communication, food/hygiene/linen/assistive and clinical/education provider responsibilities; time/place, native supplier R/stages, quantity state, stocks/asset lifetime history/terminal-disposal shares. |

The default on-site stratum counts actual presence with the institution responsible for that round-the-clock social-care function. School/outings/family contact with actual continuing care require explicit delivered function/responsibility, separate state reporting and compatible-scope strata; do not assume equal on-site/absence/hold intensity. Time after effective handover when this function is no longer supplied is not this institution’s Q. Concurrent complementary casework contributes actual stages rather than duplicating a full resident-day for the same child/function/time across providers. Bare holds/vacancy do not enter Q but retain actual capacity/readiness responsibility. Required qualifiers belong in foreground metadata or process/reference-flow comments.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_resident | resident_output | Number of items | Item(s) | The reference item is a fixed 24 h resident-time service. Convert actual same-function state seconds to Q once; no billing-rule rounding of partial days. |
| m_stock | diaper; soap; rice; chicken; propane; natural_gas; laundry_detergent; disinfectant | Mass | kg | Derive consumption from external-origin unused opening/receipts/closing and disjoint returns/transfers; evidence volume/state/density and count/net mass. |
| m_linen | bedsheet; laundry; retired_sheet | Count and mass | Item(s); kg | Measure manufacturing equivalents, physical pieces, conditioned-dry laundry kg, current physical retired kg and lifetime-share-attributed service disposal kg separately. Current physical retirement is not lifecycle disposal divided directly by current Q; wet/dry masses are not assumed equal. |
| m_energy | electricity | Net calorific value | MJ | Measured matching AC kWh ×3.6; bridge fuel mass/calorific basis and different supply points separately without assumed efficiency. |
| m_native | building; care_bed; communication_tablet; transport; meal | Native service and asset quantity | m2 year; Item(s); native unit | Match supplier R unit AND function, quality, time/capacity and covered stages, with finite positive R/lifetime; shared item dimension is not functional equivalence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual child/youth eligibility/needs/institutional primary function, responsibility/handover state, opening stocks and in-use-asset historical remaining shares. |
| starting_condition_role | Entry to actual residential social assistance, not manufacture of a child/predicament/guardianship or successful placement. |
| product_classification_scope | Whole 93302 children/youth round-the-clock residential social care, functionally distinct from neighboring clinical/disability/education/lodging/administrative services. |
| recursive_input_rule | Match actual purchased care/education-clinical-interface/meal/linen-laundry/transport/asset modules to native R and covered stages without repeated function-time/internal resources. |
| upstream_dataset_requirement | Actual food/hygiene/clothing/linen, assistive communication/case-development support, family/guardian contact travel/communication, facility energy/building/asset lifecycle and actual waste treatment, with complete inter-provider handover responsibility. |
| disclosure | Actual function/child states/age-needs-quality, family/guardian and school/medical responsibilities, all-user 24-hour capacity/readiness, stock/history/terminal-disposal gaps, without placement/confinement/success endorsement. |

Include actually supplied accommodation/personal hygiene, case protection/development support, communication/family-guardian contact, education liaison, food/cleaning/laundry and night readiness. Record actual contact/visits/escort/travel/meals for parents/guardians, siblings and other participants within declared responsibility; absence from institutional procurement accounts does not establish zero, and participants are not additional resident outputs. Distinguish unperformed contact from missing records without universal visiting frequency or family-reunification-success outputs.

Education coordination/homework/development activities differ from formal teaching outputs. School courses, independent clinical care, condition-specific residential treatment or public correctional administration follow their actual distinct functions. An expanded study declares start/end/quality and actual native R, combining disjoint stages only. Referral does not establish delivered downstream care and family/institution handover does not duplicate complete child-time. LCA inventories do not design placement, restriction or punishment or infer safety/development equivalence from environmental intensity.

Full meals exclude repeated internal ingredients/cooking-energy/water; full laundering excludes repeated wash resources, and rental including linen manufacture/end-of-life excludes repeated manufacture/disposal. Own kitchen/laundry/transport expands each actual ingredient/energy/water/formulation/asset/emission. Diapers or assistive communication tablets are conditional actual-use examples, not age/diagnosis recipes; actual medication/health/nutrition support has no universal dose here.

These minimal conditional atomic cards are not a complete institutional standard list. Add each actual omitted ingredient/drinking-water/clothing/paper-package/toy/book/device, medicine/gas/heat/steam/fuel/electricity supply, compute/network/storage/communication, asset/transport/supplier service, waste and elementary pollutant before claiming completeness. Close shared facilities/vacancy/readiness for every child/other resident/day user, family/guardian, staff/visitor and other service; applicable unknown is not zero.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_residence | Actual social residence, care and development-contact support | required | Actual service responsibility and actual individual exchanges | Disjoint contribution to resident-time service | 1 Item(s) |
| p_food | Actual catering or own food preparation | conditional | Actual service responsibility and actual individual exchanges | Disjoint contribution to resident-time service | 1 Item(s) |
| p_facility | Linen, hygiene, facilities, transport and communication support | conditional | Actual service responsibility and actual individual exchanges | Disjoint contribution to resident-time service | 1 Item(s) |
| p_waste | Segregated waste and wastewater handling | conditional | Actual service responsibility and actual individual exchanges | Disjoint contribution to resident-time service | 1 Item(s) |

### Process: Actual social residence, care and development-contact support (`p_residence`)

#### Inputs

##### Product flows

###### Disposable child diaper (`diaper`)

Only actual need/use of this specified child product with net unit mass; other hygiene products are separate, and no age/diagnosis recipe is implied.

- Selected flow: Disposable child diaper
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual need/use of this specified child product with net unit mass; other hygiene products are separate, and no age/diagnosis recipe is implied.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

###### Liquid hand-and-body soap (`soap`)

Actual supplied formulation consumed for personal hygiene; net formulation mass and actual concentration/density, not a clinical dose or assumed daily quantity.

- Selected flow: Liquid hand-and-body soap
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual supplied formulation consumed for personal hygiene; net formulation mass and actual concentration/density, not a clinical dose or assumed daily quantity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

###### Residential-care bed frame (`care_bed`)

Actual bed-frame manufacturing equivalent for the declared configuration and lifetime history; mattress, hoist and other actual devices are distinct exchanges. A bed is not a delivered resident-day.

- Selected flow: Residential-care bed frame
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual bed-frame manufacturing equivalent for the declared configuration and lifetime history; mattress, hoist and other actual devices are distinct exchanges. A bed is not a delivered resident-day.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

###### Communication-support tablet computer (`communication_tablet`)

Actual tablet manufacturing equivalent for communication/family contact or development support, with architecture/battery scope and lifetime history. Local charging power and network services are distinct unless already contained in a full supplier module; no compulsory device for all children.

- Selected flow: Communication-support tablet computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual tablet manufacturing equivalent for communication/family contact or development support, with architecture/battery scope and lifetime history. Local charging power and network services are distinct unless already contained in a full supplier module; no compulsory device for all children.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

###### Cotton bedsheet (`bedsheet`)

Fractional manufacturing-equivalent actual reusable sheet; physical opening/in-use/returned/retired pieces differ from manufacture equivalents and repeated wash passes.

- Selected flow: Cotton bedsheet
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Fractional manufacturing-equivalent actual reusable sheet; physical opening/in-use/returned/retired pieces differ from manufacture equivalents and repeated wash passes.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Uncoated printing paper (`paper`)

Actual paper consumed for case records, family communication or development support; net mass/count-stock bridge and confidential waste responsibility are recorded separately.

- Selected flow: Uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual paper consumed for case records, family communication or development support; net mass/count-stock bridge and confidential waste responsibility are recorded separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Child residential-social-care resident-day service (`resident_output`)

One 24-hour-equivalent of actual child/youth residential social-care time of specified function, responsibility state, need and quality, not a placement, bed, staff/guardian task or successful outcome.

- Selected flow: Child residential-social-care resident-day service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resident`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

##### Waste flows

##### Elementary flows

### Process: Actual catering or own food preparation (`p_food`)

#### Inputs

##### Product flows

###### Prepared resident-meal service (`meal`)

Actual complete purchased meal of declared menu, portion mass, dietary/texture quality and covered preparation/delivery stages. Match native R; repeated own food/cooking resources inside the module are excluded. No universal diet is prescribed.

- Selected flow: Prepared resident-meal service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual complete purchased meal of declared menu, portion mass, dietary/texture quality and covered preparation/delivery stages. Match native R; repeated own food/cooking resources inside the module are excluded. No universal diet is prescribed.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_food`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

###### Milled rice (`rice`)

Only actual own-kitchen use of this raw ingredient; retain unused stock, preparation yields and discarded food. Every other actual ingredient is separate.

- Selected flow: Milled rice
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual own-kitchen use of this raw ingredient; retain unused stock, preparation yields and discarded food. Every other actual ingredient is separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_food`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

###### Raw chicken breast meat (`chicken`)

Only actual matching ingredient, edible/bone/packaging basis and handling; vegetarian and other menu pathways require their actual ingredients, not an assumed meat quantity.

- Selected flow: Raw chicken breast meat
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual matching ingredient, edible/bone/packaging basis and handling; vegetarian and other menu pathways require their actual ingredients, not an assumed meat quantity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_food`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

###### Propane fuel (`propane`)

Only actual propane cooking or support combustion with measured consumed stock and phase/state conversion. Other fuels and purchased heat/steam require their own rows.

- Selected flow: Propane fuel
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual propane cooking or support combustion with measured consumed stock and phase/state conversion. Other fuels and purchased heat/steam require their own rows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_carriers`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Linen, hygiene, facilities, transport and communication support (`p_facility`)

#### Inputs

##### Product flows

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`electricity`)

Actual matching end-use AC for care, kitchen, laundry, lighting, cooling and assigned 24-hour readiness. Other voltage/DC or own generation is distinct; no default occupancy adjustment or kWh per bed-day.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable native cohort quantity / Q; Actual matching end-use AC for care, kitchen, laundry, lighting, cooling and assigned 24-hour readiness. Other voltage/DC or own generation is distinct; no default occupancy adjustment or kWh per bed-day.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### Tap water (`water`)

Actual metered/directly measured care, bathing, cleaning, food and laundry water outside complete supplier modules; wastewater is a separate measured output.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable native cohort quantity / Q; Actual metered/directly measured care, bathing, cleaning, food and laundry water outside complete supplier modules; wastewater is a separate measured output.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

###### Natural gas, gaseous (`natural_gas`)

Only actual building/hot-water/kitchen gas consumed at declared composition, moisture and measurement state; volume, mass and net-calorific energy need actual bridges.

- Selected flow: Natural gas, gaseous
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual building/hot-water/kitchen gas consumed at declared composition, moisture and measurement state; volume, mass and net-calorific energy need actual bridges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_carriers_facility`
- Sources: `ghg-product-2011`

###### Bedsheet laundering service (`laundry`)

Actual purchased service referenced to specified conditioned-dry textile mass and cleaning quality; delivered-clean versus wash-pass supplier bases differ. Linen rental/manufacture included in a module cannot be manufactured again.

- Selected flow: Bedsheet laundering service
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual purchased service referenced to specified conditioned-dry textile mass and cleaning quality; delivered-clean versus wash-pass supplier bases differ. Linen rental/manufacture included in a module cannot be manufactured again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laundry`
- Sources: `ghg-product-2011`

###### Liquid laundry detergent (`laundry_detergent`)

Actual supplied formulation for own laundering only, including actual repeat washes and cleaning losses; do not repeat detergent contained in purchased full laundering.

- Selected flow: Liquid laundry detergent
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual supplied formulation for own laundering only, including actual repeat washes and cleaning losses; do not repeat detergent contained in purchased full laundering.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials_facility`
- Sources: `ghg-product-2011`

###### Sodium-hypochlorite disinfectant solution (`disinfectant`)

Only actual cleaning/disinfection formulation at recorded concentration and density; no universal product, concentration or care dose.

- Selected flow: Sodium-hypochlorite disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual cleaning/disinfection formulation at recorded concentration and density; no universal product, concentration or care dose.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials_facility`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Residential-care building area-time service (`building`)

Actual disjoint resident, dining, hygiene, circulation, staff and support-zone area-time, with matching whole-life supplier R and all-user/readiness allocation. Renting does not imply zero manufacture.

- Selected flow: Residential-care building area-time service
- Flow property / unit: Area-time / m2 year
- Amount rule: Actual attributable native cohort quantity / Q; Actual disjoint resident, dining, hygiene, circulation, staff and support-zone area-time, with matching whole-life supplier R and all-user/readiness allocation. Renting does not imply zero manufacture.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### Scheduled bus passenger transport service (`transport`)

Actual contracted journey for a child, guardian/family participant or escort of declared route/mode/capacity/distance/time and responsible legs, with matched native R. Other modes or own-fleet stages need separate actual inventories; participants are not resident outputs.

- Selected flow: Scheduled bus passenger transport service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual contracted journey for a child, guardian/family participant or escort of declared route/mode/capacity/distance/time and responsible legs, with matched native R. Other modes or own-fleet stages need separate actual inventories; participants are not resident outputs.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

###### R134a refrigerant (`r134a_input`)

Only if this actual refrigerant is used for facility/food cooling; separate consumed external-origin batches, future unused stock and capital initial-charge overlap from physical releases.

- Selected flow: R134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only if this actual refrigerant is used for facility/food cooling; separate consumed external-origin batches, future unused stock and capital initial-charge overlap from physical releases.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ghg-product-2011`; `epa-fugitive-2020`

###### Mobile voice-call service (`voice`)

Actual connected voice service for declared child/family/guardian or inter-provider care contact. A group call is not multiplied by participants; video/data/storage and endpoint equipment use separate actual native scopes.

- Selected flow: Mobile voice-call service
- Flow property / unit: Time / min
- Amount rule: Actual attributable native cohort quantity / Q; Actual connected voice service for declared child/family/guardian or inter-provider care contact. A group call is not multiplied by participants; video/data/storage and endpoint equipment use separate actual native scopes.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_contact`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Fossil carbon dioxide to air (`combustion_co2`)

Actual own propane/natural-gas fossil CO2 release after evidenced carbon/energy/factor and capture bridges, not upstream fuel-supply combustion or an assumed resident emission. Other actual pollutants need separate rows.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual own propane/natural-gas fossil CO2 release after evidenced carbon/energy/factor and capture bridges, not upstream fuel-supply combustion or an assumed resident emission. Other actual pollutants need separate rows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_carriers_facility`
- Sources: `ghg-product-2011`

###### R134a to air (`r134a_air`)

Only corroborated atmospheric release from complete actual stored-plus-installed mass balance; top-ups alone are not leakage.

- Selected flow: R134a to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only corroborated atmospheric release from complete actual stored-plus-installed mass balance; top-ups alone are not leakage.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ghg-product-2011`; `epa-fugitive-2020`

### Process: Segregated waste and wastewater handling (`p_waste`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Cooked-rice food waste (`food_waste`)

Actual separately identified rice waste with moisture/net-mass basis and route; other actual food wastes need their own specific streams, not a universal food-loss ratio.

- Selected flow: Cooked-rice food waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual separately identified rice waste with moisture/net-mass basis and route; other actual food wastes need their own specific streams, not a universal food-loss ratio.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Used child-diaper waste (`used_diaper`)

Actual wet diaper waste with retained body-fluid mass, composition/hazard and treatment route; not inferred from dry purchased product mass or duplicated wastewater.

- Selected flow: Used child-diaper waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual wet diaper waste with retained body-fluid mass, composition/hazard and treatment route; not inferred from dry purchased product mass or duplicated wastewater.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `un-alternative-care-2010`

###### Discarded cotton bedsheet (`retired_sheet`)

Already attributed dry sheet-disposal mass in the service-lifecycle split route: sum each sheet’s same supported all-user lifetime share used for manufacture times evidenced terminal dry mass/composition/fate; unknown actuals need a supported disclosed scenario, not invented mass. Keep current physical retirement/loss in its separate ledger without directly charging its full amount to current Q, adding it again or applying another share; full-lifecycle/rental end-of-life and split disposal are exclusive.

- Selected flow: Discarded cotton bedsheet
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Already attributed dry sheet-disposal mass in the service-lifecycle split route: sum each sheet’s same supported all-user lifetime share used for manufacture times evidenced terminal dry mass/composition/fate; unknown actuals need a supported disclosed scenario, not invented mass. Keep current physical retirement/loss in its separate ledger without directly charging its full amount to current Q, adding it again or applying another share; full-lifecycle/rental end-of-life and split disposal are exclusive.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Residential-facility domestic wastewater to treatment (`wastewater`)

Actual collected wastewater volume/quality and supplier destination; on-site treatment and each direct elementary pollutant are separate when applicable.

- Selected flow: Residential-facility domestic wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable native cohort quantity / Q; Actual collected wastewater volume/quality and supplier destination; on-site treatment and each direct elementary pollutant are separate when applicable.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

##### Elementary flows

## 7. Allocation and Co-product Handling

Directly assign child/case-specific supplies and exclusive stages, then subdivide meters/tasks/zones/assets. Only unallocated native pool B receives A_j=B×w_j/W with finite positive W=sum(w_j) and finite nonnegative weights; already attributed amounts are not shared again. Care/communication-casework, meals/laundry, room heating and common readiness use separately evidenced workload/meal/dry-textile/area-capacity-time relationships, not child headcounts, family visits, staff shifts or billed days for everything.

Reconcile the full pool across all child/need strata, other residents, family/guardians, day users and staff/visitors. School outings, family contact, handover, vacancy and night capacity follow actual function/space-time responsibility; sparse task records do not delete readiness. Retain zero-Q responsibility for review without invented child-time. One transport leg, call or meal is attributed once rather than duplicated for every participant. Retain one full output for the same child/function/time; complementary supplier stages do not create another complete resident-day. Full rental and split lifecycle are exclusive, with linen manufacture/end-of-life sharing the same all-user lifetime history. Economic allocation is a disclosed sensitivity only if physical relationships cannot be established (`ghg-product-2011`).

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_resident | p_residence | resident-time function/quality | admission/state/care records | pseudonymous child/youth ID, actual age/eligibility/institution primary function; protection/development/health/communication/personal need-quality, parents/guardians/siblings roles, education-clinical interfaces; actual on-site/school-outing/family-contact/takeover/bare-hold/vacancy start-end seconds, each provider actual responsibility/handover ID and Q-states; actual care/contact/casework minutes/night readiness staff; all participant-users/space-capacity-time | Segment actual responsibility/state events into non-overlapping resident-time and reconcile school/family/other-provider handovers; legal status is not a service-time proxy and complete child-function outputs are not duplicated | s; h; Item(s) | each event and complete accounting period | full delivery and 24-hour support period | all resident states and facility users | per reference flow | actual handover, positive Q, state strata and complete capacity ledger |
| cp_materials | p_residence | diaper; soap; paper | batch stock/measurement | specific product/formulation/concentration basis; external-origin unused opening/receipts/closing/disjoint unused returns/transfers; count/net-unit kg, gross/tare, liquid L/same-state temperature/density; actual use/loss/packaging/quantity state/beneficiaries | Reconcile batch stock/actual use with calibrated weighing or evidenced net quantity/density; separate whole formulation from active ingredient/container/waste. Use only applicable fields for p_residence. Link shared records by source ID and count each quantity once across processes. | kg; L; Item(s) | each use and stock period | matched service period | actual care/hygiene/laundry responsibility | per reference flow | consumption not purchases; future stock and actual losses retained |
| cp_materials_facility | p_facility | laundry_detergent; disinfectant | batch stock/measurement | specific product/formulation/concentration basis; external-origin unused opening/receipts/closing/disjoint unused returns/transfers; count/net-unit kg, gross/tare, liquid L/same-state temperature/density; actual use/loss/packaging/quantity state/beneficiaries | Reconcile batch stock/actual use with calibrated weighing or evidenced net quantity/density; separate whole formulation from active ingredient/container/waste. Use only applicable fields for p_facility. Link shared records by source ID and count each quantity once across processes. | kg; L; Item(s) | each use and stock period | matched service period | actual care/hygiene/laundry responsibility | per reference flow | consumption not purchases; future stock and actual losses retained |
| cp_food | p_food | actual meals/ingredients | menu/batch/kitchen records | actual menu/diet/texture/nutritional quality/net-portion kg; resident/staff/visitor/other-user meals; each ingredient or unused prepared-meal opening/receipts/closing/unused returns/transfers; edible/bone/package/moisture basis, actual raw/prepared/served/eaten/waste quantities and yield; supplier native R/function/stages; actual kitchen resources/quantity state; actual family/guardian/escort meals and child dietary/texture/cultural requirements, without prescribed portions | Reconcile purchased stocks, measured recipes and serving records; bridge actual ingredient/quality states without universal portion/diet/cooking yields | kg; Item(s) | each meal batch/stock period | full catering/preparation period | all meal users/losses | per reference flow | full-module/own-stage exclusivity; uneaten/discarded food retains upstream consumption |
| cp_laundry_residence | p_residence | linen issue, return and circulation | piece/batch linen and laundry manifests | linen ID/material, opening all clean/in-use/in-wash pieces, new purchase/borrow/rental-in, closing all usable/in-use/in-wash, returns/transfers/physical retirements/loss; internal wash circulation; conditioned-dry kg/piece and supplier dry-mass convention/evidenced wet-moisture bridge; dispatched/accepted-clean/rewash passes/all users; actual R delivered-clean kg versus wash-pass kg and linen-rental/manufacture versus operation scope; lifetime-driver links; sheet j ID linked to lifetime f_j, cohort, evidenced terminal dry mass/composition/fate, or supported scenario ID/source/uncertainty when not yet known | Count physical textiles and match native laundry basis; internal circulation is not purchase. Retain actual rewash/loss/lifetime shares rather than treating purchases as current use; keep current physical retirement/loss as a separate quantity/fate ledger, not direct current-Q lifecycle disposal; bridge split end-of-life using the same lifetime shares. Use only applicable fields for p_residence. Link shared records by source ID and count each quantity once across processes. | Item(s); kg dry; cycles | each circulation/wash/stock period | full circulation history/service period | all textiles/users | per reference flow | separate physical/manufacture-equivalent/laundered quantities; evidenced dry/wet basis; physical retirement distinct from already attributed lifecycle disposal kg |
| cp_laundry | p_facility | laundry | piece/batch linen and laundry manifests | linen ID/material, opening all clean/in-use/in-wash pieces, new purchase/borrow/rental-in, closing all usable/in-use/in-wash, returns/transfers/physical retirements/loss; internal wash circulation; conditioned-dry kg/piece and supplier dry-mass convention/evidenced wet-moisture bridge; dispatched/accepted-clean/rewash passes/all users; actual R delivered-clean kg versus wash-pass kg and linen-rental/manufacture versus operation scope; lifetime-driver links; sheet j ID linked to lifetime f_j, cohort, evidenced terminal dry mass/composition/fate, or supported scenario ID/source/uncertainty when not yet known | Count physical textiles and match native laundry basis; internal circulation is not purchase. Retain actual rewash/loss/lifetime shares rather than treating purchases as current use; keep current physical retirement/loss as a separate quantity/fate ledger, not direct current-Q lifecycle disposal; bridge split end-of-life using the same lifetime shares. Use only applicable fields for p_facility. Link shared records by source ID and count each quantity once across processes. | Item(s); kg dry; cycles | each circulation/wash/stock period | full circulation history/service period | all textiles/users | per reference flow | separate physical/manufacture-equivalent/laundered quantities; evidenced dry/wet basis; physical retirement distinct from already attributed lifecycle disposal kg |
| cp_assets | p_residence | care_bed; communication_tablet; bedsheet | physical/whole-life allocation ledger | asset ID/configuration/capacity/provenance, purchases/in-use/borrow/lease/donation/transfer/retirement; actual native R/unit/function/stages; measured physical-unit net kg/components; same-unit cohort/lifetime driver such as service/readiness h or actual cycles; pre-entry/all-user-period cumulative/remaining shares; readiness/idle/replacement/early retirement/projected scenario; sheet j manufacture and split end-of-life share the same all-user f_j, cohort history, evidenced terminal dry kg/composition/fate or supported scenario, and full-lifecycle/rental end-of-life coverage flag; for the communication tablet only, actual architecture/battery manufacture coverage, actual service-readiness driver and charging measurement links, not another device’s fields | Verify provenance/prior allocations; borrowing/moving does not reset manufacturing life. Allocate on evidenced same-unit complete history and reconcile actual retirement; sheet split-lifecycle disposal uses that same f_j, cohort without additionally charging full current physical retirement to this cohort. Use only applicable fields for p_residence. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; native driver | each asset event/period | whole life or disclosed projected scenario | all owners/users/periods | per reference flow | finite positive life/R; allocated plus remaining shares conserved; lifetime disposal shares conserve terminal mass |
| cp_assets_facility | p_facility | asset use and shared lifetime drivers in p_facility | physical/whole-life allocation ledger | asset ID/configuration/capacity/provenance, purchases/in-use/borrow/lease/donation/transfer/retirement; actual native R/unit/function/stages; measured physical-unit net kg/components; same-unit cohort/lifetime driver such as service/readiness h or actual cycles; pre-entry/all-user-period cumulative/remaining shares; readiness/idle/replacement/early retirement/projected scenario; sheet j manufacture and split end-of-life share the same all-user f_j, cohort history, evidenced terminal dry kg/composition/fate or supported scenario, and full-lifecycle/rental end-of-life coverage flag; for the communication tablet only, actual architecture/battery manufacture coverage, actual service-readiness driver and charging measurement links, not another device’s fields | Verify provenance/prior allocations; borrowing/moving does not reset manufacturing life. Allocate on evidenced same-unit complete history and reconcile actual retirement; sheet split-lifecycle disposal uses that same f_j, cohort without additionally charging full current physical retirement to this cohort. Use only applicable fields for p_facility. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; native driver | each asset event/period | whole life or disclosed projected scenario | all owners/users/periods | per reference flow | finite positive life/R; allocated plus remaining shares conserved; lifetime disposal shares conserve terminal mass |
| cp_facility | p_facility | water/energy/building/transport | meter/zone/supplier records | AC kWh/measurement point/period, water opening-closing readings/unit-factor or direct m3; zone m2/actual start-end seconds/supplier-year seconds/whole-life area-time; all-beneficiary occupied/reserved capacity-area-time; actual passenger route/mode/km/load/actual passenger capacity/h/empty-return/wait responsibility and supplier native R/stages; own-versus-outsourced scope/quantity state; child/family-guardian/escort and school-visit purpose/responsible legs/other-provider handover; tablet actual AC charging point, usable battery opening-closing state/evidenced DC-to-AC charging-loss bridge, future unused stored energy/module overlap; tablet-only B_ACeq_open/close_MJ, actual_AC_charging_MJ/disjoint external transfers, charge-batch losses/DC-state conversion evidence | Subdivide meters/space-time and reconcile full facility/all users/native supplier R; transport uses actual route/function/load rather than default km per resident-day | MJ; m3; m2 year; native transport unit | meter interval/each transport leg | full 24-hour support/capital period | complete facility/all transport beneficiaries | per reference flow | retained readiness/vacancy, positive R/all-user closure |
| cp_carriers | p_food | propane | stock/meter/composition records | each fuel phase/composition/moisture, all storage/use-system unused opening/receipts/closing/disjoint unused returns/transfers; liquid L/kg-L density, gas reported-state m3/same-state kg-m3 density/absolute P/T; energy MJ/matching NCV_MJ-kg; fossil C mass fraction/oxidation, same-unit CO2/C molar masses or applicable factor/native unit/capture destinations; all users/stages/quantity state; fuel grade and period, meter location, stock changes, burner or engine input, pre-combustion losses by species and destination, supporting readings and conversions | Reconcile all stock/meter states, internal filling not purchase; derive actual release from composition/applicable factors without default NCV/efficiency/leakage. Use only applicable fields for p_food. Link shared records by source ID and count each quantity once across processes. | kg; L; m3; MJ | each batch/closed combustion period | full kitchen/heating/hot-water/readiness period | all fuel users/systems | per reference flow | consumption not purchase; matched state/basis, negative residual reviewed |
| cp_carriers_facility | p_facility | natural_gas; combustion_co2 | stock/meter/composition records | each fuel phase/composition/moisture, all storage/use-system unused opening/receipts/closing/disjoint unused returns/transfers; liquid L/kg-L density, gas reported-state m3/same-state kg-m3 density/absolute P/T; energy MJ/matching NCV_MJ-kg; fossil C mass fraction/oxidation, same-unit CO2/C molar masses or applicable factor/native unit/capture destinations; all users/stages/quantity state; fuel grade and period, meter location, stock changes, burner or engine input, pre-combustion losses by species and destination, supporting readings and conversions | Reconcile all stock/meter states, internal filling not purchase; derive actual release from composition/applicable factors without default NCV/efficiency/leakage. Use only applicable fields for p_facility. Link shared records by source ID and count each quantity once across processes. | kg; L; m3; MJ | each batch/closed combustion period | full kitchen/heating/hot-water/readiness period | all fuel users/systems | per reference flow | consumption not purchase; matched state/basis, negative residual reviewed |
| cp_cooling | p_facility | each actual refrigerant | stock/installed/batch maintenance ledger | actual species S_open C_open P_new T_in S_close C_close O_return O_export O_other D_inside kg; external-origin unused B_ext_open B_ext_close U_return U_transfer_out kg; installation/removal actual charge/internal recovery/equipment movement/initial-fill overlap; same-system/period all beneficiaries/quantity state | Close actual stored/installed masses/disjoint external movements, internal recovery not purchase; topups alone do not determine leakage | kg | each movement/maintenance/balance period | complete matched system/support period | all cooling/storage/beneficiaries | per reference flow | separate external consumption/air release; negative/unknown residual reviewed |
| cp_waste | p_waste | each waste/wastewater | segregated measurement/manifests | specific waste composition/hazard/net-gross-tare kg/wet-dry-moisture/body-fluid basis, ingredient/preparation loss destinations, physical textile retirement/loss and treatment already in lifecycle module; wastewater flow-time or measured volume/cycles/m3/quality, actual destination/treatment R/unit/stages/on-site releases/quantity state; separate current physical sheet-retirement/loss ID/date/measured dry kg, each j terminal dry kg/composition/fate measured or supported-scenario source/uncertainty, same lifetime f_j, cohort, fate-specific already attributed A_disposal_cohort_kg, native treatment R and end-of-life coverage | Use calibrated weighing and reconcile kitchen/consumable/physical-textile fates; measure wastewater rather than equating water input; complete treatment modules and repeated on-site treatment exclusive; service split-lifecycle disposal uses already attributed lifetime-share times terminal-dry-mass kg, not current physical retirement kg; no repeated share or additional full retirement amount | kg; m3 | each disposal stream/period | full downstream treatment/historical tails | all actual waste responsibility | per reference flow | current physical retirement distinct from lifecycle equivalents; no repeated treatment/releases; same lifetime shares, native q/R and sole/Q disposal closure |
| cp_contact | p_facility | family/guardian and inter-provider communication | actual contact/supplier records | pseudonymous child/case/call ID, participant roles/purpose, actual connected start-end seconds/group-call carrier legs; voice/video/data architecture and actual native R-minutes/network-endpoint coverage; device/AC links/actual responsibility/quantity state | Reconcile actual call/supplier metering/all beneficiaries; one carrier call is not multiplied by family/staff participants, and missing records differ from unperformed contact | s; min | each actual contact | actual service/contact-support period | all child/family-guardian/provider participants | per reference flow | positive matching R, restricted private evidence, no default duration |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_state | all inventory rows | Label raw unallocated cohort B, already attributed cohort A or already per-reference I. Only B receives one evidenced w/W to obtain A; A divides by matching-function/state Q once. I is not shared or divided again. Q, W, native R, density/life and conversion denominators are finite positive, quantities finite nonnegative; missing/negative/unexplained residual is review, not clamping. | cp_resident; all protocols | native quantity per reference flow | ghg-product-2011 |
| calc_resident_time | resident_output | For each child/youth and actual responsibility state, split disjoint intervals k: T_eligible_seconds=sum(end_k_seconds-start_k_seconds), Q=T_eligible_seconds/86400. Actual elapsed 24 h is fixed 86400 s, not billed rounding/daylight-saving calendar days; intervals are finite nonnegative/non-overlapping. Declare on-site, school/outings/family-contact continuing care, other-provider/family takeover, bare hold and vacancy states. Q counts actual delivered matching function/scope; no longer-responsible handed-over time/bare holds/vacancy do not enter Q but retain actual resource responsibility. Absence implies neither no care nor equal on-site intensity. One child/function/time has one complete output across providers; complementary education/clinical/casework stages do not create another complete resident-day. Record staff/guardian hours/tasks/school attendance/bed capacity separately without conversion to Q. | cp_resident; resident/state IDs; actual start-end; eligibility; handover | actual resident-seconds and 24 h resident-day equivalents Q | un-cpc-2025; ghg-product-2011 |
| calc_stock | diaper; soap; rice; chicken; laundry_detergent; disinfectant; paper | For each specific externally supplied product, consumed_native = unused_open + external_receipts - unused_close - disjoint_unused_returns - disjoint_unused_transfers. Terms use one native unit and are finite nonnegative; internal issues are not new purchases. Missing/negative/unexplained residual requires review. Count-to-kg = count × evidenced_net_unit_kg; liquid kg = volume_L × same_product_density_kg_per_L, with finite positive density and declared temperature/phase; net = gross - tare. Active ingredient is formulation kg × fraction only for an evidenced mass fraction, not a substitute for whole formulation; volume percent is not assumed mass fraction. Reconcile losses/packaging/waste separately, then apply the quantity-state rule. | cp_materials; cp_materials_facility; cp_food; stocks/count/net mass/volume/density/concentration | product kg per reference flow | ghg-product-2011 |
| calc_food | meal; rice; chicken; food_waste | Ingredient or unused external prepared-meal consumption = unused opening + external receipts - unused closing - disjoint unused returns/transfers, preserving native kg or portions. Actual discarded losses remain consumed, not unused external transfers. Edible ingredient kg = gross_food_kg - measured_bone_or_other_inedible_kg - separately_measured_packaging_kg, reconciled to actual supply basis without double tare deduction. Bridge actual prepared/served/eaten/discarded quantities using measured yield, added water/other ingredients, not raw-meat/dry-rice equality with cooked mass. Complete meals match actual quality/portion/menu and supplier native R; same-stage own ingredients/cooking-energy/water exclude full modules. Attribute residents/staff/visitors/losses without universal calories or meals per bed-day. | cp_food; actual stocks; edible/package/moisture basis; measured recipe/yield; native R | ingredient kg or qualified native meal portions per reference flow | un-alternative-care-2010; ghg-product-2011 |
| calc_linen | bedsheet; laundry; retired_sheet | Physical textiles in one piece definition: opening_all_states + new_external_pieces + borrowed_or_rented_in = closing_all_states + disjoint_returns_or_transfers_out + physical_retirements + documented_loss. Opening/closing include clean/in-use/in-wash; internal clean returns are not new pieces. Dispatched or accepted-clean dry kg = sum(actual_pieces × evidenced_same_article_conditioned_dry_kg_per_piece), or direct weighing on the same basis. Wet kg needs a measured moisture/conditioning bridge, not an assumed dry/wet ratio. For supplier R in accepted-clean delivered kg use actual accepted-clean kg; for wash-pass kg use actual per-pass dry kg including rewashes. A delivered module already containing internal rewashes is not multiplied by rewash count again. Physical retired kg is measured separately and manufacturing equivalents follow the lifetime rule; complete rental lifecycle excludes repeated manufacture/end-of-life. Here physical_retirements and documented_loss are current physical stock/fate records, not direct current-Q service-lifecycle disposal. In the split route, retired_sheet uses already attributed cohort kg bridged from each sheet’s same lifetime f_j, cohort and terminal dry mass/composition/fate; calc_waste specifies disposal/native-R scaling. Do not additionally add full current physical retirement. | cp_laundry_residence; cp_laundry; cp_assets; cp_assets_facility; all-state stock; pieces; dry mass; supplier basis; rewash; retirement; cp_waste; f_j, cohort; terminal dry kg/composition/fate; supported scenario | separate physical pieces, laundry dry kg and independent physical retired kg; lifecycle disposal bridged separately by lifetime | ghg-product-2011 |
| calc_assets | care_bed; communication_tablet; bedsheet; retired_sheet | For each actual asset f = u_cohort/u_lifetime with identical driver definition/unit, finite positive life and finite nonnegative cohort driver; manufacturing-equivalent items = f × 1 physical item, not assumed supplier R=1. A kg-referenced R needs measured same-configuration net kg/item to bridge equivalents, not invented bed mass. Use evidenced service/readiness h or matching cycles without adding unlike drivers. Borrowed/leased/donated/moved assets retain prior all-owner/user allocated and remaining shares; free price/new institution does not reset manufacture. Record purchases/in-use/retirement separately. Cumulative all-user/period shares≤1, allocated plus remaining conserved, complete actual life including readiness/idle/early retirement closes to 1. Projected life is a disclosed scenario reconciled at retirement, not repeated full manufacture each period. For an item lost/retired before usable life, directly assign one physical manufacture and disjoint end-of-life to the evidenced responsible pool and close its ledger without zero-life division or invented life 1. For sheet j, f_j, cohort is exactly the same supported all-user lifetime share used for manufacture. Split end-of-life uses the same history/remaining shares, not another disposal allocation. Evidence terminal dry mass/composition/fate by measurement or, when not yet known, a supported scenario with disclosed source/uncertainty. Reconcile history and remaining shares together at actual end-of-life rather than charging the retirement-period cohort the full amount. Across the complete actual life sum(f_j, cohort)=1 and fate-specific allocated disposal kg close to that item’s evidenced terminal dry kg. Preserve the zero-usable-life loss/retirement exception: directly assign one evidenced physical manufacture and end-of-life to its responsible pool; terminal mass/fate still need measurement or a supported scenario, without invented weight, life or disposal route. | cp_assets; cp_assets_facility; cp_laundry_residence; cp_laundry; actual same-unit lifetime driver; net kg/item; historical/remaining shares; R; cp_waste; same f_j, cohort; terminal dry kg/composition/fate; supported scenario | manufacturing-equivalent items per reference flow and native supplier bridge | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year) for disjoint declared residential/support zones and periods including attributable readiness. Area and elapsed duration are finite nonnegative; seconds_per_supplier_year is a finite positive supplier-declared time convention. Supplier reference R_m2year must be finite positive in the same area-time dimension and cover declared building manufacture, maintenance and end-of-life amortized over an evidenced whole-life service denominator. Scaling = A_service_m2year / R_m2year; then normalize the service quantity by Q once. Do not charge the full building manufacture in every year. A supplier referenced to one building, one year or another dimension requires a separately evidenced area/lifetime bridge before use. Record and remove supplier-contained utilities already metered elsewhere. | cp_facility; zone area; timestamps; seconds_per_supplier_year; R_m2year; whole-life area-time denominator | m2 year per reference flow; dimensionless supplier scaling | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | Use a single closed boundary and period for storage S and installed charge C, all in kg. E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside. P_new is externally procured free refrigerant; T_in is other external inflow including charge arriving in equipment. External outputs O_return, O_export and O_other are mutually exclusive dispatch categories; recovery/export is counted once. D_inside is verified destruction/transformation inside this boundary only; externally destroyed exported gas remains one external output, not a second D_inside deduction. Top-up from storage into equipment and recovery from equipment to retained storage are internal transfers: neither is P_new nor an external output. New installation charge remains in C_close; recovered gas retained on site remains in S_close. Record installation, replacement and decommissioning with the same terms. All masses are finite nonnegative; missing terms, a negative residual or any unexplained residual require review, never clamp to zero or infer leakage from top-ups alone. Only a reconciled, corroborated atmospheric release is assigned once to declared beneficiaries and divided by Q. For the separate r134a_input upstream quantity, use an external-origin batch consumption bridge: B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg. B_ext_open/B_ext_close are unused externally supplied batch stock available for future withdrawal, separately identified from internally recovered refrigerant. U_return and U_transfer_out are disjoint unused returns/external transfers, not amounts already subtracted in B_ext_close. Internal recovery and recharging create no new purchase and never enter P_new. Reconcile batch IDs and stock movements with the physical S+C ledger, but do not substitute this consumption bridge for that release balance. Assign only the resulting current-period externally supplied consumption, including its attributable losses, to beneficiaries of the same system and period, then divide by Q once; purchased stock still on hand belongs to future consumption, not the current resident-care cohort. Missing, negative or unexplained batch residuals require review. If an initial-charge manufacture burden is already in an equipment/building supplier inventory, exclude that overlapping upstream burden from this input while retaining the complete physical batch and S+C quantity ledger; any separately modelled initial-charge manufacture follows the evidenced capital-life allocation once. | cp_cooling; S_open; C_open; P_new; T_in; S_close; C_close; disjoint external outputs; D_inside; asset and maintenance ledger  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg; | separate externally supplied consumed kg and verified atmospheric-release kg per reference flow | ghg-product-2011; epa-fugitive-2020 |
| calc_carriers | propane; natural_gas | For each fuel consumed_kg = unused_open_kg + external_receipts_kg - unused_close_kg - disjoint_unused_returns_or_transfers_kg, including all unused storage/use-system stock; internal filling is not purchase. Liquid kg = measured_L × same_state_density_kg_per_L; gas kg = volume_m3_at_reported_state × density_kg_per_m3_at_same_state. Retain actual/standard reported-volume T/absolute P/composition/moisture and density evidence rather than mixing standard and actual quantities. For energy measurement kg = measured_MJ / matching_NCV_MJ_per_kg with finite positive NCV on the matching net-calorific/moisture basis; routes are exclusive. Density is finite positive, no default NCV/efficiency; apply quantity-state controls to actual consumption. Use net fuel consumption for supply only. Reconcile actual combustion separately under calc_combustion. | cp_carriers; cp_carriers_facility; stocks; liquid/gas state; volume/density; measured energy/NCV | fuel kg per reference flow | ghg-product-2011 |
| calc_combustion | combustion_co2 | For cooking or support propane and facility gas, reconcile each fuel and period separately before allocation. On a common mass basis, consumed_kg = burned_kg + noncombustion_loss_kg. Keep the full net consumption in fuel supply burdens. Use measured burner or engine input without a second deduction, or derive burned_kg by subtracting verified disjoint pre-combustion losses from net consumption. Reconcile transfers and reusable returns in stock first. Track leaks, spills and venting once by actual species and destination, separating recovery, treatment and release. Require finite nonnegative terms. Flag missing evidence or imbalance for review without assuming zero losses or inferring combustion from an unexplained residual. For both carbon and factor routes set m_fuel_kg = burned_kg and use only the corresponding burned energy for E_fuel_MJ. Use one evidenced route per fuel. Carbon route: for a fuel measured as energy, m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg on the matching net-calorific and moisture basis; for measured burned mass use it directly. m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C). Alternatively use a verified applicable EF_kgCO2_per_MJ × E_fuel_MJ or EF_kgCO2_per_kg × m_fuel_kg with matching native basis. Do not add alternative routes. Fuel amounts/factors are finite nonnegative; NCV and molar masses finite positive, with both molar masses in the same mass-per-mole unit; fossil-carbon and oxidation fractions lie between zero and one. Retain composition/factor provenance, technology, geography/year, capture boundary and uncertainty; no default carbon fraction or factor is supplied. For the carbon route, formed CO2 minus verified captured/exported or retained CO2 gives atmospheric release; a net-release factor already including capture must not be reduced again. Capture destinations and any negative or unexplained balance require reconciliation. Keep biogenic CO2 separate and avoid upstream supplier combustion duplication. Allocate the actual own-combustion kg pool and divide by Q once. | cp_carriers; cp_carriers_facility; net consumption; pre-combustion losses and destinations; burned mass or corresponding energy; NCV; fossil carbon; oxidation; molar masses or applicable factor | fossil CO2 kg per reference flow | ghg-product-2011 |
| calc_energy | electricity | Matching measured AC MJ = kWh ×3.6. Submeter or physically attribute all facility users including night readiness/vacancy responsibility; remove energy already inside full meal/laundry modules. Already attributed quantities receive no repeated share and only cohort quantities divide by Q once. Other voltage or own generation requires actual separate supply/fuel/releases. For battery-powered communication tablets, reconcile measured matching AC charging and unused stored-energy records with actual service energy. DC-only data need matched usable-battery opening/closing, actual charging-loss and AC-supply bridge, without assumed 100% efficiency or assigning all future unused charge to this period. Unknown bridges require review; call minutes do not imply electricity. Tablet consumed AC-equivalent MJ = B_ACeq_open_MJ + actual_AC_charging_MJ - B_ACeq_close_MJ - disjoint_external_energy_transfers_MJ. B_ACeq is a traceable upstream AC-equivalent unused-energy ledger carrying actual charge-batch/loss evidence, not relabelled DC battery MJ. Internal charging/discharging creates no new supply; closing stocks carry their associated charging losses with evidenced DC-state conversion. Negative/unexplained residual requires review. Only the resulting consumed cohort quantity follows quantity-state attribution and one/Q. Tablet charging already inside the facility meter is not added again: for one boundary/period/meter-point and the same raw unallocated quantity state, facility service AC MJ = total_meter_MJ - included_tablet_AC_charging_receipts_MJ + tablet_consumed_AC_equivalent_MJ. Other loads and tablet energy are disjoint components before quantity-state attribution/normalization. An equivalent whole-boundary stock adjustment is also applied only once, without mixing attributed quantities into raw pools. | cp_facility; actual AC kWh; all-user scope; supplier overlap; tablet B_ACeq_open/close_MJ, actual AC charging MJ, disjoint external energy transfers, batch-loss/DC-state bridge | MJ per reference flow | ghg-product-2011 |
| calc_supplier | meal; laundry; transport; all actual supplier components | Require finite positive actual R_native matching native unit AND resident-time function/need/quality, meal type/portion, dry-textile quality/laundry convention, transport mode/load/route or asset capacity and covered stages. Shared Item(s) does not equate meals, journeys, beds and resident-days. Raw/already attributed cohort path: supplier vector × A_native/R_native then /Q once; already per-reference path: vector × I_native/R_native without another /Q. Paths are exclusive. Native service modules and expanded lifetime vectors are exclusive, as are complete purchased modules and repeated internal ingredient/energy/asset/end-of-life stages. For passenger-km/vehicle-km/h transport R derive matching quantities from actual same-leg distance×real passenger load or actual vehicle legs/time, not assumed occupancy or per-resident-day coefficients; retain empty-return/wait responsibility. | cp_food; cp_laundry_residence; cp_laundry; cp_assets; cp_assets_facility; cp_facility; actual native R/function/stages | dimensionless semantic/native supplier multiplier | ghg-product-2011 |
| calc_waste | food_waste; used_diaper; retired_sheet; wastewater | Measure each actual waste net_kg = gross_kg - tare_kg on calibrated matching boundaries. Wet pad waste includes actual retained body fluid, not inferred solely from dry input and not repeated discharged sewage; evidence food-state/moisture/cooking yield. For retired_sheet, current physical retirement/loss dry kg remains only in the independent stock/fate ledger. In the service-lifecycle split route, for each compatible composition/fate r derive A_disposal_cohort, r_kg = sum_j(f_j, cohort × m_terminal_j, r, dry_kg). f_j, cohort is the same supported all-user lifetime share used for manufacture; m_terminal is evidenced terminal dry mass/composition assigned to that fate. Masses are finite nonnegative and fate splits close to each j terminal dry mass. If actual terminal data are not yet known, use a supported scenario with disclosed source/uncertainty; missing evidence requires review, not fresh-sheet mass or zero substitution. A is already attributed cohort disposal: do not apply another share or add full current physical retirement. Match actual composition/fate and finite positive dry-mass native R_r, then treatment inventory vector × (A_disposal_cohort, r_kg / R_r_kg), followed by /Q once. If already using normalized card I_r = A_disposal_cohort, r_kg/Q, use vector × I_r/R_r_kg without another /Q; paths are exclusive. Non-kg native R needs a separately evidenced dimensional bridge. Full-lifecycle/rental modules already containing end-of-life exclude this split disposal vector while the physical fate ledger remains. Preserve the calc_assets zero-usable-life loss/retirement responsibility exception by assigning the evidenced terminal quantity once without zero-life f division. Wastewater m3 = sum(flow_m3_per_s × measured_elapsed_s) or measured volume×cycles, exclusive routes with quality, not assumed water input. Other wastes match actual treatment R/unit/quality/fate; complete external treatment excludes repeated own resources/releases. | cp_waste; cp_assets; cp_assets_facility; cp_laundry_residence; cp_laundry; cp_food; net/gross/tare; moisture; same f_j, cohort; terminal dry mass/composition/fate; supported scenario/source; actual flow/time; native R_r | separate attributed lifecycle sheet-disposal dry kg and other waste kg or wastewater m3 per reference flow | who-waste-2024; ghg-product-2011 |
| calc_contact | voice | Actual connected minutes = sum(unique_connected_seconds)/60, with actual carrier legs, finite nonnegative seconds and finite positive compatible supplier R_min. Do not multiply a group call by participants; separate actual carrier legs count once within supplier scope. Scale already attributed cohort minutes by native q/R then sole/Q; already per-reference quantities receive no further /Q and call shares are not repeated. Voice minutes do not imply video/data/storage or tablet electricity; add each actual distinct service. | cp_contact; actual seconds; participant/carrier IDs; native R/scope | min per reference flow and native supplier multiplier | ghg-product-2011; un-alternative-care-2010 |

Resident-time, stock, linen, asset, native-supplier and physical-balance equations are authored foreground controls, not source-prescribed child bed-day quantities, care intensities or clinical prescriptions. EPA capacity means proper full-charge nominal capacity, not this PCR’s actual installed C without measurement or an evidenced uncertain bridge. No purchased-gas shortcut/default leakage/GWP, standard diet/staff ratio/life or universal age is adopted.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | resident_output | Whole child/youth residential social assistance stratified by actual primary function/age/needs/quality, not diagnosis/judicial labels or one institution; source scope distinct from placement authority. | un-cpc-2025; cp_resident |
| dq_time | resident_output | Separate actual resident-state seconds/school-outings/family handover/bare hold/vacancy/staff-guardian tasks; no repeated same-function time across providers. | cp_resident; un-alternative-care-2010 |
| dq_allusers | all common pools | Close all child/family-guardian/staff-visitor/other-service, night 24-hour capacity/vacancy responsibility; contact/transport is not duplicated by participant counts. | cp_resident; cp_facility; ghg-product-2011 |
| dq_physical | food/linen/assets/energy | Evidence consumed stocks/current physical fates, borrowed remaining life/all-owner history, dry/wet and gas states, native R and single normalization. | cp_food; cp_laundry_residence; cp_laundry; cp_assets; cp_assets_facility; cp_carriers; cp_carriers_facility; cp_cooling |
| dq_complete | published dataset | Add every actual omitted atomic flow, retain missing eligibility/time/history/supplier identity for review, restrict sensitive resident evidence; unknown is not zero. | cp_materials; cp_materials_facility; cp_waste; ghg-product-2011 |

## 9. Validation Rules

Require one resident_output, fixed 24 h child/youth residential social care and finite positive matching-function/state Q. Verify actual eligibility/need/quality, primary function and handover rather than classify by diagnosis/judicial/family status. Record actual seconds, partial days, school/outings/family contact/takeover/bare hold/vacancy separately; staff/guardian tasks, bed capacity and placement counts are not resident-time. Do not duplicate complete outputs for one child/function across providers or infer delivered referral care.

Close all family/guardian/child/other facility users, night 24-hour readiness and vacancy responsibility. Attribute actual contact/travel/meals once by function rather than duplicate full modules by visitor count. Evidence ingredient stocks/yields, paper/formulation conversions, physical linen circulation/dry-basis laundry, old-asset/terminal-disposal lifetime shares, native R, fuel state/calorific and refrigerant balances. Keep actual physical sheet retirement separate; split disposal uses the same manufacture f_j, cohort times evidenced terminal dry-net mass/composition/fate to obtain already attributed cohort kg, followed by native q/R and sole/Q, without full current retirement added or repeated share. Full-lifecycle/rental end-of-life is exclusive, zero-use responsibility exception retained; missing mass evidence remains for review rather than invented weight.

Add/disclose every actual omitted atomic flow, unverified identity and missing applicable datum; unknown is not zero. Environmental checks are not placement/confinement/punishment, clinical/legal or scientific approval and do not establish child development/protection outcomes. Sources: `un-cpc-2025`; `un-alternative-care-2010`; `ghg-product-2011`; `epa-fugitive-2020`; `who-waste-2024`.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Child residential-social-assistance LCA with matching function/state, actual age/eligibility/protection-development-communication needs and quality. |
| allowed_use | Studies with actual resident-time/family-guardian/education interfaces, full-facility/all-user responsibility and explicit native supplier/lifecycle evidence. |
| excluded_use | Placement/confinement/punishment or clinical/legal authorization; rankings from brands/status/placements/unmatched resident-days; assumed development/reunification success, zero family resources or burden-free donated assets. |
| required_metadata | All reference qualifiers/primary function/actual age-needs-quality/Q-states; family-guardian/school-clinical handover, all-user night/vacancy, actual stocks/lifetime-disposal shares, native R/stages/quantity state. |
| required_quality_disclosure | Function/eligibility/handover uncertainty, missing family travel/communication/history/identities, stock/scenario terminal mass/remaining life, unassigned capacity and supplier scope. |
| update_trigger | Changes in child need/age-eligibility/function/quality, responsibility/family-education arrangements, facility/supply resources, linen/assets/terminal scenarios or evidence. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF 354–356, 496–500, 506, 509–511; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole child/youth residential social assistance/all examples and functional condition/disability/medical/education/ordinary-lodging/public-correction neighbors. Statistical examples do not endorse placement/confinement or supply age/intensity factors. |
| un-alternative-care-2010 | official_guidance | UN General Assembly, A/RES/64/142, Guidelines for the Alternative Care of Children, 24 February 2010, PDF 2–4, 6–7, 11–15, 18, especially paragraphs 30, 57–71, 80–100, 123–128; https://digitallibrary.un.org/record/673583/files/A_RES_64_142-EN.pdf | Individual development/protection, family-guardian contact, food/hygiene/education/handover resource context within its own scope. Paragraph 30 excludes offence-related deprivation of liberty, not a common correction-home programme. No universal age/ratio/duration/success or placement/clinical/legal authority. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General function/lifecycle/data/physical allocation; child-time/stock/linen-terminal/native-R equations authored foreground controls, not measured child-care intensities. |
| epa-fugitive-2020 | official_guidance | US EPA, Fugitive Emissions Guidance(December 2020), PDF 11–12, 15; https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Stored/acquisition/disbursement/nominal-capacity balance context; actual-charge/external-batch controls authored, no default leakage/GWP. |
| who-waste-2024 | official_guidance | WHO,Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual waste-hazard segregation/treatment context without global fractions or hospital bed-day rates. |
