---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.specialized-medical-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Specialized medical services

## 1. Scope and Applicability

This category covers specialized medical consultations (including paediatrics, gynaecology-obstetrics, neurology, psychiatry and surgical consultation), outpatient treatments such as dialysis, chemotherapy, insulin therapy, respiratory and radiation treatment and similar services, and analysis/interpretation of medical images including x-rays, ECGs and endoscopies. It spans specialist practices, outpatient clinics, homes, firms, schools, telephone and Internet delivery across providers and brands. No diagnosis, equipment model or one treatment example defines the whole category. Exclude hospital inpatient services (9311), childbirth by qualified non-doctors (93191), independently supplied medical laboratory services (93195), and diagnostic imaging acquisition without analysis/interpretation (93196). General medical services (93121) and dental services (93123) remain distinct. Integrated acquisition/lab/treatment inputs can support a selected specialist service but do not become additional 93122 outputs merely by being purchased. [unsd-cpc3-2025]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.specialized-medical-services |
| classification_refs | CPC 3.0: 9 Community, social and personal services > 93 Human health and social care services > 931 Human health services > 9312 Medical and dental services > 93122 Specialized medical services |
| covered_products | All explicitly qualified specialist consultation, treatment and medical-image interpretation profiles |
| excluded_products | 9311; 93191; 93195; 93196 without interpretation; general/dental care |
| representative_product | One declared homogeneous specialist service profile F |
| production_route | Referral/assessment > actual selected consultation/treatment/interpretation > documented delivery endpoint |
| market_state | Delivered qualified service; not assumed cure or comparable clinical efficacy |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide exactly one selected profile F: consultation, a defined treatment session, a complete defined course, or a medical-image interpretation report |
| How much | 1 Item(s), one completed and documented F service unit; profile types and modalities are not interchangeable |
| How well | Declare specialty, clinical function/indication, case mix/severity/age, delivery channel, treatment regimen/formulation/device/quality and report/endpoint definition; no clinical superiority inferred |
| How long or cycle | Record actual event duration or full start-to-end course/cycle including planning, preparation, monitoring and declared follow-up; retain W and cross-window resource attribution |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified specialized medical service unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | profile F; specialty/indication/case mix; consultation/session/course/report endpoint; actual channel/location; duration; treatment formulation/dose/quality; prescribed versus delivered course/fractions; acquisition-versus-interpretation boundary; referral/partial-provider stage map; W/N_F; failures/partial work; supplier stages; assets/allocation; travel; uncertainties/outcomes |

Each data package must carry all applicable required qualifiers. The service product UUID is unresolved. Verified count property/group quantify the explicitly defined service unit only and never substitute for product-flow identity. A consultation, dialysis session, infusion session, radiation fraction, complete course and signed interpretation report must be separate F datasets/results; do not sum them as equivalent counts or infer cross-profile conversion.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | N_F>0 is the deduplicated count of actually completed F endpoints. Acceptance means delivery of the specified medical service/report, not recovery or normal findings. Partial/cancelled work contributes resource burdens but no complete unit; disclose it separately. One actual remote interaction is not one unit per endpoint or participant. |
| course_scope | reference_service | Qualified service count | Item(s) | Define session and complete course separately, with actual regimen, prescribed/delivered doses/fractions and clinical completion/termination endpoint. Full-course burden needs complete linked resources across all sessions/providers and observation windows; no annual-resources/course-discharge shortcut and no assumed sessions per course. |
| power_unit | support_power, dialysis_power, radiation_power, concentrator_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Recorded AC kWh*3.6=MJ once; geography, provider, voltage and mix are not established by the generic electricity flow. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared referral/assessment and selected service responsibility; record which prior diagnostics, preparation and equipment are supplied |
| starting_condition_role | Functional service entry, not a reason to zero upstream procurement/capital or preparation |
| product_classification_scope | CPC 3.0 93122 |
| recursive_input_rule | Bound purchased specialist modules by exact function/unit/quality/provider stages and stop recursion at the verified module. Partial supplier services remain partial inputs; never label the same purchased/reporting stage twice as output. |
| upstream_dataset_requirement | Matched material/formulation, energy/water, equipment/building, ICT, travel and treatment datasets with source stage coverage |
| disclosure | Service profile, actual route, facility/home/remote scope, acquisition/report split, incomplete services, course endpoints, capital, outsourcing and unresolved identities |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_profiles | delivery | Consultation output requires a documented specialist assessment/advice/plan delivery; interpretation output requires the identified image/trace set, modality, signed/authorized analysis/report and recipient endpoint. Mere image acquisition or lab measurement is not this output. Treatment output records actual delivered session or specifically defined complete course. | `unsd-cpc3-2025` |
| sb_resources | all inventory rows | Include preparation, delivery, monitoring/recovery, drugs/formulations, actual water treatment, consumables, equipment/building lifecycles, utilities, actual transport and waste treatment attributable to F. ICT and home resources require actual shared-use attribution. Acquisition/planning/laboratory inputs may be integrated or purchased with scope/unit matched; prevent overlap between supplier modules and foreground resources. | `ghg-product-2011`; `niddk-hemodialysis`; `nci-chemotherapy`; `nci-radiotherapy` |
| sb_allroutes | all inventory rows | Cards below are concrete conditional examples, not a fixed treatment recipe or exhaustive identity list. All actual therapies, including peritoneal dialysis or other renal replacement, oral/injected medicines, respiratory devices, radiation technologies and specialty procedures remain in category when the UN boundary applies. Add each real material, formulation, fuel, refrigerant, device service, waste and substance-specific elementary emission as its own atomic exchange and specific protocol. Physically absent routes require evidence for not_applicable; applicable unmeasured/unknown routes remain missing, never zero. | `unsd-cpc3-2025`; `who-waste-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| support | Shared clinical support | required | Actual physical support required by the selected profile | foreground | 1 Item(s) |
| delivery | Specialist service delivery | required | Selected F profile | foreground | 1 Item(s) |
| dialysis | Dialysis pathway | conditional | Actual dialysis treatment | foreground | 1 Item(s) |
| drugs | Medicine preparation and administration | conditional | Actual medicine/formulation use | foreground | 1 Item(s) |
| radiation | Radiation treatment pathway | conditional | Actual radiation treatment | foreground | 1 Item(s) |
| respiratory | Respiratory therapy pathway | conditional | Actual respiratory therapy | foreground | 1 Item(s) |

### Process: Shared clinical support (`support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`support_power`)

Actual specialist delivery/support including interpretation workstations, remote terminals and idle loads; exclude separately metered treatment electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support_power`
- Sources: `ghg-product-2011`

###### Purchased hot-water heat (`heat`)

When delivered heat is purchased; do not duplicate supplier fuel.

- Selected flow: Purchased hot-water heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_heat`
- Sources: `ghg-product-2011`

