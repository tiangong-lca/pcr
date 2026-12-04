---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.other-mining-services-on-resources-owned-by-others
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract operation of a raw sand extraction unit

## 1. Scope and Applicability

Apply this method to the paid operation of one identified, permitted, non-oil-and-gas surface sand extraction unit on behalf of the resource holder. The contractor is accountable for actual extraction and operations needed to deliver an agreed grade of unprocessed run-of-mine sand to the resource holder's designated first raw stockpile. The service starts when the contractor accepts the authorized unit and ends at the owner's documented first acceptance of measured raw sand at that stockpile, before the owner's downstream processing. Mineral rights and title to the extracted sand must stay with the resource holder through the gate. Verify the parties' actual obligations and rights, including any subcontracting and the authorized receiver. A permit, a delivery ticket or a fee charged by volume cannot establish these facts alone.

The Lamesa technical report documents a paid contractor that excavated sand and delivered it to raw surge stockpiles, followed by processing by U.S. Silica personnel. It reports the holder's land and mineral rights based on information from U.S. Silica, and describes a charge based on in-place volume. The foreground records must separately establish actual material title, acceptance and mass. The Smart Sand agreement documents a different bundle: excavation, sand and waste movement to the owner's wet facility, waste placement as directed and subsequent transport of processed sand to owner-designated stockpiles. It supports the distinction between contracted extraction and owner-operated processing. The Crane report independently describes contractors extracting sand through raw stockpile delivery before processing.

