---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.dental-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Dental services

## 1. Scope and Applicability

This PCR covers the whole dental-services category: routine examination, diagnosis and prevention of dental disease; treatment of caries and oral-cavity disease/abnormality; periodontics, paediatric dentistry, endodontics, reconstruction/prosthetic restoration, orthodontics and oral surgery. It explicitly includes dental surgery delivered in hospitals to inpatients. Setting alone never reclassifies such dental services as surgical or other inpatient services. Clinics attached to schools, firms or care homes and independent consulting rooms are covered across providers, brands, equipment and actual routes. [un-cpc-2025]

The object is a delivered dental clinical function, not sale/manufacture of a crown, implant, appliance or material alone. Such supplied products and laboratory fabrication are upstream inputs with their own actual references. Non-dental medical functions and separately provided nursing, ambulance or general hospital services keep their actual scope; include only attributable support used by the dental case, and replace overlapping resources when a component supplier is linked. Borderline functions require scope review against the original dental definition, not selection by location or invoicing title. [un-cpc-2025]

Before collection fix service_family, exact clinical task/indication and disease/severity stratum; dentition/age group, tooth/site/surfaces/root/arch extent; material/prosthesis/appliance specification; technique, imaging and anaesthetic route; service_mode single_visit or bounded_course; actual start/end and completed deliverable/quality/outcome. A course includes its declared stages and visits; an ongoing course cannot be presented as a completed whole course. A completed bounded stage may be modelled separately with its own exact function and interfaces. Revisions/repeats, failures and opened-unused resources remain attributable or in a reconciled residual; completion is not cure or guaranteed restoration life.

| service_family | Required physical/function stratum |
| --- | --- |
| preventive_diagnostic | exam/preventive task, dentition/sites, patient need, actual imaging and deliverable |
| periodontal_endodontic | tooth/surface, periodontal/root-canal function and severity, treated canals and actual stage |
| restorative_prosthetic | tooth/defect extent, restoration design/material, fixed/removable extent and clinical fitting |
| orthodontic | dento-facial functional need, arch/appliance route, stage/course extent and all actual visits |
| oral_surgery | actual oral procedure, site, complexity, anaesthesia and recovery/inpatient-support scope |

Unlike functions, sites, native extents, material states or service modes are not interchangeable dental counts. Keep actual tooth counts, material mass, chair/procedure minutes, imaging extent, visits and any relevant recovery/bed-hours separately. A weighted practice portfolio requires declared case mix and cannot be sold as one universally comparable dental service. Environmental comparison needs matched function/quality and declared follow-up or durability evidence; no universal material service life is prescribed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.dental-services |
| classification_refs | CPC 3.0 93123; exact |
| covered_products | Full section 1 dental clinical functions including inpatient dentistry and oral surgery |
| excluded_products | Product manufacture/sale alone, non-dental clinical functions and duplicated independent support |
| representative_product | One completed defined dental case with fixed function/site/material/extent, quality/endpoint and mode; not a numeric proxy for all dentistry |
| production_route | Assessment/defined plan → actual dental task and required diagnosis/anaesthesia → deliverable or bounded-course endpoint; parallel reprocessing and waste handoff |
| market_state | Delivered defined clinical service; fee or crowns/appliances sold is not a complete case |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one dental service with defined function, site/material/extent and quality |
| How much | One completed same-stratum dental case, explicitly a single visit or bounded course with actual extent |
| How well | Preserve actual clinical specification, deliverable, quality/outcome; no assumed clinical equivalence between routes/materials |
| How long or cycle | Declared start/end, all included visits/stages, actual chair/support durations, endpoint and follow-up scope |
| reference_flow_link | `dental_case` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed defined dental service case |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | service_family/clinical function/indication; disease and age/dentition stratum; tooth/site/surface/root/arch extent/count; material/product design; actual technique/imaging/anaesthesia; service_mode/all stages/visits; times/endpoint; quality/deliverable/outcome; inpatient/support interfaces; institution/geography/period; supplier references/stages; asset lifetime; waste/gaps |

