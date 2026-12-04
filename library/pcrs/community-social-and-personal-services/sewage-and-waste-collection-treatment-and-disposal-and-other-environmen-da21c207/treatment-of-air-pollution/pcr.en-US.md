---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.treatment-of-air-pollution
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Operation and maintenance of wet flue-gas desulfurization

## 1. Scope and Applicability

This PCR covers the purchased operation and directly covered maintenance of one existing end-of-pipe wet flue-gas desulfurization (FGD) treatment unit serving one identified combustion source during one verified service period accepted by the purchaser. It covers the limestone or hydrated-lime route where the site documents the actual reagent and gas paths. The service starts at the declared flue-gas inlet boundary and accounts for contract-attributable activities through the treated-gas outlet, covered bypasses or other releases and the first documented transfer or discharge of attributable outgoing streams. The purchaser accepts the service result and retains responsibility for the combustion source and any post-outlet system it controls. Record actual custody and material title separately.

UNSD CPC 3.0 subclass 94440 includes installation, maintenance and operation of end-of-pipe equipment to remove non-CO₂ pollutants from combustion or other process emissions. This service is narrower by pollutant, source, equipment, contractual activity and acceptance gate. NTPC tender NTPC/USSC-CPG1/9900288098 documents separate procurement of wet FGD operation and maintenance at Kudgi. NTPC's reported clearance status as of 30 September 2025 corroborates that the site had a commissioned FGD unit and stack emissions monitoring. The procurement and report establish the type of activity. Each study requires its own executed contract, accepted period and matched gas measurements. (`unsd-cpc-3-2025`, `ntpc-kudgi-wfgd-om`, `ntpc-kudgi-environment-2025`, `epa-steam-electric-study-2009`)

The service applies to flue gas before its discharge to the environment. Exclude approved remediation of already polluted outdoor air on a contaminated site (CPC 94411), carbon capture and storage (94450), upstream fuel combustion and electricity or heat generation, new equipment supply or installation alone, stand-alone inspection or monitoring, other pollution-control units, and post-gate waste management commissioned separately. Integrated monitoring and verification are attributable to the service when needed for the accepted treatment.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.treatment-of-air-pollution |
| classification_refs | CPC 3.0 94440, narrower. Consult the canonical mapping for the acceptance decision. |
| covered_products | Purchased operation and directly covered maintenance of one commissioned wet FGD unit using limestone or hydrated lime for one identified combustion source and one accepted service period. |
| excluded_products | Combustion and energy production, other pollution controls, outdoor air remediation, carbon capture and storage, stand-alone monitoring or inspection, equipment supply or installation alone and independently contracted post-gate waste management. |
| representative_product | One accepted wet FGD service result quantified by the positive verified net reduction in gas-phase SO₂ mass across the declared unit boundary over the accepted period. |
| production_route | Existing end-of-pipe wet treatment with gas-boundary verification, attributable maintenance, residual handling inside the contracted boundary and evidence of outgoing stream handoff. |
| market_state | The customer accepts a purchased treatment service. Treated gas, wastewater and solids cross their own declared interfaces and custody or title follows the records for each stream. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Operate and maintain one declared existing wet FGD unit and verify delivery of the purchased treatment service. |
| How much | 1 kg of positive, documented net gas-phase SO₂ removal across that unit's declared gas boundary. |
| How well | Establish the result from matched qualified SO₂ concentration and gas-flow data on a consistent basis at each inlet and outlet, and retain purchaser acceptance with the applicable verification evidence. |
| How long or cycle | One uniquely identified accepted service period with start and end timestamps and a matched interval ledger, including the attributable consequences of downtime, bypass and repeated work. |
| reference_flow_link | accepted_fgd_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Wet flue-gas desulfurization operation and maintenance service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | site and combustion source ID; existing treatment unit ID and documented reagent; contracted activities and responsibility split; unique acceptance record and accepted start and end times with time basis; mapped measurement boundaries for the inlet and all outlets including bypasses; independent gas flow and gas-phase SO₂ concentration per path; actual or stated reference temperature and pressure, moisture basis and oxygen correction basis; coverage and record of excluded or invalid intervals; uncertainty and verified unit capacity; observed oxidation configuration or unknown; actual outlet and residual fates; applied site permit or contractual verification criteria and document version where applicable |

