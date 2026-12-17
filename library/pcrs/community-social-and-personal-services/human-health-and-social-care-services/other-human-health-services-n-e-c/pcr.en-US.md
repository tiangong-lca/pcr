---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.other-human-health-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Other human health services n.e.c.

## 1. Scope and Applicability

This is the residual category of other paramedical human-health services not elsewhere classified, provided by qualified practitioners other than medical doctors. The complete UN examples are acupuncture, aroma therapy, speech therapy, homeopathy and nutrition therapy, followed by etc.; they are examples, not five interchangeable clinical products or a closed brand list. Additional actual functions require documented human-health/paramedical purpose, qualified non-doctor responsibility and review that a more specific category does not apply. A commercial health/wellness label alone is insufficient. Cover actual recipient bodily/functional needs, ages, tasks, intensity, duration and suitable settings/channels across providers and brands; do not narrow the category to a particular modality or model. [unsd-cpc3-2025]

Exclude physician medical consultation/diagnosis/treatment (93121/93122), dental services (93123), hospital inpatient services (9311), childbirth/related services (93191), nursing (93192), physiotherapy/occupational therapy (93193), ambulance (93194), medical laboratory (93195), diagnostic imaging (93196), blood/sperm/organ bank services (93197), social/residential care, education/language teaching, fitness/sport/cosmetic services without the qualifying health function, and commodity sales. An actual service belongs to its specific functional category rather than automatically 93199 because the provider is nonmedical or co-located. Separate mixed functions/provider stages, leaving unresolved borderline applicability for review. Health-focused speech therapy is not ordinary language instruction; nutrition therapy is not food/supplement retail or general fitness advice.

Statistical inclusion and this LCA methodology do not endorse safety, effectiveness, professional qualification or clinical equivalence. Count actual service provision, not claimed health improvement. No modality, homeopathic dilution, low material use or lower footprint implies therapeutic value or permits credit for avoided conventional medical care. Source-specific evidence limits remain explicit; inventories do not replace clinical evidence or safety review.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.other-human-health-services-n-e-c |
| classification_refs | CPC 3.0: 9 Community, social and personal services > 93 Human health and social care services > 931 Human health services > 9319 Other human health services > 93199 Other human health services n.e.c. |
| covered_products | Actual qualified non-doctor residual paramedical F profiles, including all UN examples |
| excluded_products | Specific 9311/93121–23/93191–97 functions; social care; education/fitness; goods-only sale |
| representative_product | One defined actual function/need/modality service session OR bounded course F |
| production_route | Qualified assessment/applicability > actual selected tasks/communication > recorded delivery endpoint and actual follow-up |
| market_state | Provided qualified service, not verified cure or a substitute for another therapy |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Exactly selected F: actual modality/function, bodily/communication/nutritional or other functional need, task and delivery scope |
| How much | 1 Item(s), one actually completed specified F session or explicitly bounded course; different modalities/functions/needs are not interchangeable |
| How well | Qualified non-doctor responsibility; recipient/functional baseline and need/severity; required versus delivered task quality/extent, safety constraints and declared clinical evidence limits |
| How long or cycle | Actual session length or complete defined course start/end, planned/delivered sessions/tasks and follow-up; W/cross-provider boundaries explicit |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified residual paramedical human-health service unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | F modality/function and residual-category justification; recipient bodily/functional need/baseline; qualification/provider role; tasks/intensity/actual quality/duration; session/course/termination scope; channel/location; completed/partial/failed; safety/evidence limits; W/N_F; materials/supplier R/stages; assets; travel/digital/waste and uncertainty |

