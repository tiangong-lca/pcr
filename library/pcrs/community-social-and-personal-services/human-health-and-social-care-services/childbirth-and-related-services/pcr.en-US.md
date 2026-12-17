---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.childbirth-and-related-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Childbirth and related services

## 1. Scope and Applicability

This PCR covers the whole category of childbirth and related services provided by qualified practitioners other than medical doctors, including supervision during pregnancy and childbirth and supervision of the mother after birth. It is not limited to one birth route, provider, brand, facility or institutional ownership. Pregnancy-only, childbirth-stage, maternal postnatal and explicitly combined continuity packages are separate scope strata. A birth or live-born infant need not occur within every supplied package (`un-cpc-2025`).

Identify actual professional function, qualifications, responsibility and commissioned service. Hospital versus home/community location alone does not decide the category. A midwife/nurse-midwife may be an example of a qualified non-doctor practitioner, but a midwifery task within a physician-directed hospital inpatient obstetric service does not by itself establish an independent 93191 final output. Physician-directed inpatient gynaecological/obstetric service 93112 and specialist gynaecology-obstetrics outpatient consultation 93122 are excluded. Independent general medicine, nursing, newborn care, ambulance and laboratory outputs keep their own functional classifications. The broader WHO midwifery model includes work beyond this exact CPC product category; it does not extend 93191 automatically to all pre-pregnancy, family-planning or infant services (`un-cpc-2025`; `who-midwifery-2024`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.childbirth-and-related-services |
| classification_refs | CPC 3.0 five levels: 9 Community, social and personal services → 93 Human health and social care services → 931 Human health services → 9319 Other human health services → 93191 Childbirth and related services. Semantic exact scope; accepted mapping is separately governed. |
| covered_products | Qualified non-doctor pregnancy, childbirth and maternal postnatal supervision across providers and settings; stage-specific and combined packages remain distinguishable. |
| excluded_products | Physician-directed hospital inpatient obstetrics 93112; specialist outpatient obstetrics 93122; independent doctor, nursing, newborn, transport or diagnostic final outputs outside the package. |
| representative_product | One bounded, actually delivered non-doctor childbirth-related supervision package for one woman, with specified stages/time interval and maternal/newborn scope. |
| production_route | Eligibility and role/scope record → actual pregnancy/birth/postnatal supervision and support → actual complications response/consultation/transfer if required → documented handover or package closure; supplies, support and waste as actually used. |
| market_state | Delivered professional care, not a baby, successful birth, a standard pregnancy duration or two complete mother-and-infant services. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the specified qualified non-doctor supervision and actual linked support during the declared pregnancy/childbirth/maternal-postnatal stage interval. |
| How much | 1 delivered care-package Item(s). Q is the finite positive count of unique packages for individual women in one homogeneous stage/scope/need/quality stratum. |
| How well | Document practitioner role/qualification, actual duties and limits, maternal need/risk, supervision stage, newborn components, referral readiness, complications, delivered functions and actual outcomes. No clinical equivalence from counts. |
| How long or cycle | One declared actual start-to-closure/handover interval; retain actual contact count and duration. Combined pregnancy-to-postnatal packages declare every included stage and gaps. No fixed gestational or postnatal duration is imposed. |
| reference_flow_link | care_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Childbirth and related non-doctor care package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual practitioner qualification and non-doctor role; professional/service responsibility; stages and actual time interval; maternal need/risk and complications; actual birth route/event if any and plurality; maternal/newborn supplied components and recipient linkage; intended and actual functions/outcomes; handovers and actual receiving care; home/community/institution setting; contacts and duration; provider support/travel and supplier native references; geography/year and cohort |

Declare all qualifiers. A package is not automatically one visit, delivery event, live birth or infant. Multiple births do not multiply the maternal output. Define connected tasks/contacts in advance; no duplicate package when several practitioners or stages contribute. Delivered care with pregnancy loss, transfer, complications or death stays in its actual stratum. A planned but undelivered stage is a scope shortfall, not a completed stage; record the delivered partial package and its actual endpoint rather than claiming full continuity. Cancelled/repeated/failed attempts retain their incurred resources in the responsible pool; do not count them as complete delivered care. The count property/group proves a dimension only.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| package_count | care_output | Number of items | Item(s) | Use cp_package; Q unique actual packages in one comparable scope/time/need stratum, finite Q > 0. Contacts, duration, births and infants are separate descriptors, not a universal conversion. |
| quantity_state | all inventory rows | Native dimension and attribution state | native unit | Tag raw cohort totals, already attributed totals and per-reference quantities separately. Only unallocated pools receive a share; only cohort totals are divided by matching Q once. Preserve dimensional/semantic supplier reference R > 0 and actual units. |
| stock_lifetime | all inventory rows | Consumed batch and lifetime fraction | native unit | Purchases differ from consumption; keep unused opening/closing stock and disjoint returns/transfers. Manufacturing equivalents differ from purchases/current retirement. Use evidenced same-unit lifetime drivers and all-user cumulative conservation, not assumed reuse or duration. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented pregnancy/birth/postnatal entry state, professional role and commissioned duties, package interval and recipient links; opening material/in-use assets and prior-provider scope. |
| starting_condition_role | Entry to actual non-doctor childbirth-related service; no manufacture of pregnancy or infant and no assumed complete clinical pathway. |
| product_classification_scope | Complete CPC 93191 function with stage, responsibility and actual need strata; location alone is not identity. |
| recursive_input_rule | Another non-doctor same-category contribution is a disjoint task/stage input with actual supplier native R; remove duplicated own activity and final-output counts. |
| upstream_dataset_requirement | Actual product/gas/utility and transport supply chains, responsibility-assigned room/clinical/communication/vehicle manufacture-use-maintenance-end-of-life, washing/sterilization and actual waste treatment; matched supplier stage coverage and R. |
| disclosure | Stages supplied or not delivered; maternal/newborn ledger and shared resources; professional responsibilities; actual transfer/handover/receiving data; capital/readiness, external/own production, supplier overlap and gaps. |

Core service follows the actually supplied qualified non-doctor duties through documented handover or closure. WHO midwifery guidance supports continuity, actual roles, resources and consultation/referral context; WHO facility standards support mother/newborn records, actual complication/referral and hygiene/resource context. Neither source grants professional permission, selects a birth setting or supplies universal clinical/LCI quantities (`who-midwifery-2024`; `who-maternal-2016`).

Keep maternal and newborn recipient/component ledgers linked but separate. State which immediate newborn support is actually included; it is not automatically a second complete service output. Separately delivered newborn/nursing/specialist care retains its own function and denominator. Direct recipient-specific resources stay direct; shared room, staff-support, equipment and transport burdens are assigned once or reported as one explicitly linked package. Only the same mother-only or declared linked-component package may be compared.

Record consultation/referral decisions, actual pre-handover support, transport delivered, recipient-specific arrival/handover and what receiving care was actually supplied. A referral is not evidence of a completed ambulance trip, operation or receiving episode. In a core package ending at handover, external doctor-led/other receiving care is explicitly outside that defined output, not an unmeasured zero within it. If an expanded pathway claims receiving maternal/newborn care, actual disjoint supplier/stage quantities are required; missing receiving data is an incomplete pathway requiring review. No referral-stage service is silently counted twice across providers.

Include actual own support/visits, hygiene, record/voice coordination, electricity/water/heat, reusable/clinical capital and waste. External complete service modules and their expanded own components are exclusive for the same burden. Supplied gas is an input; on-site gas production instead requires its actual production resources and does not also purchase the same kg. Add each actual unlisted material, medicine, gas mixture, diagnostic service, sterilization chemical, food, fuel, refrigeration system, communication service, waste or elementary pollutant separately before completeness. Unknown applicable data is not absence.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | whole category | Classify actual non-doctor qualified function and responsibility across settings, keeping 93112/93122 exclusions and stage strata. | un-cpc-2025 |
| b_roles | continuity and transfer | Map actual practitioner roles, resource support, consultation/referral and recipient-specific handovers; continuity does not mean all receiving care is already supplied. | who-midwifery-2024; who-maternal-2016 |
| b_lifecycle | all contributors | Use disjoint native supplier/lifecycle boundaries and actual consumption; preserve unknowns and whole-life history. | ghg-product-2011; who-waste-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_care | Actual pregnancy, birth and maternal postnatal supervision | required | Supplied stage-specific duties; material/gas rows only when actually supplied | Disjoint contribution to actual package | 1 Item(s) |
| p_support | Care support, reusable assets and premises | conditional | Actual utility, communication, hygiene, readiness and asset responsibility | Disjoint contribution to actual package | 1 Item(s) |
| p_transfer | Actual visits, transfer and receiving-care linkage | conditional | Actual supplied logistics/visits; receiving care only in an explicitly expanded pathway | Disjoint contribution to actual package | 1 Item(s) |
| p_waste | Segregated downstream waste management | conditional | Actual generated and responsibility-assigned waste/wastewater | Disjoint contribution to actual package | 1 Item(s) |

These minimal concrete examples are not a required treatment kit or a complete bill of materials. Determine actual stage/role applicability and occurrence before assigning quantities; add each actual unlisted exchange rather than merging a plural placeholder. No clinical doses, birth-outcome assumptions or industry numerical ranges are supplied.

### Process: Actual pregnancy, birth and maternal postnatal supervision (`p_care`)

#### Inputs

##### Product flows

###### Single-use nitrile examination glove (`glove`)

Actual care use; count individual gloves and use evidenced net mass per glove, not per pair.

- Selected flow: Single-use nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual care use; count individual gloves and use evidenced net mass per glove, not per pair.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Sterile cotton gauze swab (`gauze`)

Actual care use; measure dry supplied swab mass separately from packaging and contaminated wet waste.

- Selected flow: Sterile cotton gauze swab
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual care use; measure dry supplied swab mass separately from packaging and contaminated wet waste.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Single-use polypropylene syringe without needle (`syringe`)

Actual use; record syringe body separately from steel needle and formulation.

- Selected flow: Single-use polypropylene syringe without needle
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual use; record syringe body separately from steel needle and formulation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Stainless-steel hypodermic needle (`needle`)

Actual use; record this needle mass as its own product input.

- Selected flow: Stainless-steel hypodermic needle
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual use; record this needle mass as its own product input.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Single-use polypropylene umbilical-cord clamp (`cord_clamp`)

Actual supplied newborn-linked component only; record net clamp mass and recipient linkage; not one clamp per reference by assumption.

- Selected flow: Single-use polypropylene umbilical-cord clamp
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual supplied newborn-linked component only; record net clamp mass and recipient linkage; not one clamp per reference by assumption.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Cellulose absorbent maternity pad (`maternity_pad`)

Actual maternity-care supply; record the specific whole pad product and net mass; other products are separate exchanges.

- Selected flow: Cellulose absorbent maternity pad
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual maternity-care supply; record the specific whole pad product and net mass; other products are separate exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Oxytocin injection (`oxytocin`)

Only if actually supplied/administered within the documented practitioner role and care responsibility; record formulation and stock consumption, not a clinical dose default.

- Selected flow: Oxytocin injection
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Only if actually supplied/administered within the documented practitioner role and care responsibility; record formulation and stock consumption, not a clinical dose default.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Medical oxygen (`oxygen`)

Actual maternal/newborn support before handover only; record gas mass or matched volume/pressure/temperature/composition; no routine-use assumption.

- Selected flow: Medical oxygen
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual maternal/newborn support before handover only; record gas mass or matched volume/pressure/temperature/composition; no routine-use assumption.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Medical nitrous oxide (`nitrous_input`)

Only when actual analgesic supply occurs within the declared role; pure-gas product and any premixed product have distinct supplier scopes/identities; no default use or mixture.

- Selected flow: Medical nitrous oxide
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Only when actual analgesic supply occurs within the declared role; pure-gas product and any premixed product have distinct supplier scopes/identities; no default use or mixture.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-maternal-2016`

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

###### Childbirth and related non-doctor care package (`care_output`)

One actual stage/scope/need-qualified package; delivered newborn components and outcomes are explicitly recorded.

- Selected flow: Childbirth and related non-doctor care package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_package`
- Sources: `un-cpc-2025`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

###### Nitrous oxide to air (`nitrous_air`)

Only verified species release from a complete system mass balance, including actual leakage/venting and evidenced recovery/destruction; scavenging is not destruction.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Only verified species release from a complete system mass balance, including actual leakage/venting and evidenced recovery/destruction; scavenging is not destruction.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-maternal-2016`

### Process: Care support, reusable assets and premises (`p_support`)

#### Inputs

##### Product flows

###### Voice telecommunication service (`voice`)

Actual pregnancy/postnatal supervision or referral communication; record connected seconds and native supplier reference, not call count as clinical output.

- Selected flow: Voice telecommunication service
- Flow property / unit: Call duration / min
- Amount rule: Actual attributable cohort native amount / Q; Actual pregnancy/postnatal supervision or referral communication; record connected seconds and native supplier reference, not call count as clinical output.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`electricity`)

Actual verified low-voltage AC supply only; meter care/support/necessary communication and attributable readiness without supplier overlap; DC battery energy is not this supply.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Actual attributable cohort native amount / Q; Actual verified low-voltage AC supply only; meter care/support/necessary communication and attributable readiness without supplier overlap; DC battery energy is not this supply.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Potable mains water (`water`)

Actual care, hygiene or washing supply; record metered attributable volume and route.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable cohort native amount / Q; Actual care, hygiene or washing supply; record metered attributable volume and route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Purchased saturated steam (`steam`)

Actual purchased heat/sterilization route only; record delivered heat; own generation resources are an alternative boundary for the same steam.

- Selected flow: Purchased saturated steam
- Flow property / unit: Energy / MJ
- Amount rule: Actual attributable cohort native amount / Q; Actual purchased heat/sterilization route only; record delivered heat; own generation resources are an alternative boundary for the same steam.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Natural gas for care-premises heating (`natural_gas`)

Actual own heating use; consume recorded fuel with matching calorific/moisture basis, not a default energy per birth.

- Selected flow: Natural gas for care-premises heating
- Flow property / unit: Energy / MJ
- Amount rule: Actual attributable cohort native amount / Q; Actual own heating use; consume recorded fuel with matching calorific/moisture basis, not a default energy per birth.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Sodium hypochlorite disinfectant solution (`hypochlorite`)

Only when the actual formulation is used for care-premises hygiene; record concentration and consumed product separately from dilution water.

- Selected flow: Sodium hypochlorite disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Only when the actual formulation is used for care-premises hygiene; record concentration and consumed product separately from dilution water.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials_support`
- Sources: `ghg-product-2011`

###### Reusable cotton care sheet (`linen`)

Actual use; new-sheet equivalent mass follows evidenced complete lifetime uses; own washing remains separate.

- Selected flow: Reusable cotton care sheet
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual use; new-sheet equivalent mass follows evidenced complete lifetime uses; own washing remains separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Reusable manual blood-pressure monitor (`bp_monitor`)

Actual pregnancy/birth/postnatal assessment use; fractional manufacture/maintenance/end-of-life by same-unit lifetime driver.

- Selected flow: Reusable manual blood-pressure monitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable cohort native amount / Q; Actual pregnancy/birth/postnatal assessment use; fractional manufacture/maintenance/end-of-life by same-unit lifetime driver.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Reusable birth-care bed (`birth_bed`)

Actual supplied care bed only; not an assumed hospital bed or home asset purchase; preserve all-user lifetime and readiness ledger.

- Selected flow: Reusable birth-care bed
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable cohort native amount / Q; Actual supplied care bed only; not an assumed hospital bed or home asset purchase; preserve all-user lifetime and readiness ledger.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Reusable neonatal bag-and-mask resuscitator (`resuscitator`)

Actual linked newborn support/readiness when supplied; allocate device life and separate cleaning/sterilization; no complete newborn service inferred.

- Selected flow: Reusable neonatal bag-and-mask resuscitator
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable cohort native amount / Q; Actual linked newborn support/readiness when supplied; allocate device life and separate cleaning/sterilization; no complete newborn service inferred.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Smartphone (`smartphone`)

Actual practitioner or necessary participant device use; assign lifetime utilization/readiness fraction, not a new phone per contact.

- Selected flow: Smartphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable cohort native amount / Q; Actual practitioner or necessary participant device use; assign lifetime utilization/readiness fraction, not a new phone per contact.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

###### Childbirth-related care accommodation service (`building`)

Actual responsible care-room/home-visit support space only; measured area-time and supplier full-life boundary, not entire household consumption.

- Selected flow: Childbirth-related care accommodation service
- Flow property / unit: Area-time / m2 year
- Amount rule: Actual attributable cohort native amount / Q; Actual responsible care-room/home-visit support space only; measured area-time and supplier full-life boundary, not entire household consumption.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

No separate final package output; this contribution belongs once to care_output.

##### Waste flows

##### Elementary flows

###### Carbon dioxide, fossil, to air (`facility_co2`)

Actual own premises-fuel combustion only; measured carbon or applicable documented factor and native basis.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual own premises-fuel combustion only; measured carbon or applicable documented factor and native basis.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

### Process: Actual visits, transfer and receiving-care linkage (`p_transfer`)

#### Inputs

##### Product flows

###### Petrol for practitioner home-visit car (`petrol`)

Actual own visit route only; external-batch fuel consumed, not all purchases; no complete purchased-transport duplication.

- Selected flow: Petrol for practitioner home-visit car
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual own visit route only; external-batch fuel consumed, not all purchases; no complete purchased-transport duplication.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transfer`
- Sources: `ghg-product-2011`; `who-midwifery-2024`

###### Passenger car for practitioner visits (`vehicle`)

Actual own visits; fractional complete asset life with same-unit cohort/lifetime driver; purchased complete travel is alternative.

- Selected flow: Passenger car for practitioner visits
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable cohort native amount / Q; Actual own visits; fractional complete asset life with same-unit cohort/lifetime driver; purchased complete travel is alternative.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transfer`
- Sources: `ghg-product-2011`; `who-midwifery-2024`

###### Ambulance transfer service (`ambulance`)

Actual delivered transfer under the declared maternal/newborn responsibility; record recipient, pickup/handover, route, clinical support/capacity and actual native supplier reference; not one transfer per package by assumption.

- Selected flow: Ambulance transfer service
- Flow property / unit: Number of transfers / Item(s)
- Amount rule: Actual attributable cohort native amount / Q; Actual delivered transfer under the declared maternal/newborn responsibility; record recipient, pickup/handover, route, clinical support/capacity and actual native supplier reference; not one transfer per package by assumption.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transfer`
- Sources: `ghg-product-2011`; `who-midwifery-2024`

###### Physician-directed obstetric inpatient care service (`receiving_care`)

Only if actual receiving inpatient obstetric care is included in an explicitly expanded pathway; separate supplier episode/R and stages from the non-doctor core output; referral alone is not delivery evidence.

- Selected flow: Physician-directed obstetric inpatient care service
- Flow property / unit: Number of care episodes / Item(s)
- Amount rule: Actual attributable cohort native amount / Q; Only if actual receiving inpatient obstetric care is included in an explicitly expanded pathway; separate supplier episode/R and stages from the non-doctor core output; referral alone is not delivery evidence.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transfer`
- Sources: `ghg-product-2011`; `who-midwifery-2024`

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

No separate final package output; this contribution belongs once to care_output.

##### Waste flows

##### Elementary flows

###### Carbon dioxide, fossil, to air (`visit_co2`)

Actual own visit-car combustion only; matching fuel/carbon or factor evidence; exclude purchased complete transport emissions already contained.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual own visit-car combustion only; matching fuel/carbon or factor evidence; exclude purchased complete transport emissions already contained.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transfer`
- Sources: `ghg-product-2011`; `who-midwifery-2024`

### Process: Segregated downstream waste management (`p_waste`)

#### Inputs

##### Product flows

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

No separate final package output; this contribution belongs once to care_output.

##### Waste flows

###### Blood-contaminated cotton gauze waste (`infectious_gauze`)

Actual segregated contaminated material, net weight and treatment route; no general clinical-waste percentage.

- Selected flow: Blood-contaminated cotton gauze waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual segregated contaminated material, net weight and treatment route; no general clinical-waste percentage.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Used stainless-steel hypodermic needle waste (`sharps`)

Actual segregated sharps mass with container tare separately recorded.

- Selected flow: Used stainless-steel hypodermic needle waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual segregated sharps mass with container tare separately recorded.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Human placenta pathological waste (`placenta`)

Only when actually held/handled as waste under the declared care route; a culturally retained/returned placenta is not automatically provider waste.

- Selected flow: Human placenta pathological waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Only when actually held/handled as waste under the declared care route; a culturally retained/returned placenta is not automatically provider waste.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Unused oxytocin pharmaceutical waste (`oxytocin_waste`)

Actual discarded formulation only; product, dilution and container boundaries disjoint; manufacture already in consumed input is not repeated.

- Selected flow: Unused oxytocin pharmaceutical waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable cohort native amount / Q; Actual discarded formulation only; product, dilution and container boundaries disjoint; manufacture already in consumed input is not repeated.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Childbirth-care wastewater to treatment (`wastewater`)

Actual wastewater crossing to treatment with volume/quality and route; individual treated-discharge pollutants require separate elementary exchanges.

- Selected flow: Childbirth-care wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable cohort native amount / Q; Actual wastewater crossing to treatment with volume/quality and route; individual treated-discharge pollutants require separate elementary exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

##### Elementary flows

## 7. Allocation and Co-product Handling

Direct recipient-specific material/gas/visit quantities remain direct. Subdivide support meters and tasks first. Only an unallocated common native pool B receives a physical-driver share w_j/W: weights are finite nonnegative, W = sum(w_j) finite positive, and all users/periods, including outside services, standby, failed attempts and losses, reconcile to B. Use demonstrated load/time, measured washing mass/cycle, care-space area-time, actual equipment utilization or disjoint route measures; do not default to equal births, infant count or revenue. An already attributed total is not allocated again. Economic allocation is a disclosed sensitivity only when no defensible physical relation can be established (`ghg-product-2011`).

Mother and newborn are service recipients, not automatically two co-products. Keep actual direct ledgers and shared pools disjoint; multiple births and a receiving-provider episode never create duplicate full-package outputs. Stage-specific packages and different durations/needs/outcomes remain separate; any composition model reports its weights and component inventories rather than asserting comparable clinical function. Asset/reusable manufacture, maintenance and end-of-life follow actual or evidenced lifetime service and all-user cumulative histories, including readiness and early retirement.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_state | all quantities | Preserve raw/attributed/per-reference states; allocate only raw common pools and normalize cohort totals once. | ghg-product-2011 |
| a_recipients | mother/newborn and cross-provider contributions | Actual duties and supplied components determine recipient and stage attribution; no duplicate full mother/newborn/receiving outputs. | who-midwifery-2024; who-maternal-2016; ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_package | p_care | actual scope and recipient package | role and care-stage ledger | pseudonymous woman/package and newborn IDs; practitioner qualification/role; commissioned duties; stages/start/end/contacts/duration; actual needs/complications; delivered functions/outcomes including loss/death/transfer; linked newborn components; handovers and partial/not-delivered stages | Join actual care records across practitioners/stages; deduplicate packages and define partial delivery accurately; retain recipient links without exposing personal data | Item(s) | each package/contact/handover | full actual supplied stage interval | all declared qualified roles/settings | per reference flow | role/scope proof; stage closure; recipient joins; not inferred full delivery |
| cp_materials | p_care | glove; gauze; syringe; needle; cord_clamp; maternity_pad; oxytocin; oxygen; nitrous_input; nitrous_air | stock, issue and gas records | package/recipient; product/lot/formulation/concentration; n/net unit kg or gross/tare; volume and matched density; unused external stock open/close, receipts/disjoint unused returns/transfers; actual supplied/administered/discarded product; gas temperature/absolute pressure/phase/moisture/composition/density; complete cylinder/pipeline gas opening/closing, returns, recovery/export, verified destruction/retention and actual beneficiary share; raw/attributed/per-reference state | Reconcile batches/actual care and recipient records; derive native product quantities and complete gas balances; source a matching premix dataset separately; no dose or leakage default. Use only applicable fields for p_care. Link shared records by source ID and count each quantity once across processes. | native unit | each issue/use and complete stock/system period | same actual packages and matched supply period | actual product/gas system and all recipients | per reference flow | consumption not purchases; condition/density bridge; disjoint recovery; negative/unexplained residual review |
| cp_materials_support | p_support | hypochlorite | stock, issue and gas records | package/recipient; product/lot/formulation/concentration; n/net unit kg or gross/tare; volume and matched density; unused external stock open/close, receipts/disjoint unused returns/transfers; actual supplied/administered/discarded product; gas temperature/absolute pressure/phase/moisture/composition/density; complete cylinder/pipeline gas opening/closing, returns, recovery/export, verified destruction/retention and actual beneficiary share; raw/attributed/per-reference state | Reconcile batches/actual care and recipient records; derive native product quantities and complete gas balances; source a matching premix dataset separately; no dose or leakage default. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. | native unit | each issue/use and complete stock/system period | same actual packages and matched supply period | actual product/gas system and all recipients | per reference flow | consumption not purchases; condition/density bridge; disjoint recovery; negative/unexplained residual review |
| cp_support | p_support | utilities, voice, reusable and capital rows | meter/supplier/asset history | quantity state; meter kWh/heat/fuel, AC measurement point; DC charging bridge if relevant; gas NCV/carbon/oxidation or applicable factor/capture; voice connected seconds; sheet ID/dry kg/cohort and lifetime cycles; each asset ID/manufacture-maintenance-end-of-life scope, cohort/lifetime same-unit utilization/readiness and all-user cumulative/remaining shares; physical purchases/in-use opening stock/current retirement separate; area m2/start-end seconds/supplier-year convention/whole-life area-time; actual supplier R, native unit/function/capacity/stages; fuel grade and period, meter location, stock changes, burner or engine input, pre-combustion losses by species and destination, supporting readings and conversions | Submeter/subdivide support; preserve raw vs attributed amounts, native references and complete asset history; complete supplier module and split stages are alternatives, not added twice | native unit | meter/stock period and each lifetime event | actual care interval, readiness and declared lifecycle tails | all actual support and outside beneficiaries | per reference flow | positive finite R/lifetime; same-unit drivers; full-life conservation; supplier overlaps |
| cp_transfer | p_transfer | actual logistics and receiving stage | trip and handover/receiving records | package and mother/newborn IDs; requested vs delivered referral/transport; pickup/arrival/handover timestamps; actual route km/passengers/load and clinical support/capacity; actual receiving supplier duties/stages/episode/native R; own fuel unused opening/receipts/closing/disjoint unused returns/transfers, density and fossil carbon/NCV or applicable factor; vehicle ID/same-unit lifetime driver/history; quantity state; fuel grade and period, meter location, stock changes, burner or engine input, pre-combustion losses by species and destination, supporting readings and conversions | Join actual trip, handover and receiving evidence; count only delivered native transport/receiving units; missing receiving data inside an expanded package is incomplete; purchased complete travel excludes own fuel/vehicle for that leg | kg; km; Item(s) | each actual visit/transfer/handover | same care package plus explicit receiving extension | recipient-specific provider/receiving responsibility | per reference flow | not inferred from referral; disjoint stages/legs; native function and R match; no zero for unknown |
| cp_waste | p_waste | each actual segregated waste | weighing and treatment receipt | package/recipient or zone; material/hazard; gross/tare/net kg or m3; actual holder/destination/date; placenta returned/retained vs waste; formulation/container distinction; actual treatment R/native boundary and supplier overlap; wastewater quality; quantity state | Weigh separate streams and reconcile actual disposal/transfer evidence; do not infer all placenta or material mass becomes provider waste; treatment counted once | kg; m3 | each collection/discharge | same actual service including assigned waste tail | all actual responsibility-owned routes | per reference flow | route/hazard proof; no global ratios; material and treatment scope disjoint |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_state | all inventory rows | Keep each quantity in its own native dimension. For unallocated cohort pool B, A_j = B × w_j / W with finite nonnegative weights and finite positive W = sum(w_j); all shares sum to B. Direct/already attributed cohort quantity A is not allocated again. For cohort totals only, I = A / Q with finite Q > 0. Already per-reference I is not divided by Q again. Literal care_output remains 1 Item(s). | B; w_j; W; A; Q; cp_package | one attributed native amount per reference flow | ghg-product-2011 |
| calc_formulation | glove; gauze; syringe; needle; cord_clamp; maternity_pad; oxytocin; hypochlorite | For a liquid, m_form_kg = V_L × rho_kg_per_L, or V_L = n × v_container_L. For a dry counted product, m_form_kg = n × m_unit_kg; alternatively weigh gross minus tare. Use actual formulation/lot density, fill volume or unit mass with explicit unit conversion and supplier evidence; n and V_L are finite nonnegative and density/unit mass are finite positive. If converting active ingredient, m_active_kg = c × m_form_kg with documented mass fraction 0 <= c <= 1; the inverse m_form_kg = m_active_kg / c requires c > 0 and the same formulation. Volume concentration requires its stated dimensional bridge, not an assumed mass fraction. Exclude container/packaging mass. At the same provider stock boundary, m_consumed = stock_open + receipts_including_transfers_in - stock_close - returns_and_transfers_out; external receipt/dispatch categories are disjoint. It includes administered and discarded formulation: reconcile these components and do not add waste again. Reconstruct from administered plus discarded records only as an alternative complete route, not an added input. All stock/transfer terms use the same formulation kg. Divide the resulting attributable kg by Q once. | cp_materials; cp_materials_support; n; V_L; rho_kg_per_L; v_container_L; m_unit_kg; c | formulation/product kg per reference flow | ghg-product-2011 |
| calc_energy | electricity | E_MJ = E_kWh × 3.6 for the verified electricity identity. E_kWh is a finite nonnegative metered native quantity; retain meter period and supply scope. Allocate energy in MJ using one complete physical-driver pool, then divide by Q once. This is a unit conversion, not a supply emission factor. | cp_support; E_kWh | MJ per reference flow | ghg-product-2011 |
| calc_gas_volume | oxygen; nitrous_input | m_species_kg = V_m3 × rho_kg_per_m3(T_K, P_abs, composition), with gas density established for the same actual or declared reference temperature, absolute pressure, phase, moisture and composition. If density is for a mixture, multiply mixture mass by its evidenced species mass fraction. Record volume-unit conversion, density source and meter reference conditions; T_K, P_abs and density are finite positive, volume and fractions finite nonnegative, and fractions reconcile to the whole mixture. Do not apply a standard-volume density to uncorrected actual volume or liquid-formulation density to a gas volume. Assign and divide kg by Q once. | cp_materials; volume; temperature; absolute pressure; composition; density | species kg per reference flow | ghg-product-2011 |
| calc_linen | linen | For each identified sheet, f_linen = n_cohort_uses / n_lifetime_uses; attributable new-sheet equivalent mass a_linen_kg = dry_sheet_mass_kg × f_linen. Use the same use/cycle definition in both counts, evidenced lifetime and a cumulative asset ledger. n_lifetime_uses and dry_sheet_mass_kg are finite positive; cohort uses are finite nonnegative. Sum across sheets, apply supplier scaling in the same kg dimension, then divide by Q once. Manufacture and any supplier-contained repair/end-of-life follow this fraction; own washing stays separate. Early retirement, replacement and unused/wasted stock require reconciled lifetime/stock allocation, not an invented reuse count or zero denominator. | cp_support; sheet ID; dry_sheet_mass_kg; n_cohort_uses; n_lifetime_uses | kg of new-sheet equivalent per reference flow | ghg-product-2011 |
| calc_assets | bp_monitor; birth_bed; resuscitator; smartphone; vehicle | For each physical asset a, f_a = u_a_cohort / u_a_lifetime; a_asset_items = f_a × 1 Item(s). Both u terms use the same documented physical driver and unit, such as validated occupied/use plus attributable readiness hours for a care bed, monitor, resuscitator or digital asset, or a single documented lifetime time/distance driver for a vehicle. u_a_lifetime is finite positive and u_a_cohort finite nonnegative. For each asset, scale its matched supplier inventory vector by a_asset_items / R_items. Pool item quantities only for assets with identical supplier inventory, reference and covered stages. Sum the scaled inventory vectors, then divide the cohort total by Q once. Manufacture, maintenance and end-of-life already in that supplier inventory are not added again. Preserve asset identity, in-service/retirement dates, actual uses, beneficiary shares, lifetime basis and remaining allocation ledger. | cp_support; cp_transfer; asset ID; u_a_cohort; u_a_lifetime; supplier R | fractional asset Item(s) per reference flow | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year) for disjoint declared clinical/support zones and periods including attributable readiness. Area and elapsed duration are finite nonnegative; seconds_per_supplier_year is a finite positive supplier-declared time convention. Supplier reference R_m2year must be finite positive in the same area-time dimension and cover declared building manufacture, maintenance and end-of-life amortized over an evidenced whole-life service denominator. Scaling = A_service_m2year / R_m2year; then normalize the service quantity by Q once. Do not charge the full building manufacture in every year. A supplier referenced to one building, one year or another dimension requires a separately evidenced area/lifetime bridge before use. Record and remove supplier-contained utilities already metered elsewhere. | cp_support; zone area; timestamps; seconds_per_supplier_year; R_m2year; whole-life area-time denominator | m2 year per reference flow; dimensionless supplier scaling | ghg-product-2011 |
| calc_combustion | facility_co2; visit_co2 | For premises heating and vehicles used for provider visits, reconcile each fuel and period separately before allocation. On a common mass basis, consumed_kg = burned_kg + noncombustion_loss_kg. Keep the full net consumption in fuel supply burdens. Use measured burner or engine input without a second deduction, or derive burned_kg by subtracting verified disjoint pre-combustion losses from net consumption. Reconcile transfers and reusable returns in stock first. Track leaks, spills and venting once by actual species and destination, separating recovery, treatment and release. Require finite nonnegative terms. Flag missing evidence or imbalance for review without assuming zero losses or inferring combustion from an unexplained residual. For both carbon and factor routes set m_fuel_kg = burned_kg and use only the corresponding burned energy for E_fuel_MJ. Use one evidenced route per fuel. Carbon route: for a fuel measured as energy, m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg on the matching net-calorific and moisture basis; for measured burned mass use it directly. m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C). Alternatively use a verified applicable EF_kgCO2_per_MJ × E_fuel_MJ or EF_kgCO2_per_kg × m_fuel_kg with matching native basis. Do not add alternative routes. Fuel amounts/factors are finite nonnegative; NCV and molar masses finite positive; fossil-carbon and oxidation fractions lie between zero and one. Retain composition/factor provenance, technology, geography/year, capture boundary and uncertainty; no default carbon fraction or factor is supplied. For the carbon route, formed CO2 minus verified captured/exported or retained CO2 gives atmospheric release; a net-release factor already including capture must not be reduced again. Capture destinations and any negative or unexplained balance require reconciliation. Keep biogenic CO2 separate and avoid upstream supplier combustion duplication. Allocate the actual own-combustion kg pool and divide by Q once. | cp_support; cp_transfer; net consumption; pre-combustion losses and destinations; burned mass or corresponding energy; NCV; fossil carbon; oxidation; molar masses or applicable factor | fossil CO2 kg per reference flow | ghg-product-2011 |
| calc_supplier | all supplier inputs and treatment | Read actual finite positive R_native and matching unit, function/quality/capacity and covered stages. Raw/attributed cohort path: multiply supplier vector by A_native/R_native, then divide by Q once. Already per-reference path: multiply by I_native/R_native without another Q. These paths are alternatives. Full lifecycle modules and split manufacture/maintenance/end-of-life are alternatives for the same burden; native service vectors and expanded lifetime-asset vectors are also exclusive. Never assume R=1 or expand a complete service into the same components twice. | cp_materials; cp_materials_support; cp_support; cp_transfer; cp_waste; actual native R | dimensionless matched supplier multiplier | ghg-product-2011 |
| calc_voice | voice | Actual connected minutes = connected_seconds / 60; finite nonnegative seconds. Apply actual supplier minute reference R and attribution state; do not convert call count to complete care packages or infer network/device energy. | cp_support; connected_seconds; R | min per reference flow | ghg-product-2011 |
| calc_gas | nitrous_input; nitrous_air | Externally supplied unused-batch consumption = unused external opening kg + external receipts kg - unused external closing kg - disjoint unused returns/transfers kg. Internal recovery is not new purchase. For atmospheric N2O, E_kg = complete cylinder/pipeline opening species mass + external species inflows - complete closing species mass - disjoint returns/recovered exports - verified destruction/transformation + opening other retained mass - closing other retained mass; each physical route is counted once and recovered on-site stock remains in closing mass. Scavenged gas vented to air remains release. Reconcile same system/period/all beneficiaries and corroborate release; missing, negative or unexplained residual is review, never zero or assumed leakage. Product supply, mixture identity and atmospheric substance remain distinct. Apply quantity-state normalization once. Separate closing inventory from other retained mass. If other retained material crosses the period boundary, add its opening mass and subtract its closing mass. Include each physical stock in only one account and distinguish actual transformation from unchanged retained mass. | cp_materials; full gas/batch mass records | separate consumed product kg and released N2O kg per reference flow | ghg-product-2011 |
| calc_transfer | petrol; vehicle; ambulance; receiving_care | Own fuel consumed kg = unused batch opening + external receipts - unused closing - disjoint unused returns/transfers, with finite quantities and evidenced volume-to-kg density if needed. Attribute actual own visit routes across all beneficiaries and use the vehicle lifetime fraction once. For complete purchased ambulance service, count actual delivered transfers in the supplier-defined function/capacity and unit; scale by actual R and do not also add its fuel/vehicle/clinical support. For included receiving care, use actual supplied episode/stage quantity and matching R, not referral count; missing actual delivery is incomplete. All disjoint cohort totals normalize by Q once; already normalized inputs follow their existing state. Use net fuel consumption for supply only. Reconcile actual combustion separately under calc_combustion. | cp_transfer; actual route/fuel/transfer/receiving evidence; R | native attributable transport/receiving quantities per reference flow | ghg-product-2011; who-midwifery-2024 |

The operational equations are authored foreground protocols, not WHO clinical doses, lifetimes or LCI factors. All applicable densities, native references R, time conventions, lifetime/driver totals and Q are finite positive; physical quantities and shares are finite nonnegative. Reusable/asset manufacturing equivalents are not physical purchases, opening in-use stock or current retirement. Maintain separate physical and allocation histories for all users/periods. Cumulative assigned lifetime shares cannot exceed 1; complete actual life closes all beneficiaries/readiness/loss/early-retirement shares to 1. Predicted life is a disclosed scenario with remaining shares and uncertainty; reconcile actual replacement/early retirement with prior and remaining allocations instead of repeating the full manufacture. Missing lifetime/stock or an unexplained residual requires review, not a default zero or forced full share.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | whole product category | Actual qualified non-doctor role and supplied stages, not institution or job title alone; respect 93112/93122 boundaries. | un-cpc-2025; cp_package |
| dq_recipients | maternal/newborn package | Unique woman/package, actual newborn components and need/outcome/time strata; no automatic second complete service or delivered planned stage. | cp_package; who-maternal-2016 |
| dq_handover | referral/transport/receiving care | Actual delivered contributions and recipient-specific handover; missing receiving data in an expanded path remains incomplete, not zero. | cp_transfer; who-midwifery-2024 |
| dq_native | all inventory rows | Occurrence or evidenced absence; native quantities, attribution state, finite positive applicable R/denominators and disjoint scopes; add all actual unlisted exchanges. | cp_materials; cp_materials_support; cp_support; cp_transfer; cp_waste; ghg-product-2011 |
| dq_life | stock, capital and public dataset | Unused inventory retained, gas balance and complete lifetime history conserved; disclose geography/year, proxies, missing identities and uncertainty; pseudonymous records only. | cp_materials; cp_materials_support; cp_support; ghg-product-2011 |

## 9. Validation Rules

Require one unique care_output and matching stage/recipient scope, all qualifiers and finite positive Q. Check complete delivery versus planned/partial/failed stages and keep actual adverse outcomes/resources. Require actual qualified role/function rather than deciding by location. Check maternal/newborn direct/shared ledgers, recipient-specific referral and actual receiving scope; unresolved included receiving care is incomplete.

Verify one atomic exchange per card, actual external-batch consumption, matched formulation/gas conditions, correct raw/attributed/per-reference state, unallocated-only physical shares and one-time normalization. Native supplier R/function/unit/stages must match; complete service/lifetime modules and expanded components cannot duplicate. Check whole-life history, voice/energy, actual visits, complete gas balance and actual waste routes. All unverified identities and missing applicable data remain explicit. A mechanical pass is not clinical permission, safe-setting advice, scientific review or methodology approval. Sources: `un-cpc-2025`; `ghg-product-2011`; `who-midwifery-2024`; `who-maternal-2016`; `who-waste-2024`.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | LCA of actually supplied qualified non-doctor childbirth-related care within matched package stages, needs, duration, quality and recipient boundaries. |
| allowed_use | Native quantities with compatible role, stage, actual delivery and supplier references; separately labelled expanded receiving-care pathways. |
| excluded_use | Clinical dose/safety advice, professional authorization, setting or birth-route ranking from unadjusted averages; assumed two complete services, avoided referral or zero receiving care. |
| required_metadata | Qualifiers, Q, actual contacts/stages/outcomes, mother/newborn component ledger, role/handover and actual receiving evidence, native supplier R, consumption/capital histories, geography/year. |
| required_quality_disclosure | Unverified identities, omitted or missing actual stages, proxy quantities, expanded-path incompleteness, allocation/lifetime uncertainty and professional-role limits. |
| update_trigger | Role/stage/need or recipient package change; actual care/transfer supplier boundary, asset life, stock/gas/waste route or verified-source change. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF 506–508, especially 508; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Exact non-doctor professional function, stages and neighboring exclusions; not clinical quantities. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, printed 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General function/lifecycle/data/allocation principles; specific dimensional, stock/lifetime and handover operational protocols are authored, not empirical childbirth defaults. |
| who-midwifery-2024 | official_guidance | WHO, Transitioning to midwifery models of care: global position paper (2024), ISBN 9789240098268, printedx, 7–10, 13, 25–26 (PDF 12, 25–28, 31, 43–44); https://www.who.int/publications/i/item/9789240098268 | Role, actual care continuum/settings, resources, consultation and referral context. Broader midwifery practice does not define CPC scope or grant local clinical permission; no outcome effect/intensity values adopted. |
| who-maternal-2016 | official_guidance | WHO, Standards for improving quality of maternal and newborn care in health facilities (2016), ISBN 9789241511216, standards 1–3/8, printed 2–4, 8, 19–21, 58–61; https://www.who.int/publications/i/item/9789241511216 | Facility mother/newborn records, care/referral and resource context; not proof that every community/prenatal package uses these products or quantities. |
| who-waste-2024 | official_guidance | WHO,Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Segregated hazards and actual treatment context; global waste proportions/bed-day rates not used. |
