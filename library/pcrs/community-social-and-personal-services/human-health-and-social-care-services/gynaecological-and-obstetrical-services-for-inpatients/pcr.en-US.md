---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.gynaecological-and-obstetrical-services-for-inpatients
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Gynaecological and obstetrical services for inpatients

## 1. Scope and Applicability

This PCR covers the complete category of hospital gynaecological and obstetrical services delivered under medical-doctor direction to admitted patients, across institutions, brands and clinical pathways. It includes inpatient diagnostic and conservative gynaecological care, gynaecological operations, antepartum complications, labour and vaginal or caesarean delivery, and inpatient postnatal care when actually supplied. Admission does not require childbirth, a live birth or surgery. No particular procedure, hospital, clinical dose or technology is a category default. Sources: `un-cpc-2025`; obstetric resource context: `who-maternal-2016`.

Classify the actual service output. Operating-theatre use alone does not move a gynaecological/obstetrical episode into generic surgical service 93111; standalone non-gynaecological/non-obstetrical surgical output is outside this category. Other inpatient output 93119 and separately delivered neonatal hospitalization are distinct outputs; their attributable contributions to maternal care may be inputs but must not be counted again as complete additional outputs. Outpatient specialist consultation is 93122. Childbirth and related care by qualified practitioners other than doctors is 93191; a hospital team including midwives under the declared medical-doctor-directed inpatient arrangement is not excluded merely because a midwife performs a task. Apply these PCR boundary interpretations using actual responsibility and admission records; uncertain classification requires review (`un-cpc-2025`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.gynaecological-and-obstetrical-services-for-inpatients |
| classification_refs | CPC 3.0: 9 Community, social and personal services → 93 Human health and social care services → 931 Human health services → 9311 Inpatient services → 93112 Gynaecological and obstetrical services for inpatients. Exact semantic scope; accepted mapping is separate governance. |
| covered_products | The whole physician-directed inpatient gynaecological/obstetrical category; medical, surgical, antenatal, delivery and postnatal strata remain distinguishable. |
| excluded_products | Outpatient 93122; independent non-doctor childbirth 93191; non-gynaecological surgery 93111; independent other inpatient or neonatal output 93119; standalone ambulance, laboratory or imaging outputs. |
| representative_product | One closed maternal or gynaecological inpatient episode in a declared case-mix stratum, including actual outcomes and linked-component scope. |
| production_route | Admission and assessment → actual diagnosis/treatment and conditional procedure/delivery → ward/recovery/postnatal care → discharge, transfer or death; supporting utilities, sterile supply, nutrition and wastes. |
| market_state | Delivered inpatient service, not a physical infant, operation device, successful birth or avoided illness. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the declared inpatient gynaecological/obstetrical care episode with actual associated support and outcomes. |
| How much | 1 episode service item. Q is the number of unique closed inpatient episodes in one declared comparable stratum, Q > 0. |
| How well | Declare diagnosis/case mix, admission urgency, physician-directed responsibility, treatment route, severity, complications, outcome and maternal/newborn component scope; no clinical equivalence inferred from counts. |
| How long or cycle | One actual admission-to-discharge/transfer/death spell with timestamped start and end; all actual length of stay belongs to that episode. Cross-period work in progress is reconciled. |
| reference_flow_link | episode_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Gynaecological and obstetrical inpatient episode service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | admission and closure timestamps; facility and geography; case-mix/diagnosis; medical-doctor direction; gyn/obstetric route and urgency; procedure and anaesthetic route; actual length of stay and ICU use; childbirth event and plurality; maternal/newborn linked-component boundary; complications/outcomes including death; transfers/readmissions; observation window and WIP; supplier and capital scope |

Declare all qualifiers in the foreground package. Count property/unit support establishes a counting dimension only. It does not identify the service flow or convert a bed-day, procedure, childbirth event or newborn into an episode.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| episode_count | episode_output | Number of items | Item(s) | Use cp_episode. One unique closed spell is one item regardless of births, procedures, survival or duration. Q > 0; clinical failure still consumes resources. |
| native_dimensions | all inventory rows | Native exchange dimension | native unit | Collect full-episode attributable quantities, then divide by Q once. Preserve kg, L, m3, MJ, area-time and item dimensions; record supplier reference quantity R > 0 in its native dimension. Bed-days, theatre minutes and delivery events are allocation drivers or supplementary intensities only; no universal conversion. |
| drug_and_gas | saline; oxytocin; magnesium; ceftriaxone; propofol; bupivacaine; cyclophosphamide; oxygen; nitrous_input; sevo_input; co2_input; nitrous_air; sevo_air; co2_air; r134a_input; r134a_air | Formulation mass and species mass | kg | Distinguish active ingredient from formulation mass; record concentration/density and packaging separately. Gas volume-to-mass requires explicit composition, temperature and pressure. Capture recovery, destruction and release once per substance. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Patient admitted to a defined hospital service with documented baseline condition, prior treatment and episode identifier; opening stocks, capital and WIP ledger declared. |
| starting_condition_role | Inpatient service entry; not creation of pregnancy, infant or prior health burden. |
| product_classification_scope | Complete CPC 93112 function, stratified rather than reduced to a procedure or institution. |
| recursive_input_rule | Transferred/subcontracted same-category care is one disjoint native service input with supplier scope and R > 0; never add a complete supplier episode plus its duplicated own activity. |
| upstream_dataset_requirement | Cradle-to-delivery procurement for each actual medicine, gas, disposable, food, utility and equipment; include responsibility-assigned buildings/capital manufacture, maintenance and end-of-life, reusable processing and downstream waste treatment without overlap. |
| disclosure | Report supplier boundaries, included mother/newborn components, exclusions, transfers, capital lifetimes, ancillary responsibilities, WIP and data gaps. Missing data is not zero. |

Include admission/diagnostics, medication and blood supply, actual labour/procedure/anaesthesia, ward/recovery, infection control, sterilization, laundry, nutrition, medical records/ICT, facilities, capital and waste handling. Purchased complete services and own utilities/consumables are alternative boundaries for the same activity. Include provider-controlled transfers and required service logistics; independent patient travel, outpatient follow-up and unrelated household activity are outside the core episode unless explicitly expanded and separately reported. Source context: `ghg-product-2011`; `who-maternal-2016`; `who-waste-2024`.

For childbirth, use linked mother/newborn identifiers. The output denominator counts the woman's episode once, even for multiple births. Disclose whether immediate routine newborn support is included as a linked component; retain its disaggregated ledger. A separately admitted newborn/ICU episode is a separate service output and keeps its direct burden. Do not allocate shared ward or theatre resources wholly to both. Compare only the same mother-only or explicitly linked package boundary. Gynaecological episodes do not acquire a newborn component by default.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_category | whole inpatient category | Retain the full physician-directed gynaecological and obstetrical inpatient function; distinguish outpatient, other inpatient, non-gynaecological surgery and non-doctor childbirth services. | un-cpc-2025 |
| b_lifecycle | all processes | Include actual clinical and support supply chains, disjoint capital/reuse and actual downstream treatment; a missing supplier component is a gap. | ghg-product-2011; who-maternal-2016; who-waste-2024 |
| b_mother_newborn | maternal episodes and linked newborn components | Distinguish patient records and case denominators; keep actual shared-resource allocation disjoint and separately admitted newborn care separate. | un-cpc-2025; who-maternal-2016; ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_care | Admission, diagnosis and inpatient care | required | All episodes; each exchange is conditional on actual use | Foreground delivery and attributable support | 1 Item(s) |
| p_intervention | Gynaecological or obstetric intervention | conditional | Actual labour analgesia, operation, delivery or other intervention | Foreground delivery and attributable support | 1 Item(s) |
| p_support | Shared clinical support and facilities | required | Actual support responsibilities of the service | Foreground delivery and attributable support | 1 Item(s) |
| p_waste | Segregated downstream waste handling | required | Actual generated waste and wastewater; document absence by stream | Foreground delivery and attributable support | 1 Item(s) |

The cards are concrete candidate exchanges, not a complete bill of materials and not mandatory clinical treatment. For every actual unlisted medicine, anaesthetic species, reagent, device, material, food ingredient, fuel, refrigerant, packaging component, waste stream, outsourced service and emission, add a separate atomic card and protocol before claiming completeness. Diagnostic tests, oncology therapy, intensive care, blood-bank processing and transport require their own complete native supplier boundary or disaggregated exchanges. No plural placeholder flow or unsupported zero is acceptable. No industry numerical ranges are supplied.

### Process: Admission, diagnosis and inpatient care (`p_care`)

#### Inputs

##### Product flows

###### Medical oxygen (`oxygen`)

When administered; reconcile cylinder mass or metered volume with stated pressure, temperature, purity and conversion; include ward and theatre supply once.

- Selected flow: Medical oxygen
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When administered; reconcile cylinder mass or metered volume with stated pressure, temperature, purity and conversion; include ward and theatre supply once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Sodium chloride intravenous solution, 0.9% (`saline`)

When administered; count actual bags and formulation mass, including attributable unused solution.

- Selected flow: Sodium chloride intravenous solution, 0.9%
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When administered; count actual bags and formulation mass, including attributable unused solution.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Oxytocin injection (`oxytocin`)

When used in obstetric care; record formulation, concentration and administered and wasted product separately from active ingredient.

- Selected flow: Oxytocin injection
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When used in obstetric care; record formulation, concentration and administered and wasted product separately from active ingredient.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Magnesium sulfate injection (`magnesium`)

When used; record concentration, formulation mass and leftovers; not a prescribed dose.

- Selected flow: Magnesium sulfate injection
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When used; record concentration, formulation mass and leftovers; not a prescribed dose.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Ceftriaxone injection powder (`ceftriaxone`)

When used; record product mass, diluent separately, supplier boundary and discarded stock.

- Selected flow: Ceftriaxone injection powder
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When used; record product mass, diluent separately, supplier boundary and discarded stock.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Propofol injectable emulsion (`propofol`)

When intravenous anaesthesia occurs; record formulation and actual administered plus attributable wasted mass.

- Selected flow: Propofol injectable emulsion
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When intravenous anaesthesia occurs; record formulation and actual administered plus attributable wasted mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Bupivacaine hydrochloride injection (`bupivacaine`)

When regional analgesia or anaesthesia occurs; record formulation and actual use.

- Selected flow: Bupivacaine hydrochloride injection
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When regional analgesia or anaesthesia occurs; record formulation and actual use.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Packed human red blood cells for transfusion (`blood`)

When transfusion occurs; record supplied transfusion volume, cold-chain and blood-bank dataset boundary, returns and disposal.

- Selected flow: Packed human red blood cells for transfusion
- Flow property / unit: Volume / L
- Amount rule: Allocated native quantity for the full cohort / Q; When transfusion occurs; record supplied transfusion volume, cold-chain and blood-bank dataset boundary, returns and disposal.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Single-use nitrile examination glove (`glove`)

When used; convert actual count using traceable measured or supplier mass per glove, not per pair.

- Selected flow: Single-use nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When used; convert actual count using traceable measured or supplier mass per glove, not per pair.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Sterile cotton gauze swab (`gauze`)

When used; record dry supplied mass excluding separately recorded packaging.

- Selected flow: Sterile cotton gauze swab
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When used; record dry supplied mass excluding separately recorded packaging.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Single-use polypropylene syringe without needle (`syringe`)

When used; record syringe body mass; record the steel needle in its own exchange.

- Selected flow: Single-use polypropylene syringe without needle
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When used; record syringe body mass; record the steel needle in its own exchange.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Stainless-steel hypodermic needle (`needle`)

When used; record supplied needle mass; do not duplicate syringe mass.

- Selected flow: Stainless-steel hypodermic needle
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When used; record supplied needle mass; do not duplicate syringe mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Single-use silicone urinary catheter (`catheter`)

When catheterization occurs; record product mass; bags and packaging are separate actual exchanges.

- Selected flow: Single-use silicone urinary catheter
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When catheterization occurs; record product mass; bags and packaging are separate actual exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Cyclophosphamide injection powder (`cyclophosphamide`)

When an inpatient gynaecological oncology episode actually uses it; this is not a clinical prescription.

- Selected flow: Cyclophosphamide injection powder
- Flow property / unit: Mass / kg
- Amount rule: Attributable actual formulation mass, including discarded stock, / Q; record dose concentration and dilution separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical`
- Sources: `ghg-product-2011`

##### Waste flows

None as a direct input in the declared core route.

##### Elementary flows

Add actual abstraction from nature as a separate atomic exchange if it occurs.

#### Outputs

##### Product flows

###### Gynaecological and obstetrical inpatient episode service (`episode_output`)

1 Item(s) per reference flow; use cp_episode.

- Selected flow: Gynaecological and obstetrical inpatient episode service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_episode`
- Sources: `un-cpc-2025`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

### Process: Gynaecological or obstetric intervention (`p_intervention`)

#### Inputs

##### Product flows

###### Medical nitrous oxide (`nitrous_input`)

When labour analgesia or anaesthesia uses this gas; reconcile purchased mass, stocks, returns, metered clinical delivery and pipeline losses in cp_gas.

- Selected flow: Medical nitrous oxide
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When labour analgesia or anaesthesia uses this gas; reconcile purchased mass, stocks, returns, metered clinical delivery and pipeline losses in cp_gas.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Sevoflurane liquid anaesthetic (`sevo_input`)

When volatile anaesthesia occurs; reconcile bottle mass, stocks, returns and actual gas delivery; no assumed evaporation factor.

- Selected flow: Sevoflurane liquid anaesthetic
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When volatile anaesthesia occurs; reconcile bottle mass, stocks, returns and actual gas delivery; no assumed evaporation factor.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Medical carbon dioxide (`co2_input`)

When laparoscopic insufflation occurs; record actual supplied mass and retained or recovered fraction separately.

- Selected flow: Medical carbon dioxide
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When laparoscopic insufflation occurs; record actual supplied mass and retained or recovered fraction separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Absorbable polyglactin 910 surgical suture (`suture`)

When used in gyn/obstetric intervention; record product mass and separate needle and packaging.

- Selected flow: Absorbable polyglactin 910 surgical suture
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When used in gyn/obstetric intervention; record product mass and separate needle and packaging.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical_intervention`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Single-use polypropylene surgical drape (`drape`)

When used; record actual polymer drape mass; do not also count a supplier full surgical-pack inventory containing it.

- Selected flow: Single-use polypropylene surgical drape
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When used; record actual polymer drape mass; do not also count a supplier full surgical-pack inventory containing it.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_clinical_intervention`
- Sources: `ghg-product-2011`; `who-maternal-2016`

##### Waste flows

None as a direct input in the declared core route.

##### Elementary flows

Add actual abstraction from nature as a separate atomic exchange if it occurs.

#### Outputs

##### Product flows

No separate final service output; contributions belong once to episode_output.

##### Waste flows

##### Elementary flows

###### Nitrous oxide to air (`nitrous_air`)

When released; use species-specific gas mass balance including attributable pipeline leakage, exhaled/scavenged venting and verified destruction; scavenging alone is not destruction.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When released; use species-specific gas mass balance including attributable pipeline leakage, exhaled/scavenged venting and verified destruction; scavenging alone is not destruction.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Sevoflurane to air (`sevo_air`)

When released; reconcile supplied, recovered, destroyed and retained mass; do not substitute CO2-equivalent as an elementary substance.

- Selected flow: Sevoflurane to air
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When released; reconcile supplied, recovered, destroyed and retained mass; do not substitute CO2-equivalent as an elementary substance.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Carbon dioxide, fossil, to air (`co2_air`)

When fossil-origin insufflation CO2 is vented; document origin and released mass.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When fossil-origin insufflation CO2 is vented; document origin and released mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas`
- Sources: `ghg-product-2011`; `who-maternal-2016`

### Process: Shared clinical support and facilities (`p_support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`electricity`)