All applicable qualifiers accompany the package. The reference service product UUID remains unconfirmed and blank; verified count property/group quantify only a defined F, not product identity or clinical equivalence. A session-minute, message, participant, symptom change or product sale is not automatically one completed service. Remote assessment/advice is a distinct actual function; do not count a physical task as remotely performed merely because a video connection existed.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | N_F>0 counts deduplicated actually fulfilled task/assessment/communication endpoints of the same F, not efficacy, cure or medical avoidance. Record actual duration, task extent, recipient needs and provider qualification; unqualified or unresolved functional applicability cannot be silently accepted. |
| session_course | reference_service | Defined function count and actual duration | Item(s) | Session and bounded-course profiles are separate, with explicit clinical/administrative completion or termination and actual planned/delivered tasks. A course is not an assumed number of sessions; full-course inventory requires complete linked stages/resources across windows. Team members, repeated messages, follow-up copies and administrative booking do not duplicate complete output. |
| energy_unit | service_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measured AC kWh*3.6=MJ once; generic flow does not specify supplier, voltage, geography or energy mix. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented actual human functional need and qualified non-doctor responsibility, residual-category review and selected F |
| starting_condition_role | Service entry, not proof of therapeutic value or reason to omit upstream resources |
| product_classification_scope | CPC 3.0 93199 |
| recursive_input_rule | Bound purchased health/digital/transport/laundry/asset modules by exact F or material/function/native unit/quality and stages; retain upstream inventory, stop at verified module and remove overlaps |
| upstream_dataset_requirement | Matched actual formulations/materials, utility, device/premises, travel/digital/laundry and waste sources with positive native R and covered stages |
| disclosure | Residual applicability; modality and evidence limits; session/course/channel/tasks; supplier stage and shared capacity; actual materials/fates; failures/standby; stock/asset history; identity gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_scope | delivery | All five UN examples remain category input: acupuncture, aroma therapy, speech therapy, homeopathy, nutrition therapy. Actual datasets must define the specific function and needs rather than a generic wellness/treatment average. Physician diagnosis, nursing, physiotherapy and other specific categories are separate even when provider tasks overlap; ordinary education/sport, self-administered commodity use and retail are not qualified F output. | `unsd-cpc3-2025` |
| sb_actual_resources | all inventory rows | Include actual assessment/preparation, delivered task/contact, required hygiene, equipment/premises lifecycle, documentation/follow-up, travel/digital support, laundry and waste responsibility. Cards are a minimal conditional resource set, not a modality-specific prescription or an exhaustive roster. Add each actual other formulation, carrier, food, textile life provision, device, energy/fuel/refrigerant, packaging, waste and elementary substance separately; no generic remedy/medical-supply/waste selector. Customer-supplied inputs are not zero because not bought by the practitioner. | `ghg-product-2011`; `who-waste-2024` |
| sb_absence | all inventory rows | Only evidenced physical absence permits not_applicable. Applicable missing measurements/identity, uncertain oil/material fates or unknown service quality remain gaps, never zero. If actual cooling/fuel/onsite production is included, instantiate exact substances and native stock/charge/carbon/energy/fate bridges, separating internal recovery/transfer and complete supplier-covered stages; topups or product use do not prove air release. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| support | Service support | conditional | Actual route for selected F | foreground | 1 Item(s) |
| tasks | Actual paramedical tasks | conditional | Actual route for selected F | foreground | 1 Item(s) |
| digital | Actual remote contact | conditional | Actual route for selected F | foreground | 1 Item(s) |
| delivery | Qualified residual health service | required | Actual route for selected F | foreground | 1 Item(s) |
| waste | Actual material fates | conditional | Actual route for selected F | foreground | 1 Item(s) |

### Process: Service support (`support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`service_power`)

Actual premises, task equipment, ventilation and digital/charging loads; shared/supplier-covered loads are excluded once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service_power`
- Sources: `ghg-product-2011`

###### Potable tap water (`water`)

Actual task/handwashing/attributed cleaning water only, not total dwelling/facility water by default.

- Selected flow: Potable tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`

###### Cotton towel laundering service (`laundry`)

Actual dry cotton-towel wash cycles only; towel provision/lifetime is an additional separately evidenced material service if in scope, not covered automatically by laundering.

- Selected flow: Cotton towel laundering service
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laundry`
- Sources: `ghg-product-2011`

###### Paramedical service premises service (`building`)

Actual attributable clinic/home/service room, not whole accommodation or educational/sport facility burden by co-location alone.

- Selected flow: Paramedical service premises service
- Flow property / unit: Area-time / m2*year
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

### Process: Actual paramedical tasks (`tasks`)

#### Inputs

##### Product flows

###### Ethanol-based hand-rub solution (`handrub`)

Actual formulation only; exact concentration/composition is recorded, not a general treatment recipe.

- Selected flow: Ethanol-based hand-rub solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_handrub`
- Sources: `who-waste-2024`