Record the qualifiers in dataset metadata, process notes, the reference-flow comment or equivalent dataset fields. The reference amount expresses a treatment service. It represents the gas-phase SO₂ difference in the specified window. It gives no total sulfur removal, solid product yield, pollutant equivalence, ambient air exposure or compliance result.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| so2_reference_mass | reference_product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use the positive net gas-phase SO₂ mass difference for the accepted period. Measure inlet and outlet gas volumetric flows and SO₂ concentrations independently on matched valid intervals. Reconcile each gas path before determining the net result. |
| gas_conditions | inlet and outlet gas measurement | Mass concentration and volumetric flow rate at a compatible gas basis | kg/m3 and m3/h | On each path align concentration and gas volume for temperature, absolute pressure and dry or wet basis. Record whether the volume is actual or at stated reference conditions. Retain actual oxygen and reverse any normalization to prescribed reference oxygen before calculating physical mass. Resolve concentration, moisture, temperature, pressure or oxygen corrections with method records specific to that path and time interval. |
| period_normalization | all inventory rows | Declared numerator property | Declared row unit | Use the same accepted unit-period for every inventory quantity. Retain raw values and units, sum attributable quantities once and divide by the verified positive SO₂ mass difference to report per 1 kg reference flow. |
| numerator_conversion | input and output quantity conversions | Energy, mass or volume as applicable | MJ, kg or m3 | Convert kWh to MJ with 3.6 MJ/kWh. For any transfer measured by volume and reported by mass, use documented stream-specific density at the recorded conditions. Keep wet weight, dry solids and sulfur mass on distinct bases. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Operation of a commissioned wet FGD unit connected to a distinct combustion source, with a known gas path configuration, measured untreated gas at the inlet boundary, documented actual reagent, and an executed service scope. |
| starting_condition_role | Untreated flue gas is an industrial gas stream carried across the customer interface. Its SO₂ loading is a foreground starting condition in a gas balance ledger. Track the upstream combustion and energy system under its own boundary. |
| product_classification_scope | Contracted end-of-pipe operation and directly covered maintenance of one existing wet FGD unit for non-CO₂ combustion emissions, qualified by net gas-phase SO₂ removal. |
| recursive_input_rule | Consolidate work orders for the same unit-period. Count each attributable input or subcontracted activity once. Where a separately purchased support dataset already includes its inputs, retain the coverage and exclude duplicate underlying exchanges. |
| upstream_dataset_requirement | Link actual delivered electricity, process water, reagent, maintenance materials and eligible purchased services to representative suppliers or backgrounds with a declared technology and geography. Check internal transfer burdens and avoid reporting combustion as an additional FGD foreground process. |
| disclosure | Declare treatment-unit and contract perimeter, inlet and outlet interfaces, bypass routes, purchaser and contractor duties, period and acceptance, documented verification criteria, gas basis and data coverage, actual material endpoints and unresolved identities. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_service_gate | wet_fgd | Begin with the contracted operation of the existing unit at the declared gas boundary and count directly covered maintenance, verification and residual handling inside the contract. Close the service with purchaser acceptance of the declared period and reconcile residual stocks and their first documented transfers or actual discharges. Retain pending transfers as stock with a next custodian where known. | `unsd-cpc-3-2025`, `ntpc-kudgi-wfgd-om`, `epa-steam-electric-study-2009` |
| b_gas_path | wet_fgd | Map every gas crossing for the same combustion source. With a single inlet upstream of a bypass split include the bypass once on the outlet side. With separately metered inlet legs include the matched bypass inlet and outlet if both cross the declared perimeter. Resolve any mixing with other sources or downstream treatment before claiming a unit result. Route treated gas returned to the host as a technosphere interface in the gas balance ledger. Record an elementary air release only at the actual environment crossing and assign that crossing to exactly one process in the connected model. Ambient measurements are site context and never stand in for inlet or outlet mass. | `ntpc-kudgi-environment-2025`, `epa-part75-guide-2009`, `epa-steam-electric-study-2009` |
| b_maintenance_and_incidents | wet_fgd | Include assigned maintenance and housekeeping, metering, failed work, rework, downtime, and measured abnormal releases attributable to the same accepted period. Retain failed intervals in the service ledger. When a required mass balance cannot be recovered with traceable records, withhold the whole period result. Commissioning, major capital replacements and independent work sit outside this operation and maintenance gate. | `ntpc-kudgi-wfgd-om`, `epa-part75-guide-2009` |
| b_residual_transfer | wet_fgd | Follow the actual contract for stock, on-site wastewater treatment and residual handling. Capture the quantity, composition and first receiving party at each handoff. Internal recirculation stays in the stage ledger. Report any final discharge inside the boundary by actual receiving compartment and separately identified substances. Carry separately commissioned transport and treatment in the receiving system and declare the link where studied. | `epa-steam-electric-study-2009` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| wet_fgd | Wet FGD operation, covered maintenance and verification | required | Existing commissioned wet FGD serving an identified combustion source with one matched, verified and purchaser-accepted period | foreground | accepted_fgd_service, 1 kg |

### Process: Wet FGD operation, covered maintenance and verification (`wet_fgd`)

Include the quantities attributable to the declared unit and period regardless of which contracting party supplies them. Record the gas crossing evidence in the gas-path ledger even where the equipment passes the stream back to the source operator. Add a separate atomic row for each additional actual fuel, utility, additive, maintenance material, treatment service, waste or environmental release. Do not substitute a typical site value for missing exchanges. A conditional flow requires an actual occurrence, while an unknown amount remains an explicit gap.

#### Inputs

##### Product flows

###### Untreated flue gas at the customer interface (`untreated_flue_gas`)

The identified combustion source transfers this gas at the declared inlet perimeter. It carries the measured inlet SO₂ load.

- Selected flow: Untreated combustion flue gas
- Flow property / unit: Volume / m3
- Amount rule: Integrate independently measured inlet volume by path and interval. Declare its gas basis and preserve the corresponding SO₂ data in the gas ledger. Divide attributable volume by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-part75-guide-2009`

###### Electricity delivered to wet FGD (`fgd_electricity`)

Include electricity recorded at the covered unit's supply interface, whether purchased or supplied by the host.

- Selected flow: Delivered electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use submeter readings or measured load and runtime by asset. Retain supply origin and voltage, convert kWh to MJ and divide the attributed sum by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-steam-electric-study-2009`