Only for verified <1 kV end-use AC supply; metered kWh × 3.6 to native MJ; exclude own-generated and supplier-contained power.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Allocated native quantity for the full cohort / Q; Only for verified <1 kV end-use AC supply; metered kWh × 3.6 to native MJ; exclude own-generated and supplier-contained power.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Purchased saturated steam (`steam`)

When externally supplied for heat or sterilization; record delivered heat and return condensate boundary.

- Selected flow: Purchased saturated steam
- Flow property / unit: Energy / MJ
- Amount rule: Allocated native quantity for the full cohort / Q; When externally supplied for heat or sterilization; record delivered heat and return condensate boundary.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Potable mains water (`water`)

For actual clinical, cleaning, laundry and nutrition demand supplied at site; reconcile meters without duplicating contracted services.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m3
- Amount rule: Allocated native quantity for the full cohort / Q; For actual clinical, cleaning, laundry and nutrition demand supplied at site; reconcile meters without duplicating contracted services.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Natural gas for hospital boiler (`natural_gas`)

When own boiler burns gas; use measured fuel and documented calorific basis; do not also book equivalent purchased steam.

- Selected flow: Natural gas for hospital boiler
- Flow property / unit: Energy / MJ
- Amount rule: Allocated native quantity for the full cohort / Q; When own boiler burns gas; use measured fuel and documented calorific basis; do not also book equivalent purchased steam.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Diesel fuel for standby generator (`diesel`)