###### Stainless-steel acupuncture needle (`acupuncture_needle`)

Actual solid acupuncture needle route only; not a hypodermic syringe needle or a fixed needles-per-session rule.

- Selected flow: Stainless-steel acupuncture needle
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_acupuncture_needle`
- Sources: `nccih-acupuncture`

###### Cotton gauze swab (`swab`)

Actual contact/cleaning swab only; other materials, carrier solution or packaging separately represented.

- Selected flow: Cotton gauze swab
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_swab`
- Sources: `who-waste-2024`

###### Nitrile examination glove (`glove`)

Only actual protective use; no assumed gloves per modality/session.

- Selected flow: Nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_glove`
- Sources: `who-waste-2024`

###### Lavandula angustifolia essential oil (`lavender_oil`)

Conditional physical aromatherapy-resource example only if actually used; no recommended species, indication or dose. Each actual other oil/carrier/formulated product gets its own row.

- Selected flow: Lavandula angustifolia essential oil
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_lavender_oil`
- Sources: `ghg-product-2011`

###### Uncoated printing paper (`paper`)

Actual functional-assessment/practice or nutrition-advice material within the selected health service; not general education output.

- Selected flow: Uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

###### Tablet-computer service (`tablet`)

Only the actual assessment/communication/body-support asset used; other device types are separate.

- Selected flow: Tablet-computer service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_tablet`
- Sources: `ghg-product-2011`

###### Adult weighing-scale service (`scale`)

Only the actual assessment/communication/body-support asset used; other device types are separate.

- Selected flow: Adult weighing-scale service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_scale`
- Sources: `ghg-product-2011`

###### Adjustable treatment-couch service (`couch`)

Only the actual assessment/communication/body-support asset used; other device types are separate.

- Selected flow: Adjustable treatment-couch service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_couch`
- Sources: `ghg-product-2011`

### Process: Actual remote contact (`digital`)

#### Inputs

##### Product flows

###### Video consultation transmission service (`video`)

Only actual qualified remote assessment/advice/therapy communication; a video minute is a native resource, not proof that a physical intervention occurred remotely.

- Selected flow: Video consultation transmission service
- Flow property / unit: Session-time / session*min
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_video`
- Sources: `ghg-product-2011`

### Process: Qualified residual health service (`delivery`)

#### Inputs

##### Product flows

###### Health-practitioner road transport service (`travel`)

Actual service-related practitioner travel, failed visits and assigned return/empty legs; patient travel is separate if within declared F boundary.

- Selected flow: Health-practitioner road transport service
- Flow property / unit: Vehicle-distance / vehicle*km
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Qualified residual paramedical human-health service unit (`reference_service`)

One explicitly selected residual-category F function/need/task/quality/duration profile; raw output N_F, normalized N_F/N_F=1 Item(s), not clinical success.

- Selected flow: Qualified residual paramedical human-health service unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reference_service`
- Sources: `unsd-cpc3-2025`

### Process: Actual material fates (`waste`)

#### Outputs

##### Waste flows

###### Used stainless-steel acupuncture needle (`needle_waste`)

Actual retired sharps only; handle/guide/container materials and residual liquids have separate identities.

- Selected flow: Used stainless-steel acupuncture needle
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_needle_waste`
- Sources: `who-waste-2024`

###### Infectious waste cotton gauze swab (`swab_waste`)

Only actual infectious classification; noninfectious or chemically contaminated swabs are separate actual streams.

- Selected flow: Infectious waste cotton gauze swab
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_swab_waste`
- Sources: `who-waste-2024`

###### Waste Lavandula angustifolia essential oil (`oil_waste`)

Only separately collected actual oil residue; oil retained in wipes, mixed with carrier or emitted constituents needs its own measured composition/fate, not another copy of this neat-oil waste.

- Selected flow: Waste Lavandula angustifolia essential oil
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_oil_waste`
- Sources: `who-waste-2024`

###### Waste uncoated paper (`paper_waste`)

Actual material-specific scrap/end-of-use paper; confidential disposal and coatings/other polymers disclosed separately.

