---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.blood-sperm-and-organ-bank-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Blood, sperm and organ bank services

## 1. Scope and Applicability

This PCR covers blood, semen, embryo, tissue and transplant-organ bank services across institutions, providers and brands, including storage and cataloguing of available specimens, matching donated specimens with potential recipients and actual banking operations within the declared delivered scope. One blood component, cryogenic brand or preservation route does not represent the entire category. Stratify actual function, specimen-native unit/quality, processing stages, preservation mode, duration, recipient purpose and outcome; assess actual liquid-phase, vapour-phase, mechanical-cooling and non-frozen routes separately without a universal temperature or intensity (`un-cpc-2025`).

Hospital inpatient/doctor care, independent medical testing, actual transplantation, transfusion and reproductive treatment have distinct functions. A bank may purchase actual disjoint collection/testing contributions without making their medical outcomes its own output. Transfer to another bank does not establish recipient treatment delivery. WHO blood-cold-chain and semen sources support their respective equipment, custody, identity and transport contexts only; their clinical, temperature, loss and technical recommendations are not universal embryo/tissue/organ protocols. This PCR does not authorize donation, testing, shipping or treatment.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.blood-sperm-and-organ-bank-services |
| classification_refs | CPC 3.0 five levels: 9 Community, social and personal services → 93 Human health and social care services → 931 Human health services → 9319 Other human health services → 93197 Blood, sperm and organ bank services. Whole semantic scope; accepted mapping is separate governance. |
| covered_products | Actual storage, cataloguing, donor/recipient matching and delivery functions of blood, semen, embryo, tissue and transplant-organ banks; any provider/brand. |
| excluded_products | Transplantation/transfusion/reproductive-treatment outcomes, independent clinical care, ordinary warehousing and pharmaceutical manufacture outputs; disjoint outsourced inputs do not redefine the banking function. |
| representative_product | One actually delivered banking-service task with specified function/extent, native specimen definition/quality, interval and outcome. |
| production_route | Actual donor/specimen receipt → responsible collection/processing/testing → quarantine, custody and catalogue → actual matching and qualified release or continuing custody/disposal → responsible transport/handover, traceability and waste handling. |
| market_state | Delivered banking function; not a donated material, a day of cold capacity or a successful transplantation. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one declared banking function: qualified-specimen release, custody management over a specified interval, or a catalogue/matching task of defined search extent. Different functions require separate datasets or explicit strata. |
| How much | 1 Item(s). Q is the finite positive count of actually accepted tasks with the same function/extent and specimen-native definition; not interchangeable with donors, tubes, bags, organs, recipients or treatments. |
| How well | Declare blood-component/semen/embryo/tissue/organ type and native specimen unit, processing/testing/matching quality, actual acceptance criteria and responsibility. No match can be a completed search outcome but is not qualified release; stratify unlike outcomes. |
| How long or cycle | Declare actual start/end and handover. Custody management uses explicit non-overlapping intervals and may continue without release. Qualified release bridges the object’s historical processing/storage. Nested support stages are not additional final tasks. |
| reference_flow_link | bank_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specimen banking-service task |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Task ID/function/extent/outcome/acceptance; pseudonymous donor/specimen split-pool lineage and donor/recipient matching IDs; specimen type/native quantity-unit/quality, container and processing/testing scope; actual start/end/handover, preservation phase and temperature responsibility; stock and specimen-unit-time; disposal/expiry/rejection/no-match/readiness; all provider stages and transport responsibilities/native supplier R; place/period, quantity state and lifetime allocation history. |

Required qualifiers must appear in foreground metadata, process notes or reference-flow comments. Tasks with different functions are not directly comparable or averaged merely because they share Item(s).

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_task | bank_output | Number of items | Item(s) | Positive Q counts accepted same-function/same-extent tasks only; specimen counts, storage days and transplantation outcomes do not imply task equivalence. |
| m_stock | liquid_nitrogen; r134a_input; blood_bag; cryovial; organ_bag; glycerol; hypochlorite | Mass | kg | Use actual consumption, not purchases; retain unused external-origin opening/closing stock and returns/transfers. Count-to-mass, formulation concentration and liquid/gas phase/state density need evidence. |
| m_energy | electricity | Net calorific value | MJ | Measured matching AC kWh times 3.6; different supplies, generation and readiness phases are not interchangeable through default efficiencies. |
| m_time | bank_output; refrigerator; dewar; building; digital_storage | Count and time, native area-time or data volume-time | Item(s); h; m2 year; GB h | Specimen-unit-time and facility-capacity-time are actual extent/allocation drivers, not final banking functions; supplier scaling requires positive R with matching dimension and function. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified donor or bank object, actual responsibility, native specimen condition, opening stock and historical processing/custody/allocation ledger. |
| starting_condition_role | Entry to the declared banking function, not manufacture of a human, donor or embryo. |
| product_classification_scope | All five bank types and their storage/catalogue/matching functions, stratified by actual function/specimen. |
| recursive_input_rule | Received specimens or complete purchased banking stages require explicit historical boundaries and native R; collection/processing/testing/storage/transport cannot be repeated under a complete module. |
| upstream_dataset_requirement | Actual institutional collection/processing/testing/matching, supplies/formulations, cooling energy/nitrogen, whole-life facilities/equipment/ICT, transport/hygiene and waste handling; reconcile each provider stage. |
| disclosure | Specimen/task lineage, prior burdens/handover, stocks/losses/readiness, transport chain, donor/recipient care boundary, supplier scope and unverified information. |