Declare all qualifiers in dataset metadata. Count property/group support only dimension and do not establish a dental product-flow UUID; that reference remains unresolved until a compatible direct read. No universal conversion maps a visit, treated tooth, appliance or chair-hour to a complete course. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| case_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | cp_case reconciles complete matching case count N >0; raw service output N normalizes to 1; do not divide literal 1 again. |
| native_separation | dental_case | Native extent | declared native unit | Retain tooth count, material mass, visits, time and imaging extent separately. Patient dose is not electricity and visit count does not replace a complete course. |
| conversion | all inventory rows | Actual flow dimension | declared row unit | Count-to-mass uses supported matching item mass; length-to-mass uses actual matching linear density, such as wire. Volume needs matching positive density and gas conditions; separate formulation/ingredient. Convert kWh toMJ by 3.6 once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Defined dental case starts with declared task and patient dentition state; patient body/existing restorations are not newly manufactured inputs |
| starting_condition_role | foreground_start |
| product_classification_scope | Full dental function across settings, including inpatient dentistry/oral surgery; model actual case scope |
| recursive_input_rule | Subcontracted tasks/imaging/anaesthesia/laboratory inputs use actual function/reference/stages once, replacing already-covered parent resources |
| upstream_dataset_requirement | Actual individual material/drug/product manufacture, device/premises lifecycle, utilities/reprocessing and waste treatment |
| disclosure | Function/site/material, visit/course interfaces, support/supply coverage, lifetime/allocation, legacy material removal, treatment/gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_function | Include actual exam/prevention, treatment/restoration, required imaging/anaesthesia/recovery and attributable inpatient support for the declared function. Inpatient dentistry remains dental; independent support cannot add another whole admission. | un-cpc-2025 |
| boundary_reprocess | Separate reusable manufacturing lifetime from each cleaning/packaging/reprocessing cycle; retain device instructions, monitoring and failed/recall work. Do not treat handpiece surface wiping as completion of required reprocessing. | cdc-dental-reprocessing |
| boundary_suction | Include suction, line cleaning, actual water/material contamination and separation. Distinguish legacy amalgam removal from new supply. Keep separator sludge, unused amalgam, drug residues and remaining suction wastewater separate with actual recipients; no assumed capture rate or sewer transfer treated as onsite environmental release. | epa-dental-effluent; who-healthcare-waste-2024 |
| boundary_support | Include attributable standby/compressed-air/vacuum and premises/device lifetime/maintenance. Complete supplier modules and split stages are exclusive. Declare actual transport/patient-visit travel modules or exclusions; omission is not zero burden or a complete lifetime oral-care pathway. | ghg-product-2011; fda-xray-imaging |

## 6. Process Inventory Structure

These compact conditional atomic examples cover key pathways, not a universal kit. Specific formulations/materials/devices are author-initialized candidates, requiring actual composition, clinical-use and direct identity evidence; cited methods do not verify identity, dose or universal use. Add every other actual adhesive, etchant, irrigant, cleaner, lubricant, anaesthetic, PPE, packaging component, alloy, appliance component, fuel/refrigerant/pollutant and waste separately. An evidenced absent route is not applicable; an applicable unmeasured exchange is missing, never zero. Actual additional fuel or cooling circuits need their own physical balances; purchases/top-ups never establish emissions.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| dental | Defined dental clinical case | required | Actual case function and row conditions; no default material/device | foreground_production | per reference flow |
| assets | Actual imaging, reusable devices and premises | required | Actual case function and row conditions; no default material/device | foreground_production | per reference flow |
| reprocess | Actual reprocessing and waste handoff | required | Actual case function and row conditions; no default material/device | foreground_production | per reference flow |

### Process: Defined dental clinical case (`dental`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`dental_power`)

Measure the actual dental unit, suction/vacuum, compressor, imaging and attributed clinic support load, including standby; exclude reprocessing power recorded separately.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / kWh
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`

###### Water supplied to the dental delivery unit (`dental_water`)

Record actual supplied water grade/quality, irrigation and line-maintenance use; distinguish recirculation, patient fluids and separately metered reprocessing water.

- Selected flow: Water supplied to the dental delivery unit
- Flow property / unit: Volume / m3
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Sodium fluoride dental varnish (`fluoride`)

Conditional preventive-care formulation candidate; require actual product composition/concentration and consumed varnish, not a universal fluoride dose.

- Selected flow: Sodium fluoride dental varnish
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Resin-based dental restorative composite paste (`composite`)

Only for the actual restorative route; identify formulation and tooth/surface extent, weighing dispensed, returned and discarded paste. Other adhesives/etchants require their own exchanges.

- Selected flow: Resin-based dental restorative composite paste
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Encapsulated dental amalgam (`amalgam`)

Only for actual placement where used in the declared setting/period; record supplied formulation and measured mercury fraction, separating capsule packaging. Removal of old fillings does not imply a new amalgam purchase.

- Selected flow: Encapsulated dental amalgam
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mercury`

###### Gutta-percha root canal point (`gutta_percha`)

Only for the actual endodontic formulation and root/canal extent; record point mass, cut-off waste and every other actual sealing material separately.

- Selected flow: Gutta-percha root canal point
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Zirconia dental crown (`crown`)

Only for an actual zirconia crown; retain tooth/site, design, fitted mass and laboratory fabrication stages. A complete crown supplier inventory replaces its covered manufacture, not the clinical fitting work.

- Selected flow: Zirconia dental crown
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Polymethyl methacrylate denture (`denture`)

Only the actual removable-prosthesis design and arch/teeth extent; record composition and supplied mass. Other bases/teeth are not assumed equivalent materials.