- Selected flow: Waste uncoated paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_waste`
- Sources: `who-waste-2024`

###### Paramedical-task washing wastewater (`wastewater`)

Actual attributable washing stream; collected oil/chemical waste and retained-in-solids liquid are not silently sewer discharge.

- Selected flow: Paramedical-task washing wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_wastewater`
- Sources: `who-waste-2024`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_physical | all inventory rows | Subdivide/direct-measure first; only unallocated residual pools receive documented causal shares once. Shared premises, practitioner time, group sessions and devices require actual function/load/capacity responsibility, not assumed equal therapeutic value. Staff person-time is a driver record, not automatically a completed recipient-service count or an elementary emission. | `ghg-product-2011` |
| alloc_overlap | all inventory rows | Same-stage supplier bundles versus split resources are exclusive. Allocate each actual joint/group task and capacity once; duplicate participants, providers or report/communication copies do not create a second whole session. Economic fallback requires justified failure of physical drivers and sensitivity. No credit for claimed cure, symptom change, avoided medical treatment, reduced visits or substituted therapy without independent matched evidence and an explicitly reviewed study model; this PCR supplies no such default. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_power | support | service_power | Measured native records and explicit bridge | AC meter kWh; device versus support/standby; direct-F/pool; d/H; charging boundary; actual supply; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Meter and activity logs; calc_power; battery/DC needs actual AC charging bridge | MJ | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_water | support | water | Measured native records and explicit bridge | meter/collected volume; rho at actual conditions; task; direct-F or all-user pool; nonsewer/retained liquid; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Measure mass or volume*density; calc_water | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_handrub | tasks | handrub | Measured native records and explicit bridge | formulation/lot; opening/closing unused stock; receipts/returns/transfers; actual use/discard volume; rho; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock; finished solution mass distinct from active ethanol and packaging | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_acupuncture_needle | tasks | acupuncture_needle | Measured native records and explicit bridge | actual sterile needle specification; steel-only unit mass; new used count; unused returns; supplier handle/guide/package stages; disposal trace; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Count and measured steel mass; calc_stock; actual labelled single-use status retained, no assumed reuse savings | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_swab | tasks | swab | Measured native records and explicit bridge | used count; dry cotton unit mass; stock/returns; wetting solution; contamination/fate; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock; dry material versus actual liquid and supplier sterilization scope explicit | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_glove | tasks | glove | Measured native records and explicit bridge | used/returned count; dry nitrile mass; stock; contamination; actual task; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock with measured unit mass and actual task linkage | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_lavender_oil | tasks | lavender_oil | Measured native records and explicit bridge | species/plant part/extraction/product composition; lot stock; actual consumed volume/rho; applied/recovered/discarded/retained mass; use route; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_stock/calc_oil_fate; not a generic essential-oil mixture selector and not automatic whole-oil air emission | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_paper | tasks | paper | Measured native records and explicit bridge | paper grams/size/sheets; used versus unused stock; recipients/copies; scrap; actual print ink/toner scope; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Stock/weight; calc_stock; ink/toner and each laminate/component added separately when present | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_tablet | tasks | tablet | Measured native records and explicit bridge | asset; actual direct-F time or all-user active/assigned idle pool; H_life; capacity; maintenance/retirement; opening in-use; history; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Actual use and lifetime ledger; calc_device; count qualified health-service use, not a new asset per visit | device*h | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_scale | tasks | scale | Measured native records and explicit bridge | asset; actual direct-F time or all-user active/assigned idle pool; H_life; capacity; maintenance/retirement; opening in-use; history; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Actual use and lifetime ledger; calc_device; count qualified health-service use, not a new asset per visit | device*h | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_couch | tasks | couch | Measured native records and explicit bridge | asset; actual direct-F time or all-user active/assigned idle pool; H_life; capacity; maintenance/retirement; opening in-use; history; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Actual use and lifetime ledger; calc_device; count qualified health-service use, not a new asset per visit | device*h | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_laundry | support | laundry | Measured native records and explicit bridge | dry towel mass per actual cycle; supplier stage/unit/R; reused towel ID/life; detergent/water/energy overlaps; load allocation; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_laundry; bundled laundering versus onsite water/chemical/energy expansion exclusive | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_building | support | building | Measured native records and explicit bridge | A_all; life L; W overlap y; direct-F area-time or full-user pool; d/H; idle/reserved; construction/fit-out/maintenance/retirement/history; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_building; native service or expanded lifetime inventory, not both | m2*year | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_travel | delivery | travel | Measured native records and explicit bridge | route/leg/stop IDs; actual mode; km; multiple clients/tasks; failed stop; causal responsibility d/H; own versus purchased stages; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Actual route/dispatch log; calc_transport; no assumed one car trip per session | vehicle*km | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_video | digital | video | Measured native records and explicit bridge | actual session/thread key; connected minutes; participants/endpoints; retries/setup/idle; supplier reference scope; other ICT stages; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_digital; actual provider unit/quality and endpoint coverage matched; other channels/data resources separately added | session*min | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_needle_waste | waste | needle_waste | Measured native records and explicit bridge | used count; actual steel net mass; container tare; contamination; treatment manifest; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Segregated count/weighing; calc_waste; no reuse or disposal credit inferred | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_swab_waste | waste | swab_waste | Measured native records and explicit bridge | net cotton/retained-liquid mass; gross/tare; contamination; treatment route; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_waste; dry/wet mass and liquid attribution explicit, no generic medical waste row | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_oil_waste | waste | oil_waste | Measured native records and explicit bridge | residue lot/composition; net mass; stock/transfer/return; retained-in-material amount; treatment; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_oil_fate/calc_waste; do not equate all applied oil to waste or emission | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_paper_waste | waste | paper_waste | Measured native records and explicit bridge | dry paper kg; moisture; ink/coating; container tare; recycling/disposal receipt; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | Weigh actual paper and fate; calc_waste; no automatic avoided-production credit | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_wastewater | waste | wastewater | Measured native records and explicit bridge | task/cleaning water; measured drain; liquid densities/composition; retained/nonsewer outlets; storage delta; treatment; quantity_state; direct-F/full-user pool and d/H; actual supplier R/U/function/quality/capacity/stages; prior attribution/normalization proof; F/W/N_F | calc_liquid; any elementary pollutant requires separate substance/fate/compartment evidence | kg | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | per reference flow | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_reference_service | delivery | reference_service | Measured native records and explicit bridge | service/course key; modality/function; need/body or functional domain; qualification; actual tasks/quality/duration/channel; completed/partial/failed; course bounds; W | cp_service verified delivery endpoint and neighbor exclusion; no health-label, message or symptom-improvement shortcut | Item(s) | Each event/lot/meter interval; reconcile W | W=[t0,t1) | Declared actual F and provider/system stages | Raw output N_F Item(s); normalized N_F/N_F=1 Item(s) | Identity/unit/stock/life trace; stage overlap; actual quality and uncertain residual |
| cp_service | delivery | qualified_F_endpoint | Functional service/course ledger | F modality/function/need and neighbor-exclusion rationale; accountable non-doctor qualification; recipient baseline; tasks/intensity/quality/duration; actual channel; session/course/termination/partial/failed/referral; actual resource keys; W | Verify actual delivered tasks/assessment/communication against service records; deduplicate participants/messages/copies; trace all linked bounded-course resources across providers/windows | Item(s) | Each actual endpoint; course history | W and complete defined course where selected | One homogeneous residual-qualified F | N_F=count completed actual defined F units, not improvement or claimed avoided care | Qualified responsibility; actual need/function/duration; applicability review; safety/evidence limits; incomplete and adverse-event records |