CPC 3.0 covers fee- or contract-based operation of other mining units in subclass 86229. This method covers a narrower raw sand route. Separately contracted non-oil-and-gas overburden stripping, land or site preparation, dewatering and other enabling work without actual operation belong to CPC 86219 where they meet that subclass. Oil and gas unit operation is outside the method. Exclude equipment rental or staffing alone, loading or haulage sold alone, transfers from an existing sand stockpile, extraction in which the contractor takes title and sells sand, and the sale of rights or sand. Exclude washing, screening for market grades, drying, crushing, blending for downstream processing, post-handoff transport and independent closure or reclamation. Include handling or support only to the extent actually performed as part of the contracted extraction service in the measured window. Determine applicability from completed work records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.other-mining-services-on-resources-owned-by-others |
| classification_refs | CPC 3.0 86229 Other mining services on resources owned by others, restricted here to one permitted raw sand extraction unit operated on the resource holder's behalf. |
| covered_products | Paid whole operation of the declared sand extraction unit through accepted raw stockpile receipt. |
| excluded_products | Own-account resource production or sale, resource rights, stripping or site preparation only, asset rental, haulage only, independent restoration and downstream primary sand processing. |
| representative_product | The completed extraction-unit operation service per accepted net mass of raw sand at first stockpile receipt. |
| production_route | Authorized unit accepted for contracted operation, accountable extraction and in-unit movement, measured first custody handoff of eligible raw sand. |
| market_state | Contract service delivered to the resource holder, with the holder's raw sand recorded separately as a custody transfer. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contract operation of the identified sand extraction unit through signed first receipt of eligible unprocessed sand by the resource holder. |
| How much | 1 kg of accepted net raw sand at first stockpile handoff on the measured as-received wet basis, or 1 kg on one explicitly justified measured-moisture adjusted basis disclosed for the complete dataset. |
| How well | Meets the documented source and raw grade or composition and the agreed receipt criteria, including the declared moisture basis. Records verify operational responsibility, retained title and authorized custody. |
| How long or cycle | One declared reconciled operating cohort, from actual operational acceptance to first receipt of the associated eligible material. Use a closed reporting period only with traceable carry-in and carry-out. |
| reference_flow_link | `contract_sand_operation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract operation of a raw sand extraction unit |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Site and authorized extraction unit; deposit or source and contracted raw grade or composition; roles of the resource holder and actual operator and accountable receiver; paid operating agreement with extraction authorization and references for retained mineral and sand title; operating cohort and opening and closing stock; stockpile and signed first acceptance; net weighing and measured moisture basis; included operations and residual fates and data gaps |

The mass property measures the physical basis of the delivered service. Report accepted sand separately in the custody ledger. Model that sand as a non-sale physical transfer when integrating into the holder's material chain, with the extraction burdens represented once.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Sum net masses of eligible first accepted quantities in the matched cohort after tare and reconciliation. Use calibrated traceable site weigh records linked to unique receipt and lot records. Declare the as-received wet basis and the corresponding measured moisture. |
| `stock_mass_basis` | eligible sand, held stock and segregated residues | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use consistent material boundaries and measured moisture when balancing stocks or reporting an alternate mass basis. Any alternate basis must be specified, justified and applied to the entire denominator. Record directly measured quantities separately from any supported inventory estimates and disclose uncertainty. A bank, loose or stockpile volume without site-specific density and moisture evidence cannot substitute for accepted weighed mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified permitted extraction unit accepted by the contractor, with agreed resource and raw grade or composition, opening stocks and a designated owner-receipt stockpile. |
| starting_condition_role | Site and custody evidence anchor the actual operating window and distinguish material inherited from prior operations. Account separately for extracted in-situ resources and held stock. |
| product_classification_scope | Paid operation of a non-oil-and-gas sand extraction unit on the holder's behalf through first raw stockpile receipt. |
| recursive_input_rule | Link a distinctly performed subcontracted service only if its attributable inputs and outputs are absent from the direct model. Match scope, period and gate and disclose the supplier and role. |
| upstream_dataset_requirement | Link independently supplied fuel, electricity, water, other actual consumables and distinctly modeled treatment to appropriate background records once. Distinguish fuel supply from direct fuel use and site emissions. |
| disclosure | Declare authorization, site and temporal boundaries, responsibility and title, grade or composition, acceptance criteria, stock accounting, material movements, operating disturbance, water source and fate, exclusions and uncertainty. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `verify_operating_assignment` | contract and operating unit | Require the executed scope and fee terms, permissions and rights applicable during the cohort, title evidence and operating records. Include only the actual contracted operation of the declared unit, with retained title and accountable operations. Exclude preparation, rental and haulage delivered independently. | `unsd-cpc-v3-notes-2025`, `smart-sand-mining-agreement-2014`, `us-silica-lamesa-technical-2021` |
| `trace_stockpile_gate` | accepted raw stockpile receipt | Include attributable extraction, within-unit movement, first stockpile receipt and associated resources and losses. End at signed custody and scope acceptance, before any later material processing. Exclude pre-existing stock or outside receipts from newly delivered service, and record linked carry-in when its burdens and provenance can be reconciled. | `us-silica-lamesa-technical-2021`, `us-silica-crane-technical-2022` |
| `separate_nonroad_duty` | Nonroad equipment and independently supplied operations | Include only the activity of assets and shifts attributable to extraction, within-unit haul, first raw receipt and other in-gate support. Treat actual nonroad engine duty and its documented grade as separate evidence fields. Use a fuel supply dataset that excludes equipment combustion. When a complete equipment operation provider covers the same duty, retain one verified representation of the covered phases and reconcile fuel supply, other inputs and direct releases at that boundary. | `us-silica-lamesa-technical-2021`, `ipcc-offroad-mobile-combustion-2006`, `ec-ef-method-2021` |
| `distinguish_actual_fates` | disturbance, residuals and releases | Record the actual separate fates of overburden, fines, rejected sand and in-scope site water. Retained stock, returned material and captured residues remain physical ledger entries with actual destinations. Model independently documented releases against the actual compartment and release point. Include attributable site disturbance and restoration performed within the contracted operation, with a documented location, area, period and status. | `us-silica-lamesa-technical-2021`, `us-silica-crane-technical-2022`, `us-epa-ap42-sand-gravel` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `sand_extraction` | Contract extraction unit and first raw stockpile handoff | `required` | Assigned extraction and agreed receipt form one operating unit. Keep extraction, within-unit movement and receipt resources disjoint in the activity records. | Foreground contracted operation through first accepted raw sand receipt. | 1 kg of reference service on the declared accepted net mass basis. |

Record each actual attributable exchange once. Apply conditional rows only if site evidence confirms the named flow. Add separate concrete rows for additional actual resources, fuel, supplies, waste, land or environmental releases. Accept a reported zero only when corroborated. Captured solid fines, suspended solids discharged to water, fugitive mineral PM10 and combustion emissions represent distinct fates. Keep overlapping size fractions and modeled intermediate quantities from being summed into release totals. Assign mineral dust to its physical extraction, handling, travel surface or stockpile source and engine exhaust to its equipment source. Match any AP-42 method to the actual pre-handoff activity, material, moisture and controls. Downstream screens, crushers, washers and dryers are outside the raw gate and their factors are inapplicable here. Keep retained internal stock movements in the ledger.

### Process: Contract extraction unit and first raw stockpile handoff (`sand_extraction`)

#### Inputs

##### Product flows

###### Diesel fuel for nonroad extraction equipment (`mobile_diesel`)

This product input is the diesel supply for in-scope nonroad duties such as observed loader, excavator, dozer, grader, in-unit haul or dust-control vehicle work. Identify the actual equipment, duty and supplied fuel grade from site records.

- Selected flow: Diesel fuel for nonroad extraction equipment
- Flow property / unit: Mass / kg
- Amount rule: Use the mass actually burned plus documented net non-combustion losses attributable to the same in-gate cohort. Use grade- and temperature-compatible density for logged volume. Exclude unused or transferred stock and unrelated fuel use. Keep any full vehicle or equipment operation provider at a nonoverlapping boundary.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `us-silica-lamesa-technical-2021`, `ipcc-offroad-mobile-combustion-2006`, `epa-mobile-combustion-fuel-reconciliation-2023`

###### Aqueous urea solution for diesel exhaust treatment (`nonroad_diesel_exhaust_fluid`)

Record this technical product only if the in-scope nonroad equipment actually uses an aqueous urea solution for selective catalytic reduction.

- Selected flow: Aqueous urea solution for diesel exhaust treatment
- Flow property / unit: Mass / kg
- Amount rule: Use the documented mass of solution consumed in attributable equipment operation with the actual concentration and source. Reconcile issues, stocks and any losses. Verify that the operation provider does not already include solution supply.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `ipcc-offroad-mobile-combustion-2006`

###### Grid electricity (`site_grid_electricity`)

Purchased electricity is within the gate when attributable to extraction, in-unit movement or first handoff.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable grid electricity when an in-scope asset or shared meter shows actual consumption. Identify the supply voltage and grid region.
- Value mode: `foreground_record`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`