###### Make-up process water (`makeup_water`)

Count process water delivered across the perimeter. Track internal recycled water in the site ledger.

- Selected flow: Make-up process water
- Flow property / unit: Volume / m3
- Amount rule: Reconcile boundary-meter readings for the period, preserving supplier and water quality. Keep physically different supplies in separate rows and divide the attributed volume by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-steam-electric-study-2009`

###### Limestone reagent (`limestone_reagent`)

Include limestone only where actual deliveries and unit use identify it as the reagent.

- Selected flow: Limestone
- Flow property / unit: Mass / kg
- Amount rule: Reconcile actual weighings, issues, returns and opening/closing stock by grade. Retain moisture and assay separately. Use the stated received or dry basis consistently and divide the attributed mass by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-steam-electric-study-2009`

###### Hydrated lime reagent (`hydrated_lime_reagent`)

Include hydrated lime where it is the documented reagent. Report the supplied material and its assay separately.

- Selected flow: Calcium hydroxide
- Flow property / unit: Mass / kg
- Amount rule: Reconcile actual received, issued and returned mass with unit inventory. Keep product mass and active-compound assay on separate bases and divide attributed product mass by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-steam-electric-study-2009`

###### Polypropylene dewatering filter cloth (`dewatering_filter_cloth`)

Include this maintenance material where work orders and supplier records confirm its use and composition.

- Selected flow: Polypropylene filter cloth
- Flow property / unit: Mass / kg
- Amount rule: Use attributable issued mass less returns, supported by actual weighing or part-specific measured mass. Keep reusable material and disposal records separate. Divide the attributed mass by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `ntpc-kudgi-wfgd-om`

#### Outputs

##### Product flows

###### Accepted wet FGD service (`accepted_fgd_service`)

The customer receives the verified treatment service for the declared unit and period.

- Selected flow: Wet flue-gas desulfurization operation and maintenance service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `ntpc-kudgi-wfgd-om`

###### Treated flue gas returned to the host (`treated_flue_gas`)

Use this interface when the treated gas crosses to a separately modelled host duct or gas-handling system before environmental release.

- Selected flow: Treated combustion flue gas
- Flow property / unit: Volume / m3
- Amount rule: Integrate independently measured outlet volume on the declared gas basis and divide the attributed volume by Q. An independently routed bypass return uses its own chemically and physically specific interface row.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-part75-guide-2009`

###### Verified gypsum product handed over (`transfer_gypsum`)

Use this product row only for lots with evidenced material identity, quality and acceptance as a lawful product by the receiving party.

- Selected flow: Flue-gas desulfurization gypsum
- Flow property / unit: Mass / kg
- Amount rule: Use weighed accepted lots and actual moisture and stock records. Convert reported wet and dry quantities only where supported, preserve the native basis and divide eligible mass by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-steam-electric-study-2009`

##### Waste flows

###### Wet scrubber solids transferred as waste (`scrubber_solids`)

Use the row for characterized solid residue sent to an authorized receiving operation as waste. Follow the actual classification and keep distinct wastes separate.

- Selected flow: Wet FGD scrubber solid residue
- Flow property / unit: Mass / kg
- Amount rule: Use documented lot weight and moisture, reconcile stock and transfer, and divide attributed quantity by Q. Assign each lot to its one evidenced status at the gate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-steam-electric-study-2009`

###### Wastewater at the first transfer for treatment (`fgd_wastewater`)

Use for blowdown wastewater leaving the contracted boundary for separate treatment. Keep internal recycling and wastewater treatment inside the same boundary on the internal ledger.

- Selected flow: Wet FGD blowdown wastewater
- Flow property / unit: Volume / m3
- Amount rule: Use actual volumes at the transfer point, document composition and recipient, reconcile opening and closing stock, and divide the attributed volume by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-steam-electric-study-2009`

###### Spent polypropylene dewatering filter cloth (`spent_polypropylene_filter_cloth`)

Use when the actual replaced cloth is characterized and transferred as waste.

- Selected flow: Spent polypropylene filter cloth from wet FGD
- Flow property / unit: Mass / kg
- Amount rule: Use actual weight and characterization at the first authorized waste handoff, reconcile stock, and divide the attributed mass by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `ntpc-kudgi-wfgd-om`

##### Elementary flows

###### Sulfur dioxide reaching ambient air (`so2_to_air`)

Use only for actual releases assigned to this boundary and compartment. Gas still in a host duct is an industrial transfer.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use the positive SO₂ mass at independently observed final release paths, including any applicable bypass once. Keep the source unit and destination linked to the gas ledger. Divide mass by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-part75-guide-2009`

###### Carbon dioxide from limestone carbonate to air (`limestone_process_co2_to_air`)

Use only for the sorbent-origin CO2 increment actually reaching air at an assigned final crossing of the declared wet limestone unit. Establish the actual carbonate reaction and fate from matched measurements or a closed attributable carbon balance. Keep host fuel and inlet CO2, dissolved and solid retained carbon, and upstream lime production distinct. A hydrated-lime operating route does not itself establish an on-site carbonate increment.