Record bank-object entry conditions and native biological quantities in the custody ledger, tracing incoming/outgoing material, splitting/pooling and disposal. This physical custody ledger does not establish a biological-material upstream production inventory. Do not invent manufacture burdens for donor upbringing, human metabolism or reproductive outcomes, or treat actual institutional recruitment/screening, collection/processing/testing and transport as zero because donation is unpaid. Include actual institutional activities within the declared function/responsibility; relevant donor travel, collection or organ-retrieval operations use actual disjoint contributions with explicit start/end, not an assumed complete transplant surgery. The receiving bank preserves prior-provider covered stages/burdens; missing history is disclosed rather than manufactured again. Recipient transplant/transfusion/reproductive treatment is a distinct post-handover boundary unless the study explicitly expands the pathway using actual disjoint modules without inventing successful outcomes (`un-cpc-2025`; `ghg-product-2011`).

Keep attributable resources consumed before quarantine, unsuccessful matching, reserve retention, expiry/rejection, damage and destruction. Do not delete idle cooling, alarm monitoring, backup power, unused capacity or transport return because there was no qualified release. Complete outsourced consignment or assay modules exclude repeated internal fuel/equipment/cooling/reagents; own operation expands each actual fuel, electricity, asset, supply and emission rather than recording distance alone. On-site nitrogen production and external liquid nitrogen for the same kg are exclusive, with actual production energy/resources retained.

The following minimal conditional atomic examples are not a universal clinical list. Add each actual omitted collection device, preservation solution, formulation, assay/reagent, label/seal/container, medical gas, steam/fuel, asset, monitoring/communication/compute, transport, waste and elementary emission before claiming completeness. Evidenced absence differs from missing applicable data; unknown is not zero.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_bank | Actual bank receipt, processing, testing, catalogue and matching | required | Only actual responsible stages and actual individual rows | Disjoint contribution to declared bank task | 1 Item(s) |
| p_cold | Actual preservation and cold chain | conditional | Only actual responsible stages and actual individual rows | Disjoint contribution to declared bank task | 1 Item(s) |
| p_support | Transport, information, facility and hygiene support | conditional | Only actual responsible stages and actual individual rows | Disjoint contribution to declared bank task | 1 Item(s) |
| p_waste | Segregated waste handling | conditional | Only actual responsible stages and actual individual rows | Disjoint contribution to declared bank task | 1 Item(s) |

### Process: Actual bank receipt, processing, testing, catalogue and matching (`p_bank`)

#### Inputs

##### Product flows

###### PVC blood-collection bag (`blood_bag`)

Actual bag material consumed for blood collection/handling only; bag assembly specification and net mass are measured. Other collection devices and their packaging are additional separate exchanges.

- Selected flow: PVC blood-collection bag
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual bag material consumed for blood collection/handling only; bag assembly specification and net mass are measured. Other collection devices and their packaging are additional separate exchanges.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-blood-2002`

###### Polypropylene cryogenic vial (`cryovial`)

Only an actual polypropylene vial of declared capacity and closure; straws, seals and secondary containment are distinct actual products.

- Selected flow: Polypropylene cryogenic vial
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only an actual polypropylene vial of declared capacity and closure; straws, seals and secondary containment are distinct actual products.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-semen-2021`

###### Sterile polyethylene organ-transport bag (`organ_bag`)

Only actual sterile polyethylene containment used for a tissue/organ banking transfer. Preservation solution and other nested packaging are separate actual exchanges, with no universal formulation prescribed.

- Selected flow: Sterile polyethylene organ-transport bag
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual sterile polyethylene containment used for a tissue/organ banking transfer. Preservation solution and other nested packaging are separate actual exchanges, with no universal formulation prescribed.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `un-cpc-2025`

###### Glycerol (`glycerol`)

Only actual glycerol supplied as this product. A commercial mixed cryoprotectant is a different formulation and requires its own row and native inventory; its whole mass is not relabelled glycerol.

- Selected flow: Glycerol
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual glycerol supplied as this product. A commercial mixed cryoprotectant is a different formulation and requires its own row and native inventory; its whole mass is not relabelled glycerol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-semen-2021`

###### HIV-1 RNA nucleic-acid testing service (`nat_test`)

Only actual outsourced assay of this specified analyte and method, with specimen/test count, repeats, acceptance and native R. An assay module and its repeated own reagents/equipment are exclusive for the same test. This is not a testing prescription.

- Selected flow: HIV-1 RNA nucleic-acid testing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Only actual outsourced assay of this specified analyte and method, with specimen/test count, repeats, acceptance and native R. An assay module and its repeated own reagents/equipment are exclusive for the same test. This is not a testing prescription.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_bank`
- Sources: `ghg-product-2011`; `who-blood-2002`; `who-semen-2021`

###### HLA class I typing service (`hla_test`)

Only actual matching-related class I typing at stated loci, resolution and method; recipient/donor tests and repeated assays are counted as actual tests, not bank outputs. Other testing and matching inputs remain separate.

- Selected flow: HLA class I typing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Only actual matching-related class I typing at stated loci, resolution and method; recipient/donor tests and repeated assays are counted as actual tests, not bank outputs. Other testing and matching inputs remain separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_bank`
- Sources: `ghg-product-2011`; `un-cpc-2025`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Specimen banking-service task (`bank_output`)

One actually delivered task of the declared banking function and extent, with specimen type, quality, interval, custody/matching/release scope and outcome explicit. It is not a generic specimen, donor, recipient or transplantation outcome.

- Selected flow: Specimen banking-service task
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_bank`
- Sources: `ghg-product-2011`; `un-cpc-2025`