When generator operates including tests; allocate actual load, standby and test fuel to beneficiaries; electricity is internal, not another purchased input.

- Selected flow: Diesel fuel for standby generator
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When generator operates including tests; allocate actual load, standby and test fuel to beneficiaries; electricity is internal, not another purchased input.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Reusable cotton bed sheet (`linen`)

Allocate manufacture, repair and end-of-life by verified lifetime uses; washing is separate; no universal reuse count.

- Selected flow: Reusable cotton bed sheet
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; Allocate manufacture, repair and end-of-life by verified lifetime uses; washing is separate; no universal reuse count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Sodium dodecylbenzene sulfonate detergent (`detergent`)

When this detergent is used in own laundry or cleaning; declare actual formulation and concentration.

- Selected flow: Sodium dodecylbenzene sulfonate detergent
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When this detergent is used in own laundry or cleaning; declare actual formulation and concentration.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Sodium hypochlorite disinfectant solution (`hypochlorite`)

When used; record purchased formulation and concentration separately from dilution water.

- Selected flow: Sodium hypochlorite disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When used; record purchased formulation and concentration separately from dilution water.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Steam sterilization service for one instrument tray (`sterilization`)

Only when purchased externally; supplier reference defines tray, load and cycle; exclude own utilities already contained in its inventory.