- Selected flow: Carbon dioxide from limestone carbonate to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Collection protocol: `cp_carbonate_release`
- Sources: epa-carbonate-td-2009, epa-steam-electric-study-2009

###### Measured filterable particulate attributable to wet FGD to air (`fgd_filterable_pm_to_air`)

Use only for the actually released filterable fraction attributed to this unit under an outlet method demonstrated suitable for the actual moisture and entrainment. Resolve host contribution and mist-eliminator or bypass state. Preserve the test fraction and count overlapping solids or droplet-contained solids once. Assign a size class only if directly supported by the outlet measurement.

- Selected flow: Measured filterable particulate attributable to wet FGD to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Collection protocol: `cp_fgd_wet_air`
- Sources: epa-wet-stack-otm37, epa-fgd-mist-1985

###### Measured wet FGD droplet water to air (`fgd_entrained_liquid_water_to_air`)

Use only where the actual final air outlet has a quantified FGD-attributable entrained liquid droplet amount and a measured or evidenced compatible water fraction. Record the liquid-water mass separately from vapor and solids. Record any identified released droplet solute on its own measured basis where compatible and document overlap with the particulate test. Unattributed visible plume or total gas moisture cannot quantify this exchange.

- Selected flow: Measured wet FGD droplet water to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Collection protocol: `cp_fgd_wet_air`
- Sources: epa-fgd-mist-1985

###### Chloride discharged to freshwater (`chloride_to_freshwater`)

Use only when actual in-boundary treated effluent is discharged to freshwater and chloride is measured. Record other substances or receiving environments in separate rows.

- Selected flow: Chloride to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Integrate traceable matched concentration and discharge volume, with the actual background and treatment ownership disclosed, and divide the attributed discharged mass by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Sources: `epa-steam-electric-study-2009`

###### Sulfate discharged to freshwater (`sulfate_to_freshwater`)

Use measured sulfate mass as SO4 in actual treated effluent assigned to the FGD boundary at its freshwater outlet. Preserve the laboratory basis and separately resolve sulfur-basis results or sulfite. Liquid transferred to another treatment system remains a separate custody flow.

- Selected flow: Sulfate discharged to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Collection protocol: `cp_fgd_freshwater_analytes`
- Sources: epa-steam-electric-study-2009

###### Measured selenium as Se discharged to freshwater (`selenium_to_freshwater`)

Use only for measured selenium at the assigned actual freshwater discharge. Preserve the reported dissolved or total assay, analyte and mass basis as Se. Select a compatible flow for that fraction. Use a distinct chemical species only if analytically resolved independently.

- Selected flow: Measured selenium as Se discharged to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Collection protocol: `cp_fgd_freshwater_analytes`
- Sources: epa-steam-electric-study-2009

###### Measured arsenic as As discharged to freshwater (`arsenic_to_freshwater`)

Use only for measured arsenic at the assigned actual freshwater discharge. Preserve analytical fraction and mass basis as As. Where both dissolved and total observations cover the same discharge, use one compatible basis or a supported disjoint partition. No specific arsenic species is inferred from an aggregate assay.

