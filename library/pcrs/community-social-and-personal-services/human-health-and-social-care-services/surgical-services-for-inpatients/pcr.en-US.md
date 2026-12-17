---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.surgical-services-for-inpatients
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Surgical services for inpatients

## 1. Scope and Applicability

This category covers surgical services directed by medical doctors for admitted inpatients, aimed at curing, restoring or maintaining health. It covers the full category across institutions, surgical specialties, open, minimally invasive and robot-assisted approaches, emergency and elective pathways, and actual anaesthetic routes; no hospital, brand or device model defines its identity. The declared reference is an inpatient episode, not a universal operation. [un-cpc-2025]

Exclude outpatient/day-case care without inpatient admission (93121/93122), dental and oral surgery including dental surgery for inpatients (93123), gynaecological/obstetrical inpatient services (93112), psychiatric inpatient services (93113), and unrelated medical inpatient care (93119). Related anaesthesia, diagnostics, pharmacy, nursing, ICU, cleaning and discharge work are attributable components of the specified surgical episode, not additional whole outputs. Independent sales of these services retain their own boundaries. Ambulance and post-discharge rehabilitation are outside this admission-to-endpoint service and may be separately linked in a pathway study. [un-cpc-2025]

Before aggregation fix diagnosis/procedure group, indication, severity/comorbidity, age group, urgency, surgical and anaesthetic approach, implant/device route, ICU use, admission/endpoints and quality/outcome measures. Within each stratum retain admissions, operations, operating-room/anaesthesia minutes, ward occupied bed-hours and ICU bed-hours separately. A return to theatre during one admission consumes resources but does not create another episode; readmission is a linked new episode. Compare only matched functions, outcomes and boundaries. Report the actual case mix if a weighted portfolio is requested; do not present a mixed-case average as a universally interchangeable service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.surgical-services-for-inpatients |
| classification_refs | CPC 3.0 93111; exact |
| covered_products | Doctor-directed inpatient surgical services across institutions and applicable surgical pathways |
| excluded_products | Outpatient, dental, inpatient gynaecology/obstetrics, psychiatric, unrelated inpatient services, ambulance and post-discharge rehabilitation |
| representative_product | One completed inpatient surgical episode in a fixed case stratum; not a numeric proxy for the entire category |
| production_route | Admission/preoperative assessment → surgery/anaesthesia → recovery and attributable ward/ICU care → stated endpoint; parallel reprocessing and support |
| market_state | Delivered service with documented extent; fee is not functional quantity |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver doctor-directed inpatient surgical care in one fixed clinical case stratum |
| How much | One complete admitted episode with a unique episode identifier |
| How well | Declare actual clinical specification, safety, infection control and outcomes; service completion does not imply cure |
| How long or cycle | Admission until recorded discharge, transfer or death; preserve phase-specific durations |
| reference_flow_link | `episode` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed inpatient surgical service episode |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | episode identity; diagnosis/procedure stratum; indication and severity; age/urgency; surgical/anaesthetic approach; implants; operation count; phase timestamps; ward/ICU bed-hours; actual quality and outcomes; endpoint; institution/subcontractor boundary; supply geography, period and energy; asset/reuse lifetime scope; waste destinations |

Item(s) counts the specified episode only. It is neither a bed-day nor an operation-hour, and does not establish a Tiangong product-flow identity. Require all qualifiers in dataset metadata. The reference product UUID remains absent until a compatible service flow is directly verified. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| episode_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reconcile unique same-stratum episodes with cp_episode; normalize only with a positive episode denominator. |
| phase_time | episode | Time | h | Use actual timestamps; define one bed-day as 24 occupied bed-hours, without converting bed-days into episodes. Operation minutes, anaesthetic minutes, ward and ICU hours remain distinct drivers. |
| energy_conversion | or_power; sterile_power; ward_power | Energy | kWh | Keep raw meter kWh; multiply once by 3.6 if MJ is required; retain heat and electricity separately. |
| gas_formulation | oxygen; nitrous_oxide; sevoflurane; desflurane; isoflurane; propofol; bupivacaine | Mass | kg | Gas volume needs temperature, pressure and density; liquid volume needs batch density. Separate formulation and active ingredient; vial count is not emitted mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Patient enters the specified surgical admission with actual facilities; the patient body is not a product mass input |
| starting_condition_role | foreground_start |
| product_classification_scope | Inpatient surgical episode, excluding adjacent independent services |
| recursive_input_rule | Count a subcontracted same-category component once with exact scope; remove overlapping owned resources and never recursively repeat the complete episode |
| upstream_dataset_requirement | Actual utilities, individual medicines/consumables, device and building production, laundering/reprocessing, transport and treatment inventories |
| disclosure | Admission/endpoints, case stratum, phases, assets, subcontracting, transport, exclusions, gaps and all upstream boundaries |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_episode | Include preoperative work, surgery/anaesthesia, recovery, attributable ward/ICU, in-admission tests, medicines, cleaning and discharge components regardless of department or contracting; exclude unrelated non-surgical episodes. | un-cpc-2025; cabg-lca-2025 |
| boundary_reuse | Include single-use manufacture/end-of-life, lifetime manufacturing shares of reusables and each actual cleaning/sterilization cycle. Use the device-specific steam or low-temperature route; environmental goals do not replace clinical processing requirements. | cdc-sterilization-2023; cabg-lca-2025 |
| boundary_support | Include attributed HVAC, standby, laundering, maintenance and facility/device capital shares. Declare transport and upstream handoffs; patient/staff travel may be separately reported sensitivity modules, never silently zero or a claim to a complete lifetime treatment pathway. | ghg-product-2011; cabg-lca-2025 |
| boundary_waste | Separate wastes by specific material, contamination and actual recipient/treatment. Treatment-facility emissions belong to its inventory; actual onsite releases remain explicit. Unknown treatment prevents a complete lifecycle claim. | who-healthcare-waste-2024 |

## 6. Process Inventory Structure

Cards are atomic conditional exchanges, not a universal surgical kit. Absent routes are documented as not applicable with evidence; unmeasured applicable flows remain missing, not zero. Add a distinct card for every other actual medicine, material, energy carrier, packaging component, specific implant, refrigerant and pollutant. Record HFC-134a input and air release separately if that exact refrigerant is present; other refrigerants need their own identity. Diagnostic tests and external laundry enter as specific, scoped service exchanges, or are decomposed into their resources, never both. Listed building/device shares are upstream asset inputs, not annual purchases.

Specific medicines and devices shown here (including the hip stem and alternative anaesthetic agents) are author-initialized conditional candidates requiring actual clinical inventory records and compatible Tiangong direct identity verification. Their use, identity, safety and applicability are not established by the CABG study. cabg-lca-2025 supports case stratification, resource collection and process methods only, not these particular candidate identities.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| surgery | Admission, surgery, anaesthesia and recovery | required | Required by the actual episode; individual row conditions apply | foreground_production | per reference flow |
| reprocess | Instrument cleaning and sterilization | conditional | Actual reprocessing only; replace covered operations if subcontracted | foreground_production | per reference flow |
| ward | Attributable ward and ICU care | required | Required by the actual episode; individual row conditions apply | foreground_production | per reference flow |
| facility | Shared facilities, assets and waste handoff | required | Required by the actual episode; individual row conditions apply | foreground_production | per reference flow |