###### Potable tap water (`water`)

Actual non-dialysis support water; dedicated dialysis water is separately accounted.

- Selected flow: Potable tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`

###### Sodium hypochlorite aqueous disinfectant (`cleaner`)

Only when this formulation is used; other disinfectants each require another atomic row.

- Selected flow: Sodium hypochlorite aqueous disinfectant
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cleaner`
- Sources: `who-waste-2024`

###### Nitrile examination glove (`glove`)

Actual use; distinguish ordinary, infectious and cytotoxic-contaminated disposal routes.

- Selected flow: Nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_glove`
- Sources: `ghg-product-2011`

###### Polypropylene syringe barrel (`syringe`)

Actual injection/infusion use; needle, seal and packaging are separate exchanges.

- Selected flow: Polypropylene syringe barrel
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_syringe`
- Sources: `ghg-product-2011`

###### Specialist clinical building service (`building`)

Clinic, treatment rooms and actual remote/home attributed space; all life stages.

- Selected flow: Specialist clinical building service
- Flow property / unit: Area-time / m2*year
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

###### Patient road transport service (`travel`)

When attributable travel is in scope, record actual vehicle mode and shared/empty legs; staff/visitor travel separately disclosed.

- Selected flow: Patient road transport service
- Flow property / unit: Vehicle-distance / vehicle*km
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`

###### Video consultation transmission service (`remote_link`)

Only actual video consultations or remote interpretation transfer using this service; phone-only and other ICT services separate.

- Selected flow: Video consultation transmission service
- Flow property / unit: Session-time / session*min
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_remote_link`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Clinical sanitary wastewater (`support_wastewater`)

Actual sanitary stream, excluding separately recorded dialysis effluent.

- Selected flow: Clinical sanitary wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support_wastewater`
- Sources: `who-waste-2024`

###### Used hypodermic steel needle (`sharps`)

When used; segregate cytotoxic-contaminated needles if present.

- Selected flow: Used hypodermic steel needle
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sharps`
- Sources: `who-waste-2024`

###### Waste corrugated cardboard (`cardboard`)

Actual cardboard packaging waste only; no automatic avoided-production credit.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cardboard`
- Sources: `who-waste-2024`

### Process: Specialist service delivery (`delivery`)

#### Outputs

##### Product flows

###### Qualified specialized medical service unit (`reference_service`)

One selected homogeneous profile; raw output=N_F service units and normalized output=N_F/N_F=1 Item(s).

- Selected flow: Qualified specialized medical service unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reference_service`
- Sources: `unsd-cpc3-2025`

### Process: Dialysis pathway (`dialysis`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`dialysis_power`)

Actual dialysis machine and on-site water treatment, preparation/disinfection, monitoring and assigned idle.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_dialysis_power`
- Sources: `niddk-hemodialysis`

###### Potable tap water for dialysis purification (`dialysis_feedwater`)

Only on-site purification feed; split product water and reject quantities; no simultaneous purchased-purified-water representation of the same water.

- Selected flow: Potable tap water for dialysis purification
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_dialysis_feedwater`
- Sources: `niddk-hemodialysis`

###### Purified water for haemodialysis (`purified_water`)

Purchased purified-water route only; supplier stages and exact quality must match. On-site internal product water is not a second external input.

- Selected flow: Purified water for haemodialysis
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_purified_water`
- Sources: `niddk-hemodialysis`

###### Sodium bicarbonate powder (`bicarbonate`)

Only actual on-site preparation with this constituent; exact purity/formulation declared.

- Selected flow: Sodium bicarbonate powder
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_bicarbonate`
- Sources: `niddk-hemodialysis`

###### Haemodialysis acid concentrate (`acid_concentrate`)

Actual formulated acid concentrate with declared composition/dilution; not a generic chemical selector.

- Selected flow: Haemodialysis acid concentrate
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_acid_concentrate`
- Sources: `niddk-hemodialysis`

###### Ready-to-use haemodialysis solution (`premixed_dialysate`)

Purchased premix route only; each exact composition is separate; do not also add its supplier-covered water or components.

- Selected flow: Ready-to-use haemodialysis solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_premixed_dialysate`
- Sources: `niddk-hemodialysis`

###### Polysulfone haemodialyzer (`dialyzer`)

The card takes F-cohort attributed new-filter manufacturing equivalent Q_filter_equiv, including opening in-use filter shares. Physical new-stock consumption P_new is reconciliation only, never an additional manufacturing amount. Each actual filter technology is separately identified, with actual/evidenced reuse life and allocation revisions.

- Selected flow: Polysulfone haemodialyzer
- Flow property / unit: Number of filters / Item(s)
- Amount rule: F cohort new-filter-equivalent quantity divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_dialyzer`
- Sources: `niddk-hemodialysis`

###### PVC haemodialysis bloodline tubing (`dialysis_tube`)

Actual PVC bloodline only; needles, other polymers and packaging separate.

- Selected flow: PVC haemodialysis bloodline tubing
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_dialysis_tube`
- Sources: `niddk-hemodialysis`

###### Haemodialysis machine service (`dialysis_machine`)

Only when this actual device route is used; manufacture, maintenance, retirement and assigned idle are retained once.

- Selected flow: Haemodialysis machine service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_dialysis_machine`
- Sources: `niddk-hemodialysis`

#### Outputs

##### Waste flows

###### Spent haemodialysis solution (`spent_dialysate`)

Actual drained dialysate, separate from RO reject and sanitary wastewater; classify contamination and destination.

- Selected flow: Spent haemodialysis solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_spent_dialysate`
- Sources: `niddk-hemodialysis`

###### Reverse-osmosis reject water (`ro_reject`)

Only on-site RO reject; document any reuse destination without claiming automatic freshwater credit.

- Selected flow: Reverse-osmosis reject water
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ro_reject`
- Sources: `niddk-hemodialysis`

###### Used polysulfone haemodialyzer (`used_dialyzer`)

The card takes Q_filter_waste_attr, lifecycle disposal mass attributed to the same F cohort. Actual-period physical retirement M_ret is reported in a separate ledger and not added. If the complete filter lifecycle module includes this disposal, do not add this split disposal background.

- Selected flow: Used polysulfone haemodialyzer
- Flow property / unit: Mass / kg
- Amount rule: F cohort lifecycle-attributed disposal mass divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_used_dialyzer`
- Sources: `who-waste-2024`

### Process: Medicine preparation and administration (`drugs`)

#### Inputs

##### Product flows

###### Doxorubicin hydrochloride injection (`doxorubicin`)