### Calculation Rules

These are authored foreground LCA operations pending scientific review. Sources define the statistical category, method/evidence limits or general service-LCA principles; none prescribes these resource equations, a clinical recipe or an industry dose/range. All inputs are finite; quantities/time are nonnegative; densities, unit mass, life and driver/supplier denominators are positive with matching actual F, formulation, unit, system and period. Unknown applicability, fate or conversion remains a gap, not zero. LCA quantities are not evidence that a modality works or is safe.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| native_state | all inventory rows | Declare pool_unallocated, cohort_attributed or per_F. For disjoint raw native pools X_attr=X_direct_F+(d/H)*X_shared_all, H>0, 0<=d<=H and all-user shares sum to 1. Direct or already attributed equipment/area/travel/native outputs have shared residual 0 and receive no second share. per_F quantities retain proof of prior attribution/normalization and bypass further N_F division. Use actual causal physical task/load/time/space drivers including failed work and assigned idle/standby; count share alone does not establish equal intensity across modalities or needs. | all native protocols; cp_service | X_attr | `ghg-product-2011` |
| calc_power | service_power | E=(meter_end_kWh-meter_start_kWh)*3.6 MJ/kWh, with resets/import/export and actual AC boundary reconciled; direct-F or disjoint shared pool assigned once. Battery/DC measurements require actual charging/loss bridge, not 100% efficiency. Deduct supplier-covered/submetered device/linen/digital energy once. | cp_service_power | E_attr MJ | `ghg-product-2011` |
| calc_water | water | m=V_m3*rho_kg_per_m3 with documented finite positive density at matched conditions or direct mass. Derive direct-F task water or measured full-user pool and assign once, retaining storage/nonsewer use. Do not infer service-related water from household totals without causal driver. | cp_water | m_attr kg | `ghg-product-2011` |
| calc_stock | handrub, acupuncture_needle, swab, glove, lavender_oil, paper | Per actual product/formulation/lot, Q_cons=opening_unused+external_receipts-closing_unused-unused_returns-external_transfers. Reconcile used+attributable discarded+evidenced loss, not purchases remaining unused. Count/length converts by measured positive unit-material mass; solution/oil m_kg=V_mL/1000*rho_kg_per_L with rho>0 and actual composition. Active ingredient or homeopathic potency notation is not finished formulation mass or evidence of zero inventory. If actual homeopathic preparation/carrier, aromatic blend, food/nutrition portion, supplement or other product is supplied/used as part of F, identify every exact actual formulation and supplier stages, and add concrete atomic rows rather than a generic remedy/diet/essential-oil selector. Commodity sale alone remains outside the service output. Separate product, packaging, active constituent, carrier and actual waste scope; supplier-covered stages are not added twice. | each actual stock/formulation protocol | native consumed kg | `ghg-product-2011` |
| calc_oil_fate | lavender_oil, oil_waste | For the actually supplied botanical product, oil consumed from the unused-stock ledger=separately collected waste+oil retained in material/recipient at the declared endpoint+change of in-process stock+independently evidenced constituent release/destruction+documented process-boundary transfers not already deducted from the unused-stock ledger. These are mutually exclusive terminal mass terms at one declared boundary/time, not an applied-dose term added again to its later fates; actual composition is retained. Unknown release/fate is a gap, not all oil-to-air, zero release or a default VOC factor. A blended carrier/wipe/waste stream needs its actual formulation/composition and matched treatment, not duplicate neat-oil waste. Any elementary emission is a separately identified constituent and receiving compartment with measured or evidenced quantity. No amount or concentration here recommends clinical use. | cp_lavender_oil; cp_oil_waste; actual composition/fate evidence | actual product/constituent mass balance | `ghg-product-2011` |
| calc_device | tablet, scale, couch | All-user Q_device=(h_active_all+h_idle_all)*(d/H), H>0, or direct-F Q_device=h_active_F+h_idle_F without another share; mixed pools are disjoint. Result is cohort_attributed device*h, including opening in-use asset responsibility. With evidenced H_life>0 and matched driver/idle convention, expanded B_attr=B_life*Q_device/H_life is an alternative to native service q/R, never both or another life division. Across all users/periods cumulative sum(Q_device/H_life)<=1 with closure at 1 including assigned idle/early retirement. Unknown life requires an explicit evidence/uncertainty scenario pending review, no default life. Preserve original shares/revision history and reassess remaining shares on changes. | cp_tablet; cp_scale; cp_couch | Q_device device*h OR B_attr | `ghg-product-2011` |
| calc_building | building | All-user pool Q_area=A_all*y_W*(d/H), H>0; direct-F Q_area=sum A_F*y_F without another share. With full-asset A_all>0 and actual/evidenced life L>0 choose native Q_area service or B_attr=B_life*Q_area/(A_all*L), not both or another life division. All-user/all-period cumulative shares<=1 with closure at 1, reserved/idle/early-retirement responsibility and historical revisions retained. Unknown lifetime remains a declared pending-review scenario; no fixed area/life per therapy. | cp_building | Q_area m2*year OR B_attr | `ghg-product-2011` |
| calc_laundry | laundry | q_laundry=sum actual dry towel kg submitted per wash cycle, with actual shared-load responsibility, supplier R/dry-mass/covered stages matched. Textile manufacture/replacement/retirement is not laundering: if included, use a separate exact textile product/lifetime-equivalent ledger including opening in-use towels and actual/evidenced total life uses, cumulative shares<=1 with closure at 1, unknown-life scenarios and preserved revisions; physical new purchases and current physical disposal are not added again after lifecycle allocation. Complete textile/laundry bundles versus split life/wash stages are exclusive. No assumed towel or wash count per session. | cp_laundry | q_attr dry textile kg | `ghg-product-2011` |
| calc_transport | travel | q_vehicle_attr=sum_leg km_leg*a_legF, using actual causal route/stop responsibility a_legF=d_legF/H_leg, H_leg>0 and shares across beneficiaries sum to 1. Keep multi-client routes, actual mode, failed access and assigned return/deadhead; multiple tasks/participants at a stop do not duplicate the full trip. Result is already F attributed. Whole purchased transport q/R or own vehicle/fuel/power/capital/emission expansion are exclusive per leg/stage. Any own combustion needs actual fuel/composition/carbon bridge and separate substance emissions; do not infer avoided travel by assuming remote and physical interventions are equivalent. | cp_travel | q_attr vehicle*km | `ghg-product-2011` |
| calc_digital | video | q_session=sum actual supplier-compatible connected session minutes with mapped participants/endpoints; retries/setup/failed-contact/readiness resources are retained to supplier coverage or separately evidenced native stages. One session is not one unit per participant or stream. Actual device, network, compute, storage and retention native units/R must be matched; additional channels are separate actual exchanges, no assumed bytes/replication or message-to-service conversion. Result state is explicit; any already per_F quantity bypasses another N_F division. | cp_video; cp_tablet | q_attr session*min | `ghg-product-2011` |
| calc_waste | needle_waste, swab_waste, oil_waste, paper_waste | Waste_i=actual gross_i-container_tare_i-nonselected_components_i or verified count*unit mass; contamination/moisture/composition and treatment match. Retained oil/solution in wipes is attributed once between solid and liquid streams. Physical current disposal and lifecycle-attributed reusable-product retirement have distinct ledgers/views; complete lifecycle treatment and split disposal are not both added. Each actual sharp, metal/polymer, clinical/chemical/ordinary waste, container and packaging component has its own atomic identity; no collection flow or automatic recycling credit. | each exact waste protocol | specific waste kg | `ghg-product-2011` |
| calc_liquid | wastewater | Measured washing-drain mass or sum actual input liquid masses minus retained-in-material, collected separate oil/chemical waste, transfer, storage change and evidenced loss. Convert each volume by its own state/composition density; do not assume mixed-liquid volume additivity or water density for oils. Unknown/negative residual remains unresolved; substance-specific elementary release needs actual quantity/fate/compartment and its own row. Treatment supplier stages are not repeated as foreground emissions. | cp_water; cp_handrub; cp_wastewater; cp_lavender_oil; cp_oil_waste | drain kg | `ghg-product-2011` |
| supplier_scale | all inventory rows | Record finite positive native supplier R, unit U, actual function/formulation, quality/capacity and covered stages. q must match dimension and service/material meaning; cross-dimension conversion requires actual evidence, otherwise pending. Raw cohort route B_cohort=B_R*(X_attr/R), B_perF=B_cohort/N_F once. Already per_F route B_perF=B_R*(x_perF/R) with no further N_F division. Same-stage routes are exclusive; R is not assumed 1, and device count/hour, kg, trip/km or therapy unit are not interchangeable. Native-service vector and alternative expanded lifecycle B_attr are not additive. Exclude covered-stage overlaps before scaling. | each actual supplier protocol; quantity_state; N_F | B_perF | `ghg-product-2011` |
| normalize_service | all inventory rows | For one homogeneous qualified residual-category F, N_F>0 counts actual completed defined delivery endpoints, not improvement/safety/success. For a bounded course, completion/termination and actual prescribed/planned versus delivered tasks/sessions and follow-up are declared; complete-course burden traces all linked resources across windows/providers and is not a fixed session multiplier or annual-resources/discharge ratio. Session and course remain separate F results. Raw reference output=N_F Item(s), normalized=N_F/N_F=1 Item(s), never literal 1/N_F. Nonreference raw cohort X_attr/N_F once; already per_F remains unchanged. Failed/partial/cancelled work, readiness and actual adverse-event/escalation resources retain their responsibility but do not fabricate completed F units. | cp_service; all native protocols | native quantities per one defined F | `ghg-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | reference_service | Retain modality/functional need, recipient baseline, actual task/quality/duration and professional responsibility; unlike therapies or channels do not become comparable because both are counted as 1. Clinical safety/effectiveness/equivalence require separate evidence; statistical inclusion, low materials or dilution is not endorsement. | `unsd-cpc3-2025`; `nccih-acupuncture`; `nccih-homeopathy` |
| dq_trace | all inventory rows | Representative observation by actual workload/season/case mix; disclose sample size, unknown identity/fates, life/driver scenarios, failures/adverse-event and follow-up scope, estimates and uncertainty. No fixed session length, course size, needle/oil/remedy amount or environmental factor inferred from a label. Protect recipient privacy. | `ghg-product-2011` |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_applicability | reference_service | Require qualified non-doctor responsibility, actual human paramedical function, no more specific category and explicit F need/task/quality/duration/channel. Health/wellness branding, physician activity, retail or ordinary teaching/fitness is not automatic residual-class output. | `unsd-cpc3-2025` |
| validate_pipeline | all inventory rows | Require positive N_F and actual task completion, raw versus attributed versus per_F state, one physical share, actual dimension-matched positive supplier R, one normalization and nonduplicated supplier/asset/stock/waste stages. Session/course count conversion requires actual history, not a generic multiplier. Unexplained/negative material balances or unknown applicable routes remain blockers, not clipped or not_applicable. | `ghg-product-2011` |
| validate_identity | all inventory rows | Before UUID-bound handoff verify each atomic flow, type, official localized name and property/unit chain against actual direct records. Reference product remains unresolved under the candidate contract; quantity properties do not substitute for identity. Machine pass does not establish identity completeness, scientific/clinical approval or safe/effective treatment. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional homogeneous residual paramedical service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched actual F resource modelling after applicability/study/identity review |
| excluded_use | Clinical endorsement/prescribing; arbitrary wellness catalog; therapeutic interchangeability; avoided-medical-care credit; universal modality footprint |
| required_metadata | All qualifiers; F/N_F/W; residual justification; actual session/course/channel/tasks; qualification/evidence limits; stock/assets/fates; supplier R/native state/stages |
| required_quality_disclosure | Safety/effectiveness separate from inventory; missing applicable identities/data/stages; incomplete/adverse/follow-up responsibilities; scenarios/uncertainty and comparability limits |
| update_trigger | Actual function/qualification/task/need/modality/course/channel, formulation/device/supplier, asset life, travel or fate changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF 509 (93199) and 506–510 neighbors. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full residual category, all five source examples, qualified non-doctor note and adjacent distinctions |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), PDF 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service unit/boundary/allocation only; native equations and capital/digital/travel/fate choices are authored extensions |
| who-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste/Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual sharps/chemical/other waste segregation and treatment; no universal healthcare quantity range adopted |
| nccih-acupuncture | official_guidance | NCCIH Acupuncture: Effectiveness and Safety, What is acupuncture?/Is acupuncture safe? https://www.nccih.nih.gov/health/acupuncture-effectiveness-and-safety | Actual needle/electrical-stimulation method examples and source-specific safety/evidence boundaries, not a universal dose/needle count or comparative efficacy factor |
| nccih-homeopathy | official_guidance | NCCIH Homeopathy, What is homeopathy?/effectiveness and safety sections. https://www.nccih.nih.gov/health/homeopathy | Different physical formulation/carrier possibilities, evidence/safety limitations and prohibition on inferring zero material or efficacy from dilution; no recipe or regulatory claim adopted |