### Process: Admission, surgery, anaesthesia and recovery (`surgery`)

#### Inputs

##### Product flows

###### Sterile cotton surgical swab (`swab_input`)

If used, weigh the actual supplied swabs and opened-unused quantities; reconcile with retained specimens and separately weighed contaminated swab waste.

- Selected flow: Sterile cotton surgical swab
- Flow property / unit: Mass / kg
- Amount rule: If used, weigh the actual supplied swabs and opened-unused quantities; reconcile with retained specimens and separately weighed contaminated swab waste.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `cabg-lca-2025`

###### Stainless-steel hypodermic needle (`needle_input`)

If used, record actual needle mass and count; plastic syringe barrels, sharps containers and packaging are separate exchanges.

- Selected flow: Stainless-steel hypodermic needle
- Flow property / unit: Mass / kg
- Amount rule: If used, record actual needle mass and count; plastic syringe barrels, sharps containers and packaging are separate exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `cabg-lca-2025`

###### Red blood cell concentrate for transfusion (`red_cells`)

Only for actual transfusion; record product specification, delivered, administered, returned and discarded mass. Bags and upstream blood collection/processing must be accounted with non-overlapping scope.

- Selected flow: Red blood cell concentrate for transfusion
- Flow property / unit: Mass / kg
- Amount rule: Only for actual transfusion; record product specification, delivered, administered, returned and discarded mass. Bags and upstream blood collection/processing must be accounted with non-overlapping scope.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_medicine`

###### Medical carbon dioxide for insufflation (`insufflation_co2`)

Only when the actual surgical approach uses carbon-dioxide insufflation; retain supply origin, delivered mass, captured gas and actual discharge. Air emissions require their own species/origin-specific row and balance.

- Selected flow: Medical carbon dioxide for insufflation
- Flow property / unit: Mass / kg
- Amount rule: Only when the actual surgical approach uses carbon-dioxide insufflation; retain supply origin, delivered mass, captured gas and actual discharge. Air emissions require their own species/origin-specific row and balance.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`

###### Electricity, alternating current (`or_power`)

Meter operating-room, anaesthetic and recovery electricity including assigned HVAC and standby; exclude separately logged reprocessing and ward electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / kWh
- Amount rule: Meter operating-room, anaesthetic and recovery electricity including assigned HVAC and standby; exclude separately logged reprocessing and ward electricity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `cabg-lca-2025`

###### Medical oxygen (`oxygen`)

When supplied, record oxygen delivered to the episode, with cylinder/pipeline losses assigned once; convert measured gas volume using stated temperature, pressure and density.

- Selected flow: Medical oxygen
- Flow property / unit: Mass / kg
- Amount rule: When supplied, record oxygen delivered to the episode, with cylinder/pipeline losses assigned once; convert measured gas volume using stated temperature, pressure and density.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `cabg-lca-2025`

###### Nitrous oxide for anaesthesia (`nitrous_oxide`)

Only if used; reconcile chemical-specific stock, machine delivery, recovery and actual supply losses.

- Selected flow: Nitrous oxide for anaesthesia
- Flow property / unit: Mass / kg
- Amount rule: Only if used; reconcile chemical-specific stock, machine delivery, recovery and actual supply losses.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`
- Sources: `cabg-lca-2025`

###### Sevoflurane liquid (`sevoflurane`)

Only for sevoflurane route; reconcile liquid dispensed, returned, wasted and delivered; no substitution by desflurane consumption.

- Selected flow: Sevoflurane liquid
- Flow property / unit: Mass / kg
- Amount rule: Only for sevoflurane route; reconcile liquid dispensed, returned, wasted and delivered; no substitution by desflurane consumption.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`

###### Desflurane liquid (`desflurane`)

Only where actually used in the declared place/period; measure separately from every other volatile agent.

- Selected flow: Desflurane liquid
- Flow property / unit: Mass / kg
- Amount rule: Only where actually used in the declared place/period; measure separately from every other volatile agent.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`

###### Isoflurane liquid (`isoflurane`)

Only for isoflurane route; use its own delivery and stock balance.

- Selected flow: Isoflurane liquid
- Flow property / unit: Mass / kg
- Amount rule: Only for isoflurane route; use its own delivery and stock balance.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`

###### Propofol injectable emulsion (`propofol`)

If used, record formulation mass, concentration, administration and unused residue separately; do not equate formulation mass with active ingredient.

- Selected flow: Propofol injectable emulsion
- Flow property / unit: Mass / kg
- Amount rule: If used, record formulation mass, concentration, administration and unused residue separately; do not equate formulation mass with active ingredient.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_medicine`

###### Bupivacaine injectable solution (`bupivacaine`)

If used in a regional/local route, record the precise formulation and dose; no assumption of clinical equivalence to general anaesthesia.

- Selected flow: Bupivacaine injectable solution
- Flow property / unit: Mass / kg
- Amount rule: If used in a regional/local route, record the precise formulation and dose; no assumption of clinical equivalence to general anaesthesia.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_medicine`

###### Sodium chloride irrigation solution (`saline_irrigation`)

If used, measure supplied solution and concentration; distinguish delivered fluid, residual product and drained wastewater.

- Selected flow: Sodium chloride irrigation solution
- Flow property / unit: Mass / kg
- Amount rule: If used, measure supplied solution and concentration; distinguish delivered fluid, residual product and drained wastewater.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `cabg-lca-2025`

###### Polypropylene surgical drape (`drape`)

Only for a disposable polypropylene drape; weigh actual opened and discarded drapes including opened-unused items.

- Selected flow: Polypropylene surgical drape
- Flow property / unit: Mass / kg
- Amount rule: Only for a disposable polypropylene drape; weigh actual opened and discarded drapes including opened-unused items.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `cabg-lca-2025`

###### Nitrile surgical glove (`glove`)

If used, record glove composition and mass; latex and other products require separate flows.

- Selected flow: Nitrile surgical glove
- Flow property / unit: Mass / kg
- Amount rule: If used, record glove composition and mass; latex and other products require separate flows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `cabg-lca-2025`

###### Reusable stainless-steel scalpel handle (`scalpel_share`)

If reused, allocate manufacture and retirement over supported actual uses; sterilization is accounted separately, unless already included in the supplied per-use dataset.

- Selected flow: Reusable stainless-steel scalpel handle
- Flow property / unit: Number of items / Item(s)
- Amount rule: If reused, allocate manufacture and retirement over supported actual uses; sterilization is accounted separately, unless already included in the supplied per-use dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `cabg-lca-2025`

###### Titanium-alloy femoral hip stem (`implant`)

Only when this specific implant is used; record design, material, packaging and implanted mass. Other implants and devices are separate exchanges.

- Selected flow: Titanium-alloy femoral hip stem
- Flow property / unit: Mass / kg
- Amount rule: Only when this specific implant is used; record design, material, packaging and implanted mass. Other implants and devices are separate exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

#### Outputs

##### Product flows

###### Completed inpatient surgical service episode (`episode`)

1 Item(s); one admitted episode in one fixed case stratum from admission to discharge, transfer or death, with actual endpoint and outcome disclosed.