##### Waste flows

##### Elementary flows

### Process: Actual preservation and cold chain (`p_cold`)

#### Inputs

##### Product flows

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`electricity`)

Actual matching end-use AC for storage, processing, monitoring and assigned support, including readiness and unused capacity responsibility. Do not substitute this supply for DC, a different voltage or on-site generation; expand actual generator fuel/emissions separately when present.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable native cohort quantity / Q; Actual matching end-use AC for storage, processing, monitoring and assigned support, including readiness and unused capacity responsibility. Do not substitute this supply for DC, a different voltage or on-site generation; expand actual generator fuel/emissions separately when present.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cold`
- Sources: `ghg-product-2011`; `who-blood-2002`

###### Liquid nitrogen (`liquid_nitrogen`)

External-origin liquid-nitrogen consumption across bulk storage, working vessels and shippers, including assigned boil-off and readiness loss; unused closing inventory belongs to future use. Internal filling is not a new purchase.

- Selected flow: Liquid nitrogen
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; External-origin liquid-nitrogen consumption across bulk storage, working vessels and shippers, including assigned boil-off and readiness loss; unused closing inventory belongs to future use. Internal filling is not a new purchase.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cold`
- Sources: `ghg-product-2011`; `who-semen-2021`

###### Blood-bank refrigerator (`refrigerator`)

Fractional manufacturing-equivalent actual refrigerator, with actual configuration and lifetime driver. A freezer, platelet agitator, processing instrument or other actual asset needs its own row, not this identity.

- Selected flow: Blood-bank refrigerator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Fractional manufacturing-equivalent actual refrigerator, with actual configuration and lifetime driver. A freezer, platelet agitator, processing instrument or other actual asset needs its own row, not this identity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`; `who-blood-2002`

###### Cryogenic nitrogen storage Dewar (`dewar`)

Actual storage Dewar with declared liquid/vapour function, capacity and lifetime history; transport dry shippers and associated monitoring equipment are distinct unless explicitly contained in a non-overlapping supplier scope.

- Selected flow: Cryogenic nitrogen storage Dewar
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual storage Dewar with declared liquid/vapour function, capacity and lifetime history; transport dry shippers and associated monitoring equipment are distinct unless explicitly contained in a non-overlapping supplier scope.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`; `who-semen-2021`

###### R134a refrigerant (`r134a_input`)

Only if this actual refrigerant is used; external-origin batch consumption and initial-charge overlap are separated from the complete physical release ledger. Each other actual refrigerant needs its own product and release rows.

- Selected flow: R134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only if this actual refrigerant is used; external-origin batch consumption and initial-charge overlap are separated from the complete physical release ledger. Each other actual refrigerant needs its own product and release rows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cold`
- Sources: `ghg-product-2011`; `epa-fugitive-2020`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Nitrogen gas to air (`nitrogen_air`)

Actual corroborated nitrogen vent/boil-off across the declared custody boundary, reconciled over all liquid and gas stocks and external transfers. It is N2, not N2O or an assumed CO2-equivalent emission.

- Selected flow: Nitrogen gas to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual corroborated nitrogen vent/boil-off across the declared custody boundary, reconciled over all liquid and gas stocks and external transfers. It is N2, not N2O or an assumed CO2-equivalent emission.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cold`
- Sources: `ghg-product-2011`; `who-semen-2021`

###### R134a to air (`r134a_air`)

Only corroborated actual atmospheric release from the complete stored-plus-installed mass balance; top-ups alone do not measure leakage.

- Selected flow: R134a to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only corroborated actual atmospheric release from the complete stored-plus-installed mass balance; top-ups alone do not measure leakage.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cold`
- Sources: `ghg-product-2011`; `epa-fugitive-2020`

### Process: Transport, information, facility and hygiene support (`p_support`)

#### Inputs

##### Product flows

###### Temperature-controlled biological-specimen consignment transport service (`cold_transport`)

Actual complete contracted consignment of declared banked specimen, origin/destination, mode, payload, distance, elapsed time, temperature responsibility and handover. Match native R; exclude repeated own fuel, shipper or cooling within that module.

- Selected flow: Temperature-controlled biological-specimen consignment transport service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual complete contracted consignment of declared banked specimen, origin/destination, mode, payload, distance, elapsed time, temperature responsibility and handover. Match native R; exclude repeated own fuel, shipper or cooling within that module.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_bank_support`
- Sources: `ghg-product-2011`; `who-blood-2002`; `who-semen-2021`

###### Catalogue-management computer workstation (`workstation`)

Actual workstation manufacturing equivalent for catalogue, traceability and recipient matching; hosted storage does not automatically include this separate asset or its actual local power.