- Selected flow: Polymethyl methacrylate denture
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Stainless-steel orthodontic archwire (`archwire`)

Only for a matching actual orthodontic stage; record wire specification, issued/fitted/cut-off mass and replaced wires across the declared course. Other appliance components need separate cards.

- Selected flow: Stainless-steel orthodontic archwire
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Titanium dental implant fixture (`implant`)

Only for the actually specified implant route; preserve material/design, sites, fixture mass and covered supplier stages; abutments and prosthetic crowns remain distinct components.

- Selected flow: Titanium dental implant fixture
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Lidocaine dental injectable solution (`lidocaine`)

Only the actual local-anaesthetic formulation, including its concentration and any co-formulated agent; distinguish solution, cartridge/packaging, administered dose, usable return and discarded solution.

- Selected flow: Lidocaine dental injectable solution
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Propofol injectable emulsion (`propofol`)

Only where actually used for sedation/anaesthesia in the declared case; record formulation, clinical extent and residues. This is not a proposed universal dental anaesthetic.

- Selected flow: Propofol injectable emulsion
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Nitrous oxide for dental sedation (`n2o`)

Only when actually supplied; record chemical-specific stocks, delivery and pipeline/cylinder loss, recovery and actual destruction; no default gas rate or treatment duration.

- Selected flow: Nitrous oxide for dental sedation
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`

###### Medical oxygen (`oxygen`)

Only actual oxygen supplied for the declared case; preserve gas conditions, mass, retention and supply-loss scope rather than treating carrier gas as free.

- Selected flow: Medical oxygen
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gas`

###### Stainless-steel dental injection needle (`needle`)

Only the actual single-use needle design and quantity; record mass independently from syringe, cartridge and sharps-container materials.

- Selected flow: Stainless-steel dental injection needle
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Polyvinyl chloride saliva ejector (`saliva_ejector`)

If this actual disposable design is used, record consumed mass, contamination and destination; reusable designs require separate lifetime/reprocessing records.

- Selected flow: Polyvinyl chloride saliva ejector
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

#### Outputs

##### Product flows

###### Completed defined dental service case (`dental_case`)

One completed fixed-function/site/material/extent dental case, with its declared single-visit or bounded-course endpoint; raw output is N matched cases, normalized to one.

- Selected flow: Completed defined dental service case
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`

##### Elementary flows

###### Dinitrogen monoxide, to air (`n2o_air`)

Only actual nitrous-oxide-specific air release, including scavenged gas vented outdoors; total NOx is not N2O and gas purchase/top-up is not an emission measurement.

- Selected flow: Dinitrogen monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`

### Process: Actual imaging, reusable devices and premises (`assets`)

#### Inputs

##### Product flows

###### Dental delivery unit (`dental_unit`)

Only the actual integrated delivery-unit configuration; retain manufacture, repairs and lifetime service drivers; operating electricity, water and suction support stay separately scoped.

- Selected flow: Dental delivery unit
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Reusable dental handpiece (`handpiece`)

Only the actual handpiece/attachment and supported reuse life; record each actual compatible reprocessing cycle separately from manufacture already allocated over uses.

- Selected flow: Reusable dental handpiece
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Reusable stainless-steel dental extraction forceps (`forceps`)

Only for an actual extraction/oral-surgery route using this instrument; track configuration, actual use/retirement and validated reprocessing, not an invented reuse count.

- Selected flow: Reusable stainless-steel dental extraction forceps
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Dental X-ray imaging apparatus (`dental_xray`)

Only the actual modality/configuration, exam/site and acquisition extent; retain operating/standby and patient-quality/dose records without converting patient dose to electricity.

- Selected flow: Dental X-ray imaging apparatus
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Steam sterilizer (`sterilizer`)

Only for actual onsite steam sterilization; lifetime manufacturing differs from each measured cycle. Complete outsourced reprocessing replaces its covered equipment/operations once.

- Selected flow: Steam sterilizer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Dental care premises (`building`)

Attribute actual construction/repair/retirement by supported whole-life occupied area-time, including relevant inpatient support when part of the dental case; no annual full-building reset.

- Selected flow: Dental care premises
- Flow property / unit: Area / m2
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

### Process: Actual reprocessing and waste handoff (`reprocess`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`reprocess_power`)

Measure actual cleaning/sterilization loads and attributable idle, failed and recalled batches; exclude the same load already in dental-unit/whole-clinic meters.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / kWh
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reprocess`

###### Purified water for dental instrument reprocessing (`reprocess_water`)

Measure the actual cleaning/rinsing and in-scope steam-generation supply; retain water grade/purification and recirculation without counting condensate as new supply.

- Selected flow: Purified water for dental instrument reprocessing
- Flow property / unit: Volume / m3
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reprocess`