- Selected flow: Completed inpatient surgical service episode
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_episode`
- Sources: `un-cpc-2025`

##### Elementary flows

###### Carbon dioxide, fossil, from insufflation, to air (`insufflation_fossil_co2_air`)

Only actual non-combustion insufflation CO2 of verified fossil origin. Reconcile same-cohort supplied mass, retention, capture, recovery and other destinations with cp_gas and cp_release before one final episode normalization; no automatic full-release fraction or boiler-emission duplication. Unknown origin is unresolved; evidence must distinguish fossil and biogenic quantities.

- Selected flow: Carbon dioxide, fossil, from insufflation, to air
- Flow property / unit: Mass / kg
- Amount rule: Only actual non-combustion insufflation CO2 of verified fossil origin. Reconcile same-cohort supplied mass, retention, capture, recovery and other destinations with cp_gas and cp_release before one final episode normalization; no automatic full-release fraction or boiler-emission duplication. Unknown origin is unresolved; evidence must distinguish fossil and biogenic quantities.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`

###### Carbon dioxide, biogenic, from insufflation, to air (`insufflation_biogenic_co2_air`)

Only actual non-combustion insufflation CO2 of verified biogenic origin. Reconcile same-cohort supplied mass, retention, capture, recovery and other destinations with cp_gas and cp_release before one final episode normalization; no automatic full-release fraction or boiler-emission duplication. Unknown origin is unresolved; evidence must distinguish fossil and biogenic quantities.

- Selected flow: Carbon dioxide, biogenic, from insufflation, to air
- Flow property / unit: Mass / kg
- Amount rule: Only actual non-combustion insufflation CO2 of verified biogenic origin. Reconcile same-cohort supplied mass, retention, capture, recovery and other destinations with cp_gas and cp_release before one final episode normalization; no automatic full-release fraction or boiler-emission duplication. Unknown origin is unresolved; evidence must distinguish fossil and biogenic quantities.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`

###### Dinitrogen monoxide, to air (`n2o_air`)

If emitted, measure or reconcile nitrous-oxide-specific release using actual delivery, leakage, destruction and retention evidence; measured total NOx cannot substitute for dinitrogen monoxide; scavenging to outside air alone is not destruction.

- Selected flow: Dinitrogen monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: If emitted, measure or reconcile nitrous-oxide-specific release using actual delivery, leakage, destruction and retention evidence; measured total NOx cannot substitute for dinitrogen monoxide; scavenging to outside air alone is not destruction.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`
- Sources: `cabg-lca-2025`

###### Sevoflurane, to air (`sevo_air`)

Only actual sevoflurane release; account for exhalation, leaks and liquid spills using a documented species balance; no universal emitted fraction.

- Selected flow: Sevoflurane, to air
- Flow property / unit: Mass / kg
- Amount rule: Only actual sevoflurane release; account for exhalation, leaks and liquid spills using a documented species balance; no universal emitted fraction.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`
- Sources: `cabg-lca-2025`

###### Desflurane, to air (`des_air`)

Only actual desflurane release under the measured route; distinguish recovered and destroyed mass.

- Selected flow: Desflurane, to air
- Flow property / unit: Mass / kg
- Amount rule: Only actual desflurane release under the measured route; distinguish recovered and destroyed mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`
- Sources: `cabg-lca-2025`

###### Isoflurane, to air (`iso_air`)

Only actual isoflurane release under the measured route; do not apply another agent emission factor.

- Selected flow: Isoflurane, to air
- Flow property / unit: Mass / kg
- Amount rule: Only actual isoflurane release under the measured route; do not apply another agent emission factor.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`
- Sources: `cabg-lca-2025`

### Process: Instrument cleaning and sterilization (`reprocess`)

#### Inputs

##### Product flows

###### Polypropylene sterilization wrap (`wrap_input`)

If this wrapping route is used, measure actual polypropylene wrap per batch and allocate to episode loads; reusable containers are separate lifetime assets.

- Selected flow: Polypropylene sterilization wrap
- Flow property / unit: Mass / kg
- Amount rule: If this wrapping route is used, measure actual polypropylene wrap per batch and allocate to episode loads; reusable containers are separate lifetime assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material_reprocess`
- Sources: `cdc-sterilization-2023`

###### Electricity, alternating current (`sterile_power`)

Allocate measured washer, dryer and sterilizer batch electricity to actual episode loads, including failed cycles and assigned idle energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / kWh
- Amount rule: Allocate measured washer, dryer and sterilizer batch electricity to actual episode loads, including failed cycles and assigned idle energy.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sterile`
- Sources: `cdc-sterilization-2023`

###### Purchased saturated steam (`steam`)

If steam is bought, record its delivered energy and pressure/quality; if generated onsite, replace this upstream purchase with actual fuel, water and boiler emissions.

- Selected flow: Purchased saturated steam
- Flow property / unit: Energy / MJ
- Amount rule: If steam is bought, record its delivered energy and pressure/quality; if generated onsite, replace this upstream purchase with actual fuel, water and boiler emissions.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sterile`
- Sources: `cdc-sterilization-2023`

###### Purified water for instrument reprocessing (`wash_water`)

Measure water for actual washing/rinsing and steam generation when inside the boundary; identify upstream purification and avoid counting purchased-steam condensate as new supply.

- Selected flow: Purified water for instrument reprocessing
- Flow property / unit: Volume / m3
- Amount rule: Measure water for actual washing/rinsing and steam generation when inside the boundary; identify upstream purification and avoid counting purchased-steam condensate as new supply.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sterile`
- Sources: `cdc-sterilization-2023`

###### Protease-based instrument cleaning detergent (`enzyme_detergent`)

If used, record the single supplied detergent formulation, concentration and measured consumption. Other cleaners are separate product exchanges.

- Selected flow: Protease-based instrument cleaning detergent
- Flow property / unit: Mass / kg
- Amount rule: If used, record the single supplied detergent formulation, concentration and measured consumption. Other cleaners are separate product exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sterile`
- Sources: `cdc-sterilization-2023`

###### Hydrogen peroxide aqueous sterilant (`h2o2`)

Only for the actual low-temperature peroxide route; record concentration, consumed mass and residual fate; never assume all instruments use this route.

- Selected flow: Hydrogen peroxide aqueous sterilant
- Flow property / unit: Mass / kg
- Amount rule: Only for the actual low-temperature peroxide route; record concentration, consumed mass and residual fate; never assume all instruments use this route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sterile`
- Sources: `cdc-sterilization-2023`

###### Ethylene oxide sterilant (`eto`)

Only where actually used; record batch use, abatement and transfer; document applicable device processing instructions.

- Selected flow: Ethylene oxide sterilant
- Flow property / unit: Mass / kg
- Amount rule: Only where actually used; record batch use, abatement and transfer; document applicable device processing instructions.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_sterile`
- Sources: `cdc-sterilization-2023`

#### Outputs

##### Elementary flows

###### Ethylene oxide, to air (`eto_air`)

Only uncontained ethylene oxide release after actual controls; do not equate the whole sterilant purchase with an air emission.