###### Treated municipal water (`municipal_supply_water`)

Treated water from a supplier is a product input distinct from direct abstraction.

- Selected flow: Treated municipal water
- Flow property / unit: Volume / m3
- Amount rule: Record measured externally delivered municipal water used within the gate. Track recycled water within the ledger to avoid a second input.
- Value mode: `foreground_record`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`

##### Elementary flows

###### In-situ natural sand (`in_situ_sand`)

The holder's natural deposit crosses the environment boundary as a mineral resource taken out of the ground.

- Selected flow: In-situ natural sand
- Flow property / unit: Mass / kg
- Amount rule: Record the documented natural sand extracted from the deposit, including in-scope losses or retained sand on a compatible mass basis. Keep separately identified overburden out of this sand quantity.
- Value mode: `foreground_record`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`
- Sources: `us-silica-lamesa-technical-2021`

###### Fresh groundwater withdrawn at site (`withdrawn_fresh_groundwater`)

A direct withdrawal crosses the environment boundary at the documented source if attributable to the declared unit.

- Selected flow: Fresh groundwater withdrawn at site
- Flow property / unit: Volume / m3
- Amount rule: Record this flow only for measured or corroborated abstraction from a documented freshwater aquifer. Disclose separate uses, returns and losses in the water ledger.
- Value mode: `foreground_record`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`

#### Outputs

##### Product flows

###### Contract operation of a raw sand extraction unit (`contract_sand_operation`)

This is the sole quantitative reference for the completed operation. Use eligible unique first receipts from the matched site cohort on its declared accepted raw sand mass basis.

- Selected flow: Contract operation of a raw sand extraction unit
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`
- Sources: `us-silica-lamesa-technical-2021`

###### Owner-held unprocessed run-of-mine sand (`owner_raw_sand_handoff`)

This companion material stream moves into the resource holder's custody at the first raw stockpile while title remains with the holder.

- Selected flow: Owner-held unprocessed run-of-mine sand
- Flow property / unit: Mass / kg
- Amount rule: Use the traceable net wet mass and measured moisture in the custody ledger. If the service uses an alternate mass basis, retain the measured physical transfer and label the derived service-equivalent mass separately. This row represents the same accepted sand, with no separate service allocation.
- Value mode: `foreground_record`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`
- Sources: `us-silica-lamesa-technical-2021`

##### Waste flows

###### Excavated mineral overburden sent to waste management (`removed_overburden_to_management`)

Separately removed overburden may cross a management boundary before sand acceptance.

- Selected flow: Excavated mineral overburden sent to waste management
- Flow property / unit: Mass / kg
- Amount rule: Record segregated mineral overburden when it crosses into separately accountable waste management. In-unit stock and reuse remain ledger movements with a recorded fate.
- Value mode: `foreground_record`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`
- Sources: `us-silica-lamesa-technical-2021`

###### Captured mineral fines sent to waste management (`captured_mineral_fines_to_management`)

Captured solid residue remains accountable as material through documented transfer.

- Selected flow: Captured mineral fines sent to waste management
- Flow property / unit: Mass / kg
- Amount rule: Record separately inventoried captured fines transferred for management. Distinguish fines still in retained stock or accepted sand and airborne particles released from the operation.
- Value mode: `foreground_record`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`

###### Off-grade run-of-mine sand sent to waste management (`discarded_off_grade_raw_sand`)

A documented failed lot can leave the extraction unit for separate waste management.

- Selected flow: Off-grade run-of-mine sand sent to waste management
- Flow property / unit: Mass / kg
- Amount rule: Record measured off-grade sand actually discarded to a receiving operation. Exclude returned material later accepted from discarded quantities and reconcile all dispositions.
- Value mode: `foreground_record`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`

##### Elementary flows

###### Fugitive mineral PM10 to air (`fugitive_mineral_pm10_air`)

Mineral particulates released directly to air are an elementary flow at the actual source.