- Selected flow: Catalogue-management computer workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual workstation manufacturing equivalent for catalogue, traceability and recipient matching; hosted storage does not automatically include this separate asset or its actual local power.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets_support`
- Sources: `ghg-product-2011`; `un-cpc-2025`

###### Hosted specimen-record data-storage service (`digital_storage`)

Only actual hosted retention of specimen catalogue/traceability records; record supplier byte convention, storage interval, included replicas and stage boundary. Compute, network transfer, voice and local equipment are separate when actually supplied. Report decimal GB in inventory and keep supplier-native quantities separate under calc_digital.

- Selected flow: Hosted specimen-record data-storage service
- Flow property / unit: Data volume-time / GB h
- Amount rule: Actual attributable native cohort quantity / Q; Only actual hosted retention of specimen catalogue/traceability records; record supplier byte convention, storage interval, included replicas and stage boundary. Compute, network transfer, voice and local equipment are separate when actually supplied.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `un-cpc-2025`

###### Tap water (`water`)

Actual cleaning/process/room supply, metered or physically attributed; supplier water and wastewater-treatment boundaries remain distinct.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable native cohort quantity / Q; Actual cleaning/process/room supply, metered or physically attributed; supplier water and wastewater-treatment boundaries remain distinct.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Sodium-hypochlorite disinfectant solution (`hypochlorite`)

Actual supplied formulation consumed at documented concentration and density, not active-ingredient mass substituted for the whole formulation; no concentration or dose prescribed.

- Selected flow: Sodium-hypochlorite disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual supplied formulation consumed at documented concentration and density, not active-ingredient mass substituted for the whole formulation; no concentration or dose prescribed.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials_support`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Bank-facility building area-time service (`building`)

Actual disjoint bank, storage, testing and support-zone area-time with a compatible evidenced whole-life supplier reference, including assigned readiness.

