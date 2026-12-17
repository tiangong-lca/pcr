---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.diagnostic-imaging-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Diagnostic-imaging services

## 1. Scope and Applicability

This PCR covers diagnostic image acquisition without analysis or interpretation, across actual providers, brands and technologies. The output is the defined acquired-image package and its technical delivery endpoint, not a physician's diagnostic opinion/report. Specialized medical image analysis and interpretation is separately classified in 93122; a complete doctor consultation/treatment is not an imaging acquisition output. Hospital inpatient services 9311 include integrated radiological components: a separately supplied acquisition component can be an input, replacing covered resources, but cannot create a second complete admission or duplicate the parent's imaging. Dental services 93123, laboratory analysis/testing 93195, therapeutic irradiation/interventions and independent clinical interpretation retain their actual category/function. [un-cpc-2025]

Technical acquisition setup, calibration/QC, reconstruction into images, technical artifact checking and required image transfer/retention are included only within the declared acquisition function. A clinical read, diagnostic quantification/analysis, interpretation or report is outside this product even when performed on the same workstation. Record the interface and divide mixed contracts by actual scope; do not silently label a full diagnostic package acquisition-only. An imaging-guided intervention's acquisition component is not the whole intervention.

| modality_route | Actual function and separation |
| --- | --- |
| projection_ct_fluoroscopy | Actual radiography/mammography, CT or diagnostic fluoroscopy; body region/views/phases/reconstruction/quality. X-ray source, exposures and dose metrics are distinct from electricity; no entire intervention by default. |
| mr | Actual magnetic/RF/coils/sequence package, body region, contrast and quality; no ionizing X-ray or automatic radioactive waste. Helium/chiller applicability depends on actual architecture. |
| ultrasound | Actual transducer/body region/extent/mode, gel and compatible cleaning/reprocessing, technical deliverable; no ionizing radiation and no equivalence to every other modality. |
| nuclear_hybrid | Actual diagnostic PET/SPECT/gamma-camera or hybrid combination, tracer/formulation/activity-time, phases/reconstruction/quality and patient handoff; separate therapeutic administrations and clinical interpretation. Hybrid whole-device versus disjoint modules is exclusive. |

The modality table is open to other actual diagnostic acquisition technologies within the official function; verify their own specific resources. FDA and NIBIB descriptions support technology distinctions, technical reconstruction and conditional contrast/tracer context, not all clinical uses as this CPC product. MRI/ultrasound are not ionizing X-ray routes; nuclear tracer activity is not patient absorbed dose, mass or metered electrical energy. [fda-imaging; fda-mri; fda-ultrasound; nibib-nuclear]

Define one stratum by actual modality/hybrid combination, body part/laterality/coverage, requested acquisition sequences/views/phases and technical reconstruction extent, patient size/assistance/support needs, contrast/tracer route, actual technical quality/acceptance and delivery endpoint. State a single acquisition or an explicit bounded multistage acquisition package, every included attendance/time/stage, and required preservation interval. Different image functions, modalities, patient needs or extents are not unconditionally equivalent. Exams, bookings, exposures, images, sequences, series, injected activities and device hours are separate observations. Repeats, failed QC, preparation losses, idle support and consumed-cancelled work retain responsibility; incomplete packages are not completed whole outputs. A completed bounded partial acquisition requires its own explicit function/endpoint stratum.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.diagnostic-imaging-services |
| classification_refs | CPC 3.0 93196; exact |
| covered_products | Full diagnostic image-acquisition function without analysis/interpretation across actual modalities and providers |
| excluded_products | Independent clinical interpretation/diagnostic report, complete medical/dental/inpatient care, laboratory testing, therapy/intervention as a whole, device sale alone and duplicated parent components |
| representative_product | One completed acquisition package with fixed modality/body/extent/patient-need/technical-quality/delivery scope |
| production_route | Defined acquisition requirements → preparation/setup → actual acquisition phases → technical reconstruction/QC → image delivery/declared retention |
| market_state | Delivered defined acquisition service without clinical analysis or interpretation |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Acquire and technically deliver diagnostic images without clinical analysis or interpretation |
| How much | One completed defined single or bounded multistage acquisition package |
| How well | Actual requested body coverage, acquisition/technical reconstruction extent, patient need, technical acceptance and delivered-image endpoint |
| How long or cycle | Actual preparation/acquisition/repeat/QC/delivery times, all phases/attendances and declared retention period |
| reference_flow_link | `acquisition_case` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed defined diagnostic-imaging acquisition service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | acquisition-only scope/interface; modality/hybrid/configuration; body region/laterality/extent; sequence/view/phase/technical reconstruction package; patient size/support/assistance needs; actual contrast/tracer identity/route/activity-time; technical quality/acceptance/delivery endpoint; single/bounded-stage scope/all attendances/durations/repeats; delivered data/retention; geography/period; actual supplier R/stages; asset/cooling ledgers and allocation gaps |