- Selected flow: Fugitive mineral PM10 to air
- Flow property / unit: Mass / kg
- Amount rule: Use site measurements or applicable documented estimation for actual fugitive releases attributable to extraction, movement or first receipt. Keep captured fines and independently modelled combustion particles separate. Use source-resolved data or a supported partition when site monitoring combines dust and tailpipe particles. An unresolved combined observation cannot also be counted as mineral dust alongside a complete exhaust estimate.
- Value mode: `calculated_value`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`
- Sources: `us-epa-ap42-sand-gravel`

###### Fossil carbon dioxide to air (`fossil_carbon_dioxide_air`)

Direct fossil carbon dioxide belongs to the equipment duty that caused the release.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use measured origin-resolved fossil CO2 or an applicable method on actual attributable fossil carbon oxidized to CO2 from fuel burned. Account for any verified fossil CO2 from aqueous urea treatment distinctly in the calculation. Keep fuel and solution production upstream.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `ipcc-offroad-mobile-combustion-2006`, `epa-mobile-combustion-fuel-reconciliation-2023`

###### Biogenic carbon dioxide to air (`biogenic_carbon_dioxide_air`)

Direct biogenic carbon dioxide can arise from burning a verified biogenic component of the actual diesel blend.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use measured origin-resolved CO2 or the attributable documented biogenic carbon actually oxidized to CO2. Treat any aftertreatment carbon contribution separately in the calculation and report the biogenic amount separately from fossil CO2.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `ipcc-offroad-mobile-combustion-2006`, `epa-mobile-combustion-fuel-reconciliation-2023`

###### Methane to air from nonroad diesel exhaust (`nonroad_methane_air`)

Methane is recorded as the emitted CH4 species.

- Selected flow: Methane to air from nonroad diesel exhaust
- Flow property / unit: Mass / kg
- Amount rule: Use matched exhaust measurement or a nonroad diesel CH4 factor on the same fuel or equipment duty basis. Separate any part of a source factor covering non-combustion losses before using it as exhaust mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `ipcc-offroad-mobile-combustion-2006`

###### Nitrous oxide to air from nonroad diesel exhaust (`nonroad_nitrous_oxide_air`)

Nitrous oxide is recorded as the emitted N2O species.

- Selected flow: Nitrous oxide to air from nonroad diesel exhaust
- Flow property / unit: Mass / kg
- Amount rule: Use matched exhaust measurement or a nonroad diesel N2O factor on the same fuel or equipment duty basis, including the actual emissions control configuration where it affects the result.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `ipcc-offroad-mobile-combustion-2006`

###### Carbon monoxide to air from nonroad diesel exhaust (`nonroad_carbon_monoxide_air`)

This exchange represents tailpipe carbon monoxide where material.

- Selected flow: Carbon monoxide to air from nonroad diesel exhaust
- Flow property / unit: Mass / kg
- Amount rule: Use measured CO or a compatible nonroad diesel CO factor matched to the engine and duty, without separately adding pollutant coverage already captured by the same operation provider.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `epa-moves3-nonroad-ci-exhaust-2021`

###### Nitric oxide to air from nonroad diesel exhaust (`nonroad_nitric_oxide_air`)

Record actual NO as a distinct tailpipe species where material.

- Selected flow: Nitric oxide to air from nonroad diesel exhaust
- Flow property / unit: Mass / kg
- Amount rule: Use measured NO mass or applicable equipment- and control-specific NOx speciation on its original reporting basis. Convert to actual NO mass and reconcile any other identified nitrogen species without retaining an overlapping NOx total.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `epa-moves3-nonroad-ci-exhaust-2021`

###### Nitrogen dioxide to air from nonroad diesel exhaust (`nonroad_nitrogen_dioxide_air`)

Record actual NO2 as a distinct tailpipe species where material.

- Selected flow: Nitrogen dioxide to air from nonroad diesel exhaust
- Flow property / unit: Mass / kg
- Amount rule: Use measured NO2 mass or applicable equipment- and control-specific NOx speciation. A total NOx factor reported as NO2 equivalent requires speciation before it can be used for the actual NO2 species.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `epa-moves3-nonroad-ci-exhaust-2021`

###### Sulfur dioxide to air from nonroad diesel exhaust (`nonroad_sulfur_dioxide_air`)

This exchange represents sulfur dioxide in exhaust where material.

- Selected flow: Sulfur dioxide to air from nonroad diesel exhaust
- Flow property / unit: Mass / kg
- Amount rule: Use measured SO2 or a supported nonroad exhaust method based on the actual burned fuel sulfur and documented sulfur fate and controls.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `epa-moves3-nonroad-ci-exhaust-2021`

###### Primary exhaust particulate matter up to 2.5 µm to air (`nonroad_exhaust_pm25_air`)

Particle mass in this row is primary nonroad diesel exhaust PM2.5, measured or modelled at the exhaust source.

- Selected flow: Primary exhaust particulate matter up to 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Where material, use exhaust-only measurements or a matched factor for PM2.5 with actual equipment controls and fuel sulfur. Exclude captured particles and mineral dust from this row. Do not add it to overlapping exhaust PM10 or bulk site PM.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nonroad_diesel`
- Sources: `epa-moves3-nonroad-ci-exhaust-2021`, `us-epa-ap42-sand-gravel`

###### Suspended mineral solids discharged to freshwater (`suspended_solids_to_freshwater`)

A release of suspended mineral solids enters the freshwater compartment at an evidenced discharge point.