Conditional example only when this finished formulation is used, never a recommended regimen. Each other chemotherapy drug/formulation has its own row.

- Selected flow: Doxorubicin hydrochloride injection
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_doxorubicin`
- Sources: `nci-chemotherapy`

###### Sodium chloride 0.9% infusion solution (`saline`)

Actual diluent/flush/support solution, separately from chemotherapy product; other concentrations separate.

- Selected flow: Sodium chloride 0.9% infusion solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_saline`
- Sources: `nci-chemotherapy`

###### Human insulin injection (`insulin`)

Conditional actual formulation for insulin therapy; exact strength declared; other insulin products separate.

- Selected flow: Human insulin injection
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_insulin`
- Sources: `unsd-cpc3-2025`

###### PVC intravenous infusion tubing (`infusion_tube`)

Actual infusion polymer; drug residue and non-PVC components tracked separately.

- Selected flow: PVC intravenous infusion tubing
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_infusion_tube`
- Sources: `nci-chemotherapy`

###### Medical infusion-pump service (`infusion_pump`)

Only when this actual device route is used; manufacture, maintenance, retirement and assigned idle are retained once.

- Selected flow: Medical infusion-pump service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_infusion_pump`
- Sources: `nci-chemotherapy`

#### Outputs

##### Waste flows

###### Discarded doxorubicin hydrochloride injection (`doxorubicin_waste`)

Actual unused/expired solution and defined drug residual stream; other cytotoxic formulations separate.

- Selected flow: Discarded doxorubicin hydrochloride injection
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_doxorubicin_waste`
- Sources: `who-waste-2024`

###### Doxorubicin-contaminated PVC infusion tubing (`cytotoxic_tube`)

Actual contaminated tubing stream; dry polymer and retained drug mass reconciled to avoid duplicating liquid waste.

- Selected flow: Doxorubicin-contaminated PVC infusion tubing
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cytotoxic_tube`
- Sources: `who-waste-2024`

### Process: Radiation treatment pathway (`radiation`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`radiation_power`)

Actual radiation machine, cooling, planning, positioning/verification and assigned standby; not prescribed-dose energy as a proxy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_radiation_power`
- Sources: `nci-radiotherapy`

###### Medical linear-accelerator service (`linac`)

Actual linac route only; proton, electron, sealed-source and brachytherapy technologies require their own atomic equipment/source and waste rows when applicable.

- Selected flow: Medical linear-accelerator service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_linac`
- Sources: `nci-radiotherapy`

###### Polycaprolactone immobilization mask (`mask`)

Only if this actual patient-specific material is used; other supports/materials separately named.

- Selected flow: Polycaprolactone immobilization mask
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mask`
- Sources: `nci-radiotherapy`

### Process: Respiratory therapy pathway (`respiratory`)

#### Inputs

##### Product flows

###### Medical oxygen gas (`oxygen`)

This product-input card records ONLY supplier-origin medical oxygen consumed across the external boundary. On-site-produced oxygen is an internal transfer/physical reconciliation and never binds the same kg to external oxygen-production background; actual production electricity, equipment and other resources are separate. Hybrid mode separates origins; no duplicate representation of the same kg.

- Selected flow: Medical oxygen gas
- Flow property / unit: Mass / kg
- Amount rule: Attributed external oxygen only divided by N_F, per reference flow; internal production is not this card
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_oxygen`
- Sources: `unsd-cpc3-2025`

###### Salbutamol nebulizer solution (`salbutamol`)

Only actual formulation used; other inhaled medicines/propellants have separate atomic identities.

- Selected flow: Salbutamol nebulizer solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_salbutamol`
- Sources: `unsd-cpc3-2025`

###### PVC oxygen mask (`oxygen_mask`)

Only actual PVC interface; tubing and other materials recorded separately.

- Selected flow: PVC oxygen mask
- Flow property / unit: Mass / kg
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_oxygen_mask`
- Sources: `unsd-cpc3-2025`

###### Medical nebulizer service (`nebulizer`)

Only when this actual device route is used; manufacture, maintenance, retirement and assigned idle are retained once.

- Selected flow: Medical nebulizer service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_nebulizer`
- Sources: `unsd-cpc3-2025`

###### Electricity, alternating current (`concentrator_power`)