Declare every qualifier in metadata. Count property/group supports dimension only, not a service product identity; reference-product UUID remains unresolved pending compatible direct evidence. No generic image/exposure/sequence/minute count converts unlike functions into one equivalent acquisition package. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| case_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | cp_case verifies completed matched acquisition packages N >0; raw output N normalizes to 1 without dividing literal 1 again. |
| native_separation | acquisition_case | Actual extent/time | declared native unit | Preserve cases, phases/series/sequences/views/images/exposures, acquisition/standby and reconstruction time separately; no arbitrary equivalence or patient dose-to-electricity conversion. |
| native_units | all inventory rows | Actual dimension | declared row unit | kWh-toMJ is 3.6 once at matching AC boundary; mass/count/volume require actual item mass/density/concentration. Bq requires isotope/time; GB/GiB/core-clock/month conventions match supplier. Patient dose in Gy/Sv is not Bq or electricity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Defined acquisition requirements and patient support interface; no entire newly supplied patient/admission as an input |
| starting_condition_role | foreground_start |
| product_classification_scope | Full 93196 acquisition without analysis/interpretation, not complete diagnostic/therapeutic care |
| recursive_input_rule | Same-scope supplier modules replace covered resources once; clinical interpretation stays outside this product |
| upstream_dataset_requirement | Actual materials/tracer, devices/premises lifecycle, utilities/cooling/reprocessing, technical digital and waste-treatment supply |
| disclosure | Modality/body/acquisition extent, patient needs, technical quality/endpoint, actual phases/repeats/retention, isotope times/destinations, supplier coverage/allocation/lifetime gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_function | Include acquisition setup, technical reconstruction/QC and image delivery; independent clinical analysis/interpretation/report and treatment retain separate boundaries. Mixed contracts require explicit interfaces and removal of duplicate inpatient/dental/medical component resources. | un-cpc-2025; fda-imaging; nibib-nuclear |
| boundary_stages | All declared preparation, acquisition phases, repeats, QC, delivery/retention and support are covered. Consumed-cancelled/failed work and standby keep responsibility; technical acceptance is not proof of diagnosis or clinical success. | ghg-product-2011 |
| boundary_resources | Include actual device/probe/premises lifecycle, shielding/support, cooling, reprocessing and actual compatible materials. MRI/US do not automatically generate ionizing/radioactive streams. Actual sedation/anaesthesia/support, transport/mobile-site relocation or additional chemicals/devices must be individually inventoried or replaced by a precisely scoped module; no assumed universal drug kit. | fda-mri; fda-ultrasound; cdc-reprocessing |
| boundary_nuclear | Diagnostic tracer production/supply, actual administration/preparation losses, patient-management/retention/handoff and actual waste are traced separately. Administration inside managed acquisition is internal, not environmental release. Therapeutic administrations/clinical analysis are outside; supplier production demand is not inferred from decayed disposal activity. | nibib-nuclear; who-healthcare-waste-2024 |
| boundary_digital | Technical processing, one canonical transfer boundary and actual retention are distinct stages; complete modules replace overlapping hardware/power/network/storage. Interpretation is not imported through a generic image-processing module. | ghg-product-2011 |

## 6. Process Inventory Structure

These are the smallest useful conditional atomic examples, not a universal scan recipe, a model-specific boundary or a verified formulary. Specific materials, drugs, equipment and digital services are author-initialized candidates requiring actual composition/configuration/function, supplier and direct identity confirmation. Contextual sources do not verify iohexol, gadobutrol, a particular scanner or universal amounts. Add every other actual specific device/probe/accessory, reprocessing agent, contrast/tracer, fuel, shielding/packaging, transport mode, pollutant and waste separately. Evidenced absence is not missing applicable data; retain applicable unmeasured resources as gaps. No clinical dose, default lifetime, operating intensity or leak fraction is supplied.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| acquisition | Defined diagnostic image acquisition | required | Actual acquisition function and each row condition | foreground_production | per reference flow |
| assets | Actual imaging and support assets | conditional | Actual configuration and lifetime representation | foreground_production | per reference flow |
| cooling | Actual substance-specific cooling circuit | conditional | Actual helium or HFC-134a route; not all devices | foreground_production | per reference flow |
| digital | Technical image processing and delivery | conditional | Actual separately supplied stages | foreground_production | per reference flow |
| waste | Actual specific waste and release pathways | conditional | Actual composition, activity/time and destination | foreground_production | per reference flow |

### Process: Defined diagnostic image acquisition (`acquisition`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`electricity`)

Actual point-use AC for acquisition, preparation, technical reconstruction, QA, cooling, cleaning and attributable standby only; remove supplier-covered stages and convert measured kWh to MJ once. No voltage/provider/mix is inferred.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`

###### Tap water for imaging-site use (`water`)

Only actual supplied cleaning or cooling makeup water; gross circuit recirculation is not new supply. Other water qualities require distinct actual exchanges.

- Selected flow: Tap water for imaging-site use
- Flow property / unit: Volume / m3
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Water-based ultrasound coupling gel (`gel`)

Only when this actual formulation is used for ultrasound; record composition, stock consumption and residual destination. No generic gel dose or all-ultrasound requirement.

- Selected flow: Water-based ultrasound coupling gel
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Iohexol contrast solution (`iohexol`)

Conditional actual iodinated contrast formulation, concentration and delivery route; full solution mass is distinct from active iohexol/iodine content, packaging and unused residual. Not a universal CT or X-ray requirement.

- Selected flow: Iohexol contrast solution
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Gadobutrol contrast solution (`gadobutrol`)

Only actual compatible MRI contrast formulation; actual record confirms identity, concentration and quantity. FDA contrast context does not verify this particular candidate.

- Selected flow: Gadobutrol contrast solution
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Fluorine-18 fluorodeoxyglucose injectable solution (`fdg18`)

Only actual F-18 FDG diagnostic acquisition; specify chemical/radiochemical formulation, certified activity and time, supplier activity-reference time, batch share, mass/volume and actual loss/destinations. Not a proxy for other PET/SPECT tracers or therapy.

- Selected flow: Fluorine-18 fluorodeoxyglucose injectable solution
- Flow property / unit: Radioactivity / Bq
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_radionuclide`

###### Polypropylene imaging-injection syringe (`syringe`)

Only actual polypropylene syringe design; distinct injector/tracer configurations and their needles/tubing need specific additions. Reconcile single-use versus actual reusable equipment; no new syringe inferred per image.

- Selected flow: Polypropylene imaging-injection syringe
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Ethanol surface disinfectant solution (`ethanol`)

Only actual device-compatible surface formulation and records, not a universal probe disinfectant. Critical/semicritical probes and accessories use their actual validated reprocessing resources and cycles, separately added.

- Selected flow: Ethanol surface disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Polypropylene cleaning wipe (`wipe`)

Actual dry polymer mass and retained cleaning liquid distinguished; combined prewetted-product supply replaces its covered dry wipe/formulation to avoid duplicate supply.