- Selected flow: Ethylene oxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Only uncontained ethylene oxide release after actual controls; do not equate the whole sterilant purchase with an air emission.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release_reprocess`
- Sources: `cdc-sterilization-2023`

### Process: Attributable ward and ICU care (`ward`)

#### Inputs

##### Product flows

###### Tap water for inpatient care (`ward_water`)

Meter or causally attribute actual ward and patient-care water, excluding separately recorded reprocessing water and steam supply; reconcile wastewater and other actual destinations.

- Selected flow: Tap water for inpatient care
- Flow property / unit: Volume / m3
- Amount rule: Meter or causally attribute actual ward and patient-care water, excluding separately recorded reprocessing water and steam supply; reconcile wastewater and other actual destinations.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material_ward`
- Sources: `cabg-lca-2025`

###### Prepared inpatient meal (`meal`)

If supplied within the admission, count one specified menu/portion with dietary requirements and actual preparation inventory; document uneaten food, trays and packaging separately. Meal provision does not imply a fixed menu across cases.

- Selected flow: Prepared inpatient meal
- Flow property / unit: Number of items / Item(s)
- Amount rule: If supplied within the admission, count one specified menu/portion with dietary requirements and actual preparation inventory; document uneaten food, trays and packaging separately. Meal provision does not imply a fixed menu across cases.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material_ward`
- Sources: `ghg-product-2011`

###### Electricity, alternating current (`ward_power`)

Meter or causally assign preoperative, postoperative and clinically attributable ICU power, separately from operating-room and sterilization use.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / kWh
- Amount rule: Meter or causally assign preoperative, postoperative and clinically attributable ICU power, separately from operating-room and sterilization use.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy_ward`
- Sources: `cabg-lca-2025`

###### Cefazolin injectable preparation (`cefazolin`)

If used, record the actual preparation, active ingredient, administration and unused residue; additional pharmaceuticals require their own rows.

- Selected flow: Cefazolin injectable preparation
- Flow property / unit: Mass / kg
- Amount rule: If used, record the actual preparation, active ingredient, administration and unused residue; additional pharmaceuticals require their own rows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_medicine_ward`

###### Reusable cotton bedsheet (`linen`)

If used, allocate manufacture over supported uses and record laundering energy, water and chemicals separately; a supplied laundering dataset replaces only its covered operations.

- Selected flow: Reusable cotton bedsheet
- Flow property / unit: Mass / kg
- Amount rule: If used, allocate manufacture over supported uses and record laundering energy, water and chemicals separately; a supplied laundering dataset replaces only its covered operations.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset_ward`
- Sources: `cabg-lca-2025`

### Process: Shared facilities, assets and waste handoff (`facility`)

#### Inputs

##### Product flows

###### Sodium hypochlorite disinfectant solution (`hypochlorite`)

Only if this actual surface disinfectant is used; record product concentration, dilution water and consumed mass, matching the prescribed cleaning route. Other disinfectants require separate cards.

- Selected flow: Sodium hypochlorite disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Only if this actual surface disinfectant is used; record product concentration, dilution water and consumed mass, matching the prescribed cleaning route. Other disinfectants require separate cards.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material_facility`
- Sources: `cdc-sterilization-2023`

###### Healthcare inpatient building (`building`)

Attribute actual construction, maintenance and end-of-life shares using supported whole-life occupied area-time; do not reset the complete building inventory each year.

- Selected flow: Healthcare inpatient building
- Flow property / unit: Area / m2
- Amount rule: Attribute actual construction, maintenance and end-of-life shares using supported whole-life occupied area-time; do not reset the complete building inventory each year.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset_facility`
- Sources: `ghg-product-2011`

###### Anaesthesia workstation (`anaesthesia_machine`)

If used, attribute actual manufacturing and retirement inventory by supported lifetime use and retain actual operation energy separately.

- Selected flow: Anaesthesia workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: If used, attribute actual manufacturing and retirement inventory by supported lifetime use and retain actual operation energy separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset_facility`
- Sources: `cabg-lca-2025`

###### Natural gas for onsite boiler (`natural_gas`)

Only if onsite combustion supplies the allocated heat/steam; use metered fuel and measured calorific value, without purchased-steam upstream duplication. Keep the full net supply in this row. Use only burner input for combustion calculations.

- Selected flow: Natural gas for onsite boiler
- Flow property / unit: Energy / MJ
- Amount rule: Only if onsite combustion supplies the allocated heat/steam; use metered fuel and measured calorific value, without purchased-steam upstream duplication.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy_facility`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Blood-contaminated cotton surgical swabs (`swabs`)

Weigh separately and record recipient and actual infectious-waste treatment; do not apply the treatment emissions again if already in the linked treatment dataset.

- Selected flow: Blood-contaminated cotton surgical swabs
- Flow property / unit: Mass / kg
- Amount rule: Weigh separately and record recipient and actual infectious-waste treatment; do not apply the treatment emissions again if already in the linked treatment dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `who-healthcare-waste-2024`

###### Used stainless-steel hypodermic needle (`needle_waste`)

If produced, weigh sharps separately with container tare and trace actual safe treatment; plastic syringes and containers are separate material streams.

- Selected flow: Used stainless-steel hypodermic needle
- Flow property / unit: Mass / kg
- Amount rule: If produced, weigh sharps separately with container tare and trace actual safe treatment; plastic syringes and containers are separate material streams.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `who-healthcare-waste-2024`

###### Excised human tissue for disposal (`tissue`)

Only where discarded; record pathological-waste destination; do not classify a clinical specimen still in testing as final disposal.

- Selected flow: Excised human tissue for disposal
- Flow property / unit: Mass / kg
- Amount rule: Only where discarded; record pathological-waste destination; do not classify a clinical specimen still in testing as final disposal.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `who-healthcare-waste-2024`

###### Unused propofol injectable emulsion (`propofol_waste`)

If discarded, retain exact pharmaceutical identity, formulation and collection route; never assume ordinary sewer disposal.

- Selected flow: Unused propofol injectable emulsion
- Flow property / unit: Mass / kg
- Amount rule: If discarded, retain exact pharmaceutical identity, formulation and collection route; never assume ordinary sewer disposal.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `who-healthcare-waste-2024`

###### Uncontaminated polypropylene sterilization wrap (`wrap_waste`)

If generated, weigh and trace the actual recycling or disposal recipient; no automatic avoided-production credit.

- Selected flow: Uncontaminated polypropylene sterilization wrap
- Flow property / unit: Mass / kg
- Amount rule: If generated, weigh and trace the actual recycling or disposal recipient; no automatic avoided-production credit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `who-healthcare-waste-2024`

###### Hospital wastewater for treatment (`wastewater`)

Meter actual mixed hospital wastewater, preserving blood, pharmaceutical and chemical contamination and treatment destination; segregated hazardous liquids stay separate.