On-site production route only: meter actual generation, standby and auxiliary electricity and assign once to F, excluding support-meter overlaps and supplier-covered stages.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_concentrator_power`
- Sources: `ghg-product-2011`

###### Medical oxygen-concentrator service (`concentrator`)

On-site production route only: attribute device manufacture, maintenance, retirement and idle once from the actual lifetime service ledger; never also bind internal oxygen to external production background.

- Selected flow: Medical oxygen-concentrator service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed native exchange amount divided by N_F, per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_concentrator`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_subdivide | all inventory rows | Avoid allocation by direct patient/profile and submeter attribution first. Shared residual uses measured causal physical drivers per calc_share, including support/idle burden. Distinct F profiles retain separate results; count share alone cannot establish equal clinical resource intensity. Economic fallback requires justified inability to use physical relationships and sensitivity disclosure. | `ghg-product-2011` |
| alloc_partial | all inventory rows | Map referral/provider stages once. A referring consultation and a separately delivered treatment/report are distinct functions, not duplicate completion of the same F. Purchased acquisition/lab/ICT/dialysis/infusion/radiation modules must state covered stages; choose their bundle or disaggregated resources without duplicate manufacture, water, drug, energy or disposal. No default credits for treatment success, fewer sessions, freed appointments or shortened courses. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_support_power | support | support_power | Measured activity with calculated normalization | meter start/end kWh; treatment submeter overlaps; standby; physical driver d/H; supply boundary; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Calibrated AC metering; calc_power, subtract overlapped submetered loads once | MJ | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_heat | support | heat | Measured activity with calculated normalization | thermal meter start/end; unit factor; delivery boundary; d/H; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Read thermal meter and factor to MJ; calc_meter | MJ | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_water | support | water | Measured activity with calculated normalization | water meter m3; density rho at recorded temperature; d/H; excluded dialysis meter; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Meter volume or weighed mass; calc_water; no duplicate dialysis feed | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_cleaner | support | cleaner | Measured activity with calculated normalization | solution concentration; stock open/close; receipts; unused returns; solution mass/density; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Reconcile formulation stock; calc_material; active chlorine is not solution mass | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_glove | support | glove | Measured activity with calculated normalization | used count; unused returns; dry unit mass; contamination/fate; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Stock/count reconciliation and unit-mass weighing; calc_material | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_syringe | support | syringe | Measured activity with calculated normalization | used barrel count; barrel-only dry mass; stock/returns; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Weigh separated barrel or count times unit mass; calc_material | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_building | support | building | Measured activity with calculated normalization | asset; area A; evidenced life L; W overlap y; all-user driver d/H; lifetime stages; cumulative allocation ledger; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions; A_all/y_all OR direct-F area-time; cohort Q_area attribution state | Asset/life register; calc_building; native service or expanded lifetime inventory, choose one | m2*year | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_travel | support | travel | Measured activity with calculated normalization | trip ID; vehicle; loaded/return km; passenger-distance d/H; travel responsibility; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Dispatch/GPS/patient journey record; calc_transport; no assumed trip per service | vehicle*km | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_remote_link | support | remote_link | Measured activity with calculated normalization | session/transfer key; connected minutes; traffic/endpoints; supplier covered stages; terminal allocation; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Match bounded transmission dataset unit and delivery boundary; calc_remote; avoid counting endpoints covered by supplier twice | session*min | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_support_wastewater | support | support_wastewater | Measured activity with calculated normalization | meter/balance ID, inlet versus sewer measurement point, W; boundary_mode whole_site_total OR isolated_non_dialysis; actually included streams/prior deductions including calc_water feed-exclusion flag; mixed sewage net kg or each stream in m3 and rho_mix matching composition/temperature/state; disjoint separately booked dialysis streams actually included in total meter, same-W mixture kg and required water component; complete incoming/outgoing mixtures, storage change, nonsewer/reuse/separately collected liquids; actual solution water contents, evidenced water mass fraction w_H2O or complete M_nonwater, residual/uncertainty and treatment; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Use calc_wastewater mixture mass/composition bridges and exclusive total meter OR isolated non-dialysis path; deduct dialysis only once when actually included and on the same native basis, never again from isolated or calc_water feed-excluded support water ledger; retain quantity_state/stage evidence, no implied pharmaceutical emission factor | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Metercoverage/prior-deduction/included separated-dialysis evidence; eachstream matchedmixturedensity or complete water/nonwater bridge; one deduction/attribution/normalization; missing composition/residual/uncertainty/supplier stage evidence remainsgap |
| cp_sharps | support | sharps | Measured activity with calculated normalization | needle-specific gross mass; tare; nonneedle parts; classification; disposal manifest; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Net weighing or needle count times unit mass; calc_waste | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_cardboard | support | cardboard | Measured activity with calculated normalization | net dry kg; tare; moisture; recycling/disposal receipt; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Segregated weighing and fate reconciliation; calc_waste | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_reference_service | delivery | reference_service | Measured activity with calculated normalization | profile F; unique service key; completion/report acceptance; cancellations/partial work; modality; start/end; referral/provider-stage map; F; W; N_F | Deduplicate actual delivered service endpoints using cp_service; count clinical delivery, not clinical cure | Item(s) | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | Raw output=N_F Item(s); normalized N_F/N_F=1 Item(s); never divide literal 1 again | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_dialysis_power | dialysis | dialysis_power | Measured activity with calculated normalization | dialysis/water-treatment meters kWh; standby; dialysis path; d/H; support-meter overlap; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Calibrated metering and machine log; calc_power | MJ | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_dialysis_feedwater | dialysis | dialysis_feedwater | Measured activity with calculated normalization | feed volume V_feed; product V_p; reject V_r; flush V_f; rho; state; d/H; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Meter water-treatment balance; calc_dialysis_water | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_purified_water | dialysis | purified_water | Measured activity with calculated normalization | delivered kg or volume/rho; batch; water specification; supplier stages; d/H; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Delivery/volume-density reconciliation; calc_dialysis_water | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_bicarbonate | dialysis | bicarbonate | Measured activity with calculated normalization | batch; powder kg; stock open/close; receipts/returns; prepared dialysate volume; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Stock balance and mixing log; calc_dialysate; other constituents separately | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_acid_concentrate | dialysis | acid_concentrate | Measured activity with calculated normalization | specific formulation; concentrate volume/rho or kg; mixing ratio; stock/returns; output volume; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Supplier formulation and stock/mixing reconciliation; calc_dialysate | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_premixed_dialysate | dialysis | premixed_dialysate | Measured activity with calculated normalization | formulation; delivered kg; stock/returns; supplier stages; administered/discarded volumes; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Stock and supplier boundary reconciliation; calc_dialysate | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_dialyzer | dialysis | dialyzer | Measured activity with calculated normalization | filter ID; specification; new filters; actual reuse cycles; disinfection stages; supplier lifecycle; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions; opening in-use IDs; per-filter u_jF and H_j; separate unused-purchase/in-use/retired ledgers; cumulative shares and life revisions; manufacture/disposal module stages | Physical purchase ledger is reconciliation only; card uses calc_filter F-cohort Q_filter_equiv, not P_new; include opening in-use share and normalize once | Item(s) | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_dialysis_tube | dialysis | dialysis_tube | Measured activity with calculated normalization | used length/count; PVC-only mass per unit; returns; reuse status; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Material stock/count conversion; calc_material | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_spent_dialysate | dialysis | spent_dialysate | Measured activity with calculated normalization | drain volume/rho; patient net ultrafiltration; prepared/supplied volume; retained volume; treatment route; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Drain meter or documented fluid balance; calc_dialysis_water; ultrafiltrate is not purchased feedwater | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_ro_reject | dialysis | ro_reject | Measured activity with calculated normalization | reject/flush volume; rho; reuse versus sewer destination; water balance; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Meter separate reject stream and reconcile feed balance; calc_dialysis_water | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_used_dialyzer | dialysis | used_dialyzer | Measured activity with calculated normalization | retired filter ID/count; actual net filter mass; retained liquid; contamination; treatment; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions; physical M_ret; actual or reviewed-scenario m_retire_j per filter; F cohort a_jF; disposal-stage coverage | Separate physical retirement from calc_filter cohort lifecycle waste; card uses Q_filter_waste_attr, not an additional M_ret; complete supplier module and split disposal are exclusive | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_doxorubicin | drugs | doxorubicin | Measured activity with calculated normalization | formulation concentration; lot; stock/returns; opened volume; administered volume; discarded volume; formulation rho; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Pharmacy/compounding/dose logs reconciled; calc_drug, finished mass not API mass | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_saline | drugs | saline | Measured activity with calculated normalization | formulation; bag volume/rho; stock/returns; administered/discarded volume; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Reconcile solution stock and administration; calc_drug | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_insulin | drugs | insulin | Measured activity with calculated normalization | product/strength IU per mL; stock; opened/administered/discarded mL; density; returns; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | calc_drug; retain biological activity IU separately; never treat IU as mass without formulation bridge | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_infusion_tube | drugs | infusion_tube | Measured activity with calculated normalization | used count/length; PVC dry unit mass; contamination; stock/returns; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | calc_material and treatment-route log; avoid counting bloodline tubing as same item | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_doxorubicin_waste | drugs | doxorubicin_waste | Measured activity with calculated normalization | doxorubicin product lot; discarded mL/rho or net kg; disposal/return distinction; cytotoxic treatment manifest; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | calc_drug and calc_waste; retain treatment burden; manufacture already included in input once | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_cytotoxic_tube | drugs | cytotoxic_tube | Measured activity with calculated normalization | net tube kg; retained drug kg; disposal composition; manifest; non-PVC excluded; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Segregated weighing/composition and calc_waste; do not merge all cytotoxic waste | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_radiation_power | radiation | radiation_power | Measured activity with calculated normalization | treatment/planning/cooling meter kWh; room idle; fractions/beam-on time; d/H; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Machine/utility meter reconciliation; calc_power; dose is a clinical qualifier, not purchased MJ | MJ | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_linac | radiation | linac | Measured activity with calculated normalization | asset; effective lifetime H_life; service h_W; attributable idle h_idle; user share d/H; manufacture/maintenance/retirement; history ledger; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions; h_W_all/h_idle_all OR h_W_F/h_idle_F; disjoint all-user-pool/direct-F times; already attributed output Q_device | Asset and fraction logs; calc_equipment; count cooling/energy separately only if not supplier-covered; attribute once according to time mode; output enters direct without another s | device*h | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_mask | radiation | mask | Measured activity with calculated normalization | patient/course mask key; net material kg; actual use across fractions; retirement; waste route; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Measured material once over its actual use ledger; calc_material/course allocation | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_oxygen | respiratory | oxygen | Measured activity with calculated normalization | cylinder mass before/after; or volume V and reference p/T; density rho(p, T, purity); purge/loss; d/H; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions; purchased/on-site/hybrid mode; supplier-origin stock; separate Q_O2_ext/Q_O2_internal; production/delivery/device/power stage map | calc_oxygen puts ONLY external Q_O2_ext in this input card; on-site Q_O2_internal is physical reconciliation only, with separate real electricity/device resources; never two supply backgrounds for one kg | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_salbutamol | respiratory | salbutamol | Measured activity with calculated normalization | formulation concentration; stock; opened/administered/discarded volume; density; returns; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | calc_drug; no fixed respiratory-treatment recipe or dose | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_oxygen_mask | respiratory | oxygen_mask | Measured activity with calculated normalization | used mask count; PVC-only dry unit mass; reuse/disinfection; disposal; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions | Stock/count and material weighing; calc_material | kg | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_dialysis_machine | dialysis | dialysis_machine | Measured activity with calculated normalization | asset ID; actual treatment h_W; assigned idle h_idle; all-user d/H; evidenced H_life; covered life stages; cumulative allocation history; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions; h_W_all/h_idle_all OR h_W_F/h_idle_F; disjoint all-user-pool/direct-F times; already attributed output Q_device | Asset/event register and service-life evidence; calc_equipment; supplier bundle versus expanded lifecycle is mutually exclusive; attribute once according to time mode; output enters direct without another s | device*h | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_infusion_pump | drugs | infusion_pump | Measured activity with calculated normalization | asset ID; actual treatment h_W; assigned idle h_idle; all-user d/H; evidenced H_life; covered life stages; cumulative allocation history; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions; h_W_all/h_idle_all OR h_W_F/h_idle_F; disjoint all-user-pool/direct-F times; already attributed output Q_device | Asset/event register and service-life evidence; calc_equipment; supplier bundle versus expanded lifecycle is mutually exclusive; attribute once according to time mode; output enters direct without another s | device*h | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_nebulizer | respiratory | nebulizer | Measured activity with calculated normalization | asset ID; actual treatment h_W; assigned idle h_idle; all-user d/H; evidenced H_life; covered life stages; cumulative allocation history; F; W; N_F; quantity_state; attribution_mode; all-user-pool versus direct-F flag; prior-normalization proof; supplier R and U; function/quality/capacity; covered stages; stage-overlap exclusions; h_W_all/h_idle_all OR h_W_F/h_idle_F; disjoint all-user-pool/direct-F times; already attributed output Q_device | Asset/event register and service-life evidence; calc_equipment; supplier bundle versus expanded lifecycle is mutually exclusive; attribute once according to time mode; output enters direct without another s | device*h | Each event/meter interval; reconcile monthly and W | W=[t0,t1) | Declared selected F and provider stages | per reference flow | Native unit/state; stock/meter or service trace; overlap/uncertainty; supplier stage and physical-driver evidence |
| cp_concentrator_power | respiratory | concentrator_power | Measured activity with calculated normalization | concentrator ID; supply mode; dedicated kWh meter start/end; production/standby/auxiliary parts; hours and physical gas ledger; all-user d/H OR direct-F meter; support-meter overlap; quantity_state; supplier R and U; function/quality/capacity; covered stages; stage overlaps; F; W; N_F | Use actual kWh meter and calc_power; attribute F once, never infer energy from default oxygen rate/efficiency | MJ | Each event/meter interval; W reconciliation | W=[t0,t1) | Declared F and on-site oxygen system | per reference flow | Meter/life evidence; origin/stage map; attribution-state and supplier-R reconciliation |
| cp_concentrator | respiratory | concentrator | Measured activity with calculated normalization | concentrator ID; h_W_all/h_idle_all OR h_W_F/h_idle_F; evidenced H_life; all-user d/H; life manufacture/maintenance/retirement stages; cumulative allocation ledger; quantity_state; supplier R and U; function/quality/capacity; covered stages; stage overlaps; F; W; N_F | Use calc_equipment all-user-pool OR direct-F time route; native service and expanded lifetime representation are exclusive | device*h | Each event/meter interval; W reconciliation | W=[t0,t1) | Declared F and on-site oxygen system | per reference flow | Meter/life evidence; origin/stage map; attribution-state and supplier-R reconciliation |
| cp_service | delivery | profile_count | Service endpoint and stage ledger | F; service/course/referral key; provider stage; modality; actual start/end; completed/partial/cancelled; report recipient/signature; regimen/fractions; W; resource-link IDs | Deduplicate clinical records, appointment/treatment logs and report acceptance; trace cross-provider/cross-window course resources | Item(s) | Each actual service or course endpoint | W=[t0,t1) | One homogeneous selected F, no pooled profile count | N_F=count distinct completed selected F endpoints; raw output N_F Item(s) | Pseudonymous keys; source linkage; complete/terminated course distinction; missing/partial list |