- Selected flow: Polypropylene cleaning wipe
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

#### Outputs

##### Product flows

###### Completed defined diagnostic-imaging acquisition service (`acquisition_case`)

One completed matched acquisition package with declared modality/body part/acquisition extent, patient need and technical quality/image-delivery endpoint, without clinical analysis or interpretation. Raw cohort output is N; this normalized output remains 1.

- Selected flow: Completed defined diagnostic-imaging acquisition service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`

### Process: Actual imaging and support assets (`assets`)

#### Inputs

##### Product flows

###### Diagnostic radiography apparatus (`xray`)

Actual projection/mammography/diagnostic fluoroscopy configuration, detector and support; no complete therapeutic intervention included. Use actual supplier R, exclusive lifetime representation and persistent ledger.

- Selected flow: Diagnostic radiography apparatus
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Computed tomography scanner (`ct`)

Actual CT configuration including actual acquisition/reconstruction components; shared hybrid modules counted once. Use actual supplier R, exclusive lifetime representation and persistent ledger.

- Selected flow: Computed tomography scanner
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Magnetic resonance imaging scanner (`mri`)

Actual magnetic/RF/coils/support configuration; cryogenic or dry architecture determines actual helium applicability, never assumed all MRI consumes helium. Use actual supplier R, exclusive lifetime representation and persistent ledger.

- Selected flow: Magnetic resonance imaging scanner
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Diagnostic ultrasound scanner (`ultrasound`)

Actual ultrasound scanner/probe configuration; probe lifetime, damage replacement, cleaning and actual reprocessing tracked. Use actual supplier R, exclusive lifetime representation and persistent ledger.

- Selected flow: Diagnostic ultrasound scanner
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### PET/CT imaging scanner (`petct`)

Only actual integrated PET/CT; choose whole hybrid lifecycle or disjoint modules exclusively. Standalone PET/SPECT/gamma-camera or PET/MR requires its own actual identity, not a PET/CT proxy. Use actual supplier R, exclusive lifetime representation and persistent ledger.

- Selected flow: PET/CT imaging scanner
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Image-reconstruction workstation (`workstation`)

Actual local technical-reconstruction/QC/delivery workstation, excluding diagnostic interpretation; remove hardware/stages already covered by scanner or digital modules. Use actual supplier R, exclusive lifetime representation and persistent ledger.

- Selected flow: Image-reconstruction workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Diagnostic-imaging service premises (`premises`)

Actual room/area including relevant shielding and dedicated support, allocated by supported area-time/use; not a complete new building each acquisition. Use actual supplier R, exclusive lifetime representation and persistent ledger.

- Selected flow: Diagnostic-imaging service premises
- Flow property / unit: Area / m2
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

### Process: Actual substance-specific cooling circuit (`cooling`)

#### Inputs

##### Product flows

###### Liquid helium (`helium`)

Only for the actual helium-cooled configuration. Keep external unused-batch first-use consumption and all U/H/C physical masses intact. For the reported upstream supply equivalent, circuit_native separates actual initial-fill manufacture from operational replenishment/loss:initial-fill stages already in the asset package are removed; uncovered initial-fill manufacture uses the same asset whole-life cohort fraction/history/remaining ledger once, not the first-period service count. Actual operating supply and physical emissions retain their own real-period attribution. Internal recovery/recharge creates no fresh upstream manufacture; unused purchases await future use.

- Selected flow: Liquid helium
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

###### HFC-134a refrigerant (`hfc134a`)

Only if the real circuit uses HFC-134a. Keep the complete external-batch and stored/installed physical ledgers. Under circuit_native, uncovered initial-fill manufacture is a component of the matching asset whole-life allocation; remove stages already covered by the asset package. Actual operational replenishment/loss and physical releases use their actual period responsibilities, not lifetime-weighted physical emissions. Internal recovery/recharge is not newly manufactured supply and unused purchases remain future consumption.

- Selected flow: HFC-134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

#### Outputs

##### Elementary flows

###### Helium to air (`helium_air`)

Only reviewed physical helium release from the actual boundary; actual recovery/export/device charge removed separately. No automatic topup-to-release equation.

- Selected flow: Helium to air
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

###### HFC-134a to air (`hfc134a_air`)

Only actual source-specific reviewed HFC-134a release; never a generic refrigerant emission or default factor.

- Selected flow: HFC-134a to air
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

### Process: Technical image processing and delivery (`digital`)

#### Inputs

##### Product flows

###### Technical image-reconstruction processing service (`processing`)

Only actual externally supplied technical compute using measured processor-core time with matched provider capacity/quality/reference; actual wall-clock or GPU services need distinct matching identities. No clinical analysis/interpretation in this service.

- Selected flow: Technical image-reconstruction processing service
- Flow property / unit: Time / core-h
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### IP image-data transmission service (`network`)

Actual delivered image/QC data traffic at one canonical observation boundary, with byte convention, direction/retries and covered stages; duplicate endpoint observations are not summed.

- Selected flow: IP image-data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### Image-data storage service (`storage`)

Actual byte-time retention integral for acquisition outputs and required technical records, with provider month/byte conventions and retention/deletion responsibility; no assumed free archival lifetime.

- Selected flow: Image-data storage service
- Flow property / unit: Data storage / GB-month
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

### Process: Actual specific waste and release pathways (`waste`)

#### Outputs

##### Waste flows

###### Unused iohexol contrast solution for treatment (`iohexol_waste`)

Actual segregated unused/residual iohexol formulation, separately measured from administered material, packaging and mixed wastewater; recipient treatment replaces covered emissions.

- Selected flow: Unused iohexol contrast solution for treatment
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Unused gadobutrol contrast solution for treatment (`gadobutrol_waste`)

Actual segregated unused gadobutrol formulation and recipient; no generic gadolinium release fraction or whole-administered-dose wastewater assumption.

- Selected flow: Unused gadobutrol contrast solution for treatment
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Used nonradioactive polypropylene imaging syringe (`used_syringe`)

Only actual nonradioactive syringe material/contamination for the specific recipient; liquid residue and other polymer/needle components separately evidenced, not a mixed-kit flow.

- Selected flow: Used nonradioactive polypropylene imaging syringe
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Fluorine-18-contaminated polypropylene syringe for treatment (`fdg_syringe`)

Only actual F-18-contaminated PP syringe stream at a declared time, with companion dry-polymer and residual solution mass, holding/monitoring/treatment records. Use one compatible treatment reference representation; do not duplicate a complete treatment inventory by also applying its mass reference.

- Selected flow: Fluorine-18-contaminated polypropylene syringe for treatment
- Flow property / unit: Radioactivity / Bq
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_radionuclide_waste`