- Selected flow: Steam sterilization service for one instrument tray
- Flow property / unit: Number of trays / Item(s)
- Amount rule: Allocated native quantity for the full cohort / Q; Only when purchased externally; supplier reference defines tray, load and cycle; exclude own utilities already contained in its inventory.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Reusable hospital inpatient bed (`bed`)

Allocate manufacture, maintenance and end-of-life by documented lifetime service and actual occupied plus attributable readiness time.

- Selected flow: Reusable hospital inpatient bed
- Flow property / unit: Number of items / Item(s)
- Amount rule: Allocated native quantity for the full cohort / Q; Allocate manufacture, maintenance and end-of-life by documented lifetime service and actual occupied plus attributable readiness time.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Obstetric ultrasound scanner (`scanner`)

When diagnostic use occurs; allocate manufacture, maintenance and disposal using actual utilization with documented lifetime denominator.

- Selected flow: Obstetric ultrasound scanner
- Flow property / unit: Number of items / Item(s)
- Amount rule: Allocated native quantity for the full cohort / Q; When diagnostic use occurs; allocate manufacture, maintenance and disposal using actual utilization with documented lifetime denominator.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Hospital ward accommodation service (`building`)

Assign a declared ward area-time share including building manufacture, maintenance and end-of-life; avoid utility overlap with own meters.

- Selected flow: Hospital ward accommodation service
- Flow property / unit: Area-time / m2 year
- Amount rule: Allocated native quantity for the full cohort / Q; Assign a declared ward area-time share including building manufacture, maintenance and end-of-life; avoid utility overlap with own meters.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Cooked white rice for inpatient nutrition (`rice`)

When supplied; measure edible supplied mass and waste separately; add other actual ingredients as separate exchanges.

- Selected flow: Cooked white rice for inpatient nutrition
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When supplied; measure edible supplied mass and waste separately; add other actual ingredients as separate exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Corrugated cardboard packaging (`cardboard`)

When unpacked for this service; reconcile supplier packaging already included upstream.

- Selected flow: Corrugated cardboard packaging
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When unpacked for this service; reconcile supplier packaging already included upstream.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### Refrigerant R134a (`r134a_input`)

When an attributable cooling system uses this refrigerant; record charging and recovery stocks; add other refrigerants separately.

- Selected flow: Refrigerant R134a
- Flow property / unit: Mass / kg
- Amount rule: Current-period external-origin batch consumption = unused external batch opening kg + external purchases P_new kg - unused external batch closing kg - disjoint unused returns kg - disjoint unused external transfers kg. Exclude internally recovered gas from new purchases; assign consumed kg and attributable losses once to beneficiaries of the same system and period, then divide by Q once. Stock for future use is not current episode input. Exclude initial-charge manufacture already in equipment/building inventories while retaining complete physical quantities; separately modelled initial manufacture follows capital-life allocation once. Missing/negative/unexplained batch residuals require review.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

##### Waste flows

None as a direct input in the declared core route.

##### Elementary flows

Add actual abstraction from nature as a separate atomic exchange if it occurs.

#### Outputs

##### Product flows

No separate final service output; contributions belong once to episode_output.

##### Waste flows

##### Elementary flows

###### Carbon dioxide, fossil, to air (`combustion_co2`)

For own boiler or generator combustion; use site fuel composition/carbon balance or a documented applicable factor; add each actual pollutant separately.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; For own boiler or generator combustion; use site fuel composition/carbon balance or a documented applicable factor; add each actual pollutant separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

###### R134a to air (`r134a_air`)

For attributable verified leakage; reconcile top-ups, stock changes, recovery and system service records.