- Selected flow: Hospital wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Meter actual mixed hospital wastewater, preserving blood, pharmaceutical and chemical contamination and treatment destination; segregated hazardous liquids stay separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `who-healthcare-waste-2024`

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2_air`)

Only for actual onsite fossil combustion; use measured emissions or a reviewed fuel-specific carbon balance. Other combustion species are individually required when present.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Only for actual onsite fossil combustion; use measured emissions or a reviewed fuel-specific carbon balance. Other combustion species are individually required when present.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release_facility`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_causal | Subdivide using submeters, case-specific issues and activity logs first. For inseparable theatre loads use measured load-time and assigned standby; for ward/ICU use occupied bed-hours and intensity in the same zone; for sterilization use actual batch load and cycle parameters. Demonstrate causal drivers; bed-days are not default drivers for surgical consumables. | ghg-product-2011 |
| allocation_denominator | Use the positive actual episode count in each case stratum. Attribute failed operations, returns to theatre, consumed cancelled-case materials, idle and waiting resources or retain a transparent residual account reconciled to totals; never erase them or assign them to fictitious services. | ghg-product-2011 |
| allocation_lifetime | Attribute reusables and assets over supported whole-life use, retaining cumulative fractions across episodes, users and periods not exceeding one. Keep repair, initial manufacture, retirement, sterilization and laundering scopes non-overlapping. Unknown lifetime denominators require disclosure and sensitivity analysis. | cabg-lca-2025 |
| allocation_bundle | Episode-related care is not a co-product. Subdivide independent services and shared other-patient resources by actual component work first. If causal allocation is unavailable, justify an alternative and test sensitivity; fees never automatically replace physical drivers. Recycling credits need an explicit method and destination evidence. | ghg-product-2011; who-healthcare-waste-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_episode | surgery | episode | Episode and phase ledger | episode ID; stratum; indication; severity; urgency; approach; operation count; admission/operation/anaesthesia/recovery/discharge timestamps; ward/ICU occupied hours; endpoints; outcomes | Verify admission and endpoint against clinical administration records; anonymize personal identifiers; distinguish episode, operations and phase clocks. | Item(s); h | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_energy | surgery | or_power | Meter and load-time ledger | meter; kWh; supply geography/mix/voltage; phase; load-time; standby; zone; all-user denominator | Submeter phases and separate gas/heat from power; reconcile all use, standby and upstream coverage. Use only applicable fields for surgery. Link shared records by source ID and count each quantity once across processes. | kWh | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_energy_ward | ward | ward_power | Meter and load-time ledger | meter; kWh; supply geography/mix/voltage; phase; load-time; standby; zone; all-user denominator | Submeter phases and separate gas/heat from power; reconcile all use, standby and upstream coverage. Use only applicable fields for ward. Link shared records by source ID and count each quantity once across processes. | kWh | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_energy_facility | facility | natural_gas | Meter and load-time ledger | meter; kWh; fuel MJ; calorific value; supply geography/mix/voltage; phase; load-time; standby; zone; all-user denominator. Record meter location, fuel grade, same-period opening and closing stocks, external receipts and unused transfers, burner readings, losses and non-fuel uses by destination, density, net calorific value and evidence. | Submeter phases and separate gas/heat from power; reconcile all use, standby and upstream coverage. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | kWh; MJ | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_gas | surgery | oxygen; nitrous_oxide; sevoflurane; desflurane; isoflurane; insufflation_co2 | Chemical-specific stock and delivery ledger | agent; mass/volume; temperature; pressure; density; machine logs; bottle/cylinder stock; returns; spills; leaks; recovery; destruction | Reconcile each chemical separately, including pipeline losses and recovery; retain documented transformations and uncertainty. | kg | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_medicine | surgery | red_cells; propofol; bupivacaine | Formulation-specific medicine ledger | product/formulation/concentration/active ingredient; chosen episode-specific or cross-period stock boundary and period; gross issues/usable returns/already-net-consumed state; opening/closing unconsumed stock at pharmacy and ward including unused usable holdings not physically returned and quarantined product pending disposition; external receipts/disjoint unused external returns-transfers; internal pharmacy-ward issues-returns; administered/opened-unused/expired/discarded/spilled mass and destinations; packaging | Choose mutually exclusive episode-specific physical records or same-boundary cross-period stock reconciliation under medicine_balance. Episode records must exclude all unconsumed usable holdings, not only physical returns; already-net values do not deduct them again. Cross-period internal transfers cancel within the declared boundary; losses and waste destinations remain recorded once. Weigh or use traceable volumes/densities; split preparations and packaging. Use only applicable fields for surgery. Link shared records by source ID and count each quantity once across processes. | kg | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_medicine_ward | ward | cefazolin | Formulation-specific medicine ledger | product/formulation/concentration/active ingredient; chosen episode-specific or cross-period stock boundary and period; gross issues/usable returns/already-net-consumed state; opening/closing unconsumed stock at pharmacy and ward including unused usable holdings not physically returned and quarantined product pending disposition; external receipts/disjoint unused external returns-transfers; internal pharmacy-ward issues-returns; administered/opened-unused/expired/discarded/spilled mass and destinations; packaging | Choose mutually exclusive episode-specific physical records or same-boundary cross-period stock reconciliation under medicine_balance. Episode records must exclude all unconsumed usable holdings, not only physical returns; already-net values do not deduct them again. Cross-period internal transfers cancel within the declared boundary; losses and waste destinations remain recorded once. Weigh or use traceable volumes/densities; split preparations and packaging. Use only applicable fields for ward. Link shared records by source ID and count each quantity once across processes. | kg | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_material | surgery | swab_input; needle_input; saline_irrigation; drape; glove; implant | Specific material and implant ledger | single material/product; composition; mass; opened-unused quantities; implanted quantity; batch; packaging | Observe and weigh every actual item, including opened-unused losses; record implant and procedure applicability without inferring a generic kit. Use only applicable fields for surgery. Link shared records by source ID and count each quantity once across processes. | kg; m3; Item(s) | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_material_reprocess | reprocess | wrap_input | Specific material and implant ledger | single material/product; composition; mass; opened-unused quantities; implanted quantity; batch; packaging | Observe and weigh every actual item, including opened-unused losses; record implant and procedure applicability without inferring a generic kit. Use only applicable fields for reprocess. Link shared records by source ID and count each quantity once across processes. | kg; m3; Item(s) | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_material_ward | ward | ward_water; meal | Specific material and implant ledger | single material/product; composition; mass; opened-unused quantities; implanted quantity; batch; packaging | Observe and weigh every actual item, including opened-unused losses; record implant and procedure applicability without inferring a generic kit. Use only applicable fields for ward. Link shared records by source ID and count each quantity once across processes. | kg; m3; Item(s) | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_material_facility | facility | hypochlorite | Specific material and implant ledger | single material/product; composition; mass; opened-unused quantities; implanted quantity; batch; packaging | Observe and weigh every actual item, including opened-unused losses; record implant and procedure applicability without inferring a generic kit. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | kg; m3; Item(s) | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_sterile | reprocess | sterile_power; steam; wash_water; enzyme_detergent; h2o2; eto | Batch-specific reprocessing ledger | batch; device instructions; route; load; successful/failed cycles; kWh; steam MJ; water m3; each chemical kg; outsourced coverage | Read complete cycle logs and meters, preserving actual device route, batch fill and failed work; allocate once using supported physical load drivers. | kWh; MJ; m3; kg | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_asset | surgery | scalpel_share | Persistent lifetime asset ledger | actual whole-asset quantity Q_whole and entity/design/configuration; measured physical specification converting to selected-row Item(s),kg or m2,including actual item/set composition, dry mass or covered floor area; manufacturing/repair/retirement stages; whole-life driver L and all N matched episode drivers; historical all-user cumulative fractions/idle-reserved responsibility; actual finite positive supplier reference R with unit, entity/function/configuration and covered stages; compatible row-to-supplier-unit bridge; whole-asset versus already-allocated per-use service representation; laundering/reprocessing/end-of-life coverage | Verify whole-asset identity and physical specifications independently of supplier R; record each actual conversion and stage scope. Follow asset_native then lifetime_attribution:raw cohort physical quantity, only-unassigned attribution, one matching q_supplier/R supplier-vector scaling and sole episode normalization. Per-use service and physical-lifetime expansion are exclusive for the same covered stages; missing reference/specification/bridge prevents the numerical supplier link. Retain historical all-user/period fractions and disjoint manufacture, repair, reprocessing and retirement. Use only applicable fields for surgery. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_asset_ward | ward | linen | Persistent lifetime asset ledger | actual whole-asset quantity Q_whole and entity/design/configuration; measured physical specification converting to selected-row Item(s),kg or m2,including actual item/set composition, dry mass or covered floor area; manufacturing/repair/retirement stages; whole-life driver L and all N matched episode drivers; historical all-user cumulative fractions/idle-reserved responsibility; actual finite positive supplier reference R with unit, entity/function/configuration and covered stages; compatible row-to-supplier-unit bridge; whole-asset versus already-allocated per-use service representation; laundering/reprocessing/end-of-life coverage | Verify whole-asset identity and physical specifications independently of supplier R; record each actual conversion and stage scope. Follow asset_native then lifetime_attribution:raw cohort physical quantity, only-unassigned attribution, one matching q_supplier/R supplier-vector scaling and sole episode normalization. Per-use service and physical-lifetime expansion are exclusive for the same covered stages; missing reference/specification/bridge prevents the numerical supplier link. Retain historical all-user/period fractions and disjoint manufacture, repair, reprocessing and retirement. Use only applicable fields for ward. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_asset_facility | facility | building; anaesthesia_machine | Persistent lifetime asset ledger | actual whole-asset quantity Q_whole and entity/design/configuration; measured physical specification converting to selected-row Item(s),kg or m2,including actual item/set composition, dry mass or covered floor area; manufacturing/repair/retirement stages; whole-life driver L and all N matched episode drivers; historical all-user cumulative fractions/idle-reserved responsibility; actual finite positive supplier reference R with unit, entity/function/configuration and covered stages; compatible row-to-supplier-unit bridge; whole-asset versus already-allocated per-use service representation; laundering/reprocessing/end-of-life coverage | Verify whole-asset identity and physical specifications independently of supplier R; record each actual conversion and stage scope. Follow asset_native then lifetime_attribution:raw cohort physical quantity, only-unassigned attribution, one matching q_supplier/R supplier-vector scaling and sole episode normalization. Per-use service and physical-lifetime expansion are exclusive for the same covered stages; missing reference/specification/bridge prevents the numerical supplier link. Retain historical all-user/period fractions and disjoint manufacture, repair, reprocessing and retirement. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_release | surgery | insufflation_fossil_co2_air; insufflation_biogenic_co2_air; n2o_air; sevo_air; des_air; iso_air | Species and compartment release ledger | species; CO2 fossil/biogenic origin and supplier evidence; origin-separated raw cohort input; retained/metabolized/recovered/destroyed mass; emission kg; compartment; control; method; uncertainty | Measure or use a reviewed route/species-specific balance; distinguish workplace transfer, outside-air discharge and actual destruction. No generic emitted fraction. Use only applicable fields for surgery. Link shared records by source ID and count each quantity once across processes. | kg | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_release_reprocess | reprocess | eto_air | Species and compartment release ledger | species; CO2 fossil/biogenic origin and supplier evidence; origin-separated raw cohort input; retained/metabolized/recovered/destroyed mass; emission kg; compartment; control; method; uncertainty | Measure or use a reviewed route/species-specific balance; distinguish workplace transfer, outside-air discharge and actual destruction. No generic emitted fraction. Use only applicable fields for reprocess. Link shared records by source ID and count each quantity once across processes. | kg | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_release_facility | facility | co2_air | Species and compartment release ledger | species; CO2 fossil/biogenic origin and supplier evidence; origin-separated raw cohort input; retained/metabolized/recovered/destroyed mass; emission kg; compartment; control; method; uncertainty. Record meter location, fuel grade, same-period opening and closing stocks, external receipts and unused transfers, burner readings, losses and non-fuel uses by destination, density, net calorific value and evidence. | Measure or use a reviewed route/species-specific balance; distinguish workplace transfer, outside-air discharge and actual destruction. No generic emitted fraction. Use only applicable fields for facility. Link shared records by source ID and count each quantity once across processes. | kg | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |
| cp_waste | facility | swabs; needle_waste; tissue; propofol_waste; wrap_waste; wastewater | Segregated waste and recipient ledger | specific stream; composition/contamination; kg/m3; container tare; source phase; recipient; transport; treatment; final residue; upstream coverage | Weigh segregated solids and liquids, meter mixed wastewater and reconcile recipient tickets; retain hazardous/pharmaceutical identities and treatment routes. | kg; m3 | each episode, batch or meter interval | complete admission and attributed support period | actual institutions and covered providers | per reference flow | original ledgers, calibration, reconciled balance, complete denominator and audit records |