- Selected flow: Bank-facility building area-time service
- Flow property / unit: Area-time / m2 year
- Amount rule: Actual attributable native cohort quantity / Q; Actual disjoint bank, storage, testing and support-zone area-time with a compatible evidenced whole-life supplier reference, including assigned readiness.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Segregated waste handling (`p_waste`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded red-cell concentrate (`discarded_red_cells`)

Measured net biological contents of this actual discarded blood component, including expired or rejected batches. Its bag is separate only when measured separately; a whole contaminated bag-with-contents waste module and split contents/bag routes are exclusive. Other biological materials require their own specific waste rows.

- Selected flow: Discarded red-cell concentrate
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Measured net biological contents of this actual discarded blood component, including expired or rejected batches. Its bag is separate only when measured separately; a whole contaminated bag-with-contents waste module and split contents/bag routes are exclusive. Other biological materials require their own specific waste rows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`; `who-blood-2002`

###### Blood-contaminated PVC collection-bag waste (`contaminated_bag`)

Actual segregated contaminated PVC bag material net of separately measured blood contents, with actual treatment route; no duplicate contents already represented by a whole-bag module.

- Selected flow: Blood-contaminated PVC collection-bag waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual segregated contaminated PVC bag material net of separately measured blood contents, with actual treatment route; no duplicate contents already represented by a whole-bag module.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Bank-cleaning wastewater to treatment (`wastewater`)

Actual measured wastewater volume/quality to the declared treatment supplier; on-site treatment resources and each direct elementary pollutant are expanded separately when applicable.

- Selected flow: Bank-cleaning wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable native cohort quantity / Q; Actual measured wastewater volume/quality to the declared treatment supplier; on-site treatment resources and each direct elementary pollutant are expanded separately when applicable.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

##### Elementary flows

## 7. Allocation and Co-product Handling

Directly assign object-specific supplies and exclusive stages, then subdivide meters, assets or tasks. Only an unallocated native pool B receives A_j = B × w_j/W, with finite positive W = sum(w_j) and finite nonnegative weights; already attributed quantities are not shared again. Validate separate physical relations for pull-down and base load using actual thermal load, occupied/reserved capacity-time, processing cycles, matching-search work or another demonstrated driver. Equal specimen counts do not imply equal cooling/processing/matching. Reconcile every object, other function, quarantine, readiness, no-match, disposal and idle responsibility to the full pool. Without a valid driver retain pending allocation/review rather than inventing Q or deleting the pool (`ghg-product-2011`).

Multiple components or storage containers derived from a donor have parent-child lineage; one donation does not imply one qualified release and unlike specimens cannot be pooled by generic count. Custody, release and independent matching-task boundaries and historical contributions are exclusive stage by stage: a complete release dataset already containing historic custody cannot add a repeated full custody module. Stage supplier modules combine disjoint stages only. Failed/expired resources follow actual service responsibility; do not invent delivered transplantation/successful matching or avoided burdens. Economic allocation is a disclosed sensitivity only if a physical relationship cannot be established.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_bank | p_bank | nat_test; hla_test; bank_output | task/lineage/acceptance and handover ledger | function/extent/outcome; task/pseudonymous donor/specimen/split-pool parents/search IDs; homogeneous native unit/quality and opening/received/produced/closing/released/transferred/discarded/converted quantity; interval start/end and quantity changes, container capacity/occupied-reserved load and target conditions; prior stages/burdens; acceptance, test method/loci/resolution and actual assay/repeat counts; transport endpoints/mode/payload/distance/time/temperature/empty-return responsibility; actual supplier R/unit/included stages; Q and quantity state | Reconcile actual collection/testing, stock events and handover per object with cross-provider history; reconcile homogeneous units and lineage, not false conservation of unlike counts; match actual supplier function/R. Use only applicable fields for p_bank. Link shared records by source ID and count each quantity once across processes. | Item(s); native specimen unit; h; km | each task/event/transport leg | complete history and declared task interval | all objects/providers and success/failure/custody functions | per reference flow | actual task acceptance, all stock fates and positive Q; no mixing unlike functions |
| cp_bank_support | p_support | cold_transport | task/lineage/acceptance and handover ledger | function/extent/outcome; task/pseudonymous donor/specimen/split-pool parents/search IDs; homogeneous native unit/quality and opening/received/produced/closing/released/transferred/discarded/converted quantity; interval start/end and quantity changes, container capacity/occupied-reserved load and target conditions; prior stages/burdens; acceptance, test method/loci/resolution and actual assay/repeat counts; transport endpoints/mode/payload/distance/time/temperature/empty-return responsibility; actual supplier R/unit/included stages; Q and quantity state | Reconcile actual collection/testing, stock events and handover per object with cross-provider history; reconcile homogeneous units and lineage, not false conservation of unlike counts; match actual supplier function/R. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. | Item(s); native specimen unit; h; km | each task/event/transport leg | complete history and declared task interval | all objects/providers and success/failure/custody functions | per reference flow | actual task acceptance, all stock fates and positive Q; no mixing unlike functions |
| cp_materials | p_bank | blood_bag; cryovial; organ_bag; glycerol | batch stock/use and weighing records | specific product/formulation/concentration/native unit; external-origin unused opening/receipts/closing/disjoint unused returns/transfers; count/net unit mass, gross/tare, liquid volume/same-product phase-temperature-density and concentration basis; actual consumption/loss/packaging; quantity state/beneficiaries | Derive consumed batches from counts and actual-use records using calibrated weighing or evidenced net quantity/density; separate formulation/active ingredient/packaging. Use only applicable fields for p_bank. Link shared records by source ID and count each quantity once across processes. | kg; L; Item(s) | each use and matched stock period | declared tasks/matched period | actual processing/hygiene stages | per reference flow | stock closure, density/concentration proof, unused future stock retained |
| cp_materials_support | p_support | hypochlorite | batch stock/use and weighing records | specific product/formulation/concentration/native unit; external-origin unused opening/receipts/closing/disjoint unused returns/transfers; count/net unit mass, gross/tare, liquid volume/same-product phase-temperature-density and concentration basis; actual consumption/loss/packaging; quantity state/beneficiaries | Derive consumed batches from counts and actual-use records using calibrated weighing or evidenced net quantity/density; separate formulation/active ingredient/packaging. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. | kg; L; Item(s) | each use and matched stock period | declared tasks/matched period | actual processing/hygiene stages | per reference flow | stock closure, density/concentration proof, unused future stock retained |
| cp_cold | p_cold | electricity, nitrogen, refrigerant and air releases | meter/all-phase stock/maintenance records | matching AC kWh/point/period; each vessel liquid/gas nitrogen opening/closing masses, external receipts/outputs/recovery, internal transfers/phase change and unused external batch ownership; liquid L and same-state kg/L, gas actual m3/absolute pressure/temperature/composition and matching kg/m3; actual vent corroboration; refrigerant S_open C_open P_new T_in S_close C_close O_return O_export O_other D_inside; unused external B_ext_open B_ext_close U_return U_transfer_out; actual charge/equipment movements/maintenance/initial-fill overlap; all beneficiaries/periods/quantity state | Reconcile bulk/working/shipper vessels and all gas/liquid stocks; internal filling is not purchase. Use weighing/calibrated level-density or evidenced state conversion, actual stored/installed charge records; negative/unknown residual requires review | kg; MJ; native volume/state | each movement and closed balance period | full preservation/readiness period | all vessels/cooling systems/beneficiaries | per reference flow | all-state closure; separate consumption/release and retained future stock |
| cp_assets | p_cold | refrigerator; dewar | physical and whole-life allocation ledger | asset ID/configuration/capacity, actual native R/unit/function/covered stages; purchases/opening in-use/retirement separate from manufacturing equivalents; same-unit/definition cohort and lifetime driver, all-user/period cumulative/remaining shares, readiness/idle/replacement/early retirement; predicted-life scenario and actual closure | Derive manufacturing equivalents from actual asset/lifetime evidence and complete history; verify native R; full-lifecycle and split-stage supplier paths exclusive. Use only applicable fields for p_cold. Link shared records by source ID and count each quantity once across processes. | Item(s); native driver unit | each asset event/allocation period | complete life or disclosed projected scenario | all users/periods | per reference flow | finite positive life/R; cumulative≤1 and whole-life total 1 |
| cp_assets_support | p_support | workstation | physical and whole-life allocation ledger | asset ID/configuration/capacity, actual native R/unit/function/covered stages; purchases/opening in-use/retirement separate from manufacturing equivalents; same-unit/definition cohort and lifetime driver, all-user/period cumulative/remaining shares, readiness/idle/replacement/early retirement; predicted-life scenario and actual closure | Derive manufacturing equivalents from actual asset/lifetime evidence and complete history; verify native R; full-lifecycle and split-stage supplier paths exclusive. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. | Item(s); native driver unit | each asset event/allocation period | complete life or disclosed projected scenario | all users/periods | per reference flow | finite positive life/R; cumulative≤1 and whole-life total 1 |
| cp_support | p_support | facility water/energy/building and information support | meter/zone/supplier records | water meter opening/closing readings and unit/factor, or directly measured m3; disjoint zone m2/start-end seconds, supplier-year seconds and whole-life area-time; record byte quantity/interval start-end, bytes_per_native_unit, replica convention and actual supplier native GB h R; actual function/capacity/stages, common pool/all-beneficiary drivers; overlap with local energy/assets. Original byte log, decimal GB and separate supplier-native units, byte factors and time basis. | Subdivide meters/zones; trace actual retained data-time and supplier native R; use evidenced whole-life infrastructure allocation without repeating metered utilities | m3; m2 year; GB h | meter/retention interval | full support/traceability retention period | all bank/other beneficiaries | per reference flow | native unit/time conventions, positive R and all-user closure |
| cp_waste | p_waste | each waste/wastewater | segregated weighing/manifests | specimen batch/expiry-rejection-disposal reason, waste type/net-gross-tare kg, separated contents/container, wastewater m3/quality, destination/treatment method, on-site/external boundary, actual supplier R, direct releases and quantity state | Weigh with calibrated scale and reconcile specimen fates/manifests; whole-bag and split contents are exclusive, wastewater is not assumed equal to water input | kg; m3 | each disposal/discharge batch | full task lifecycle and downstream treatment | all actual disposal responsibility | per reference flow | all failed/expired batches retained; no duplicated treatment/releases |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_state | all inventory rows | Label each quantity raw unallocated cohort B, already attributed cohort A or already per-reference I. Only B receives evidenced w/W to obtain A; only A divides by the matching finite positive Q once; I is neither shared nor divided again. Q counts actual accepted function; zero-task periods retain responsibility for review. | cp_bank; cp_bank_support; all protocols | native quantity per reference flow | ghg-product-2011 |
| calc_stock | blood_bag; cryovial; organ_bag; glycerol; hypochlorite | For each specific externally supplied product, consumed_native = unused_open + external_receipts - unused_close - disjoint_unused_returns - disjoint_unused_transfers. Terms use one native unit and are finite nonnegative; internal issues are not new purchases. Missing/negative/unexplained residual requires review. Count-to-kg = count × evidenced_net_unit_kg; liquid kg = volume_L × same_product_density_kg_per_L, with finite positive density and declared temperature/phase; net = gross - tare. Active ingredient is formulation kg × fraction only for an evidenced mass fraction, not a substitute for whole formulation; volume percent is not assumed mass fraction. Reconcile losses/packaging/waste separately, then apply the quantity-state rule. | cp_materials; cp_materials_support; stock; count; net unit mass; volume; phase; density; concentration basis | product kg per reference flow | ghg-product-2011 |
| calc_bank_stock | bank_output | Within each homogeneous specimen-native unit, opening + received + produced = closing + released + transferred_out + discarded + consumed_or_converted. Quantities are finite nonnegative; never assume 1:1 equivalence across bags/straws/embryos/tissues/organs. Reconcile split/pool parent-child lineage through actual quantity/volume/mass conversion; parent and child are not both final tasks by default. Handover/release/in-stock/disposal align to function: release Q counts actual qualified delivery, custody Q actual fulfilled non-overlapping contracted intervals, catalogue/matching Q actual completed specified-extent tasks with outcome strata. No-match/disposal is not invented qualified release. | cp_bank; cp_bank_support; native specimen stock; lineage; acceptance; task function | separate task and specimen-native quantities | un-cpc-2025; ghg-product-2011 |
| calc_storage_time | bank_output; electricity; liquid_nitrogen; refrigerator; dewar | Specimen-unit-hours H = sum(n_k × (end_k_seconds-start_k_seconds)/3600), using disjoint intervals split at actual quantity changes. Homogeneous n is finite nonnegative and elapsed time nonnegative; different container size/conditions are not one H. Facility driver K = sum(actual_occupied_or_reserved_capacity_k × elapsed_hours_k), with identical driver definition/unit and validated physical relation. All users, quarantine/expiry/no-match/readiness and unoccupied-capacity responsibility reconcile to the full pool with finite positive W. H or K is not final banking Q; qualified-release history traces past custody resources without repeating covered stages. | cp_bank; cp_bank_support; cp_cold; quantity/time; capacity; physical driver; history | specimen-unit h and capacity h; pool attribution share | ghg-product-2011 |
| calc_nitrogen | liquid_nitrogen; nitrogen_air | Upstream consumed input: LN2_used_kg = B_ext_open_kg + external_LN2_receipts_kg - B_ext_close_kg - disjoint_unused_returns_kg - disjoint_unused_transfers_out_kg, covering all external-origin unused stock in bulk, working and shipper vessels. Internal filling/phase change/recovery is not purchase. Retain future stock; attribute actual readiness boil-off/loss to the same system/period responsibility. Separate nitrogen release ledger: N2_air_kg = total_N2_open_kg + all_external_N2_in_kg - total_N2_close_kg - disjoint_external_N2_out_kg - verified_nonair_sinks_kg. Total stocks include every liquid/gas phase and captive vessel nitrogen; internal phase change/transfers cancel, and nitrogen inside incoming/outgoing shippers crosses the actual boundary once. Only reconciled residual corroborated as atmospheric release enters the air row; all purchases are not immediately vented. Liquid kg = L × evidenced same-state liquid kg/L; gas kg = actual_m3 × gas kg/m3 at matching absolute pressure/temperature/composition. Density is finite positive; never use liquid density for gas or standard volume as actual volume. Unknown conversion or negative/unexplained residual requires review, not clamping. Attribute consumed input and actual release separately, then normalize by quantity state; do not repeat external gas and on-site production resources. | cp_cold; all-phase stock and external movements; phase; T; absolute P; composition; density; vent proof | separate consumed liquid-nitrogen kg and actual nitrogen-air kg per reference flow | who-semen-2021; ghg-product-2011 |
| calc_energy | electricity | Measured matching end-use AC MJ = kWh ×3.6; submeter or physically attribute with actual readiness, processing/cooling/support responsibility and remove electricity already in full supplier modules. Different measurement points are not assumed equivalent. Only cohort quantities divide by Q once. | cp_cold; matching AC kWh; all-user allocation | MJ per reference flow | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year) for disjoint declared banking/support zones and periods including attributable readiness. Area and elapsed duration are finite nonnegative; seconds_per_supplier_year is a finite positive supplier-declared time convention. Supplier reference R_m2year must be finite positive in the same area-time dimension and cover declared building manufacture, maintenance and end-of-life amortized over an evidenced whole-life service denominator. Scaling = A_service_m2year / R_m2year; then normalize the service quantity by Q once. Do not charge the full building manufacture in every year. A supplier referenced to one building, one year or another dimension requires a separately evidenced area/lifetime bridge before use. Record and remove supplier-contained utilities already metered elsewhere. | cp_support; zone area; timestamps; seconds_per_supplier_year; R_m2year; whole-life area-time denominator | m2 year per reference flow; dimensionless supplier scaling | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | Use a single closed boundary and period for storage S and installed charge C, all in kg. E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside. P_new is externally procured free refrigerant; T_in is other external inflow including charge arriving in equipment. External outputs O_return, O_export and O_other are mutually exclusive dispatch categories; recovery/export is counted once. D_inside is verified destruction/transformation inside this boundary only; externally destroyed exported gas remains one external output, not a second D_inside deduction. Top-up from storage into equipment and recovery from equipment to retained storage are internal transfers: neither is P_new nor an external output. New installation charge remains in C_close; recovered gas retained on site remains in S_close. Record installation, replacement and decommissioning with the same terms. All masses are finite nonnegative; missing terms, a negative residual or any unexplained residual require review, never clamp to zero or infer leakage from top-ups alone. Only a reconciled, corroborated atmospheric release is assigned once to declared beneficiaries and divided by Q. For the separate r134a_input upstream quantity, use an external-origin batch consumption bridge: B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg. B_ext_open/B_ext_close are unused externally supplied batch stock available for future withdrawal, separately identified from internally recovered refrigerant. U_return and U_transfer_out are disjoint unused returns/external transfers, not amounts already subtracted in B_ext_close. Internal recovery and recharging create no new purchase and never enter P_new. Reconcile batch IDs and stock movements with the physical S+C ledger, but do not substitute this consumption bridge for that release balance. Assign only the resulting current-period externally supplied consumption, including its attributable losses, to beneficiaries of the same system and period, then divide by Q once; purchased stock still on hand belongs to future consumption, not the current bank-task cohort. Missing, negative or unexplained batch residuals require review. If an initial-charge manufacture burden is already in an equipment/building supplier inventory, exclude that overlapping upstream burden from this input while retaining the complete physical batch and S+C quantity ledger; any separately modelled initial-charge manufacture follows the evidenced capital-life allocation once. | cp_cold; S_open; C_open; P_new; T_in; S_close; C_close; disjoint external outputs; D_inside; asset and maintenance ledger  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg; | separate externally supplied consumed kg and verified atmospheric-release kg per reference flow | ghg-product-2011; epa-fugitive-2020 |
| calc_assets | refrigerator; dewar; workstation | For each actual asset f = u_cohort/u_lifetime, with identical driver definition/unit, finite positive life and finite nonnegative cohort driver; manufacturing-equivalent items = f × 1 physical asset item, not assumed supplier R=1. Match actual configuration/capacity/native R; record purchases, opening in-use and current retirement separately. Manufacture/maintenance/end-of-life uses a full module or disjoint stages once. Cumulative all-user/period shares cannot exceed 1; complete actual life including readiness/idle/early retirement closes to 1. Predicted life retains remaining shares/scenario uncertainty and reconciles at actual closure, rather than repeating full manufacture each period. | cp_assets; cp_assets_support; same-unit cohort/lifetime driver; history; native R | manufacturing-equivalent items per reference flow | ghg-product-2011 |
| calc_supplier | nat_test; hla_test; cold_transport; all actual supplier components | Actual supplier R_native must be finite positive and match native unit AND bank function, specimen type/quality, assay method/loci/resolution, consignment payload/route/temperature and covered lifecycle stages. Shared Item(s) does not equate tests, consignments, specimens and tasks. Raw/already attributed cohort path: vector × A_native/R_native, then /Q once; already per-reference path: vector × I_native/R_native without another /Q. Paths are exclusive. Full purchased banking/assay/cold-chain/transport/asset-service modules exclude repeated own stages; native service-reference and expanded lifetime-vector paths are also exclusive. Actual supplier kg km or h derives from actual payload/distance/time, not a generic per-task coefficient. | cp_bank; cp_bank_support; cp_assets; cp_assets_support; cp_support; actual R and native scope | dimensionless semantic/native supplier multiplier | ghg-product-2011 |
| calc_digital | digital_storage | Inventory GB h = sum((bytes_k / 1000000000) × elapsed_seconds_k / 3600). Split at every change of stored bytes, configuration or responsibility. Require finite nonnegative bytes and elapsed time. Match logical or physical storage, compression, metadata and replication to the supplier boundary. Count bundled replicas once. Keep bounded retention beyond completion and actual deletion evidence. Never infer bytes from service counts. Inventory uses decimal GB (1 GB = 1000000000 bytes). For each supplier, reconstruct the same segments from original bytes using its evidenced positive bytes per native unit (1 GiB = 1073741824 bytes) and matching time basis. Divide only native demand by the matching finite positive native reference R. Never label GiB as GB or sum both representations. Attribute once and divide only cohort quantities by Q once. | cp_support; actual byte intervals; convention; replica boundary; native R | GB h per reference flow and supplier multiplier | ghg-product-2011 |
| calc_waste | discarded_red_cells; contaminated_bag; wastewater | For each actual waste net_kg = gross_kg - tare_kg on calibrated matching-boundary measurements. Whole bags with contents and split contents/bag material are exclusive. Retain discarded-batch custody/processing history; match actual treatment R to net kg or actual native basis. Wastewater m3 comes from measured flow integration or measured volume/cycles, with quality; not assumed equal to all water input. Full external treatment and repeated own treatment resources/releases are exclusive; missing applicable data requires review. Track kg or m3 as an attributed cohort amount A for the matched stream. The per-reference amount is A/Q. For treatment linked to a supplier vector, scale A by the matched R before dividing the resulting cohort vector by Q once. Inputs already expressed per reference are not divided again. | cp_waste; net/gross/tare; actual volume; route; native R | kg or m3 per reference flow | who-waste-2024; ghg-product-2011 |

All Q, W, supplier R, life, densities and time-conversion denominators are finite positive; actual quantities are finite nonnegative and discrepancies are reconciled, not clamped from negative/unknown to zero. These stock/specimen-time/nitrogen/native-supplier/lifetime equations are authored foreground controls, not clinical prescriptions or industry temperature/intensity factors. EPA equipment capacity means nominal proper full charge, not this PCR’s actual installed C without measurement or an uncertain evidenced bridge. No purchased-gas shortcut, default leakage/GWP or WHO brand/clinical values are adopted.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | bank_output | Whole bank category with actual function/extent/specimen-quality/interval/outcome strata; no task/specimen/transplant equivalence. | un-cpc-2025; cp_bank; cp_bank_support |
| dq_custody | all specimens | Native stock, lineage, historic custody/handover and matching/fates close; explicit donor-institution/recipient-treatment boundary and restricted sensitive records. | cp_bank; cp_bank_support; who-blood-2002; who-semen-2021 |
| dq_loss | actual failures/expiry/readiness | Separate actual cold-chain consumption/release ledgers; retain all failure/loss/readiness responsibility without universal temperature, boil-off rate or life. | cp_cold; cp_bank; cp_bank_support; epa-fugitive-2020 |
| dq_native | all inputs/suppliers | Match actual quantities/native R/function/stages, conserve whole-life history and normalize once; add all omitted actual flows, unknown is not zero. | cp_materials; cp_materials_support; cp_assets; cp_assets_support; cp_support; cp_waste; ghg-product-2011 |

## 9. Validation Rules

Require one bank_output and finite positive Q for the same function/extent/quality/interval. Check final tasks do not duplicate nested assay/matching/custody stages. Native specimen lineage/stock/time and actual qualified release, continuing custody or no-match outcomes must match function; do not average unlike specimens or tasks. Retain zero-Q period responsibility and all rejected/expired/failed resources, empty transport return and cooling readiness.

Check atomic exchanges, purchase-to-consumption stocks, all liquid/gas nitrogen and independent external-batch bridge, R134a stored/installed and independent batch balance, actual phase/pressure/density, supplier R/covered stages, whole-life building/asset closure, data-retention tails and single normalization. Review biological-object historic institutional burdens; no invented human upstream or zero institutional input because donation is unpaid. Retain unverified identities and missing applicable data; a check pass is not clinical/compliance/scientific/methodology approval. Sources: `un-cpc-2025`; `ghg-product-2011`; `who-blood-2002`; `who-semen-2021`; `epa-fugitive-2020`; `who-waste-2024`.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Bank-service LCA with compatible function, specimen-native definition/quality and interval. |
| allowed_use | Studies with actual function strata, evidenced native quantities/supplier R and conserved complete historical responsibility. |
| excluded_use | Clinical/shipping authorization; ranking from unlike specimen/task averages or default storage temperature/intensity; donor or transplant-success counts as bank units. |
| required_metadata | All reference qualifiers, stage history/Q, specimen stock/unit-time, all loss/readiness/outsourcing boundaries, lifecycle allocation and actual quantity state. |
| required_quality_disclosure | Missing history/identities, native R/proxy and missing applicable data, future stock/life/retention tails, allocation and cold-state uncertainty. |
| update_trigger | Changes to function/specimen extent/quality, collection/processing/matching/preservation/transport responsibility, assets/energy/nitrogen supply, loss/stocks/record retention or evidence. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF 506–509; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole bank category, storage/catalogue/matching and clinical/laboratory neighbors; no intensity factors. |
| who-blood-2002 | official_guidance | WHO, The blood cold chain: guide to the selection and procurement of equipment and accessories (2002), ISBN 9241545798, PDF 12–13, 16–18, 56 (printed 1–2, 5–7, 45); https://www.who.int/publications/i/item/9241545798 | Blood-branch collection/testing, storage/transport, equipment-maintenance and loss context only; no historical brand, temperature, loss or maintenance numbers adopted. |
| who-semen-2021 | official_guidance | WHO, laboratory manual for the examination and processing of human semen, 6th edition (2021), ISBN 9789240030787, PDF 185, 188–190, 194, 235 (printed 171, 174–176, 180, 221); https://www.who.int/publications/i/item/9789240030787 | Semen-branch vessel/nitrogen phases, identity/stock audit, testing and transport/discard context; no generalization to other banks or clinical temperature/dose adoption. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General function/lifecycle/allocation; bank-task stock/time/native-R/whole-life equations are authored foreground controls, not measured bank factors. |
| epa-fugitive-2020 | official_guidance | US EPA, Fugitive Emissions Guidance(December 2020), PDF 11–12, 15; https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Stored stock/acquisition/disbursement and nominal-capacity balance context; actual-charge/external-batch controls authored; no purchased-gas shortcut/default leakage/GWP. |
| who-waste-2024 | official_guidance | WHO,Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual biological/pathological/infectious/chemical/sharps segregation/treatment; no global fractions or bed-day rates. |