### Calculation Rules

The formulas are PCR-authored foreground operational methods pending scientific review. Sources establish category, general LCA principles or possible treatment pathways, not universal clinical recipes. Every input is finite; masses/volumes/time/activities are nonnegative; densities, unit masses, life and total drivers are positive with matched F/site/substance/formulation/W. Unknown applicability, conversion or balance residual is a gap, not zero. First derive each native quantity, then allocate and normalize once. For any additional equipment, radiological source, fuel or refrigerant, add a specific atomic row and actual stock/charge/fate or carbon balance; do not infer elementary emissions from clinical dose or waste mass.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_share | all inventory rows | Each producer declares quantity_state and attribution_mode: pool_unallocated is an all-user native pool; cohort_attributed is native quantity already assigned to F; per_F is already normalized. For disjoint native pools only, s=d/H; X_attr=X_direct_F+s*X_shared_all, H>0 and 0<=d<=H; all-user shares sum to 1. X_direct_F is not multiplied by s. Exclude supplier-covered/already attributed activity from X_shared_all. An already attributed Q_device, Q_area, transport, filter equivalent, gas or other producer output enters as direct with remaining shared pool=0; do not apply another share. Use exchange-specific causal drivers and include assigned idle/reserved responsibility. A per_F quantity bypasses further attribution and N_F division; retain proof of its original attribution/normalization. | specific protocol; cp_service | X_attr | `ghg-product-2011` |
| calc_power | support_power, dialysis_power, radiation_power, concentrator_power | E=(meter_end_kWh-meter_start_kWh)*3.6 MJ/kWh; attribute by calc_share after one overlap subtraction. Direct MJ route is alternative. Verify rollover/signs and separate standby, treatment cooling and shared support. | cp_support_power; cp_dialysis_power; cp_radiation_power; cp_concentrator_power | E_attr MJ | `ghg-product-2011` |
| calc_meter | heat | Q=(meter_end-meter_start)*u_to_MJ, with documented positive unit conversion and delivered heat boundary; attribute by calc_share. Do not infer heat from water mass alone. | cp_heat | Q_attr MJ | `ghg-product-2011` |
| calc_water | water | m_water=(V_end-V_start)*rho in kg, volume in m3 and rho kg/m3 at matched conditions; rho>0. Use measured mass alternatively. Exclude separately accounted dialysis feed; attribute by calc_share. | cp_water | m_attr kg | `ghg-product-2011` |
| calc_dialysis_water | dialysis_feedwater, purified_water, spent_dialysate, ro_reject | For on-site purification m_feed=m_p+m_r+m_f+delta_storage_mass+unrecovered_loss_mass, using nonoverlapping measured mass terms. Derive each stream mass from its own measured volume and matched state/composition density, or direct weighing. Dialysis liquid mass balance m_drain=m_dialysate_supplied+m_patient_net_ultrafiltration+m_other_liquid_inputs-m_retained-m_other_outlets; do not infer purchased water from patient fluid or assume different liquid volumes are additive. Purchased purified water is an alternative external source for V_p, not duplicate on-site feed or purchased premix. Record actual route and all preparation, reject, flushing and disinfection resources; unresolved residual remains a gap. | cp_dialysis_feedwater; cp_purified_water; cp_spent_dialysate; cp_ro_reject | each native water/effluent kg | `ghg-product-2011` |
| calc_dialysate | bicarbonate, acid_concentrate, premixed_dialysate | For each exact component/formulation X=opening_stock+receipts-closing_stock-unused_returns-external_transfers, in its actual kg; volume uses formulation-specific density. Reconcile mixture output and preparation loss with recorded dilution/composition; no generic concentration or prescribed dose. Bought ready-to-use solution includes supplier-covered ingredients/water once; alternatively record each on-site component and actual purification/preparation energy, not both representations of the same supplied mixture. | cp_bicarbonate; cp_acid_concentrate; cp_premixed_dialysate | native formulation kg | `ghg-product-2011` |
| calc_drug | doxorubicin, saline, insulin, salbutamol, doxorubicin_waste | Per exact formulation/lot, Q_cons=opening_stock+receipts-closing_stock-unused_returns-external_transfers=Q_admin+Q_discard+evidenced_loss. For liquid volume in mL, m_formulation=Q_cons/1000*rho_kg_per_L, rho>0; measured formulation kg is an alternative. Opened volume=administered+discarded+evidenced_loss. API mg or insulin IU remain separate activity qualifiers and cannot replace finished product mass without the exact formulation bridge. Input includes discarded product manufacture once; waste adds actual treatment, not another manufacture. Returned reusable stock is not disposal. | cp_doxorubicin; cp_saline; cp_insulin; cp_salbutamol; cp_doxorubicin_waste | finished formulation kg; discarded formulation kg | `ghg-product-2011` |
| calc_material | cleaner, glove, syringe, dialysis_tube, infusion_tube, mask, oxygen_mask | X=opening_stock+receipts-closing_stock-unused_returns-external_transfers. Convert used count/length by measured positive material unit mass, or formulation volume by matched positive density. Patient-specific immobilization materials are booked once over actual course/use and allocated to its observed fractions with shares summing to 1; do not purchase a new mask per fraction unless actually consumed. Different polymers, drug residues, components and packaging are separate identities. | exchange-specific material protocol | native kg | `ghg-product-2011` |
| calc_filter | dialyzer, used_dialyzer | Keep three ledgers separate: (a) physical new/unused stock P_new=opening_unused+receipts-closing_unused-unused_returns-external_transfers, (b) every in-use filter ID including opening in-use stock, actual uses and retirement, and (c) current F lifecycle shares. P_new is a stock-control count, NOT the dialyzer input quantity and is never added again after lifetime allocation. For filter j, u_jF is the current F cohort actual use driver and H_j>0 is the same-driver total actual or evidenced lifetime use; a_jF=u_jF/H_j. The dialyzer card takes Q_filter_equiv=sum_j a_jF new-filter-equivalent Item(s), including opening in-use filters with u_jF>0 even if no new purchase occurs in W. Unused purchases create no F use share merely by being bought. Across all users/periods sum a_j<=1, with original allocation history and life/reuse revisions retained; unknown H_j requires an explicit evidence/uncertainty scenario pending review, never a default reuse count. Raw cohort Q_filter_equiv is normalized once by N_F. Physical retired waste M_ret=sum actual retired net filter masses is a separate stock/transfer record, not a second new-filter-equivalent or an extra lifecycle disposal charge. For the used_dialyzer inventory card use Q_filter_waste_attr=sum_j a_jF*m_retire_j (net retired/verified same-spec expected mass, separately declaring observed versus scenario values), then normalize once by N_F. Retained liquid is a distinct stream. Choose manufacture-only filter inventory plus this separately scoped disposal, OR a complete lifecycle filter module covering that disposal; never add both lifecycle treatment representations. Actual disposal in W can be reported separately as operational waste movement; it is not added again to cohort-attributed lifecycle disposal. Include actual cleaning/disinfection resources separately. An unused item still held for later use remains in stock. For verified loss or retirement before first use with no positive lifetime service driver, trace one physical item’s manufacturing burden and any actual separately scoped disposal to the evidenced responsibility pool. Reconcile returns, replacements and supplier-covered stages. Do not invent a use count or also charge a lifetime fraction for that same item. | cp_dialyzer; cp_used_dialyzer | F cohort new-filter-equivalent Item(s); lifecycle waste kg, separate from physical ledgers | `ghg-product-2011` |
| calc_oxygen | oxygen | For the SAME oxygen quantity, external supply and on-site production are mutually exclusive representations. External route: net supplier-origin gas consumed across the boundary is measured by cylinder mass loss with the same tare/cylinder or volume V*uV*rho(p, T, purity) in matched m3 and kg/m3, rho>0; reconcile supplier-origin stock, receipts and returns, purge/loss, then assign to F once. ONLY this external Q_O2_ext_attr may match external oxygen-production/supply background; do not add supplier stages twice. On-site concentrator route: Q_O2_internal is a separately logged internal physical transfer/balance quantity, NOT the oxygen product-input card and NOT multiplied by external oxygen-production background. Use actual concentrator_power and concentrator equipment service, assigning measured production/standby/resources to F once; add actual sieve/filter/maintenance materials as separate atomic rows when applicable. Match supplier modules to avoid duplicate electricity/device stages. Hybrid operation logs externally supplied and internally produced quantities separately, never both origins for the same kg. No default oxygen rate, purity, energy or production efficiency is assumed. | cp_oxygen; cp_concentrator_power; cp_concentrator | external Q_O2_ext_attr kg; internal physical balance not an external input | `ghg-product-2011` |
| calc_equipment | linac, dialysis_machine, infusion_pump, nebulizer, concentrator | Declare the time mode and disjoint populations explicitly. All-user pool route: Q_device=(h_W_all+h_idle_all)*s, s=d/H with H>0, where BOTH time fields cover every user of that pool. Direct-F route: Q_device=h_W_F+h_idle_F, with no s multiplication. A mixed route combines disjoint direct-F time and a separately measured all-user shared pool once via calc_share. Each result is cohort_attributed native device*h and is not shared again. Lifetime expansion is alternatively B_attr=B_life*Q_device/H_life, H_life>0, with matched use/idle convention. Native service Q_device and expanded B_attr are mutually exclusive; no second life division. Across all users/all periods cumulative sum(Q_device/H_life)<=1; reassess excess or life changes with original ledger/revisions retained. Declare manufacture, maintenance, retirement, source replacement and cooling stages. Apply separately to each actual device, including oxygen concentrator. | cp_linac; cp_dialysis_machine; cp_infusion_pump; cp_nebulizer; cp_concentrator | Q_device device*h OR expanded B_attr | `ghg-product-2011` |
| calc_building | building | For an all-user asset pool, Q_area=A_all*y_all*s in m2*year; A_all and y_all describe that full pool, s=d/H with H>0. For directly measured F area-time, Q_area=sum A_F*y_F including assigned idle/reserved space, with no additional s. Mixed direct/shared spaces must be disjoint and allocated once. The result is cohort_attributed and enters calc_share as direct with shared residual zero. With full-asset A_all>0 and evidenced life L>0, choose native Q_area service or alternative expanded B_attr=B_life*Q_area/(A_all*L), never both or another life division. Across every user/period cumulative sum(Q_area/(A_all*L))<=1; preserve history and reassess excess/life revisions. Declare construction, fit-out, maintenance, retirement and actual home/remote-space responsibilities. | cp_building | Q_area m2*year OR expanded B_attr | `ghg-product-2011` |
| calc_transport | travel | Q_vehicle=sum_leg km_leg*s_leg with s_leg=eligible passenger-distance/all-user passenger-distance (positive denominator), or documented dedicated-trip responsibility. Assign return/deadhead once with declared responsibility. Do not substitute patient-km for vehicle-km or add vehicle manufacture/fuel already inside a complete transport service. | cp_travel | Q_vehicle vehicle*km | `ghg-product-2011` |
| calc_remote | remote_link | Q_remote=sum eligible connected session minutes after service-key deduplication; document multi-party/endpoints and actual transmission module unit/quality. Network, server/storage and terminal lifecycles are bounded supplier modules or separate atomic resources with matched activity quantities; never assume every Internet channel has the same resource basis. Actual terminal/device idle shares follow the physical allocation ledger. | cp_remote_link | Q_remote session*min | `ghg-product-2011` |
| calc_wastewater | support_wastewater | This row is total mixed support sanitary wastewaterkg, not supplied water or watercomponentkg alone. First declare actual sewer-meter/balance boundary, W and prior deductions. Mixturemass is directly weighed or each actualstreamV_mix_m3*rho_mix_kg_per_m3,rho_mix>0 matching its composition/temperature/state, not cleanwaterdensity. Alternative: complete same-boundary mixturebalanceM_mix=sum incomingmixture mass-storageincrease-sum nonsewer outgoingmass, with complete disjoint water AND nonwater terms. A water balance first yields onlyM_water, covering all actual water-bearing inputs including formulation water once, water storage and nonsewer water; then evidenced same-mixture 0<w_H2O<=1 givesM_mix=M_water/w_H2O, or complete nonwater evidence givesM_mix=M_water+M_nonwater. Suppliedwatermeter alone does not prove all inputs complete. Two exclusive boundary routes: (A)If a whole-site total sewer meter or complete same-boundary balance actually includes separately booked dialysis streams, M_support=M_site_mix-sum actually included disjoint dialysisstreamM_dialysis_mix, sameW, eachstream first converted to matched mixture kg then deducted once, not assuming different liquid volumes additive; (B)For already isolated non-dialysis sewer submeter/balance, M_support=M_non_dialysis_mix, never deduct dialysis again. Supportwater from calc_water already excluding dialysis feed is an isolated water component basis; never subtract dialysis drain again, and still require the water-to-mixture bridge above. A water balance dialysis deduction can use only the same-boundary actually included water component, never subtract mixed effluentkg from waterkg; missing composition/coverage evidence remainsgap or requires measurement. Preserve existing calc_dialysis_water stream-mass balances including patientnetultrafiltration and onsite/purchased exclusivity; supplied water never substitutes that effluentbalance. Do not doublecount formulation/its water-nonwater components, reuse or separately collected waste liquids; COD/pollutant/element indicators are not totalnonwatermass. Follow quantity_state with calc_share and normalize_service once; no secondshare/division for attributed/per_F amounts. Retain boundary, density/composition, residual and uncertainty; unknown loss or a missing conversion cannot be treated as zero or not_applicable. Do not truncate a negative residual to zero; elementary pollutants still require substance-specific fate/compartment and separateatomicrow. | cp_support_wastewater | sanitary kg | `ghg-product-2011` |
| calc_waste | sharps, cardboard, doxorubicin_waste, cytotoxic_tube | Waste_i=gross_i-container_tare_i-nonselected_components_i or an independently evidenced count*unit-mass route; all terms finite, native mass nonnegative and contamination/moisture matched to treatment dataset. For contaminated tubing, record dry polymer and retained doxorubicin once in one documented mass composition; do not also add that retained liquid to discarded injection waste. Each actual pharmaceutical, polymer, infectious, radioactive and ordinary waste is separately identified; no aggregate medical waste selector or universal emission factor. Physical filter retirement weighing is evidence for calc_filter only; the used_dialyzer inventory card receives its lifecycle-attributed mass from calc_filter, without an extra physical M_ret under this rule. | each exact waste protocol | specific waste kg | `ghg-product-2011` |
| supplier_scale | all inventory rows | For each actual supplier inventory vector B_R, record native reference amount R, native unit U, exact function/profile, quality/capacity, boundary/covered stages, allocation history and whether the quantity is raw cohort or already per_F. R is finite and >0. The activity quantity must share U/function/quality/capacity/stages; a cross-dimension conversion requires actual evidence, otherwise review remains unresolved. Raw-cohort route: multiplier=X_attr/R, B_cohort=B_R*multiplier, B_perF=B_cohort/N_F once. Already-per-F route: x_perF=X_attr/N_F or a verified previously normalized quantity; multiplier=x_perF/R, B_perF=B_R*multiplier, with NO further N_F division. These are alternative paths for the same supplier stage, not additive. For equipment/building choose native service scaling or alternative expanded lifecycle B_attr, never both. Waste-treatment suppliers use their exact native waste quantity and composition, not an arbitrary service count. Record stage overlap exclusions before scaling. | each actual supplier protocol; quantity_state; N_F | B_perF | `ghg-product-2011` |
| normalize_service | all inventory rows | For the declared F, N_F=count unique completed service endpoints and N_F>0. For non-reference exchange i, intensity_i=X_attr_i/N_F. Reference raw output=N_F Item(s), normalized=N_F/N_F=1 Item(s); do not divide literal 1 again. W-based completion intensity includes attributable failed/partial workload disclosed separately; it is not a complete-course cohort footprint unless all linked course resources are included. For complete-course profile, count only explicitly defined completed courses and trace every session/provider/resource across windows; terminated courses have separate defined profiles/results. Every producer first declares quantity_state. pool_unallocated is assigned once to cohort_attributed, then divided by N_F once; cohort_attributed is not multiplied by s again; per_F must not be divided by N_F again. Supplier vectors reach per-F results by the two exclusive supplier_scale routes. | cp_service; exchange-specific protocols | Native exchange per reference flow; homogeneous F only | `ghg-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | all inventory rows | Representative observation covering actual seasons and case mix; disclose short windows, sample size, missing meters, supplier gaps, uncertainty and estimates. No universal quantity range, treatment dose, session length or session/course conversion is assumed. | `ghg-product-2011` |
| dq_clinical | delivery | Keep clinical indications, delivered quality and adverse outcomes separate from resource count; environmental intensity does not establish medical efficacy. Do not rank providers or delivery channels without matched service/endpoint/case mix/lifecycle boundaries. Protect patient privacy and retain inspectable deidentified links. | `unsd-cpc3-2025`; `ghg-product-2011` |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_profile | delivery | Require one explicit F, positive N_F, service-key/provider-stage deduplication and complete endpoint/qualifier records. Consultation, treatment sessions/courses and image interpretation cannot substitute for each other; acquisition-only/lab/inpatient output is outside this category. | `unsd-cpc3-2025` |
| validate_balance | all inventory rows | Reconcile units, stock changes, actual drug formulation, water/dialysate balances, patient fluid, supplier coverage, equipment life history and allocation before normalization. Any negative/unexplained residual or unknown applicable route remains a blocking study gap; do not clip or label it not_applicable. For support_wastewater verify mixture mass/composition bridge and total meter OR isolated non-dialysis boundary; deduct only actually included same-native-basis dialysis stream once, never subtract dialysis drain again from calc_water feed-excluded support water. Deduplicate water/mixture kg, different-density liquids, formulation components/reuse; missingmixturedensity/water fraction/nonwatercompleteness remainsgap. | `ghg-product-2011` |
| validate_identity | all inventory rows | Verify each atomic flow, type, official localized name and property/unit chain against direct records before UUID-bound delivery. Unresolved reference product identity remains declared; quantity property is not a product flow. Check each additional actual material, waste, radionuclide and elementary emission separately. Machine checks do not confer scientific approval or complete identities. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional homogeneous specialist service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched F service modelling after study/identity review |
| excluded_use | Clinical prescribing or efficacy claims; pooled incomparable counts; universal specialist service factors |
| required_metadata | All reference qualifiers; F and N_F; actual pathways; course/session distinction; partial/referral provider-stage map; native unit/stock/asset/allocation bridges |
| required_quality_disclosure | Missing identity/data/stages; clinical comparability; actual doses/quality; supplier overlap; capital; privacy; uncertainty |
| update_trigger | Profile, regimen, modality/channel, supplier, device life, formulation, energy/water or disposal route changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF pp. 507–509. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category and adjacent output boundaries |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, PDF pp. 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service unit/boundary/physical allocation only; clinical collection formulas and capital/ICT/travel extensions are PCR-authored methods |
| who-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste / Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Waste segregation and actual treatment; no global hospital waste intensity adopted |
| niddk-hemodialysis | official_guidance | NIDDK Hemodialysis, What happens during hemodialysis? https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/hemodialysis | Filter, fluid and tubing pathways and center/home scope; no universal water quantity, chemistry or schedule adopted |
| nci-chemotherapy | official_guidance | NCI Chemotherapy to Treat Cancer, How chemotherapy is given / Where / How often. https://www.cancer.gov/about-cancer/treatment/types/chemotherapy | Drug/infusion pathways and cycle versus session; concrete drugs below are conditional examples, not NCI-prescribed regimens |
| nci-radiotherapy | official_guidance | NCI External Beam Radiation Therapy for Cancer (reviewed 15 May 2025), Types / What to expect. https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy/external-beam | Machine/planning/positioning/verification and course/fraction distinctions; no prescribed duration, energy or modality superiority adopted |