### Calculation Rules

The following native-unit conversion and attribution equations are authored foreground methods of this PCR, to be verified against actual records; they are not clinical-source industry parameters. Preserve directly measured originals; calculated card values are produced from their linked protocols and these methods.

Every non-episode card uses one pipeline: aggregate its linked protocol originals over all N same-stratum episodes; applicable gas_mass, medicine_balance, batch_attribution, asset_native or release_native produces raw cohort native quantities only; native_pool attributes/reconciles A; episode_normalization finally computes A / N once. Asset rows use asset_native, release rows use release_native, medicine rows use medicine_balance, gas inputs use gas_mass, reprocessing rows use batch_attribution, and other rows use directly measured raw cohort totals. Already per-episode external data must first be multiplied by matched episode counts to recover a cohort total, or modelled separately with N = 1; never divide them again by cohort N.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| episode_normalization | all inventory rows | For every non-reference row, divide its attributed raw cohort native total A by the positive actual same-stratum episode count N exactly once. No other rule performs division by N. Raw service output is N Item(s), giving reference output 1 Item(s); never divide literal 1 again. Raw cohort terms and already normalized values must be labelled and cannot be mixed. Retain failed/idle work and reconcile all strata plus residuals. | cp_episode; attributed raw cohort native totals; N | exchange amount per reference flow | ghg-product-2011 |
| batch_attribution | sterile_power; steam; wash_water; enzyme_detergent; h2o2; eto; wrap_input | For each successful or failed batch and each native resource, trace direct case assignments first. Allocate only the remaining shared quantity across all actual batch loads and beneficiaries, including loads outside the target surgical stratum, using a supported batch driver. Sum only the target cohort shares and its direct amounts into A. Directly issued packaging is not reallocated. Reconcile all assignments and any residual to the measured batch total. Pass A as already attributed with zero overlapping shared pool. Apply episode_normalization once. | cp_sterile; cp_episode | raw cohort reprocessing native total | cdc-sterilization-2023 |
| lifetime_attribution | scalpel_share; linen; building; anaesthesia_machine | Use asset_native to form raw cohort selected-row asset quantity q_row from all N matched episodes. native_pool treats this already-attributed quantity as direct A with overlapping P=0. When importing a supplier inventory vector V_R, convert A once to its actual compatible native unit using the evidenced physical specification to obtain q_supplier; raw cohort upstream inventory = (q_supplier / R) × V_R, with actual finite R >0,matching entity/configuration/function/quality and stages. R is not asset quantity and is never assumed 1. For an Item(s)-based whole-building inventory versus an m2 row, the measured area per matching building is required; kg/item or set/item likewise needs actual composition/mass. The native asset exchange is A/N and each raw upstream vector is divided by N only by episode_normalization; this scaling is not a second attribution or lifetime division. Choose whole-lifecycle coverage or non-overlapping stage inventories, removing covered retirement/reprocessing. An already lifetime-allocated per-use service replaces its covered physical-asset stages through its own exact service exchange and actual native demand/R; never apply it directly as a physical Item(s),kg or m2 inventory or divide it by asset lifetime again. Missing supplier R, physical bridge or entity/stage match leaves the link unresolved and blocks numerical import. Use either the supplier-backed asset exchange with its upstream link or the matching expanded inventory for the same scope, never add both as independent burdens. Check historical fractions and provider overlap. | cp_asset; cp_asset_ward; cp_asset_facility; cp_episode; asset_native; A; q_supplier; R; V_R; physical unit bridge | raw cohort asset quantity | cabg-lca-2025 |
| species_balance | n2o_air; sevo_air; des_air; iso_air; eto_air; co2_air; insufflation_fossil_co2_air; insufflation_biogenic_co2_air | Prepare same-boundary raw cohort balances for each actual substance using release_native, preserving separate input, retention, metabolism/transformation, recovery, destruction and non-air residues. Missing terms remain gaps. These raw mass totals enter native_pool without an overlapping pool and are divided only by episode_normalization. | cp_gas; cp_release; cp_release_reprocess; cp_release_facility; cp_sterile | raw cohort species release mass | cabg-lca-2025 |
| native_pool | all inventory rows except episode | For each resource and same-stratum cohort, A = direct raw cohort native total + shared pool P × cohort driver D / all-user driver T. D is the sum of matched drivers across all N cohort episodes; T covers all users plus assigned idle/cancelled-work responsibility for the same pool/place/period. Remove direct assignments from P first. Asset/release totals already assigned to the cohort enter as direct totals with overlapping P = 0; then A equals that direct total without evaluating D / T. Require finite native terms, N > 0, T > 0 when P is allocated, 0 <= D <= T and conservation of allocations plus residuals. This rule produces raw cohort A only; episode_normalization alone computes A / N. | cp_episode; cp_energy; cp_energy_ward; cp_energy_facility; cp_material; cp_material_reprocess; cp_material_ward; cp_material_facility; cp_sterile; cp_asset; cp_asset_ward; cp_asset_facility; cp_release; cp_release_reprocess; cp_release_facility; raw cohort direct total; P; D; T | attributed raw cohort native total A | ghg-product-2011 |
| gas_mass | oxygen; nitrous_oxide; sevoflurane; desflurane; isoflurane; insufflation_co2 | Convert each measured gas volume to mass using density supported at the same stated temperature and pressure; liquid volume uses batch liquid density. Require compatible units, positive density/absolute temperature/pressure and finite nonnegative terms. Retain chemical and CO2-origin identities. Sum all matching case records into raw cohort masses, retaining stock/delivery/loss boundaries; send these raw totals to native_pool and then episode_normalization once. Never mix an already normalized gas amount with raw balance terms. | cp_gas; volume; density; temperature; pressure; episode cohort | raw cohort agent mass |  |
| medicine_balance | propofol; bupivacaine; cefazolin; red_cells | Select one mutually exclusive physical collection route per formulation and boundary. (1) Episode-specific records:raw net input = case-specific gross issued mass - all still-unconsumed product-stock quantities (usable/reusable physical returns, unused holdings carried beyond the endpoint and quarantined unused product pending disposition) + separately attributed actual supply loss not already included in issues. Accept this route only with evidence that every still-unconsumed product-stock quantity, including unreturned usable holdings, has been excluded; an already-net-consumed record is used without subtracting returns again. (2) Cross-period pharmacy/ward stock ledger:raw boundary net draw = opening unconsumed product stock + external receipts - closing unconsumed product stock - disjoint unused external returns/transfers. Opening and closing cover the same locations, products and periods, including usable ward stock not returned and quarantined unused product pending actual disposition. Internal issues/returns between locations inside that boundary cancel; for a narrower ward boundary, pharmacy inflow is counted once as external receipt, not again as hospital consumption. Link consecutive periods consistently, including use of opening stock. The balance includes actual opened-unused, expired, spilled or discarded product removed from product stock; retain its measured loss/waste destination and do not add an already-included loss again. Unused product still held is not erased as consumption or waste merely because no return was logged. Do not add routes(1) and(2) for the same scope. Reconcile formulation mass to administration, actual loss/waste and other evidenced destinations; trace all users/other cases and residuals, attributing only unassigned pools under native_pool before sole episode_normalization. Negative/unexplained residuals or unknown inventory boundary remain unresolved, not clamped to zero. Active-ingredient mass comes only from measured formulation mass × supported mass fraction or measured solution volume × supported mass-per-volume concentration, with compatible units/basis and fractions 0–1. Full-formulation upstream inventory and non-overlapping ingredient/formulation-processing inventories are exclusive; returned/retained unused product is neither consumed nor disposed. | cp_medicine; cp_medicine_ward; chosen boundary/route; stock/issues/returns/losses; formulation/concentration; all-user destinations | raw cohort formulation input and separate active-ingredient quantity, not yet normalized |  |
| asset_native | scalpel_share; linen; building; anaesthesia_machine | For physical expanded-lifetime representation, convert actual whole-asset quantity Q_whole to Q_row in the selected flow row unit using measured configuration-specific physical specifications:actual items/set, dry kg/item or covered m2/building as applicable, never a symbolic item=kg=m2 assumption. Q_row is actual whole-asset quantity expressed in that row unit, not supplier reference R. Raw cohort q_row = Q_row × sum of lifetime-use drivers of all N matched episodes / supported total lifetime-use driver L. Require L >0,compatible driver units, finite nonnegative quantities and cumulative all-user/period fractions <=1. Building drivers use occupied area-time; devices/reusables use actual supported cycles or operating time. Retain capacity, idle/reserved responsibility, history and uncertain future use. This produces only raw cohort physical q_row; native_pool accepts it as direct A without an overlapping pool, lifetime_attribution performs the evidenced row-to-supplier bridge and one q_supplier/R vector scaling, and episode_normalization alone divides respective raw quantities/vectors by N once. Per-use/already-covered manufacturing, reprocessing and retirement stages are mutually exclusive; no second lifetime allocation or per-episode-plus-cohort normalization. Unknown physical specification or unit bridge is missing evidence, not a default mass, area or R. | cp_asset; cp_asset_ward; cp_asset_facility; Q_whole; measured physical specifications; Q_row; all N episode drivers; L; historical fractions | raw cohort asset native quantity |  |
| release_native | n2o_air; sevo_air; des_air; iso_air; eto_air; co2_air; insufflation_fossil_co2_air; insufflation_biogenic_co2_air | For the onsite boiler reconcile each grade before allocation. Net fuel supply = unused opening stock + external receipts - unused closing stock - disjoint unused returns and transfers out. Internal transfers cancel. On the same mass basis, consumed_kg = burned_kg + precombustion_loss_kg + other_nonburn_use_kg. Retain all net supply burdens. Measure burner input directly without another loss deduction, or subtract evidenced disjoint losses and other uses from net supply. Record leaks, spills and vents by actual species and fate separately from stack emissions. Convert volume with matched density and energy with the matching positive net calorific value, including moisture basis. Require finite nonnegative terms and review missing or unbalanced data without assuming zero loss. Apply the following species balance to non-combustion flows only. For each chemical, CO2 origin and boundary, all terms are raw masses attributed to the same complete N-episode cohort before any normalization: released mass = cohort input + beginning retention - ending retention - supported metabolized/transformed mass - externally recovered mass - actually destroyed mass - transferred non-air residues. Require finite nonnegative terms and an independently reconciled nonnegative result; measure when balance terms lack evidence. Outdoor scavenging remains air release. For insufflation CO2 split input and release into evidenced fossil and biogenic origin accounts; unknown origin remains unresolved, and mixed-origin fractions need support and sum to one. Do not assign insufflation CO2 to onsite combustion. For co2_air only, measure fossil combustion CO2 or use burned_kg × supported fossil carbon mass fraction × supported oxidation fraction × 44/12, fractions within 0–1 and positive supported calorific value for fuel-energy conversion. Avoid purchased-heat boiler duplication. Every resulting raw release total enters native_pool with overlapping P = 0; episode_normalization divides once. | cp_gas; cp_release; cp_release_reprocess; cp_release_facility; cp_sterile; cp_energy_facility; same raw cohort; chemical/fuel/CO2-origin evidence; fuel balance and burner data | raw cohort species- and origin-specific release mass |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case | episode | Use anonymized episode-level originals, preserving exclusions, strata, endpoints, outcomes and complete denominators. Fees or mixed bed-days cannot substitute for service. | cp_episode |
| quality_route | all inventory rows | All route conditions must match actual clinical records; inventory collection establishes neither treatment advice nor clinical equivalence of alternative routes. | cp_episode; cp_sterile |
| quality_scope | all inventory rows | Prefer contemporaneous measurement; disclose institution, geography, period, technology and sample. Match every upstream supplement by function and scope. The GHG method source does not establish all environmental characterization factors. | ghg-product-2011; cabg-lca-2025 |
| quality_gaps | all inventory rows | Disclose UUID, range, release-fraction, lifetime, pharmaceutical-upstream and waste-destination gaps. Missing is not zero; a single-centre study cannot define industry ranges. | cp_release; cp_release_reprocess; cp_release_facility; cp_asset; cp_asset_ward; cp_asset_facility; cp_waste |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_identity | Verify inpatient surgery rather than outpatient, dental, gynaecological/obstetrical or psychiatric scope; require all qualifiers, one unique episode product output of 1 Item(s) and a positive episode denominator in each stratum. | un-cpc-2025 |
| validate_drivers | Reconcile episodes, operations, occupied bed-hours and procedure durations separately. Reject unstratified heterogeneous pooling, zero denominators and fee-to-reference conversions. Allocations plus residual accounts must conserve totals. | ghg-product-2011 |
| validate_route_balance | Reconcile supply, residue, recovery, destruction and release for each anaesthetic and sterilant; never emit the same mass before and after control twice. Keep fossil and biogenic non-combustion insufflation CO2 balances separate and reconcile them to origin-supported supply; neither is onsite fuel CO2, and unknown origin is missing evidence. Avoid duplicate reusable manufacture, laundering or sterilization and retain failed cycles. Verify medicine_balance chosen physical route and same-boundary opening/closing pharmacy-ward holdings, including unreturned usable stock, internal-transfer cancellation, actual losses and formulation/active-ingredient/waste destinations. Reject overlapping issue-plus-stock methods, double return/loss deductions and unknown stock boundaries; attribute only unassigned pools and normalize once. | cdc-sterilization-2023; cabg-lca-2025 |
| validate_waste_assets | Verify contamination, mass/volume, recipient and treatment for each waste; verify lifetime denominators and cumulative shares for assets/reusables. Unverified UUIDs or missing upstream evidence prevent claims of completeness or methodology approval. For each asset verify actual whole-asset physical specifications to row Item(s)/kg/m2 and supplier units, finite positive R/entity/configuration/stage match and one q_supplier/R vector scaling before sole N normalization. Reject numerical links without a supported bridge/R, and reject per-use service plus overlapping physical-life manufacture/reprocessing/retirement. | who-healthcare-waste-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground service inventory for a defined case stratum and boundary |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Pathway component only where clinical function, stratum, quality, endpoint and supply scope match |
| excluded_use | Unqualified proxy for all surgery or hospitals; clinical treatment ranking; unreviewed publication claims |
| required_metadata | Case stratum, institution/geography/period, all qualifiers, processes, allocation drivers, upstream versions and scope |
| required_quality_disclosure | Measured coverage, gaps/exclusions, UUID status, range/factor evidence, reuse/asset lifetimes, treatment destinations, sensitivity and uncertainty |
| update_trigger | Material change in case mix, clinical pathway, anaesthetic/reprocessing technology, energy, devices, asset utilization or treatment destination |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 506–508. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category boundary and adjacent services; no quantitative factor |
| ghg-product-2011 | official_guidance | GHG Protocol, Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional-unit and shared-attribution principles; GHG method, not an all-impact LCA factor source; capital inclusion is an explicit PCR choice |
| cdc-sterilization-2023 | official_guidance | CDC, Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), recommendations 2, 3, 14–16. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html (retrieved 2026-12-09) | Cleaning, steam/low-temperature device routes and batch evidence; not study-specific clinical parameters |
| who-healthcare-waste-2024 | official_guidance | WHO, Health-care waste (24 October 2024), Types of waste; Environmental and climate impact; The way forward. https://www.who.int/news-room/fact-sheets/detail/health-care-waste (retrieved 2026-12-09) | Waste separation, contamination and actual treatment destinations; no transfer of institutional average waste quantities |
| cabg-lca-2025 | literature | van Bree et al., Assessing the environmental impact of coronary artery bypass grafting to decrease its footprint. European Journal of Cardio-Thoracic Surgery (2025), Methods: Study design, Subject and setting, Data collection, Data analysis. https://pmc.ncbi.nlm.nih.gov/articles/PMC11879344/ (retrieved 2026-12-09) | Original-study stratification/resource-collection methods; single-centre isolated on-pump CABG supports process/collection methodology only; specific drug/implant candidates are author-initialized and require actual-record/direct-identity confirmation; study emissions, ranges and exclusions are not extrapolated |