###### Used polypropylene cleaning wipe (`used_wipe`)

Actual nonradioactive dry polymer plus evidenced retained formulation/contamination and destination; radioactive wipes need their own isotope-specific actual row.

- Selected flow: Used polypropylene cleaning wipe
- Flow property / unit: Mass / kg
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Imaging-site cleaning wastewater for treatment (`wastewater`)

Actual attributable water/cleaning or gel residues and recipient; actual contrast or nuclide-bearing discharge needs specific composition/activity/time tracking. Sewer handoff is a treatment transfer, not automatically environmental release.

- Selected flow: Imaging-site cleaning wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

##### Elementary flows

###### Fluorine-18 to water (`f18_water`)

Only evidenced actual direct environmental water release in this owned boundary, at stated time/compartment. Administration, patient departure, sewer/waste transfer or downstream treatment release is not this onsite elementary flow. No release inferred from dose or absent data.

- Selected flow: Fluorine-18 to water
- Flow property / unit: Radioactivity / Bq
- Amount rule: Produce raw native cohort totals from matched originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_radionuclide_waste`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_shared | Assign direct materials/device/technical work first; only unassigned pools use supported load-time/use/area-time drivers, covering all users, QC/standby/failures/cancellations and residual responsibility. No arbitrary equal split across unlike modalities/patient/quality strata. | ghg-product-2011 |
| allocation_lifetime | Manufacturing equivalents differ from purchases, opening in-use stock and current physical retirement. Persistent ledgers cover all users/periods, idle/reserved/early retirement, original/revised denominators/bookings and remaining shares; complete lifetime closes to 1. Native already-lifetime-allocated service and physical expansion are exclusive. | ghg-product-2011 |
| allocation_scope | Hybrid whole-device/split modules, complete supply/expanded resources and mass/activity treatment references are exclusive for the same scope. Cooling supply and release are independently attributed; recovery gives no automatic credit, and interpretation/parent-covered resources are not duplicated. | ghg-product-2011; who-healthcare-waste-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | acquisition | acquisition_case | Acquisition package/stage ledger | anonymous patient/need/size/support; modality/hybrid/body/laterality/coverage; sequence/view/phase/reconstruction extent; actual technical quality/acceptance/delivery; complete/incomplete/repeat/failure/cancelled; start/end/contact/standby; retention; all N and other strata | Verify actual completed requested acquisition and technical image handoff, separately from physician analysis/report; preserve all phase/attendance/image/exposure/device-time observations without arbitrary conversions. | Item(s); min; h; actual native extent | each package/stage/batch/meter or retention interval | complete matched cohort and attributed support/retention period | actual sites/devices/supplier responsibility scope | per reference flow | original technical/measurement/composition/quality records, complete denominators and conservation evidence |
| cp_utility | acquisition | electricity | AC supply meter ledger | raw AC kWh; site/source/voltage/mix; equipment/cooling/reconstruction/QC/cleaning/standby load; direct/shared drivers; actual supplier R and covered stages | Meter actual supply boundary and time/load state; no patient dose or nameplate-power default. Deduplicate complete utility/scanner/digital modules. | kWh | each package/stage/batch/meter or retention interval | complete matched cohort and attributed support/retention period | actual sites/devices/supplier responsibility scope | per reference flow | original technical/measurement/composition/quality records, complete denominators and conservation evidence |
| cp_material | acquisition | water; gel; iohexol; gadobutrol; syringe; ethanol; wipe | Specific stock/formulation/device-reprocessing ledger | actual formulation/composition/concentration; mass/volume/count/item mass/density; opening/receipts/closing unused stocks/disjoint returns or issues/returns; delivered/administered/loss/residual; single-use/reuse cycles; compatible probe risk-class/cleaning/disinfection/sterilization; actual packaging; supplier R/stages | Reconcile physical consumption, not purchases; preserve cleaning batch load/cycles/shared beneficiaries and actual compatible validated process. Other specific probes/agents/needles/tubing/packaging are added separately. | kg; m3; Item(s); actual cycles | each package/stage/batch/meter or retention interval | complete matched cohort and attributed support/retention period | actual sites/devices/supplier responsibility scope | per reference flow | original technical/measurement/composition/quality records, complete denominators and conservation evidence |
| cp_circuit | cooling | helium; helium_air; hfc134a; hfc134a_air | Single-substance unused-batch and U/H/C ledger | substance/configuration/period; external-origin unused batch lineage/opening/receipts/closing/disjoint returns; first equipment use/loss/disposal; unused U, onsite recovered H, installed C; initial fill/internal recovery/recharge/removal; device-in/out charge; bulk in/out; mutually exclusive external transfers/inside destruction; residual review; cohort/all users; actual R/stages/initial-charge coverage separate initial-fill supply/manufacturing component by asset and stage, including actual commissioning scope and any separately evidenced commissioning loss; asset-package overlap/uncovered supply-stage mass; matched asset whole-life driver L, all users/periods, booked/remaining fractions, dated revisions; operational replenishment/handling/disposal by actual period; | Independently reconcile sourced first-use consumption and full stored-plus-installed physical balance; internal recovery/recharge is not new supply or release. Apply to helium and HFC-134a separately only if actual. Do not infer emissions from purchases/topups. For each substance, book uncovered initial-fill manufacturing demand by the same asset lifetime ledger under circuit_native/lifetime_close, not entirely at first use. Preserve the complete physical first-use and U/H/C ledger without lifetime weighting; operating supply and actual emissions keep period attribution. | kg | each package/stage/batch/meter or retention interval | complete matched cohort and attributed support/retention period | actual sites/devices/supplier responsibility scope | per reference flow | original technical/measurement/composition/quality records, complete denominators and conservation evidence |
| cp_digital | digital | processing; network; storage | Technical digital-stage usage ledger | technical/clinical scope interface; actual core-time/capacity/quality; canonical transfer bytes/direction/retries/GB convention; retained-byte trajectory/month convention/retention/deletion; all users; local/hosted stage coverage; supplier R/version | Measure native processing clocks, bytes and byte-time; acquisition duration/images do not infer CPU/GB. Exclude clinical interpretation and duplicate hardware/power/network/archive. | core-h; GB; GB-month | each package/stage/batch/meter or retention interval | complete matched cohort and attributed support/retention period | actual sites/devices/supplier responsibility scope | per reference flow | original technical/measurement/composition/quality records, complete denominators and conservation evidence |
| cp_radionuclide | acquisition | fdg18 | Isotope/formulation/activity-time and destination ledger | actual nuclide/formulation/supplier reference activity/time; certified activity/t0; physical half-life evidence/time units; batch/portion; mass/volume; opening/receipts/administered/unused/loss/closing; every retention/waste/release/patient departure time; actual managed excreta/holding/monitoring/recipient; daughter evidence; physical waste companion mass; supplier R/stages | Preserve supplier production-reference time and actual procured portion; independent common-time same-isotope destination balance. Administration within acquisition is internal; disjoint terminal destinations and actual release compartment required. No activity-to-mass/dose/electricity guess. Use only applicable fields for acquisition. Link shared records by source ID and count each quantity once across processes. | Bq at stated time; kg; m3; actual time units | each package/stage/batch/meter or retention interval | complete matched cohort and attributed support/retention period | actual sites/devices/supplier responsibility scope | per reference flow | original technical/measurement/composition/quality records, complete denominators and conservation evidence |
| cp_radionuclide_waste | waste | fdg_syringe; f18_water | Isotope/formulation/activity-time and destination ledger | actual nuclide/formulation/supplier reference activity/time; certified activity/t0; physical half-life evidence/time units; batch/portion; mass/volume; opening/receipts/administered/unused/loss/closing; every retention/waste/release/patient departure time; actual managed excreta/holding/monitoring/recipient; daughter evidence; physical waste companion mass; supplier R/stages | Preserve supplier production-reference time and actual procured portion; independent common-time same-isotope destination balance. Administration within acquisition is internal; disjoint terminal destinations and actual release compartment required. No activity-to-mass/dose/electricity guess. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | Bq at stated time; kg; m3; actual time units | each package/stage/batch/meter or retention interval | complete matched cohort and attributed support/retention period | actual sites/devices/supplier responsibility scope | per reference flow | original technical/measurement/composition/quality records, complete denominators and conservation evidence |
| cp_waste | waste | iohexol_waste; gadobutrol_waste; used_syringe; used_wipe; wastewater | Specific waste/recipient ledger | specific composition/contamination/tare-corrected mass/volume; unused stock/returns/administered/retained residual; radioactive versus nonradioactive segregation; recipient/holding/transport/treatment; actual supplier treatment R/stages | Reconcile dry material, residual solution and cleaning wastewater without duplicate streams; external transfer is not onsite release. Actual asset retirement is recorded separately from manufacturing equivalents and covered lifecycle stages. | kg; m3 | each package/stage/batch/meter or retention interval | complete matched cohort and attributed support/retention period | actual sites/devices/supplier responsibility scope | per reference flow | original technical/measurement/composition/quality records, complete denominators and conservation evidence |
| cp_supplier | acquisition | supplier-backed exchanges in acquisition | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for acquisition. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_assets | assets | supplier-backed exchanges in assets | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_cooling | cooling | supplier-backed exchanges in cooling | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for cooling. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_digital | digital | supplier-backed exchanges in digital | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for digital. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_waste | waste | supplier-backed exchanges in waste | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_asset_acquisition | acquisition | asset use and shared lifetime drivers in acquisition | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial helium/HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for acquisition. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset | assets | xray; ct; mri; ultrasound; petct; workstation; premises | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial helium/HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_cooling | cooling | asset use and shared lifetime drivers in cooling | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial helium/HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for cooling. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_digital | digital | asset use and shared lifetime drivers in digital | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial helium/HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for digital. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_waste | waste | asset use and shared lifetime drivers in waste | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial helium/HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |

### Calculation Rules

These are authored operational methods, not literature clinical parameters or intensity defaults. Every non-acquisition_case row first produces raw native totals for all N matched completed acquisition packages. For cooling supply, circuit_native produces the separated capital-life initial-fill manufacturing equivalent and actual-route operating demand; physical first-use/U/H/C quantities remain an independent ledger. native_pool attributes only unassigned pools; supplier_native scales attributed A by actual positive R and matched stages; service_normalization alone divides native A and each raw supplier vector by N once. Previously per-package data either restore the matching raw cohort or remain separate with N=1, never both. Retain linked supply or expand its covered inventory exclusively.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_normalization | all inventory rows | Every non-reference normalized exchange = A/N, with finite A >=0 and positive actual completed-package N in one matched modality/function/extent/need/technical-quality stratum. Raw service output N Item(s) normalizes to 1 Item(s); never divide literal 1 again. This is the sole division by N. | cp_case; A; N | exchange per reference flow | ghg-product-2011 |
| native_pool | all inventory rows except acquisition_case | A = raw direct cohort total + unassigned pool P × cohort driver D / all-user driver T. D sums matched workload over N packages; T covers all users and assigned idle/QC/failed/cancelled responsibility in the same place/period. Remove direct assignments from P first; require finite nonnegative terms, T >0 and 0 <=D <=T. Without overlapping pool set P=0,A=direct total without evaluating D/T. Allocations plus residuals conserve totals; no normalization here. | cp_case; applicable native protocols; P; D; T | attributed raw cohort A | ghg-product-2011 |
| supplier_native | all inventory rows | Whenever importing a supplier inventory vector V_R, record its actual finite positive reference amount R, unit/property, reference flow/function, native extent, quality/state, technology/configuration, geography/period/version and covered life stages. Match these to raw cohort native demand q_native, finite and nonnegative; q_native is the attributed raw native amount A from native_pool; after a documented compatible unit conversion, raw cohort inventory = (q_native / R) × V_R. No assumption R=1 and no fee/function substitution is allowed. This is upstream vector scaling, not division by service count N; service_normalization alone divides the resulting raw cohort inventory by N. Choose either a complete-lifecycle supplier inventory for its declared scope or disjoint stage inventories whose combined coverage is documented; omit duplicate explicit stages/flows. Choose either native_service representation with its true supplier service flow/quantity and already allocated lifetime coverage, or expanded_lifetime physical-asset representation from asset_native. These are exclusive for the same scope: do not divide a per-use service inventory by lifetime again, or apply a service reference to a physical asset card. A native service replacement needs its own exact service exchange and removes covered asset/resources. Unknown R, unit/function/quality or stage coverage is an unresolved supplier input. | cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; applicable native protocols; q_native; R; V_R | raw cohort supplier inventory vector |  |
| asset_native | xray; ct; mri; ultrasound; petct; workstation; premises | Only for expanded_lifetime representation, raw cohort physical asset quantity q_asset = actual asset quantity Q_asset × sum of matched lifetime-use drivers over all N units / supported whole-life driver L. Q_asset is the actual asset quantity and is distinct from supplier reference R. Require finite nonnegative quantities, L >0, matching configuration/driver units and cross-beneficiary fractions <=1. Use occupied area-time for buildings and supported operating-use/cycle drivers for devices, with idle/reserved responsibility and uncertain future use recorded. Pass q_asset first to native_pool as a direct native quantity without an overlapping asset pool; after attribution, supplier_native scales a matching physical-asset supplier vector by resulting A / R, never by asset quantity alone unless documented R=1. Choose complete lifecycle or non-overlapping stage coverage; never combine with an already lifetime-allocated native service for the same scope. This rule produces only unnormalized physical q_asset, not an already scaled supplier vector. After attribution and supplier-vector scaling, service_normalization divides each respective raw quantity by N once. | cp_asset_acquisition; cp_asset; cp_asset_cooling; cp_asset_digital; cp_asset_waste; cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; Q_asset; all cohort drivers; L; R; V_R | raw cohort physical-asset quantity and matched scaled inventory |  |
| lifetime_close | xray; ct; mri; ultrasound; petct; workstation; premises; helium; hfc134a | For each asset and inventory-scope ledger, reconcile sum of all booked beneficiary fractions plus explicit remaining fraction =1 at each revision. Include all users, periods, idle/reserved-capacity responsibility and early-retirement/unfulfilled-use responsibility; a fraction is not erased because no completed service received it. Preserve original denominators, assumptions, dated revisions, previously booked fractions and linked adjustments; never silently overwrite history or restart the asset. At actual lifetime closure, remaining fraction must be zero only after a documented consistent assignment to actual responsible beneficiaries/residual accounts, with no overlap and a closed total of 1. Until then retain the explicit remaining fraction and do not claim complete lifetime allocation. Revised life estimates must reconcile prior booking and future/residual responsibility rather than rescale history invisibly. For helium/HFC-134a this ledger applies only to the linked asset initial-fill manufacturing component under circuit_native; operating supply and physical release retain actual documented route/period responsibility. | cp_asset_acquisition; cp_asset; cp_asset_cooling; cp_asset_digital; cp_asset_waste; original/revised lifetime ledgers; all beneficiaries; residual accounts | auditable lifetime closure or explicit remaining share |  |
| circuit_native | helium; hfc134a | For each actual helium or HFC-134a circuit and external-origin unused batch, physical first-use supply consumed = opening still-unused batch mass + external batch receipts - closing still-unused mass - disjoint unused external returns/exports. Reconcile to actual first equipment use, handling loss and unused disposal; unused purchases and internal stock transfers are not new consumption. Onsite recovered gas/internal recharge is not fresh external manufacture; external reclaimed material uses its actual source/treatment inventory. Keep that complete physical ledger and circuit_physical unchanged by manufacturing allocation. Separately identify actual initial-fill supply/manufacturing mass M_init for each matching asset and declared supply-stage/commissioning scope, including commissioning loss only where actually evidenced as part of that scope; keep operating replenishment/handling/disposal quantities disjoint. For each initial-fill stage already covered by the matching asset/lifecycle supplier package, omit the overlapping separate manufacturing inventory while retaining all physical charge. For an uncovered initial-fill stage, raw cohort manufacturing-equivalent demand q_init = actual M_init × f_asset, where f_asset = sum of actual matched-cohort lifetime drivers / the same asset supported whole-life driver L. Require L >0,matching asset/configuration and driver units, finite nonnegative quantities and all-user/all-period historical fractions plus explicit remaining fraction conserved under lifetime_close. Book initial-fill manufacture once across those beneficiaries/periods, including idle/reserved/early-retirement responsibility; never assign the whole initial fill only to first-period services or apply another shared/lifetime fraction. Operational replenishment and actual handling/disposal supply follow real-period all-beneficiary responsibility. The supply-row upstream equivalent is disjoint life-allocated q_init plus attributed operational demand; keep both components and physical first-use totals separately labelled. Pass already-attributed component totals to native_pool as direct amounts with no overlapping pool, scale each actual supplier/stage inventory once by compatible q_native/R, with actual finite R >0 and matched native unit/function/stages, and normalize once by service_normalization. Missing initial-fill mass/asset life/coverage evidence remains unresolved; no default fill, lifetime or R. Physical stock, installed charge, recovery and actual releases are never multiplied by f_asset. | cp_circuit; cp_asset_acquisition; cp_asset; cp_asset_cooling; cp_asset_digital; cp_asset_waste; cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; lifetime_close; M_init; associated asset all-user/period drivers; L; actual operational supply/handling route; physical first-use lineage | raw cohort life-allocated initial-fill manufacture plus actual-route operating supply equivalents, separate physical mass ledger |  |
| circuit_physical | helium; helium_air; hfc134a; hfc134a_air | For each substance and physical boundary, total retained mass T = unused stock U + onsite recovered stock H + installed charge C. All mass terms must be finite nonnegative and match boundary/substance/period. Independently reconcile release = T_open + external bulk inflow + charged-equipment inflow - T_close - disjoint external outflows - actual inside-boundary destruction. Charged-equipment initial fill entering the boundary is counted once, never also as the same bulk inflow. External outflows have mutually exclusive records for unused return/export, bulk recovery/waste transfer and charged-equipment export/removal; destruction after external transfer belongs to the recipient and is not subtracted again as onsite destruction. Retain equipment initial charge, fresh and internally recovered additions, internal recovery/removal, direct external removal and device-in/device-out charge separately. Installed-charge sub-balance is C_close = C_open + device-in charge + fresh additions + recovered recharge - internal recovery - direct external bulk removal - device-out charge - installed release - actual installed destruction, using disjoint channels. Internal recovery/recharge transfers between U/H/C cancel in the total balance and are not external supply or release. Both helium and HFC-134a use actual applicable records, no assumed destruction/default loss. A negative or unexplained residual requires investigation/review and remains unresolved; never clamp to zero, call it absence or infer release from replenishment. Attribute reviewed physical releases to matching users/period; their raw cohort totals receive one final normalization. | cp_circuit; U; H; C; disjoint boundary inflow/outflow/destruction records; cohort drivers | reviewed raw cohort physical species release, or unresolved residual |  |
| stock_formulation | water; gel; iohexol; gadobutrol; syringe; ethanol; wipe | For each specific product raw cohort consumption = opening attributable stock + external receipts - closing usable stock - usable external returns/transfers out. Internal returns already in closing stock are not subtracted again. Alternatively use reconciled issues - usable returns to the same stock; never add both methods. Reconcile consumption to administered or acquisition use, opened-unused loss, waste and other evidenced destinations. Volume × positive matching density gives mass. Active ingredient/solute mass = formulation mass × supported mass fraction, or volume × mass-per-volume concentration with compatible units; fractions within 0–1. Do not duplicate full-formulation packaging with explicit bag/packaging rows. | cp_material; stock/issue/destination records | raw cohort product consumption and separate ingredient quantity |  |
| activity_native | fdg18; fdg_syringe; f18_water | Keep activity separate from formulation/carrier mass. Activity at common time t = certified activity(t0) × exp(-ln(2) × (t-t0) / supported physical half-life), with matching time units and positive evidenced half-life; no default is supplied. Independently decay-correct all same-isotope opening/receipt/retention/transfer/release terms to one declared time for reconciliation. Supplier scaling separately matches the isotope/formulation and actual R activity-reference time/production-delivery stage: trace the procured batch portion back to that reference time, rather than substitute decayed administered/disposal Bq for production demand. Unused/expired-decayed portions retain their upstream procurement responsibility even when current activity is low. Administration within managed acquisition is internal: trace actual patient retention, boundary-managed excreta, holding/treatment and releases, without counting administration as terminal output and its excretion again. If a component ends at administration, declare an external transfer to the parent and exclude subsequent management. At common time external balance is opening retention plus receipts = closing in-boundary retention plus departing-patient retention plus disjoint external recovery/treatment transfers plus actual environmental releases; each activity portion has one terminal destination. Decay is not an environmental emission; track relevant daughters separately, with no undocumented disposal/zero release. Preserve companion physical waste mass/activity and choose one compatible native reference for the same complete treatment scope. Normalize by N once. | cp_radionuclide; cp_radionuclide_waste; cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; batch/activity/time/half-life/destination originals | raw cohort activity-time/supply quantities and destinations |  |
| digital_native | processing; network; storage | Processing uses actual matched core-time, never CPU inferred from acquisition duration/image count; actual wall-clock/GPU needs its own native flow. Network uses one canonical byte boundary and supplier GB convention/directions/retries, not duplicate observations of the same data. Storage integrates actual retained bytes over time with provider byte/month conventions, actual retention/deletion and future unobserved responsibility; no default 30-day month or zero retention. Match R/quality/capacity/covered stages, remove hardware/power/network/storage already in complete hosted/scanner modules, allocate only unassigned pools and normalize once. | cp_digital; cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; actual clock/bytes/retention | stage-native raw cohort quantities/vectors |  |
| reprocessing_native | water; ethanol; wipe; electricity; wastewater | Actual reusable devices/probes use lifetime drivers for manufacturing equivalents and actual cleaning/disinfection/sterilization batch water/power/specific formulations/waste. Shared batches allocate only unassigned loads with all beneficiaries/failed cycles/residuals; never add the full batch per probe or infer cycles/formulation from patient count. Remove reprocessing already covered by device/service supply. | cp_material; cp_asset_acquisition; cp_asset; cp_asset_cooling; cp_asset_digital; cp_asset_waste; cp_utility; cp_waste; actual batch records | raw cohort reprocessing resources | cdc-reprocessing |
| waste_native | iohexol_waste; gadobutrol_waste; used_syringe; used_wipe; wastewater | Reconcile tare-corrected mass/volume, dry material/residual liquid, usable returns, administration/patient retention and recipient tickets. Segregated liquids are not the same mixed wastewater again, radioactive syringes do not enter nonradioactive rows, and treatment-module emissions are not duplicate onsite releases. Trace contrast/nuclide patient destinations by actual boundary and substance records, never automatically the entire administration as wastewater. Recovery gives no automatic avoided-production credit. | cp_waste; cp_material; cp_radionuclide; cp_radionuclide_waste; actual recipients | raw cohort specific waste | who-healthcare-waste-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | acquisition_case | Verify acquisition-only interface, actual modality/body/sequences/phases/patient needs/technical quality/endpoint/all N, separating interpretation and incomplete work. | cp_case; un-cpc-2025 |
| quality_native | all inventory rows | Preserve native→only-unassigned attribution→actual q/R→sole normalization, with original asset-closure/cooling-dual-ledger/activity-time/destination/digital-unit evidence. | cp_supplier; cp_supplier_assets; cp_supplier_cooling; cp_supplier_digital; cp_supplier_waste; cp_asset_acquisition; cp_asset; cp_asset_cooling; cp_asset_digital; cp_asset_waste; cp_circuit; cp_radionuclide; cp_radionuclide_waste; cp_digital |
| quality_gaps | all inventory rows | Confirm actual applicability, identity/property/unit, composition/contamination/recipient and complete stages separately; retain gaps/future uncertainty without universal intensity/clinical defaults. | actual supplier/site records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Verify full 93196 acquisition-only function; clinical analysis/interpretation/report, complete inpatient/dental/therapy and lab tests are excluded or explicitly separated. Technical reconstruction/QC cannot hide diagnostic interpretation. | un-cpc-2025 |
| validate_reference | Require every qualifier, unique acquisition_case output 1 Item(s), positive matched N; no arbitrary sequence/exposure/image/device-hour equivalence or erased failed/cancelled responsibility. | ghg-product-2011 |
| validate_conservation | Do not share direct quantities again; conserve all pools/residuals, match actual positive R/function/quality/stages, keep complete/split and service/physical-lifetime representations exclusive, normalize once; preserve lifetime history/remaining/closure and cooling supply/physical dual ledgers. Verify uncovered helium/HFC-134a initial-fill manufacture follows the same associated capital all-user/all-period driver, booked/remaining fractions and lifetime closure once; remove supplier-package-covered stages and require actual finite positive native R with unit/function/stage match. Keep physical external-batch/U/H/C quantities and actual releases unweighted; operational replenishment/handling/maintenance supply follows its own evidenced route/period. No missing fill/lifetime/coverage/R is defaulted or linked numerically. | ghg-product-2011 |
| validate_nuclear | Require isotope/time/supplier R reference-time/procured portion; Bq is not mass/dose/electricity, internal administration and external patient/waste/environment destinations are disjoint, decay is not release; MR/US are not automatically radioactive. | nibib-nuclear; fda-ultrasound; fda-mri |
| validate_gaps | Verify each row applicability/identity/property/unit, reprocessing/digital stages/waste destination; unverified UUIDs and applicable unmeasured resources remain gaps, precluding scientific-approval, actual-inventory-completeness or publication claims. | cdc-reprocessing; who-healthcare-waste-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground diagnostic acquisition inventory with fixed function/patient-need/extent/technical-quality, without clinical analysis or interpretation |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched acquisition-function/stage/quality service/component with parent-covered resources removed |
| excluded_use | Universal exam proxy, image/device-hour equivalence, hidden diagnostic report, therapy proxy, unsupported dose/intensity/release or duplicate lifecycle stages |
| required_metadata | All qualifiers, patient/modality/acquisition-stage/quality/delivery records, supplier R/stages, isotope times/destinations, digital retention and asset/cooling ledgers |
| required_quality_disclosure | Measured/missing/future responsibility, UUID/property/unit status, shared allocation, lifetime revisions/remaining, isotope/waste destinations and uncertainty |
| update_trigger | Material change in function/modality/patient needs/extent/technical quality, equipment configuration, cooling/tracer, digital retention or treatment responsibility |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 506–508;9311/93122/93123/93195/93196. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification and neighbors only; reference strata/equations are authored |
| fda-imaging | official_guidance | FDA Medical X-ray Imaging, Description. https://www.fda.gov/radiation-emitting-products/medical-imaging/medical-x-ray-imaging (retrieved 2026-12-09 via retained official snapshot) | Projection/CT/fluoroscopy and technical reconstruction context, no universal dose/intensity |
| fda-ultrasound | official_guidance | FDA Ultrasound Imaging, Description/Uses/Benefits-Risks. https://www.fda.gov/radiation-emitting-products/medical-imaging/ultrasound-imaging (retrieved 2026-12-09) | Acoustic/gel/quality context, no specific gel identity/quantity |
| fda-mri | official_guidance | FDA MRI (Magnetic Resonance Imaging), main description. https://www.fda.gov/radiation-emitting-products/medical-imaging/mri-magnetic-resonance-imaging (retrieved 2026-12-09) | Magnetic/RF/conditional contrast context; does not verify gadobutrol or adopt duration range |
| nibib-nuclear | official_guidance | NIH NIBIB Nuclear Medicine (reviewed September 2025), What is nuclear medicine/tracers/SPECT/PET/scans/therapy. https://www.nibib.nih.gov/science-education/science-topics/nuclear-medicine (retrieved 2026-12-09) | Diagnostic tracer/PET/SPECT/hybrid technical context and therapy separation, no universal formulation/activity/half-life |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service/shared-attribution principles, GHG only; native/supplier/lifetime/cooling/digital/activity equations authored, not all-impact factors |
| cdc-reprocessing | official_guidance | CDC Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), sections 2/3. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html | Actual compatible cleaning/risk classes, no universal probe agent/cycle/concentration |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual contamination/recipient-treatment context, no waste fraction or nuclide-release factor |