- Selected flow: Suspended mineral solids discharged to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Use a recorded direct discharge with matched mineral suspended solids measurements and discharge volume. Keep captured sediment or water delivered to external treatment out of this elementary flow.
- Value mode: `calculated_value`
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: `source_rule`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_service_once` | accepted operation and holder's sand | Attribute dedicated activity and loss burdens to the contracted service. The retained sand custody transfer measures the service and creates no second independently delivered function. Carry the attributed operation into the holder's material chain once. Retain in-scope failed or reworked lots, operating delays and zero-acceptance activity attributable to this service in its matched cohort. | `us-silica-lamesa-technical-2021`, `ec-ef-method-2021` |
| `subdivide_shared_activity` | shared operations, assets and utilities | Separate measurable operations, unrelated work, grade-specific activity and onsite processing first. For remaining shared quantities use a verified physical driver tied to the exchange, such as attributable metered energy or recorded working time for the same asset and duty. Document evidence, fractions, excluded activities and uncertainty. Review unresolved causal allocation or genuinely independent co-functions under the goal and scope of the study. | `ec-ef-method-2021` |
| `verify_residual_fate` | stock, waste and reuse | Retained stock, disposal and reuse follow their actual records. Include attributed management through the gate or link known downstream treatment once as applicable to the study boundary. If a residual is independently delivered for a documented function, review separate classification and allocation before transferring any burden. Avoid substitution credits based on stock or reuse alone. | `us-silica-crane-technical-2022`, `ec-ef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_operation_gate` | `sand_extraction` | Eligibility and custody | Contract, title and site records | agreement and fee reference; rights and title evidence; authorization and effective dates; responsible party and receiver; site and unit; raw grade or composition; first stockpile and acceptance criteria; operating acceptance record | Compare the executed agreement and work records with applicable authorizations, rights and holder custody evidence. Retain auditable confidential references as needed. | record | At mobilization, changes and cohort closure | Entire declared cohort | Authorized extraction unit and designated first raw stockpile | Assign only explicit contracted operations and auditable receipts to the cohort. | Signed records traceable to the unit, periods, parties and authorized receiving role |
| `cp_accept_mass` | `sand_extraction` | Accepted raw sand quantity and moisture | Weigh ticket, custody receipt and moisture evidence | lot and source; timestamp and unique receipt ID; measured gross and tare; signed acceptance and rejected mass; sample linkage; wet-basis moisture mass fraction; scale calibration and test uncertainty | Match calibrated weighing records and representative measured moisture to eligible receipts and the agreed grade or composition. Preserve original values, laboratory moisture method and reported basis. For aggregate moisture methods such as ASTM C566, verify lot coverage and the basis of the reported moisture before conversion. | kg and mass fraction | Every accepted receipt, with representative moisture for each lot or justified stratum | Matched closed cohort with linked carry-in and carry-out | Declared source, grade and raw stockpile receiver | Sum eligible net first receipts once on one declared basis. Keep initially failed and later accepted quantities traceable. | Scale calibration, tare check, matched sample or test and signed acceptance |
| `cp_mineral_fates` | `sand_extraction` | Extracted solids, stock and dispositions | Site survey, stock ledger, waste or transfer receipt and quality log | opening and closing stocks; dry or wet basis and moisture; excavated sand and separately identified overburden; fines; rehandled and rejected sand; actual exit destination; uncertainty | Reconcile lot movements with scale and stock records and independently trace retained, used and transferred material. Site surveys require a documented density and moisture basis and uncertainty when converted to dry mass. | kg | Each relevant stock movement or transfer, plus opening and closing inventory | Same cohort and cut-off as accepted receipts | Declared unit and pre-acceptance staging, with external destinations identified | Balance unique dry solids by fate, preserving internal transfers separately and excluding downstream processing residues. | Measured or supported stock records, handoff and management receipts, explained discrepancies |
| `cp_site_resources` | `sand_extraction` | Utilities, materials and water | Site activity, resource meter and stock ledger | asset and activity; opening and closing stocks; electricity meter and supply specification; water origin and metering; supplier records; shared activity driver | Reconcile each meter, stock or supplier record against activity and asset logs. Separate delivered water from documented abstraction and account for return, loss and internal reuse. | kg, L, kWh, m3 and recorded driver unit as applicable | Each shift or metered interval, reconciled at cohort close | Same attributable cohort as delivery | Attributable in-unit assets and signed handoff functions | Subdivide each resource by activity. Report distinct collected exchange totals and shares on the accepted reference basis. | Reconciled stock and meter records, split rationale, site water balance and uncertainty |
| `cp_nonroad_diesel` | `sand_extraction` | Fuel supply, fuel burned, aftertreatment consumption and separate exhaust species | Fuel, stock, equipment-duty and release ledger | Equipment ID, asset class, engine and model year, rated power, emission tier and controls, duty and idle intervals, witnessed or metered activity, fuel batch and grade, blend and carbon origin, sulfur and applicable density or heating value, stocks and movements, net loss and actual fate, measured exhaust or factor version, pollutant, activity unit and conditions, urea-solution amount and actual concentration and origin when applicable | Join each asset and fuel or solution lot to in-gate shifts and the accepted cohort. Match direct fuel metering to issues and stocks. Retain separate non-combustion losses and evidence of actual handling. For each exhaust species match measurement or applicable factor to the same engine, control state, fuel and observed duty. Retain measured equipment work or support for estimated load. Check supplier scope before recording any primary emissions. | kg, L, MJ, h, kW, kWh of engine work and kg per identified emission as applicable | Each attributed asset shift, fuel batch, material loss and monitored or factored duty interval | Same extraction and receipt cohort on the declared accepted mass basis | Actual attributable nonroad work before first raw stockpile handoff, including matched shared assets | per 1 kg reference flow | Fuel and solution supply records, calibrated metering or stock reconciliation, workshop and engine logs, flux measurements or factor applicability and uncertainty, verified loss fate and provider boundary |
| `cp_environment_fates` | `sand_extraction` | Releases and site disturbance | Monitoring, permit, receiving record and environmental inventory | source or release point; medium and species or size fraction; mass or concentration and linked throughput or discharge; capture and management record; location and area or duration; method boundary and uncertainty | Match observations or applicable site inventory estimates to exact source, control state, medium and cohort. Distinguish observed absence from missing evidence. | kg, m3, m2 and area duration as applicable | When recorded at the applicable monitoring interval, reconciled at cohort close | Record coverage and gaps for the same operating cohort | Actual in-scope emission sources, receiving compartments and land disturbance | Add disjoint attributable releases by boundary, species and compartment. Keep captured mass, water and land accounting separately documented. | Current-to-cohort source records and a defensible quantification method with documented coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_cohort_mass` | reference product and custody | For each eligible first receipt, subtract actual tare from gross and adjust for a documented partial rejection on the same wet basis. Sum the accepted net amounts. If the test reports moisture on a dry-mass basis, calculate the wet-basis fraction as dry-basis fraction divided by (1 + dry-basis fraction). For a justified dry basis use wet mass × (1 − measured wet-basis moisture fraction) by receipt or matched moisture stratum. For a justified target moisture basis divide that dry mass by (1 − target wet-basis moisture fraction). Record values, assumptions and uncertainty before aggregation. | Matched weighed receipts, accepted and rejected portions, measured moisture and chosen basis | Positive accepted cohort mass in kg and reconciled custody quantity | `us-silica-lamesa-technical-2021`, `astm-c566-25` |
| `normalize_operation_inventory` | in-scope exchanges | Divide each attributable consolidated exchange total by the positive accepted cohort mass on the declared basis. Include attributable losses and rework once. Match any carried burdens and receipts and fence off previously counted or outside material. Preserve numerator units and normalize before rounding. A zero-acceptance cohort has no standalone per-kg result. Carry its burdens only into a traceable eligible cohort or disclose as undelivered work. | Subdivided numerator totals, matched custody receipts and accepted cohort mass | Exchange quantities per 1 kg reference flow | `ec-ef-method-2021` |
| `reconcile_mineral_stock` | solids inventory | Opening dry solids plus extracted dry solids must reconcile to accepted dry solids plus separately managed overburden, fines and rejected material, independently attributable mineral releases and closing dry stock. Keep internal rehandling out of both sides and reconcile confirmed compatible fates. Record any residual as an explained balance difference with combined uncertainty. An unexplained difference requires review. | Opening and closing stocks, extraction and handoff records, measured moisture, external dispositions and mineral releases | Disjoint dry solids balance with documented difference and uncertainty | `us-silica-lamesa-technical-2021`, `us-silica-crane-technical-2022` |
| `reconcile_nonroad_fuel` | mobile_diesel and nonroad_diesel_exhaust_fluid | By equipment duty and fuel grade, use measured burned mass or determine it from opening stock plus documented additions less closing stock, transfers out and documented net non-combustion losses. Reconcile attributed and unassigned quantities. The supply numerator is the attributable mass burned plus documented attributable net losses, excluding unused stock, transfers and other duties. A recovered amount returned to stock is a stock movement. Trace verified loss material to its actual recovery, managed waste or separately identified direct release. No balance difference proves an emission. Reconcile actual consumed urea solution separately. Divide supported totals once by the same positive accepted cohort mass. | cp_nonroad_diesel, cp_accept_mass | kg of each actual supply and separately traced losses per 1 kg reference flow, and burned mass for exhaust calculations | `us-silica-lamesa-technical-2021`, `ipcc-offroad-mobile-combustion-2006`, `epa-mobile-combustion-fuel-reconciliation-2023` |
| `quantify_nonroad_carbon_dioxide` | fossil_carbon_dioxide_air, biogenic_carbon_dioxide_air | For each documented carbon origin use measured attributable CO2 or matching burned-component mass or energy times the applicable direct CO2 factor. A carbon calculation uses kg of that origin oxidized to CO2 times 44/12. Record the compatible oxidation and heating-value basis, and the basis of any fuel-blend conversion. Blend volume fraction alone establishes neither carbon share nor origin. Where actual urea solution use is documented and within the method's scope, multiply kg of solution consumed by its measured or supplier-verified urea mass fraction and 44/60 for kg of CO2. Report the fuel and aftertreatment contributions separately in the worksheet, assign documented carbon origin and avoid overlap with a measured or supplied total. Divide each origin total once by the same positive accepted cohort mass. | cp_nonroad_diesel, cp_accept_mass | Separate fossil and biogenic kg CO2 per 1 kg reference flow | `ipcc-offroad-mobile-combustion-2006`, `epa-mobile-combustion-fuel-reconciliation-2023` |
| `quantify_nonroad_exhaust` | Other direct nonroad diesel exhaust | By species and disjoint asset and duty interval, use measured mass or compatible activity times a documented nonroad factor. Integrate source-matched concentration times exhaust flow over the observed interval if using that measurement method. A kg/MJ factor needs MJ of fuel actually burned on the factor's heating-value basis. For a g/kWh factor use actual engine work in kWh or observed run hours times rated kW times a documented matching load fraction. Treat idle separately when the operating factor excludes it and an applicable idle measurement or factor exists. Convert to kg of each species before summing. Use fuel grade, sulfur, asset class, engine year and technology, operating load and idle, controls and regional/period applicability. Exclude spills, upstream supply, road factors, downstream plant and unmatched phases. Keep separately supported species and disjoint exhaust and mineral particle sources. Divide each supported total once by the same positive accepted cohort mass. | cp_nonroad_diesel, cp_accept_mass, cp_environment_fates | kg of each separately identified exhaust species or applicable particle fraction per 1 kg reference flow | `ipcc-offroad-mobile-combustion-2006`, `epa-moves3-nonroad-ci-exhaust-2021`, `us-epa-ap42-sand-gravel` |
| `quantify_direct_fates` | releases to air or water | Use measured release mass where covered. For direct water releases, sum matched concentration × discharge volume on compatible units for the declared substance or fraction. For mineral or other air releases estimated separately from the nonroad exhaust method, disclose the applicable site-matched method, activity basis, treatment of capture and uncertainty. Missing material releases require review. Never infer either released or captured mass solely from a solids balance difference. | Source monitoring, attributable activity, recorded controls and discharge, receiving compartment and separately weighed capture | Independently quantified emissions and fate coverage | `us-epa-ap42-sand-gravel` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_authority_and_title` | applicability | Verify the actual paid operator, owner or resource holder, authorized receiver and continuing title in the holder through the gate. A commercial invoice or owner name alone cannot establish both resource and sand title. | Executed agreement, title or rights references, period-specific permission and acknowledgment by authorized receiver |
| `dq_mass_and_scope` | reference and cohort | Grade or composition, matched moisture, weighing, unique receipts and operating activity must describe the same site and period or reconciled cohort. Specify representativeness, uncertainty and reconciliation tolerance from actual measurement evidence. | Linked sampling, scale calibration, activity and stock records, duplicate checks and audited acceptance |
| `dq_actual_resources_and_fates` | complete material inventory | Separate meter and asset scope, shared uses, disposal, inventory changes, actual releases, evidenced absence and unknown. Identify every material unmatched exchange and quantify its coverage where possible. | Calibrated resource balances, transfer receipts, site inventory, source-bound methods and compartment records |
| `dq_nonroad_factor_coverage` | Nonroad fuel and exhaust | Document actual fuel grade, blend and carbon origin, duty, engine and control configuration, fuel reconciliation, heating value and factor basis. Verify applicability by pollutant, equipment, operating phase, time and geography. Use compatible and documented reporting bases for aggregation, speciation and particle size. Unmatched sources, quantities and origins are gaps. Quantify zero only where measurement or documented absence supports it. | Calibration and original measurement, site duties and fuel specifications, any uncertainty from model substitutions, air release and provider records |
| `dq_quantitative_limits` | transferability and ranges | Require observed site values or separately justified estimates with uncertainty. The public route reports provide no representative range for the service on this accepted-mass basis. Document site-specific mineral mix, soil and moisture, operating scope and raw gate before comparing any intensity. | Source relevance assessment, data gaps, actual measurements, method provenance and uncertainty statement |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_operating_boundary` | classification and service delivery | Hold the report if evidence cannot distinguish operating the mining unit on a fee basis from supply of equipment, independent support, transport or own-account sand sales. Check retained resource and sand title, permitted unit, agreed grade or composition, signed first raw receipt and separate accounting for all later processing. | `unsd-cpc-v3-notes-2025`, `smart-sand-mining-agreement-2014`, `us-silica-lamesa-technical-2021` |
| `validate_positive_matched_mass` | reference basis and quantities | Verify positive accepted net mass, receipt uniqueness, calibrated mass evidence, measured moisture coverage, matching numerator period and reconciled opening and closing inventories. Review any unsupported conversion, untraceable carried burden, repeated receipt, exceeded evidence-based tolerance or unresolved materially different numerator. | `us-silica-lamesa-technical-2021`, `ec-ef-method-2021` |
| `validate_nonroad_combustion` | Equipment fuel and direct releases before raw stockpile handoff | Reconcile attributable fuel supply, fuel burned, separate documented loss, aftertreatment inputs and actual fate. Check that the burned quantity excludes all non-combustion losses. Exclude any duplication with upstream supply or full equipment operation, and verify exhaust, captured fines and mineral dust are disjoint by source and particle-size basis. Verify compatible fuels, controls and factor units, separate verified CO2 origins and the same positive accepted-mass denominator. Flag unknown source, quantity or composition as unresolved. | `ipcc-offroad-mobile-combustion-2006`, `epa-moves3-nonroad-ci-exhaust-2021`, `epa-mobile-combustion-fuel-reconciliation-2023`, `us-epa-ap42-sand-gravel`, `ec-ef-method-2021` |
| `validate_material_fates` | physical transfer, stock and emissions | Check custody and service are not double counted and releases have source and compartment evidence. Review unexplained balance differences, incompatible mass bases, double-counted fines, and material flows with unknown fate, identity or coverage. Disclose unresolved identities before claiming dataset readiness. | `us-silica-crane-technical-2022`, `us-epa-ap42-sand-gravel`, `ec-ef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific gate-to-gate operation service normalized to net accepted unprocessed sand on a declared mass basis. |
| downstream_use | Link once to the resource holder's raw sand supply chain at first accepted stockpile receipt. Maintain the separate material custody record and downstream process models. |
| allowed_use | Foreground modeling of a contracted extraction operation with equivalent resource, grade, boundary, custody and measured mass basis. |
| excluded_use | Declaration for merchant sand, sale of extraction rights, finished sand product, downstream processing footprint, permitting or eligibility in a certification, health, environmental declaration or product claim scheme. |
| required_metadata | Source unit and site, operating contract and parties, extraction authorization, retained title, operating and custody gate, reporting cohort, raw grade or composition, accepted net mass and moisture, stock balance and attribution basis. |
| required_quality_disclosure | Data and site coverage, unresolved flow identities, estimated or absent quantities and documented fates, measurement and allocation uncertainty, excluded processes and actual disjoint releases. |
| update_trigger | Change in operating or title arrangement, authorized unit, grade, gate, period coverage, mass basis, resource metering, stock or release accounting. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-v3-notes-2025` | `official_guidance` | [UNSD CPC 3.0 Explanatory Notes, p. 465](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465) | Distinction of fee or contract operation from separate support services. |
| `us-silica-lamesa-technical-2021` | `literature` | [U.S. Silica Lamesa technical report summary, §§1.4, 1.9–1.10, 3.2, 13.2–13.4, 14 and 23](https://www.sec.gov/Archives/edgar/data/1524741/000152474122000006/slca-20211231xex963.htm) | Direct evidence of contracted excavation and movement to the raw stockpile before owner's processing, reported mineral ownership and basis of fee. Signed lot acceptance, continuing extracted material title and net weighed mass must be documented at the actual site. |
| `smart-sand-mining-agreement-2014` | `literature` | [Smart Sand and Earth, Inc., Mining Services Agreement, recitals and §§1–5 and 9](https://www.sec.gov/Archives/edgar/data/1617326/000119312514411260/d772224dex107.htm) | Assigned excavation and movement, owner-operated wet facility, processed sand stockpile and separate owner and contractor roles. |
| `us-silica-crane-technical-2022` | `literature` | [U.S. Silica Crane technical report summary, §§1.6.1–1.6.2, 13 and 17](https://www.sec.gov/Archives/edgar/data/1524741/000162828023005026/slca-20221231xexhibit964.htm) | Corroborates contractor extraction to raw stockpile before processing and the need to distinguish separately handled overburden. |
| `us-epa-ap42-sand-gravel` | `official_guidance` | [U.S. EPA AP-42, §11.19.1, Sand and Gravel Processing](https://www.epa.gov/sites/default/files/2020-10/documents/c11s19-1.pdf) | Separates excavation and raw material handling from downstream processing. Its source-specific dust tables and qualifications do not establish nonroad exhaust or a default in-gate factor. |
| `ec-ef-method-2021` | `official_guidance` | [Commission Recommendation (EU) 2021/2279, Annex I, §4](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Source for transparent inventory and annual or period data attribution, subdivision and physical causal allocation. |
| `astm-c566-25` | `standard` | [ASTM C566-25, Aggregate Evaporable Moisture](https://store.astm.org/c0566-25.html) | Supports the distinction between measured aggregate sample moisture and representative lot moisture, with method and reported basis recorded before conversion. |
| `ipcc-offroad-mobile-combustion-2006` | `official_guidance` | [IPCC 2006 Guidelines, Volume 2, Chapter 3, §3.3](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=32) | Nonroad fuel and equipment-activity methods for CO2, CH4 and N2O in equations 3.3.1–3.3.3 and urea-related CO2 in equation 3.3.4. Check the actual technology, grade, fuel basis and exhaust coverage before applying a factor. |
| `epa-moves3-nonroad-ci-exhaust-2021` | `method_factor` | [U.S. EPA, MOVES3.0.2 Nonroad Compression-Ignition Exhaust, EPA-420-R-21-021, 2021, §§4–9 and 11](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Exhaust CO, aggregated NOx, SO2 and size-specific PM method coverage, with equipment, transient duty, deterioration and fuel-sulfur applicability. Aggregated NOx does not provide a species-specific NO or NO2 factor. |
| `epa-mobile-combustion-fuel-reconciliation-2023` | `official_guidance` | [U.S. EPA, Direct Emissions from Mobile Combustion Source, December 2023, §§1–2 and 4.1](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Carbon-origin accounting, fuel actually combusted, and reconciliation of purchase, inventory changes and separate losses. No default fleet, grade, blend or emission value is adopted. |