- Selected flow: R134a to air
- Flow property / unit: Mass / kg
- Amount rule: Only corroborated atmospheric kg from the complete disjoint storage-plus-installed-charge balance, assigned to the same declared period/beneficiaries as external-batch consumption and divided by Q once; missing, negative or unexplained residuals require review, never zero-clamping or a top-up leakage default.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas_support`
- Sources: `ghg-product-2011`; `who-maternal-2016`

### Process: Segregated downstream waste handling (`p_waste`)

#### Inputs

##### Product flows

##### Waste flows

None as a direct input in the declared core route.

##### Elementary flows

Add actual abstraction from nature as a separate atomic exchange if it occurs.

#### Outputs

##### Product flows

No separate final service output; contributions belong once to episode_output.

##### Waste flows

###### Blood-contaminated cotton gauze waste (`infectious_gauze`)

When discarded; weigh this segregated infectious stream and preserve actual treatment route.

- Selected flow: Blood-contaminated cotton gauze waste
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When discarded; weigh this segregated infectious stream and preserve actual treatment route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Used stainless-steel hypodermic needle waste (`sharps`)

When discarded; weigh the segregated sharps stream, distinguishing container tare.

- Selected flow: Used stainless-steel hypodermic needle waste
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When discarded; weigh the segregated sharps stream, distinguishing container tare.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Human placenta pathological waste (`placenta`)

When locally treated as waste; record mass and permitted route; do not assume all births create a hospital-owned waste output.

- Selected flow: Human placenta pathological waste
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When locally treated as waste; record mass and permitted route; do not assume all births create a hospital-owned waste output.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Unused ceftriaxone pharmaceutical waste (`drug_waste`)

When discarded; separate active product, diluent and container; no duplicate generic hazardous waste row.

- Selected flow: Unused ceftriaxone pharmaceutical waste
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When discarded; separate active product, diluent and container; no duplicate generic hazardous waste row.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Cyclophosphamide-contaminated glass vial waste (`cytotoxic`)

When the inpatient gynaecological oncology route uses it; collect separately with a verified cytotoxic treatment route; reconcile the separate cyclophosphamide input and its discarded formulation.

- Selected flow: Cyclophosphamide-contaminated glass vial waste
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When the inpatient gynaecological oncology route uses it; collect separately with a verified cytotoxic treatment route; reconcile the separate cyclophosphamide input and its discarded formulation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Cooked rice food waste (`food_waste`)

When generated; weigh separately from edible consumed food and other food species.

- Selected flow: Cooked rice food waste
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When generated; weigh separately from edible consumed food and other food species.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Discarded corrugated cardboard (`cardboard_waste`)

When discarded; record actual recycling or disposal; no avoided-product credit without a declared method.

- Selected flow: Discarded corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Allocated native quantity for the full cohort / Q; When discarded; record actual recycling or disposal; no avoided-product credit without a declared method.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Hospital wastewater to treatment (`wastewater`)

Record wastewater crossing to treatment with measured volume and quality; treated discharge pollutants require separate elementary rows; do not count treatment twice.

- Selected flow: Hospital wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Allocated native quantity for the full cohort / Q; Record wastewater crossing to treatment with measured volume and quality; treated discharge pollutants require separate elementary rows; do not count treatment twice.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

##### Elementary flows

## 7. Allocation and Co-product Handling

First assign patient-specific medicines, disposables and device/procedure use directly; subdivide metered zones and support departments where possible. For unavoidable common burdens use a demonstrated physical driver: metered energy/load for utilities, sterilizer load/cycle for sterile supply, measured linen mass for laundry, actual food quantity for nutrition, theatre occupancy/equipment time for procedures, and occupied plus attributable readiness area-time for wards and capital. The GHG allocation hierarchy supports this general approach; the specific drivers are foreground protocol choices requiring validation, not WHO-prescribed hospital factors (`ghg-product-2011`).

For each common pool retain total burden B, a nonnegative weight w for each beneficiary, W = sum(w) > 0, and share B × w/W; shares must sum to the complete pool and include out-of-scope recipients, standby, cancelled work and losses. Economic allocation is a disclosed sensitivity only if a defensible physical relation cannot be established; no revenue, procedure count, childbirth count or bed-day is automatically a physical relation. Allocate capital using verified lifetime service, actual utilization and attributable readiness; do not assume a fixed reuse or amortization life.

Mother and newborn are patients, not saleable co-products. Assign direct resources to each record; split common resources once by evidenced driver or report one explicitly linked package. Never count maternal episode, delivery event and newborn as three identical reference outputs. Failed procedures, complications, stillbirths and deaths remain in their actual cohort; do not remove their burdens to improve apparent efficiency. Report cohort composition before comparing pathways.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_hierarchy | all shared pools | Avoid allocation by direct assignment/subdivision first; require a demonstrated physical relationship before choosing an allocation driver. | ghg-product-2011 |
| a_validation | support and mother/newborn pools | Validate protocol-specific driver, positive complete-pool denominator and nonoverlapping shares; no universal bed-day, procedure or childbirth factor. | ghg-product-2011; who-maternal-2016 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_episode | p_care | episode_output | admission ledger | pseudonymous episode; admission/closure times; doctor direction; diagnosis; severity; route; procedures; delivery event; plurality; outcome; mother/newborn link; transfers; WIP | Reconcile admission, discharge, transfer, death and billing/clinical records; count closed unique spells; do not expose personal data | Item(s) | each episode | full episode cohort, with cross-period WIP reconciliation | declared facilities and comparable stratum | per reference flow | deduplication; timestamps; case mix; maternal/newborn joins |
| cp_clinical | p_care | oxygen; saline; oxytocin; magnesium; ceftriaxone; propofol; bupivacaine; blood; glove; gauze; syringe; needle; catheter; cyclophosphamide | medication and theatre records | episode; product/formulation; concentration; density; actual volume and container net mass; lot; administered/issued/returned/wasted mass; count-to-mass evidence; devices; supplier R; ward stock_open/stock_close; receipts including transfers-in; returns/transfers-out; net fill and unit; measured volume/count; same-lot density and temperature; mass/volume concentration basis; unit mass or gross/tare; conversion evidence;| Reconcile pharmacy, blood bank, consumable issuance and patient/procedure logs; record each product separately. Use only applicable fields for p_care. Link shared records by source ID and count each quantity once across processes. | native unit | each issue and procedure | full actual episodes | all involved units | per reference flow | stock balance; formulation; supplier native denominator |
| cp_clinical_intervention | p_intervention | suture; drape | medication and theatre records | episode; product/formulation; concentration; density; actual volume and container net mass; lot; administered/issued/returned/wasted mass; count-to-mass evidence; devices; supplier R; ward stock_open/stock_close; receipts including transfers-in; returns/transfers-out; net fill and unit; measured volume/count; same-lot density and temperature; mass/volume concentration basis; unit mass or gross/tare; conversion evidence;| Reconcile pharmacy, blood bank, consumable issuance and patient/procedure logs; record each product separately. Use only applicable fields for p_intervention. Link shared records by source ID and count each quantity once across processes. | native unit | each issue and procedure | full actual episodes | all involved units | per reference flow | stock balance; formulation; supplier native denominator |
| cp_gas | p_intervention | nitrous_input; sevo_input; co2_input; nitrous_air; sevo_air; co2_air | mass balance | Species, system, period and boundary, opening and closing stocks and other retention, receipts and returns, delivered mass, volume unit, T_K, P_abs, phase, moisture, composition and density source, leak evidence, recovery, destruction, transformation, origin of CO2 and all beneficiaries | Reconcile each clinical species separately under calc_gas. Do not count internal recovery twice. Use only applicable fields for p_intervention. Link shared records by source ID and count each quantity once across processes. | kg | each refill and service plus reporting period | episode cohort and complete shared gas-system period | clinical supply and attributable shared network | per reference flow | storage/charge ledger closure; disjoint boundary flows; missing-term/residual review; |
| cp_gas_support | p_support | r134a_input; r134a_air | mass balance | species/system ID; common boundary/period; S_open/S_close stored kg including recovered cylinders; C_open/C_close installed charge kg; P_new external free-gas procurement; T_in other inflow including equipment charge; disjoint O_return/O_export/O_other; D_inside and destruction proof; internal top-up/recovery transfers; volume unit, T_K, P_abs, phase, moisture, composition, density/source; leak corroboration; beneficiaries;  external batch IDs; B_ext_open/B_ext_close unused external-origin stock; P_new purchases; disjoint U_return/U_transfer_out; separately tagged internal recovery; period withdrawals/attributable losses; same-system/period beneficiaries; equipment/building initial-charge manufacture coverage and overlap removal evidence; | Reconcile supply, storage and installed-system ledgers per species; internal transfers are not external receipts/dispatch; review negative or unexplained residuals without zero-clamping. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. | kg | each refill and service plus reporting period | episode cohort and complete shared gas-system period | clinical supply and attributable shared network | per reference flow | storage/charge ledger closure; disjoint boundary flows; missing-term/residual review; |
| cp_support | p_support | utilities, capital and support atomic flows | meters and supplier/asset records | meter; time/area/load; recipients; cycle; linen mass; food mass; asset manufacture/maintenance/end-of-life; lifetime service; R; native unit; kWh and period; sheet IDs/dry mass/cohort and lifetime uses; bed/scanner IDs, in-service/retirement, same-unit cohort/lifetime driver; cumulative shares/remaining allocation; ward m2 and elapsed seconds, supplier year seconds; whole-life area-time; each supplier R/native unit/included components; fuel kg or MJ, matching NCV, fossil carbon and oxidation fractions or evidenced EF/applicability, molar masses;; fuel grade and period, meter location, stock changes, burner or engine input, pre-combustion losses by species and destination, supporting readings and conversions | Submeter where possible; reconcile bills to own and contracted boundaries; validate physical driver and lifetime ledger. Derive each row quantity from dimensioned raw records and reconcile lifetime/period share conservation; | native unit | meter interval and each asset/service event | full episode support period with annual pool/WIP reconciliation | all support and out-of-scope pool beneficiaries | per reference flow | meter calibration; pool sum; supplier overlaps; capital sensitivity |
| cp_waste | p_waste | each waste and wastewater output | segregated weights and consignment records | episode/zone; material/hazard; tare; net kg or m3; storage; transfer; actual destination/treatment; effluent quality | Weigh segregated streams; reconcile manifests and treatment receipt; record supplier treatment once | kg; m3 | each collection or discharge interval | same cohort including lagged waste disposal | all actual waste routes | per reference flow | route and hazard proof; reconciliation; no generic waste factor |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | all inventory rows | A = direct full-episode amount + disjoint allocated support; I = A / Q; Q > 0. Divide once; do not apply to the fixed reference output of 1 Item(s). | A; Q; cp_episode | native quantity per reference flow | ghg-product-2011 |
| calc_pool | p_support | A_j = B × w_j / W; B is one complete native exchange quantity in a single stated unit; W = sum(w_j) > 0; all w_j >= 0; sum(A_j) = B. Validate the physical relation for each pool. | B; w_j; W; cp_support | disjoint attributable burden | ghg-product-2011 |
| calc_gas | nitrous_air; sevo_air; co2_air | For these clinical species only (R134a uses its separate storage/installed-charge rule), release = opening stock + receipts - closing stock - returns - verified recovered/exported mass - verified destroyed/transformed mass + opening other retained mass - closing other retained mass. Close all routes; avoid subtracting recovery twice when returned stock already records it. Assign shared leaks once, then divide by Q. Separate closing inventory from other retained mass. If other retained material crosses the period boundary, add its opening mass and subtract its closing mass. Include each physical stock in only one account and distinguish actual transformation from unchanged retained mass. | cp_gas; species mass records | released kg per reference flow | ghg-product-2011 |
| calc_intensity | supplementary reporting only | Report A / D only when D > 0 and A has the same cohort boundary. D may be actual bed-days, procedures or delivery events, each named separately. Never substitute these intensities for I or equate a multiple birth with multiple maternal episodes. | A; actual D; cp_episode | separate supplementary intensity | ghg-product-2011 |
| calc_formulation | saline; oxytocin; magnesium; ceftriaxone; propofol; bupivacaine; cyclophosphamide; glove; gauze; syringe; needle; catheter; suture; drape | For a liquid, m_form_kg = V_L × rho_kg_per_L, or V_L = n × v_container_L. For a dry counted product, m_form_kg = n × m_unit_kg; alternatively weigh gross minus tare. Use actual formulation/lot density, fill volume or unit mass with explicit unit conversion and supplier evidence; n and V_L are finite nonnegative and density/unit mass are finite positive. If converting active ingredient, m_active_kg = c × m_form_kg with documented mass fraction 0 <= c <= 1; the inverse m_form_kg = m_active_kg / c requires c > 0 and the same formulation. Volume concentration requires its stated dimensional bridge, not an assumed mass fraction. Exclude container/packaging mass. At the same ward stock boundary, m_consumed = stock_open + receipts_including_transfers_in - stock_close - returns_and_transfers_out; external receipt/dispatch categories are disjoint. It includes administered and discarded formulation: reconcile these components and do not add waste again. Reconstruct from administered plus discarded records only as an alternative complete route, not an added input. All stock/transfer terms use the same formulation kg. Divide the resulting attributable kg by Q once. | cp_clinical; cp_clinical_intervention; n; V_L; rho_kg_per_L; v_container_L; m_unit_kg; c | formulation/product kg per reference flow | ghg-product-2011 |
| calc_energy | electricity | E_MJ = E_kWh × 3.6 for the verified electricity identity. E_kWh is a finite nonnegative metered native quantity; retain meter period and supply scope. Allocate energy in MJ using one complete physical-driver pool, then divide by Q once. This is a unit conversion, not a supply emission factor. | cp_support; E_kWh | MJ per reference flow | ghg-product-2011 |
| calc_gas_volume | oxygen; nitrous_input; sevo_input; co2_input | m_species_kg = V_m3 × rho_kg_per_m3(T_K, P_abs, composition), with gas density established for the same actual or declared reference temperature, absolute pressure, phase, moisture and composition. If density is for a mixture, multiply mixture mass by its evidenced species mass fraction. Record volume-unit conversion, density source and meter reference conditions; T_K, P_abs and density are finite positive, volume and fractions finite nonnegative, and fractions reconcile to the whole mixture. Do not apply a standard-volume density to uncorrected actual volume or liquid anaesthetic density to a gas volume. Assign and divide kg by Q once. | cp_clinical; cp_gas; volume; temperature; absolute pressure; composition; density | species kg per reference flow | ghg-product-2011 |
| calc_linen | linen | For each identified sheet, f_linen = n_cohort_uses / n_lifetime_uses; attributable new-sheet equivalent mass a_linen_kg = dry_sheet_mass_kg × f_linen. Use the same use/cycle definition in both counts, evidenced lifetime and a cumulative asset ledger. n_lifetime_uses and dry_sheet_mass_kg are finite positive; cohort uses are finite nonnegative. Sum across sheets, apply supplier scaling in the same kg dimension, then divide by Q once. Manufacture and any supplier-contained repair/end-of-life follow this fraction; own washing stays separate. Early retirement, replacement and unused/wasted stock require reconciled lifetime/stock allocation, not an invented reuse count or zero denominator. | cp_support; sheet ID; dry_sheet_mass_kg; n_cohort_uses; n_lifetime_uses | kg of new-sheet equivalent per reference flow | ghg-product-2011 |
| calc_assets | bed; scanner | For each physical asset a, f_a = u_a_cohort / u_a_lifetime; a_asset_items = f_a × 1 Item(s). Both u terms use the same documented physical driver and unit, such as occupied plus attributable readiness hours for a bed or validated utilization plus attributable readiness hours for a scanner. u_a_lifetime is finite positive and u_a_cohort finite nonnegative. For each asset, scale its matched supplier inventory vector by a_asset_items / R_items. Pool item quantities only for assets with identical supplier inventory, reference and covered stages. Sum the scaled inventory vectors, then divide the cohort total by Q once. Manufacture, maintenance and end-of-life already in that supplier inventory are not added again. Preserve asset identity, in-service/retirement dates, actual uses, beneficiary shares, lifetime basis and remaining allocation ledger. | cp_support; asset ID; u_a_cohort; u_a_lifetime; supplier R | fractional asset Item(s) per reference flow | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year) for disjoint declared ward zones and periods including attributable readiness. Area and elapsed duration are finite nonnegative; seconds_per_supplier_year is a finite positive supplier-declared time convention. Supplier reference R_m2year must be finite positive in the same area-time dimension and cover declared building manufacture, maintenance and end-of-life amortized over an evidenced whole-life service denominator. Scaling = A_service_m2year / R_m2year; then normalize the service quantity by Q once. Do not charge the full building manufacture in every year. A supplier referenced to one building, one year or another dimension requires a separately evidenced area/lifetime bridge before use. Record and remove supplier-contained utilities already metered elsewhere. | cp_support; zone area; timestamps; seconds_per_supplier_year; R_m2year; whole-life area-time denominator | m2 year per reference flow; dimensionless supplier scaling | ghg-product-2011 |
| calc_supplier | all inventory rows | For each supplier dataset, multiplier = attributable_native_quantity / R_native, where numerator and reference R_native have identical declared dimensions and scope. R_native must be finite positive; native quantity finite nonnegative. Multiply the supplier inventory vector by this dimensionless multiplier and normalize by Q only once. For common pools, B is one complete measured native exchange quantity with its stated unit, never a sum of kg, MJ, item and area-time; weights partition that one B. A full-lifecycle dataset and separate manufacture/maintenance/end-of-life components are mutually exclusive for the same burden. | cp_clinical; cp_clinical_intervention; cp_support; cp_waste; native quantities; R_native | dimensionless multiplier; native exchange per reference flow | ghg-product-2011 |
| calc_combustion | combustion_co2 | For boiler gas and standby generator diesel, reconcile each fuel and period separately before allocation. On a common mass basis, consumed_kg = burned_kg + noncombustion_loss_kg. Keep the full net consumption in fuel supply burdens. Use measured burner or engine input without a second deduction, or derive burned_kg by subtracting verified disjoint pre-combustion losses from net consumption. Reconcile transfers and reusable returns in stock first. Track leaks, spills and venting once by actual species and destination, separating recovery, treatment and release. Require finite nonnegative terms. Flag missing evidence or imbalance for review without assuming zero losses or inferring combustion from an unexplained residual. For both carbon and factor routes set m_fuel_kg = burned_kg and use only the corresponding burned energy for E_fuel_MJ. Use one evidenced route per fuel. Carbon route: for a fuel measured as energy, m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg on the matching net-calorific and moisture basis; for measured burned mass use it directly. m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C). Alternatively use a verified applicable EF_kgCO2_per_MJ × E_fuel_MJ or EF_kgCO2_per_kg × m_fuel_kg with matching native basis. Do not add alternative routes. Fuel amounts/factors are finite nonnegative; NCV and molar masses finite positive; fossil-carbon and oxidation fractions lie between zero and one. Retain composition/factor provenance, technology, geography/year, capture boundary and uncertainty; no default carbon fraction or factor is supplied. For the carbon route, formed CO2 minus verified captured/exported or retained CO2 gives atmospheric release; a net-release factor already including capture must not be reduced again. Capture destinations and any negative or unexplained balance require reconciliation. Keep biogenic CO2 separate and avoid upstream supplier combustion duplication. Allocate the actual own-combustion kg pool and divide by Q once. | cp_support; net consumption; pre-combustion losses and destinations; burned mass or corresponding energy; NCV; fossil carbon; oxidation; molar masses or applicable factor | fossil CO2 kg per reference flow | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | Use a single closed boundary and period for storage S and installed charge C, all in kg. E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside. P_new is externally procured free refrigerant; T_in is other external inflow including charge arriving in equipment. External outputs O_return, O_export and O_other are mutually exclusive dispatch categories; recovery/export is counted once. D_inside is verified destruction/transformation inside this boundary only; externally destroyed exported gas remains one external output, not a second D_inside deduction. Top-up from storage into equipment and recovery from equipment to retained storage are internal transfers: neither is P_new nor an external output. New installation charge remains in C_close; recovered gas retained on site remains in S_close. Record installation, replacement and decommissioning with the same terms. All masses are finite nonnegative; missing terms, a negative residual or any unexplained residual require review, never clamp to zero or infer leakage from top-ups alone. Only a reconciled, corroborated atmospheric release is assigned once to declared beneficiaries and divided by Q. For the separate r134a_input upstream quantity, use an external-origin batch consumption bridge: B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg. B_ext_open/B_ext_close are unused externally supplied batch stock available for future withdrawal, separately identified from internally recovered refrigerant. U_return and U_transfer_out are disjoint unused returns/external transfers, not amounts already subtracted in B_ext_close. Internal recovery and recharging create no new purchase and never enter P_new. Reconcile batch IDs and stock movements with the physical S+C ledger, but do not substitute this consumption bridge for that release balance. Assign only the resulting current-period externally supplied consumption, including its attributable losses, to beneficiaries of the same system and period, then divide by Q once; purchased stock still on hand belongs to future consumption, not the current closed-episode cohort. Missing, negative or unexplained batch residuals require review. If an initial-charge manufacture burden is already in an equipment/building supplier inventory, exclude that overlapping upstream burden from this input while retaining the complete physical batch and S+C quantity ledger; any separately modelled initial-charge manufacture follows the evidenced capital-life allocation once. | cp_gas_support; S_open; C_open; P_new; T_in; S_close; C_close; disjoint external outputs; D_inside; asset and maintenance ledger  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg; | separate externally supplied consumed kg and verified atmospheric-release kg per reference flow | ghg-product-2011 |

These are authored foreground calculation protocols, not WHO clinical parameters or industry default factors. All quantities, conversions and denominators must be finite; denominators and densities must be positive. Evidenced absence can be zero; missing data cannot. Asset lifetime drivers, linen uses and building area-time use disjoint cumulative ledgers: beneficiary/period shares are nonnegative, cumulative shares cannot exceed 1, and at closure of the complete actual life all assigned shares including readiness, losses and early retirement sum to 1. Predicted lifetimes remain labelled scenarios with remaining shares; replacement or early retirement requires an evidenced denominator update and reconciliation of prior and remaining attribution, without repeating the whole manufacture. An unsupported lifetime or over-allocation requires review, never forced unit share or zero. Apply quantity conversion, supplier scaling, common-pool allocation and Q normalization each once; already normalized records must first be restored to their native scope or must not be normalized again.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | whole dataset | Verify hospital inpatient and doctor-directed function; preserve complete category with case-mix strata, not single-site defaults. | un-cpc-2025; cp_episode |
| dq_coverage | all inventory rows | Each conditional exchange has occurrence or documented absence; add all unlisted actual exchanges. Unmeasured use is a gap. | cp_clinical; cp_clinical_intervention; cp_gas; cp_gas_support; cp_support; cp_waste |
| dq_context | all supplier datasets | Record geography/year, technology, product formulation, native R > 0, lifecycle boundary and overlap map; proxy differences and uncertainty are disclosed. | ghg-product-2011 |
| dq_privacy | episode records | Use pseudonymous linkage and aggregate public data; retain actual outcomes and transfers without personal identifiers. This PCR does not establish clinical safety. | cp_episode; who-maternal-2016 |
| dq_dimension_lifetime | quantity bridges, suppliers and capital | Density, unit bridges, native R and lifetime denominators are evidenced finite positive; cumulative asset and whole-life allocation conserves the complete burden; refrigerants retain storage and installed-charge ledgers; negative/unexplained residuals require review without zero-clamping. | cp_clinical; cp_clinical_intervention; cp_support; cp_gas; cp_gas_support; ghg-product-2011 |

## 9. Validation Rules

Reject normalization when Q, a supplier R or an allocation W is missing, zero or negative; check unique spells, finite quantities and full episode coverage. Check all required qualifiers, service direction, atomic flow names, native dimensions and one-time allocation. Reconcile stock, mother/newborn linkage, capital lifetime shares and each waste/gas balance. Flag unresolved database identities and incomplete supplier/clinical scope explicitly; a passing syntax or measurement check is not clinical, scientific or methodology approval.

Verify independent strata for no delivery, vaginal delivery, caesarean delivery and non-obstetric gynaecological pathways, with actual severity and ICU use disclosed; do not assume each stratum occurs at every facility. Declare case, bed-day, operation and childbirth denominators separately and preserve multiple births as one maternal delivery event. Treatment is modelled as delivered, not selected to reduce environmental impacts. Sources: `un-cpc-2025`; `ghg-product-2011`; `who-maternal-2016`; `who-waste-2024`.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Inpatient service LCA and transparent pathway analysis within the same qualified scope. |
| allowed_use | Native-quantity reuse with matching episode, case mix, geography/year and mother/newborn package boundary. |
| excluded_use | Clinical recommendations; hospital rankings or outcome-equivalence claims from unadjusted intensities; outpatient/non-doctor care substitution. |
| required_metadata | Required qualifiers; Q; supplementary denominators; process and supplier boundaries; allocations; capital; direct gas releases; sources and data year. |
| required_quality_disclosure | Identity gaps; missing or proxy inventories; WIP; uncertainty; case mix; outcomes; neonatal boundary; no automatic scientific approval. |
| update_trigger | Clinical pathway/case-mix, facility, gas supply, supplier, capital/reuse, waste route or verified source changes. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 506–508; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category identity and adjacent exclusions only; not LCA factors. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, especially printed pp. 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional unit, lifecycle boundary, data and allocation hierarchy; PCR-specific cohort, driver and mass-balance protocols are declared foreground methods, not clinical or universal hospital defaults. |
| who-maternal-2016 | official_guidance | WHO, Standards for improving quality of maternal and newborn care in health facilities (2016), ISBN 9789241511216, standards 1–3 and 8, printed pp. 2–4, 8, 19–21, 58–61; https://www.who.int/publications/i/item/9789241511216 | Obstetric process and maternal/newborn records, facilities and conditional resource context; not non-obstetric gynaecology dose or LCI factors. |
| who-waste-2024 | official_guidance | WHO, Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Hazard segregation and actual treatment-route context only; global bed-day averages and waste percentages are not used as inventory defaults. |