- Selected flow: Measured arsenic as As discharged to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Measurement and calculation method (`method_formula`)
- Collection protocol: `cp_fgd_freshwater_analytes`
- Sources: epa-steam-electric-study-2009

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | wet_fgd | Assign dedicated electricity, water, reagents and covered maintenance directly. For common equipment, subdivide with meters or work orders wherever possible. Allocate only the remaining demonstrably shared quantity using a documented causal driver such as measured load times attributable hours. Reconcile assigned and other-user amounts to the observed total. No allocation by boiler generation share alone. | `ntpc-kudgi-wfgd-om`, `epa-steam-electric-study-2009` |
| a_rework | wet_fgd | Keep failed runs, repeated measurements and repeated maintenance attributable to the accepted period in its numerator. Include valid negative interval differences in the signed net sum. Retain activities and costs of a separately rejected or cancelled period as separate records with no qualified reference mass. For a corrected or rejected handover reverse the original record and document the eventual unique outcome. | `ntpc-kudgi-wfgd-om`, `epa-part75-guide-2009` |
| a_residue | transfer_gypsum, scrubber_solids, fgd_wastewater | Keep wastes with the service through their actual gate. Count a gypsum product only where specification, lot identity, lawful product status and receiving-party acceptance are evidenced. Separate product-specific finishing from service inputs. If material remaining burdens are shared, disclose a justified study-specific allocation and show the unallocated quantities. Withhold any allocation-dependent comparison until the study specifies that allocation. The PCR grants no substitution, avoided SO₂ or CO₂, or market credit. | `epa-steam-electric-study-2009` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Define the accepted window and its time grid before calculating Q. An interval identifier must connect simultaneous inlet and outlet observations after applying only documented clock and gas transit alignment. Keep the measured in-service and out-of-service state per interval. Demonstrably zero flow can have zero SO₂ mass with evidence of an isolated path. Missing measurements, censored values and invalid instrument records need an explicit uncertainty or gap decision. Do not replace them with a generic efficiency or a value used solely for regulatory substitute reporting. The public cases and technical documents provide method context. Service quantities and uncertainty limits come from the qualified period records.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gate | wet_fgd | Contract, operating configuration and accepted period | Contract, equipment register, signed acceptance and permit records | work order, contract version, source ID, unit ID, gas path IDs, period timestamps and time zone, attributable maintenance tasks, purchaser and date of acceptance, actual reagent and oxidation status, applicable permit version and test criteria, upstream and downstream custody | Match the executed scope and signoff to the commissioned asset and declared boundary. Use actual applicable permit and test documents as foreground evidence. | dated record | At period opening, every scope change and closure | Whole declared unit-period, with date and evidence of any later transfer | One commissioned treatment unit, one combustion source and named custody interfaces | Give the signed period a unique key and tie all revisions and exceptions to its original record | Executed scope and signoff, current asset record, responsibility map and actual applicable verification record |
| cp_gas | wet_fgd | Simultaneous gas flow and SO₂ by path | Time series, calibration and quality records | path, gas flow and concentration with original units, timestamps, clock offsets, documented gas lag, actual and reference temperature and absolute pressure, moisture, oxygen and correction flags, detection limit and quality flags, interval duration and operating state | Retrieve independent validated gas-volume and SO₂ records for each inlet, outlet and bypass; match timestamps and reconcile gas conditions at each measurement point. Preserve raw readings and conversion history. | m3/h, kg/m3, h, kg SO₂ | Each native logging interval, with overlap and instrument quality documented | All intervals during the accepted period, including zero-flow, bypass and downtime states | Mapped inlet and outlet measurement points for the declared unit, including bleed and bypass routes | Pair measurements on the finest common valid grid, keep concentration and measured flow paired within each path, count each crossing once and retain signed interval differences | Instrument calibration and audit status, detection and uncertainty records, clock reconciliation and conversion audit |
| cp_capacity | wet_fgd | Load, metering and documented capacity | Site capacity, verification and operating log | design or demonstrated permitted service-capacity envelope, rated gas-flow basis, applicable source loading and inlet SO₂-load rating where specified, range of instruments, measured flows, observed unit and bypass states, timestamp and data coverage | Match capacity and usable instrument ranges to the actual unit, gas basis and service period. Compare each operating interval to the applicable verified bounds and investigate conflicts through the asset and measurement records. | m3/h, kg/h SO₂ where documented, dated record | At configuration or capacity evidence change and for each tested operating interval | Applicable throughout the accepted period, including interruptions | Declared FGD unit and associated measuring points | Retain the source of each bound, list interval exceptions and track whether each was resolved | Signed asset and verification records, capacity evidence, meter range and exception review |
| cp_resources | wet_fgd | Utilities, reagents and allocated materials | Meter, batch, inventory and purchasing records | unit and period, meter calibration and readings, voltage and supply origin, water quality and meter, material grade and assay, wet or dry basis, tickets, opening and closing stock, issues, returns, allocation driver | Submeter or reconcile physical records by item and asset. Reconcile net use to stock and invoices, separating dedicated quantities, contract scope and common supply. | kWh, MJ, m3, kg, h | At logged utility intervals, each batch, and opening and closing stock cuts | Same accepted period and documented attributable stock adjustments | Declared FGD unit and identified shared utilities and storage | Sum attributed quantities for each individual exchange before dividing by Q | Raw meter records, calibrated weighing, receipts, supplier details and allocation log |
| cp_work | wet_fgd | Directly covered maintenance, rework and outages | Work order, parts and incident register | scope, part identity and material, task, time range, assets, affected streams, cover for outsourced work and associated inputs, documented failure, rework and bypass linkage | Match purchase and work records to the period, each covered task and the gas-path state ledger. Verify provider boundaries before including purchased support and materials. | dated event, h, kg | Each work order, stock movement and incident | Same service window including repeat efforts and excluded work identified separately | Unit assets and contract-defined associated tasks | Keep repeats under the original unit-period key and reconcile actual resources and releases once | Executed orders, time logs, repair records, part evidence and incident records |
| cp_carbonate_release | wet_fgd | Actual reagent-origin inorganic carbon and its air fate | Reagent assay, stock and carbon balance, paired gas data and host ledger | Unit and accepted interval, carbonate type and dry assay, mass and opening or closing stock, unreacted carbonate and other retained carbon in gypsum, waste solids or liquor, flow and carbon in actual transfers, gas paths and inlet and final outlet CO2, host fuel contribution, controls and assignment | Verify the actual carbonate fed and reacted from assays, stock and all affected exits. Measure the attributable CO2 increment on matched gas conditions or close a reagent carbon balance through the actual environmental crossing. Use either matched estimate as the modeled increment and preserve the other as a check when available. | kg reagent, kg inorganic C, kg CO2, gas m3 | Each reagent lot and matched accepted operating period | Same unit-period, with stock boundaries and defined host matching windows | Absorber, purge and residue exits, actual final gas crossing and host handoff | per 1 kg reference flow | Traceable assay, stock and fate match, compatible gas bases, source separation and measured or reconciled CO2 mass |
| cp_fgd_wet_air | wet_fgd | Wet stack filterable fraction and independently measured entrained liquid phase | Outlet and host-test records, demister operation and bypass logs | Actual outlet and path, unit and interval, airflow, temperature, pressure, moisture, bypass and mist elimination state, wet-stack method and fraction, measured solids, measured droplets and water fraction, analyte and diagnostic overlap, source allocation | Validate the selected method in actual wet, saturated or droplet-laden conditions. Quantify matched attributable particulate fraction and entrained droplet mass with separate supported measurement bases. Map host and service coverage and retain any overlapping portions as diagnostics. | kg, mg/m3, m3, fraction | Each applicable path, measured or representative operating interval | Matched accepted wet FGD operation, including applicable recorded bypass states | Actual atmospheric exit, host transfer interface and relevant source measurement points | per 1 kg reference flow | Wet-stack method applicability, observed flow and fraction data, demister and bypass records and host reconciliation |
| cp_fgd_freshwater_analytes | wet_fgd | Actual FGD freshwater constituent loads | Treatment and outlet flow records, laboratory methods and receiving evidence | Flow path, unit and period, final outfall and receptor, actual in-boundary treatment, allocated source share, discharge volume and interval, analyte and fraction, original basis and unit, detection limit, alternative treatment transfer | Match each assay and fraction to actual discharge volume and unaffected source contributions. Keep wet transfer for separate treatment, stock and recirculation in their own records. Identify the receiving compartment and verify compatibility of reported substance or element basis. | m3, mg/L or micrograms/L, kg | Each direct outfall and suitable matched discharge interval | Same accepted unit-period, including independently assigned combined discharges | Actual in-boundary freshwater discharge and any separate custody interface | per 1 kg reference flow | Flow and laboratory quality, analytical fraction, receiving evidence and documented source attribution |
| cp_fates | wet_fgd | Wastewater, residual solids and direct releases | Custody, stock, characterization and discharge records | stream and unique lot ID, timestamp, mass or volume, moisture, solid composition, observed sulfite/sulfate where characterized, sulfur basis, release compartment, discharge flow and pollutant concentration, inventory carry, recipient, product acceptance or waste classification, transport/treatment responsibility | Reconcile metered or weighed transfers to stock, methods and sample custody. Preserve treated-gas handoff separately from actual environmental discharge. Verify any product identity and receiving acceptance with lot-specific evidence. | kg, m3, kg/m3, dated event | Every transfer, discharge sampling interval, stock cut and relevant incident | Accepted period with identifiable carryover and dated first transfer | Unit boundary, named temporary stocks and first physical handoff or discharge | Aggregate unique transfers and attributed emissions by physical stream and compartment and keep internal circulation and unresolved stock separate | Matched tickets, analysis and detection limits, release records and transfer authorization or product acceptance |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_path_mass | wet_fgd | For each valid path p and matched interval i, determine integrated gas-phase mass S[p,i] from the time integral of C[p] × F[p], with SO₂ concentration C in kg/m3 and gas volumetric rate F in m3/h on the same compatible gas basis. For adequately resolved paired interval readings, use C[p,i] × F[p,i] × elapsed hours. Retain higher-resolution pairing if aggregation would hide concentration-flow covariance. Convert mg to kg by 10⁻⁶. For ppmv use documented gas-volume or molar conversion constants at its stated temperature and absolute pressure, matched to the same moisture basis. Never multiply an oxygen-normalized concentration by raw gas volume. | cp_gas | Independent non-negative mass in kg SO₂ per gas path and interval before applying crossing signs | `epa-part75-guide-2009` |
| calc_service_mass | accepted_fgd_service | Label each included inlet with sign +1 and each included outlet or bypass discharge with sign −1 from the physical boundary. Sum those signed masses for each interval and retain every signed interval contribution when summing Q over the accepted window. If a bypass was measured before the branch at the aggregate inlet, count it once at its outlet. Define Q only after validating an unchanged, matched unit-period and the uncertainty. Require Q and its justified lower uncertainty bound to be positive and Q at most the independently measured inlet SO₂ mass within reconciled measurement uncertainty. Do not clip negative intervals or infer outlet mass from rated removal. | cp_gate; cp_gas; cp_capacity | Verified positive Q in kg SO₂ with inlet and outlet masses, coverage and uncertainty | `epa-part75-guide-2009`, `ntpc-kudgi-environment-2025` |
| calc_normalize | all inventory rows | Sum the same-period assigned exchange quantity using metering, stock and work records, including the matching maintenance, outage and rework burdens. Divide each eligible exchange quantity once by Q. The reference service output is 1 kg by definition. | cp_gate; cp_gas; cp_resources; cp_work; cp_fates | Individual exchange amounts per 1 kg reference flow | `ntpc-kudgi-wfgd-om`, `epa-steam-electric-study-2009` |
| calc_residuals | scrubber_solids, fgd_wastewater, transfer_gypsum | Use independently measured opening stock plus observed additions minus closing stock and actual outward transfers to test reconciliation. Track disposition by unique lot and compartment. Keep wet mixture, dry solids and measured sulfur species on separate bases. When comparable sulfur evidence exists, separately reconcile the matched sulfur in gas, attributable inputs, stock, liquid and solid fates and state the uncertainty. The gas-phase SO₂ difference cannot prove oxidation, identify a solid or replace a measured fate. | cp_gas; cp_resources; cp_fates | Reconciled streams and residual stock changes, with measured speciation or explicit gaps | `epa-steam-electric-study-2009` |
| calc_emissions | so2_to_air | Sum actual assigned SO2 mass reaching air from independently observed final paths exactly once, including applicable bypass. If the host models the final stack crossing, hand over gas and matched evidence to that inventory. Keep the direct freshwater calculation in calc_fgd_freshwater_analytes. | cp_gas, cp_fates, calc_service_mass | kg of actual assigned SO2 per reference flow | epa-part75-guide-2009 |
| calc_carbonate_release | limestone_process_co2_to_air | For the assigned final crossing use measured incremental CO2 across compatible wet FGD gas paths where host and other carbon contributions can be separated. Alternatively reconcile reagent-origin carbonate carbon charged plus opening carbon stock to closing carbon stock, carbon exported in actual solids or liquids and the verified gas fate. Include unreacted carbonate and other retained carbon in the applicable stock or export once. Convert the supported reagent-origin carbon mass actually emitted as CO2 using M(CO2)/M(C). Check unexplained carbon against uncertainty. Neither limestone purchase nor SO2 removal alone establishes this emitted increment. If stack measurements already represent this sorbent release in the host inventory, reconcile the host flow or retain the increment as breakdown evidence. A host gas transfer remains a technosphere exchange until the actual final release. Divide the assigned incremental mass by Q. | cp_carbonate_release, cp_gas, cp_fates, calc_service_mass | kg of assigned reagent-origin CO2 per reference flow | epa-carbonate-td-2009, epa-steam-electric-study-2009 |
| calc_fgd_wet_air | fgd_filterable_pm_to_air, fgd_entrained_liquid_water_to_air | Use matched measured emitted mass by fraction or multiply measured concentration by corresponding actual gas volume on compatible conditions and convert to kg. For droplet water use independently measured or supported water fraction times the quantified entrained liquid mass. Distinguish water phase, solids and identified solutes by documented measurement coverage. Reconcile any host source and bypass and retain overlapping fractions as diagnostic evidence unless a disjoint partition is supported. Divide each actual assigned atmospheric mass by Q. | cp_fgd_wet_air, cp_gas, calc_service_mass | kg of verified separate wet air exchange per reference flow | epa-fgd-mist-1985, epa-wet-stack-otm37 |
| calc_fgd_freshwater_analytes | chloride_to_freshwater, sulfate_to_freshwater, selenium_to_freshwater, arsenic_to_freshwater | For each documented actual attributable freshwater discharge, multiply compatible interval concentration by discharge volume. For mg/L times m3 convert to kg with 10^-3. For micrograms/L times m3 use 10^-6. Sum matching nonoverlapping intervals. Verify the analytical mass basis and separately identified fraction. Resolve any measured source share in combined effluent. Keep separately treated transfers and other contributors in their own accounting and preserve non-detects and unmeasured coverage. Divide each assigned substance amount by Q. | cp_fgd_freshwater_analytes, cp_fates, calc_service_mass | kg per substance and actual freshwater compartment per reference flow | epa-steam-electric-study-2009 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_acceptance | accepted_fgd_service | A named purchaser accepts operation and directly covered maintenance of the declared existing unit in a unique period. Evidence must distinguish source emissions, verification of this service and any separate compliance determination. | Executed scope, unit record, signed acceptance, mapped responsibilities and applicable site-specific verification records |
| q_pairing | accepted_fgd_service | Both independent gas datasets must cover all relevant crossings and valid matching intervals at a comparable gas basis with positive separation from measurement uncertainty. Justify treatment of censored measurements and record lost coverage. Reject a result when a material unmatched path or interval defeats the verified mass difference. | Original readings, timestamps, calibration and censoring records, documented basis conversions and uncertainty calculation |
| q_capacity | accepted_fgd_service | Check matched gas-throughput observations and SO₂ load where a verified capacity applies against the actual unit's capacity and verified instrument range on comparable bases. Investigate any incompatible intervals and withhold the result until resolved. Plant electricity capacity cannot substitute for gas-treatment capacity. | Unit design or demonstrated capacity record, comparable gas basis, interval data, range checks and review of deviations |
| q_attribution | all inventory rows | Demonstrate that resource, maintenance, waste and direct emission quantities belong to the same unit-period. Distinguish supplier coverage, documented absence, unknown quantity and separately delivered work. Reconcile unique custody transactions, stock movement and actual receiving compartments. | Work orders, calibrated meter data, stock and route records, receipts, characterization, discharge data and provenance of shared allocations |
| q_use | accepted_fgd_service | Comparisons require matching source class, gas composition and load, reagent route, period and coverage, verification quality and boundaries for maintenance, utility and residual fates. Keep native service and exchange identity gaps explicit until direct evidence is available. | Declared qualifiers, paired gas ledger, burden and fate reconciliation, and native flow, property and unit-group records where verified |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_gate | accepted_fgd_service | Check that the evidence identifies and accepts the one existing treatment unit, combustion source, contractual duties and complete service period. Check permit applicability and reported verification only from actual site documents. Reject installation-only, monitoring-only and separately classified activities as instances of this category. | `unsd-cpc-3-2025`, `ntpc-kudgi-wfgd-om`, `ntpc-kudgi-environment-2025` |
| v_mass_balance | accepted_fgd_service | Recalculate time-aligned inlet and outlet masses with independent gas measurements and matched basis. Reconcile signs, split flows, instrument ranges, documented treatment capacity and the positive net result within uncertainty. Inlet or outlet concentration alone, an ambient monitor, nominal removal efficiency, and customer electricity output cannot establish Q. | `epa-part75-guide-2009`, `ntpc-kudgi-environment-2025` |
| v_increment_and_direct_discharge | Carbonate CO2, wet air fractions and direct water analytes | Require an actual identified final crossing assigned once, matched source-specific quantity and appropriate assay or test. Reconcile host-inlet and host-stack coverage, reagent-origin carbon retention, measured particulate and liquid fractions, and distinct transfer or actual freshwater fate. Keep unresolved quantities, fractions or source assignments explicit while preserving the positive SO2 reduction gate. | epa-carbonate-td-2009, epa-steam-electric-study-2009, epa-wet-stack-otm37 |
| v_stream_fates | all inventory rows | Verify matching periods and stock, resource and fate records. Ensure each lot has a unique actual disposition, and the sulfur recorded at an industrial transfer and discharged SO₂ remain separately attributable. Withhold material unsupported flows and disclose their effect on coverage. Keep observed oxidation and measured speciation distinct. | `epa-steam-electric-study-2009`, `epa-part75-guide-2009` |
| v_scope_use | accepted_fgd_service | Make a native service exchange only after direct verification of the flow and its compatibility with Mass and its reference unit group. Restrict the dataset to the documented service, period and gate. A permit decision or avoided-emissions claim requires its own applicable verification outside this dataset. | `unsd-cpc-3-2025`, `ntpc-kudgi-environment-2025` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | Link period-specific purchased wet FGD to its identified source and physical interfaces with explicit ownership of the final gas crossing and downstream fate data. |
| allowed_use | One accepted period for one existing wet FGD unit with independently verified matched gas-phase SO₂ mass and a reconciled inventory of actual service quantities. |
| excluded_use | Generic plant efficiency, total sulfur capture, ambient air cleanup, permit certification, carbon capture, electricity generation, substituted gypsum or avoided atmospheric releases and avoided CO₂. |
| required_metadata | Contract, acceptance, owner and service provider; unit, source and relevant capacity; matched path map, window and gas basis; reagent and observed route; material custody, direct release compartments and associated boundaries. |
| required_quality_disclosure | Time coverage, invalid records, meters and correction method, uncertainty, capacity reconciliation, attribution and stock, wastewater treatment and solid fate, unknown site or native identity fields, and external stages. |
| update_trigger | Change of source, equipment boundary, reagent or documented oxidation, service window or contract, applicable verification, gas measurement basis, allocation, or residual routing. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 516–517](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=517) | End-of-pipe non-CO₂ emission treatment and the separate scopes for outdoor air remediation and carbon capture. |
| ntpc-kudgi-wfgd-om | official_guidance | [NTPC Kudgi wet FGD operation and maintenance tender NTPC/USSC-CPG1/9900288098, §2](https://ntpctender.ntpc.co.in/Uploads/job_43379.pdf#page=1) | Direct documented procurement of wet FGD operation, maintenance and associated housekeeping. |
| ntpc-kudgi-environment-2025 | official_guidance | [NTPC Kudgi environmental monitoring report, compliance status as of 30 September 2025, items vi and xi](https://ntpc.co.in/sites/default/files/hyc_docs/NTPC%20Kudgi%20HYC%20Apr25-Sep25.pdf#page=2) | Separate buyer record of actual FGD commissioning status and stack SO₂ monitoring. Matched unit-period inlet and outlet measurements and purchaser service acceptance require foreground evidence. |
| epa-part75-guide-2009 | method_factor | [U.S. EPA Plain English Guide to the Part 75 Rule, 2009, §§3.4–3.7 and Tables 6–7](https://19january2021snapshot.epa.gov/sites/static/files/2015-05/documents/plain_english_guide_to_the_part_75_rule.pdf#page=32) | Compatibility of SO₂ mass concentration, flue-gas volume and moisture basis for emissions accounting, independent of the study site's legal criteria. |
| epa-carbonate-td-2009 | official_guidance | [US EPA, Stationary Fuel Combustion Sources TSD, §3.2.5, p.15](https://19january2021snapshot.epa.gov/sites/static/files/2015-02/documents/tsd_stationary_combustion_2-02-09.pdf#page=20) | Sorbent CO2 generated by carbonate reaction may already be in total stack measurements. Establish the actual origin and emitted share for this service. |
| epa-fgd-mist-1985 | official_guidance | [US EPA, Lime/Limestone FGD Inspection and Performance Evaluation Manual, §2.4.2.3](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=94002DGD.txt) | Distinguishes liquid droplets and slurry solids entrained in scrubbed gas and the mist-elimination pathway. |
| epa-wet-stack-otm37 | official_guidance | [US EPA, Other Test Method 37, §1 and §2](https://www.epa.gov/sites/default/files/2018-05/documents/otm37_v1.0.pdf) | Illustrates method limits and actual wet-stack conditions for size-specific filterable particulate. Its test fractions are method defined. |
| epa-steam-electric-study-2009 | literature | [US EPA, Steam Electric Power Generating Category Final Detailed Study Report, Ch. 4, §4.2.1, Tables 4-5 and 4-9–4-10](https://www.epa.gov/sites/default/files/2015-06/documents/steam-electric_detailed_study_report_2009.pdf) | Documents the limestone reaction and distinct scrubber-purge and effluent pathways. The reported sulfate and metal examples identify potential measurands for site screening. |