###### Protease-based dental instrument cleaning detergent (`cleaner`)

Only the actual compatible single formulation; record concentration, stock/consumption and batch loading. Other cleaners/disinfectants/lubricants require specific separate cards.

- Selected flow: Protease-based dental instrument cleaning detergent
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reprocess`

#### Outputs

##### Waste flows

###### Dental suction wastewater for treatment (`suction_wastewater`)

Measure actual aspirated/line-cleaning discharge with saliva/blood, material/drug contamination and actual recipient; segregated amalgam solids and drug waste are not counted again in this stream.

- Selected flow: Dental suction wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Mercury-bearing dental amalgam separator sludge (`amalgam_sludge`)

Only actual separator sludge, with wet/dry basis, measured mercury composition and recovery/treatment recipient; it is not all amalgam removed or an assumed capture percentage.

- Selected flow: Mercury-bearing dental amalgam separator sludge
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mercury_reprocess`

###### Unused encapsulated dental amalgam (`unused_amalgam`)

Only actual unusable unused formulation; distinguish usable inventory returns, capsule packaging, source mercury and recovery recipient.

- Selected flow: Unused encapsulated dental amalgam
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mercury_reprocess`

###### Unused lidocaine dental injectable solution (`lidocaine_waste`)

Record actual discarded solution and concentration separately from usable returns, glass cartridge and needle waste, with a confirmed pharmaceutical-waste destination.

- Selected flow: Unused lidocaine dental injectable solution
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Unused propofol injectable emulsion (`propofol_waste`)

Only actual discarded emulsion from the included anaesthetic route; retain formulation identity and recipient rather than presuming sewer disposal.

- Selected flow: Unused propofol injectable emulsion
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Used stainless-steel dental injection needle (`needle_waste`)

Weigh actual needle sharps after container tare; distinguish cartridge/syringe/container materials and trace actual treatment.

- Selected flow: Used stainless-steel dental injection needle
- Flow property / unit: Mass / kg
- Amount rule: Produce this card native total from matched-case originals; allocate only unassigned shared pools. Scale any supplier inventory by its actual reference as section 8 requires, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_native | Stratify function/site/material/mode and assign actual issues/submeters directly. Allocate shared chair/device, suction/compression/support with supported load-time or actual area-use drivers only for unassigned pools. Already assigned batch/asset/supply totals never receive another share; allocations plus residuals reconcile totals. | ghg-product-2011 |
| allocation_lifetime | Manufacturing equivalents differ from purchases, opening in-use stock and current physical retirement. Lifetime cumulative fractions cover all users/periods, idle/reserved and early-retirement responsibility with preserved revisions and explicit remaining shares; complete-life closure conserves to 1. Already lifetime-allocated per-use native services and expanded assets are exclusive. | ghg-product-2011 |
| allocation_interface | Fabricated products, subcontract imaging/anaesthesia, inpatient support and reprocessing use actual functional references/stages. Complete modules replace covered resources without another same service/manufacture. Recovery is not an automatic avoided-production credit; require an explicit method and destination. | ghg-product-2011; epa-dental-effluent |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | dental | dental_case | Case and clinical extent ledger | anonymous case ID; function/indication/severity; age/dentition; tooth/site/surface/root/arch/count; material/design; technique/imaging/anaesthesia; mode; every visit time/stage; quality/deliverable/outcome; inpatient interfaces; complete N | Verify completed clinical records against actual planned endpoints; retain repeats/failures and incomplete courses. Imaging records actual modality/protocol, quality and applicable dose fields without inferring resource use. | Item(s); native counts; min; h | each case/visit, batch or transfer | complete matched case cohort and support period | actual clinic/hospital and covered providers | per reference flow | original clinical, measurement, composition, scope, complete denominator and conserved-balance evidence |
| cp_utility | dental | dental_power | Meter/load-time ledger | native meter kWh; dental/suction/compression/imaging/support load-time; voltage/mix/region; standby; all-user/cohort drivers; reprocessing overlap; supplier R/unit/function/quality/stages/version | Measure/reconcile direct/shared loads and standby; never reallocate direct assignments. Match native supply and supplier inventory with actual references. | kWh | each case/visit, batch or transfer | complete matched case cohort and support period | actual clinic/hospital and covered providers | per reference flow | original clinical, measurement, composition, scope, complete denominator and conserved-balance evidence |
| cp_material | dental | dental_water; fluoride; composite; gutta_percha; crown; denture; archwire; implant; lidocaine; propofol; needle; saliva_ejector | Specific material/formulation consumption ledger | specific composition/concentration basis; raw mass/volume/count/length; matching measured item mass/linear density/batch density; opening/receipts/closing/external return/transfer or issues/internal return; administration/fitting/offcut/waste; packaging coverage; supplier R/unit/function/quality/configuration/stages/version | Reconcile formulation, ingredient, packaging, fitting and waste separately; internal returns already in closing stock are not subtracted again. Purchases are not consumption. | kg; m3; Item(s); m | each case/visit, batch or transfer | complete matched case cohort and support period | actual clinic/hospital and covered providers | per reference flow | original clinical, measurement, composition, scope, complete denominator and conserved-balance evidence |
| cp_gas | dental | n2o; oxygen | Species-specific gas stock/delivery ledger | species; raw volume/mass; temperature/absolute pressure/density; cylinder/pipeline/machine delivery; opening/closing stocks; loss/recovery/destruction; case times; supplier R/unit/function/quality/stages/version | Reconcile actual consumption for the same substance/conditions/place/period; no default rate or release inferred from purchases/topups. | kg | each case/visit, batch or transfer | complete matched case cohort and support period | actual clinic/hospital and covered providers | per reference flow | original clinical, measurement, composition, scope, complete denominator and conserved-balance evidence |
| cp_release | dental | n2o_air | Species-specific actual release ledger | raw cohort N2O input, opening/closing process retention, supported metabolism/transformation, recovery/export, actual destruction, other destinations and outdoor venting; sampling/method/uncertainty | Measure or use a supported complete same-boundary balance. Outdoor scavenging is not destruction; total NOx is not N2O. Negative/unexplained terms need review. | kg | each case/visit, batch or transfer | complete matched case cohort and support period | actual clinic/hospital and covered providers | per reference flow | original clinical, measurement, composition, scope, complete denominator and conserved-balance evidence |
| cp_reprocess | reprocess | reprocess_power; reprocess_water; cleaner | Device/batch reprocessing ledger | actual device/instructions/compatibility; cleaning/packaging/sterilization monitoring; loads/success/failure/recall; native kWh/water/each cleaner concentration and use; all-user/cohort drivers; supplier R/stages/quality and outsourced coverage | Read complete measured batches/material ledgers with failed/recall and idle work. Match handpieces/sensors to actual processing requirements; surface wiping does not replace the required process. | kWh; m3; kg | each case/visit, batch or transfer | complete matched case cohort and support period | actual clinic/hospital and covered providers | per reference flow | original clinical, measurement, composition, scope, complete denominator and conserved-balance evidence |
| cp_mercury | dental | amalgam | Mercury source/destination ledger | new formulation mass/actual mercury fraction; opening/closing unused stock, external receipts and disjoint external returns/transfers, issues and internal usable returns, waste; actual legacy restoration removal mass/composition; opening/closing line/separator retention; mercury retained in new restoration; captured sludge wet/dry basis/mercury; waste/water/other actual destinations; supplier R/treatment coverage | Reconcile mercury and formulation mass by source; legacy removal does not invent new-material manufacture. Trace actual separator/bypass/wastewater recipients without a default capture/recovery fraction. Use only applicable fields for dental. Link shared records by source ID and count each quantity once across processes. | kg formulation; kg Hg separately | each case/visit, batch or transfer | complete matched case cohort and support period | actual clinic/hospital and covered providers | per reference flow | original clinical, measurement, composition, scope, complete denominator and conserved-balance evidence |
| cp_mercury_reprocess | reprocess | amalgam_sludge; unused_amalgam | Mercury source/destination ledger | new formulation mass/actual mercury fraction; opening/closing unused stock, external receipts and disjoint external returns/transfers, issues and internal usable returns, waste; actual legacy restoration removal mass/composition; opening/closing line/separator retention; mercury retained in new restoration; captured sludge wet/dry basis/mercury; waste/water/other actual destinations; supplier R/treatment coverage | Reconcile mercury and formulation mass by source; legacy removal does not invent new-material manufacture. Trace actual separator/bypass/wastewater recipients without a default capture/recovery fraction. Use only applicable fields for reprocess. Link shared records by source ID and count each quantity once across processes. | kg formulation; kg Hg separately | each case/visit, batch or transfer | complete matched case cohort and support period | actual clinic/hospital and covered providers | per reference flow | original clinical, measurement, composition, scope, complete denominator and conserved-balance evidence |
| cp_waste | reprocess | suction_wastewater; amalgam_sludge; unused_amalgam; lidocaine_waste; propofol_waste; needle_waste | Specific waste/recipient ledger | specific material/formulation/contamination; mass/volume/container tare; patient-fluid/irrigation origins; individual drug liquid/sharps; recipient/transport/treatment; supplier treatment R/unit/stage coverage | Weigh/meter specific segregated streams and reconcile actual recipients/treatment. Segregated medicine/mercury is not also mixed wastewater; treatment transfer is not automatically onsite environmental release. | kg; m3 | each case/visit, batch or transfer | complete matched case cohort and support period | actual clinic/hospital and covered providers | per reference flow | original clinical, measurement, composition, scope, complete denominator and conserved-balance evidence |
| cp_supplier | dental | supplier-backed exchanges in dental | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for dental. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_assets | assets | supplier-backed exchanges in assets | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_reprocess | reprocess | supplier-backed exchanges in reprocess | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for reprocess. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_asset_dental | dental | asset use and shared lifetime drivers in dental | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for dental. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset | assets | dental_unit; handpiece; forceps; dental_xray; sterilizer; building | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_reprocess | reprocess | asset use and shared lifetime drivers in reprocess | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for reprocess. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |

### Calculation Rules

These are authored operational equations, not clinical-source intensity values. Produce raw native totals for all N matched completed dental cases. Allocate only unassigned pools with native_pool; already assigned direct/batch/asset quantities enter with no overlapping pool. supplier_native scales the actual inventory vector by attributed native A / positive R; only service_normalization divides raw native A and each raw scaled vector by N once. Previously per-case supplier data either restore raw matched-cohort totals or stay a separate N=1 calculation, never both. Retain linked supplier supply or its expanded covered inventory without duplicate burden. Manufacturing equivalents are not physical purchases, opening in-use stock or current retirement.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_normalization | all inventory rows | For every non-reference row normalized exchange = A / N with finite A >=0 and positive actual completed-unit count N in one fixed mode/function/native-extent stratum. Raw service output is N Item(s), normalized output 1 Item(s); never divide literal 1 again. This is the sole division by N. | cp_case; A; N | exchange per reference flow | ghg-product-2011 |
| native_pool | all inventory rows except dental_case | A = raw direct cohort total + pool P × cohort driver D / all-user driver T when a shared pool is allocated. D sums matched workload over all N units, T covers all users plus assigned idle/QC/failed/cancelled work in the same place/period. Remove direct assignments from P first; require finite nonnegative terms, T >0 and 0 <= D <= T. If no overlapping pool exists, set P=0 and A=direct total without evaluating D/T. Allocations plus residuals conserve each pool; no normalization here. | cp_case; each native protocol; P; D; T | attributed raw cohort total A | ghg-product-2011 |
| supplier_native | all inventory rows | Whenever importing a supplier inventory vector V_R, record its actual finite positive reference amount R, unit/property, reference flow/function, native extent, quality/state, technology/configuration, geography/period/version and covered life stages. Match these to raw cohort native demand q_native, finite and nonnegative; q_native is the attributed raw native amount A from native_pool; after a documented compatible unit conversion, raw cohort inventory = (q_native / R) × V_R. No assumption R=1 and no fee/function substitution is allowed. This is upstream vector scaling, not division by service count N; service_normalization alone divides the resulting raw cohort inventory by N. Choose either a complete-lifecycle supplier inventory for its declared scope or disjoint stage inventories whose combined coverage is documented; omit duplicate explicit stages/flows. Choose either native_service representation with its true supplier service flow/quantity and already allocated lifetime coverage, or expanded_lifetime physical-asset representation from asset_native. These are exclusive for the same scope: do not divide a per-use service inventory by lifetime again, or apply a service reference to a physical asset card. A native service replacement needs its own exact service exchange and removes covered asset/resources. Unknown R, unit/function/quality or stage coverage is an unresolved supplier input. | cp_supplier; cp_supplier_assets; cp_supplier_reprocess; applicable native protocols; q_native; R; V_R | raw cohort supplier inventory vector |  |
| stock_formulation | dental_water; fluoride; composite; amalgam; gutta_percha; crown; denture; archwire; implant; lidocaine; propofol; needle; saliva_ejector; n2o; oxygen | For each specific product raw cohort consumption = opening attributable stock + external receipts - closing usable stock - usable external returns/transfers out. Internal returns already in closing stock are not subtracted again. Alternatively use reconciled issues - usable returns to the same stock; never add both methods. Reconcile consumption to administered/analytical use, opened-unused loss, waste and other evidenced destinations. Volume × positive matching density gives mass. Active ingredient/solute mass = formulation mass × supported mass fraction, or volume × mass-per-volume concentration with compatible units; fractions within 0–1. Do not duplicate full-formulation packaging with explicit bag/packaging rows. | cp_material; cp_gas; stock/issue/destination records | raw cohort product consumption and separate ingredient quantity |  |
| gas_native | n2o; oxygen | Gas mass = measured volume × supported density at matching temperature/absolute pressure; liquid mass = volume × batch density. Units match, density/absolute temperature/pressure are positive and quantities finite nonnegative. Preserve actual delivered, stocked, lost, recovered and transformed boundaries by substance and sum matching records over the raw cohort; no generic flow or emitted fraction. | cp_gas; volume; density; temperature; pressure | raw cohort chemical mass |  |
| asset_native | dental_unit; handpiece; forceps; dental_xray; sterilizer; building | Only for expanded_lifetime representation, raw cohort physical asset quantity q_asset = actual asset quantity Q_asset × sum of matched lifetime-use drivers over all N units / supported whole-life driver L. Q_asset is the actual asset quantity and is distinct from supplier reference R. Require finite nonnegative quantities, L >0, matching configuration/driver units and cross-beneficiary fractions <=1. Use occupied area-time for buildings and supported operating-use/cycle drivers for devices, with idle/reserved responsibility and uncertain future use recorded. Pass q_asset first to native_pool as a direct native quantity without an overlapping asset pool; after attribution, supplier_native scales a matching physical-asset supplier vector by resulting A / R, never by asset quantity alone unless documented R=1. Choose complete lifecycle or non-overlapping stage coverage; never combine with an already lifetime-allocated native service for the same scope. This rule produces only unnormalized physical q_asset, not an already scaled supplier vector. After attribution and supplier-vector scaling, service_normalization divides each respective raw quantity by N once. | cp_asset_dental; cp_asset; cp_asset_reprocess; cp_supplier; cp_supplier_assets; cp_supplier_reprocess; Q_asset; all cohort drivers; L; R; V_R | raw cohort physical-asset quantity and matched scaled inventory |  |
| lifetime_close | dental_unit; handpiece; forceps; dental_xray; sterilizer; building | For each asset and inventory-scope ledger, reconcile sum of all booked beneficiary fractions plus explicit remaining fraction =1 at each revision. Include all users, periods, idle/reserved-capacity responsibility and early-retirement/unfulfilled-use responsibility; a fraction is not erased because no completed service received it. Preserve original denominators, assumptions, dated revisions, previously booked fractions and linked adjustments; never silently overwrite history or restart the asset. At actual lifetime closure, remaining fraction must be zero only after a documented consistent assignment to actual responsible beneficiaries/residual accounts, with no overlap and a closed total of 1. Until then retain the explicit remaining fraction and do not claim complete lifetime allocation. Revised life estimates must reconcile prior booking and future/residual responsibility rather than rescale history invisibly. | cp_asset_dental; cp_asset; cp_asset_reprocess; original/revised lifetime ledgers; all beneficiaries; residual accounts | auditable lifetime closure or explicit remaining share |  |
| count_mass | crown; denture; archwire; implant; needle; saliva_ejector | Actual native count × supported matching batch/design/material item mass = raw mass; length × supported matching linear density = raw mass. Units match, item/linear mass is positive and actual count/length finite nonnegative. No cross-specification catalog/fee conversion. If supplier R already uses matching count/length, retain that native dimension without unnecessary mass conversion. | cp_material; matching measurement/specification | raw material mass or compatible native quantity |  |
| batch_native | reprocess_power; reprocess_water; cleaner | For mixed batches, split the shared remainder over all actual beneficiaries, including cases outside the target cohort, and sum only the target cohort shares. Reconcile the batch total and keep directly assigned materials out of the shared remainder. Retain idle/QC; assigned amounts receive no second share. No N division here and no overlap between reprocessing and manufacturing-lifetime stages. | cp_reprocess; batch/load records | raw cohort reprocessing amounts | cdc-dental-reprocessing |
| release_native | n2o_air | For the same species/boundary raw cohort release = attributed input + opening process retention - closing retention - supported metabolism/transformation - external recovery - actual destruction - other non-air transfers, with finite nonnegative disjoint terms. Measure or reconcile a nonnegative result; negative/missing terms require review, never zero-clamping. Outdoor scavenging remains air release; total NOx is not N2O. Supply consumption and release are independent; purchases/topups do not establish release. Normalize once at the end. | cp_gas; cp_release; supported actual species balance | raw cohort N2O release mass |  |
| mercury_native | amalgam; amalgam_sludge; unused_amalgam; suction_wastewater | Keep mercury mass separate from formulation or wet/dry sludge mass. Each mercury amount = corresponding material mass × supported actual mercury fraction within 0–1. Same-boundary raw cohort balance: mercury in consumed new formulation + mercury released by actual legacy-restoration removal + opening line/separator retention = mercury retained in new restorations + closing retention + segregated waste mercury + remaining wastewater mercury + actual separately evidenced environmental release/other destinations. Legacy removal is a memo source of existing material, not newly manufactured input or repeated upstream burden. Measure capture; unknown capture/release remains a gap, not sewer transfer treated as an elementary water release. Actual environmental release requires a specific species/compartment card. Destinations are disjoint, inputs finite nonnegative and negative/unexplained residuals require review, with no default capture rate. | cp_mercury; cp_mercury_reprocess; actual formulation/legacy/retention/destination records | raw cohort formulation/sludge and separate mercury destinations | epa-dental-effluent |
| waste_native | suction_wastewater; amalgam_sludge; unused_amalgam; lidocaine_waste; propofol_waste; needle_waste | Use tare-corrected measured raw cohort masses/volumes and actual composition to reconcile each recipient/treatment. Segregated mercury and drug liquids are not also mixed suction wastewater. Recipient treatment emissions belong to its covered inventory, not duplicate onsite release; recovery gives no automatic credit. | cp_waste; cp_mercury; cp_mercury_reprocess; transfer/treatment records | raw cohort specific waste amounts | who-healthcare-waste-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case | dental_case | Fix function/site/material/extent/mode with complete matched N, actual quality/endpoint and every visit; no ongoing course or heterogeneous cases as the same output. | cp_case |
| quality_native | all inventory rows | Preserve native measurements/count/length/density/concentration/gas conditions/balances; verify supplier R/unit/function/quality/stages. No second share for direct/assigned totals and only one service normalization. | cp_supplier; cp_supplier_assets; cp_supplier_reprocess; specific protocols |
| quality_scope | all inventory rows | Sources support category/method context, not candidate identity or universal clinical quantities. Disclose institution/period/technology, sample scope, upstream stages, lifetime revisions/remaining shares and actual treatment; missing is not zero. | actual source and foreground records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_category | Verify dental clinical function across the full category; inpatient dentistry/oral surgery does not change to another whole-admission category merely by hospital setting. Material fabrication/sale alone is not the reference function. | un-cpc-2025 |
| validate_case | Require all qualifiers, one unique dental_case product output of 1 Item(s), N >0 and matching function/site/material/extent/mode; verify stages/quality, with no generic visit/tooth-to-course conversion. | ghg-product-2011 |
| validate_accounting | Separate raw quantities, attribution, supplier q/R and service normalization; actual finite positive R and unit/function/quality/stages must match. Complete/split stages and native-service/expanded-lifetime representations are exclusive. Manufacturing equivalents are not current purchases/retirement; all lifetime beneficiaries plus remaining share conserve total with preserved revisions. | ghg-product-2011 |
| validate_pathways | Verify actual device processing, imaging/anaesthesia scope and N2O species balance; new/legacy mercury, captured sludge, unused formulation and remaining wastewater have disjoint destinations. Unknown fractions are not zero; wastewater transfer is not onsite environmental release. | cdc-dental-reprocessing; epa-dental-effluent |
| validate_gaps | Verify conditions, identity/property/unit and supply/treatment scope per atomic flow. Applicable unmeasured flows, unverified UUIDs and unsupported ranges/lifetimes/disposal remain gaps, preventing scientific-approval, actual-inventory-completeness or publication claims. | who-healthcare-waste-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground dental-case inventory for a fixed clinical-function/native-extent stratum |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Dental service/defined component only where function/site/material/quality/mode, interfaces and supply conditions match |
| excluded_use | Unqualified proxy for all dentistry, visit-to-course substitution, clinical drug/material safety ranking, duplicate support or unreviewed publication |
| required_metadata | All qualifiers, actual quality/endpoint, all stages/visits, native protocols, supplier R/stages, device lifetime and treatment interfaces |
| required_quality_disclosure | Measured/gap coverage, UUID status, composition/conversion evidence, case mix, supplier coverage, lifetime revisions/remaining shares, legacy mercury/destinations and uncertainty |
| update_trigger | Material change in function/extent/material, technology/quality, visits/course, device supply, reprocessing or waste destination |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 506–508, especially 93123 on 507. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full dental category/inpatient dental exception; case strata/LCA units are author methods |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service-unit/shared-attribution principles, GHG only; detailed equations/capital/closure/reference matching are author rules, not all-impact LCA factors |
| cdc-dental-reprocessing | official_guidance | CDC Sterilization and Disinfection (15 May 2024), patient-care items, Process, Monitoring and environmental sections. https://www.cdc.gov/dental-infection-control/hcp/summary/sterilization-disinfection.html (retrieved 2026-12-09) | Actual device cleaning/reprocessing/monitoring/failure context, no universal cycle or consumption |
| epa-dental-effluent | official_guidance | EPA Dental Effluent Guidelines, Background and separator/wastewater discussion. https://www.epa.gov/eg/dental-effluent-guidelines (retrieved 2026-12-09) | Placement/legacy removal, separator sludge/wastewater context; US technical/regulatory context is not a global legal determination; no numeric release/capture factor adopted |
| fda-xray-imaging | official_guidance | FDA Medical X-ray Imaging, Description and imaging-team QA/dose records. https://www.fda.gov/radiation-emitting-products/medical-imaging/medical-x-ray-imaging (retrieved 2026-12-09) | Actual imaging protocol/quality-record context, not dental-device identity/default exposure/energy |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste and Environmental and climate impact. https://www.who.int/news-room/fact-sheets/detail/health-care-waste (retrieved 2026-12-09) | Specific contamination/actual-disposal context, no institutional mean waste fractions |
