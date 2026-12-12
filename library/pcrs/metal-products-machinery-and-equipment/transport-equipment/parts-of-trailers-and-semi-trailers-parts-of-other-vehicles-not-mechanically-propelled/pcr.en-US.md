---
pcr_id: pcr.metal-products-machinery-and-equipment.transport-equipment.parts-of-trailers-and-semi-trailers-parts-of-other-vehicles-not-mechanically-propelled
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Bare welded-steel chassis-crossmember manufacture for semi-trailers

## 1. Scope and Applicability

Manufacture one independently supplied new passive semi-trailer chassis crossmember from identified non-alloy sheet by nitrogen-assisted cutting, press-brake forming and solid-wire MAG joining of its channel and permanently welded end-attachment plates. The drawing-specific item supports and connects the trailer chassis; it has no gear, screw, jack, actuator or independent lifting function. Match its identifiable dedicated trailer-part status to HS8716.90. The category covers all brands meeting the same physical output and declared route, not a single model or supplier.

Exclude paired landing gear, lifting legs, jack crossover shafts/parts, complete chassis or trailers, truck-body parts, general unmodified steel sections, axles/suspension/brakes, aluminium/tubular/rolled-beam or coated routes, customer installation, repair and load-carrying services. No HS8425/8431 lifting-machine item is admitted merely because it mounts on a trailer.

Require dedicated semi-trailer chassis part/drawing, HS8716.90 determination, passive non-lifting function, own-account production and bare physical product acceptance. Distinguish the chassis crossmember from a mechanically driven landing-gear crossover shaft or bracket of lifting machinery.

The cited manufacturer examples establish product architecture, not a universal recipe, a required brand/model or actual factory quantities. The selected route and material require current producer records. This is a candidate method awaiting scientific review; a classification decision neither completes a dataset nor approves safety or performance. Sources: `unsd-cpc3-white-2026`; `swva-crossmembers`; `cbp-chassis-parts`; `gmi-fabrication`。

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.metal-products-machinery-and-equipment.transport-equipment.parts-of-trailers-and-semi-trailers-parts-of-other-vehicles-not-mechanically-propelled |
| classification_refs | CPC 3.0:49232; narrower; accepted scoped classification; docs/adr/pcr91-nine-classification-review-20261209.md |
| covered_products | Accepted complete bare welded non-alloy steel semi-trailer chassis crossmember |
| excluded_products | Exclude paired landing gear, lifting legs, jack crossover shafts/parts, complete chassis or trailers, truck-body parts, general unmodified steel sections, axles/suspension/brakes, aluminium/tubular/rolled-beam or coated routes, customer installation, repair and load-carrying services. No HS8425/8431 lifting-machine item is admitted merely because it mounts on a trailer. |
| representative_product | Accepted complete bare welded non-alloy steel semi-trailer chassis crossmember |
| production_route | Nitrogen-assisted sheet cutting and edge preparation; Press-brake forming; Solid-wire MAG joining; Complete bare-part acceptance, weighing and protection |
| market_state | New independently accepted complete declared product at this manufacturing gate; removable packaging is separate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Manufacture the declared complete accepted product |
| How much | 1 kg accepted net product; per-unit inventory divided by actual M |
| How well | Require dedicated semi-trailer chassis part/drawing, HS8716.90 determination, passive non-lifting function, own-account production and bare physical product acceptance. Distinguish the chassis crossmember from a mechanically driven landing-gear crossover shaft or bracket of lifting machinery. Reconcile sheet and retained weld metal to complete crossmember mass, separately measured offcuts/cutting and weld residues and rejects. Verify both chassis end attachments, the formed section and welded end plates against the same released drawing; impose no universal span, steel strength, load or fatigue-life default. |
| How long or cycle | One manufacturing/acceptance cycle at the declared gate; no service-life or equal-performance assumption. |
| reference_flow_link | finished_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted complete bare welded non-alloy steel semi-trailer chassis crossmember |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | part/model and released drawing/BOM revision; actual material/constituent state and supplier gate; complete accepted configuration/serial/lot; mandatory classification and ownership evidence; actual site/period and accepted count; same-configuration calibrated net M, raw readings/tare/uncertainty; actual consumed supplies and separately measured waste/emissions; meter and stock records; actual causal allocation and exclusions; semi-trailer chassis identity; dedicated crossmember drawing and HS8716.90 determination; passive non-lifting function; actual channel/end-plate configuration and both attachment interfaces; non-alloy sheet and wire/gas certificates; bare completion separate from host, jack and coating |

The exact reference-product UUID is unresolved. Keep this physical definition and measured mass basis; do not force a broad category, an old product UUID or an unmatched candidate. All required qualifiers belong in the later dataset metadata and original records.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass | kg | M = accepted net mass of one complete unit of the same configuration in kg; collect using cp_mass. |
| `electricity_unit` | cutting_electricity; forming_electricity; welding_electricity; release_electricity | Energy | MJ | Collect actual kWh and convert using1 kWh =3.6 MJ before applying normalize_mass; retain raw meter records and supply boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Received uncoated non-alloy steel sheet and separately supplied fabrication consumables, before chassis-crossmember manufacture |
| starting_condition_role | upstream_abstraction |
| product_classification_scope | CPC 3.0:49232; narrower |
| recursive_input_rule | Purchased input parts/rough blanks/modules retain their actual less-complete supply gate. Do not consume a finished same-output product to manufacture itself. Internal transfer is not a second external purchase; bought-module contents are not duplicated as separate raw inputs. |
| upstream_dataset_requirement | Match each actual input material/module, energy supplier, transport and waste receiver by composition, completion, technology, geography and period. Missing upstream links remain disclosed gaps, not zero burdens. |
| disclosure | Declared foreground only; input production/casting or subsystem manufacture is upstream. Extend missing actual operations atomically before quantitative completion; no automatic complete cradle-to-gate or comparative-performance claim. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `classification_boundary` | dataset | Require dedicated semi-trailer chassis part/drawing, HS8716.90 determination, passive non-lifting function, own-account production and bare physical product acceptance. Distinguish the chassis crossmember from a mechanically driven landing-gear crossover shaft or bracket of lifting machinery. | `unsd-cpc3-white-2026`; `swva-crossmembers`; `cbp-chassis-parts`; `gmi-fabrication` |
| `completion_boundary` | reference product | Reconcile sheet and retained weld metal to complete crossmember mass, separately measured offcuts/cutting and weld residues and rejects. Verify both chassis end attachments, the formed section and welded end plates against the same released drawing; impose no universal span, steel strength, load or fatigue-life default. | `unsd-cpc3-white-2026`; `swva-crossmembers`; `cbp-chassis-parts`; `gmi-fabrication` |
| `actual_operations` | all_processes | Include actual setup, extraction/support, attributable rejects/rework, inspection and protection. Do not charge future customer operation or permanent equipment mass to the accepted product. Outsourced processing/services need explicit unit and scope without double counting. | `foreground-records` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `cutting` | Nitrogen-assisted sheet cutting and edge preparation | required | Actual identified sheet and recorded nesting/order, with dry edge preparation only where performed. | foreground | one accepted complete finished unit normalized using M |
| `forming` | Press-brake forming | required | Actual declared formed shell/channel and end/interface plates; keep setup and rejects. | foreground | one accepted complete finished unit normalized using M |
| `welding` | Solid-wire MAG joining | required | Actual solid manganese-silicon steel wire and supplied82vol%Ar/18vol%CO2 premix, documented procedure and weld disposition; no universal gas factor. | foreground | one accepted complete finished unit normalized using M |
| `release` | Complete bare-part acceptance, weighing and protection | required | Same drawing/configuration accepted before downstream coating and installation; removable wrap only if used. | foreground | one accepted complete finished unit normalized using M |

### Process: Nitrogen-assisted sheet cutting and edge preparation (`cutting`)

Actual identified sheet and recorded nesting/order, with dry edge preparation only where performed.

#### Inputs

##### Product flows

###### Uncoated hot-rolled non-alloy structural steel sheet (`steel_sheet`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Uncoated hot-rolled non-alloy structural steel sheet
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_cutting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cutting`
- Sources: `foreground-records`

###### Gaseous nitrogen supplied for dry laser assist (`cutting_nitrogen`)

Measure actual consumed gas mass or use a documented actual-state volume conversion; distinguish liquid nitrogen and nitrogen-oxide emissions.

- Selected flow: Nitrogen gas `4f19ca0f-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_cutting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cutting`
- Sources: `foreground-records`

###### Alternating-current electricity (`cutting_electricity`)

Meter actual attributable kWh including declared extraction/support, then multiply by3.6 MJ/kWh. On-site generation and purchased supply must not duplicate each other; no catalogue machine power times assumed hours.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_cutting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cutting`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Segregated non-alloy steel cutting offcuts sent to an external receiver (`steel_offcuts`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Steel scrap, offcuts `57ac39af-dc0e-4c66-b357-56a68b7d892b`
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_cutting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cutting`
- Sources: `foreground-records`

###### Collected steel laser-cutting dross and oxide residue (`cutting_residue`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Collected steel laser-cutting dross and oxide residue
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_cutting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cutting`
- Sources: `foreground-records`

##### Elementary flows

###### Nitrogen released to the actual receiving air subcompartment (`cutting_nitrogen_air`)

Actual nitrogen discharge/retention balance and receiving compartment; do not infer emitted mass from an unmeasured gas purchase.

- Selected flow: Nitrogen released to the actual receiving air subcompartment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_cutting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cutting`
- Sources: `foreground-records`

### Process: Press-brake forming (`forming`)

Actual declared formed shell/channel and end/interface plates; keep setup and rejects.

#### Inputs

##### Product flows

###### Mineral hydraulic oil retained or replenished in the forming press (`hydraulic_oil`)

Only attributable actual net maintenance/replenishment; do not charge a full recirculating oil tank each order.

- Selected flow: Mineral hydraulic oil retained or replenished in the forming press
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_forming.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_forming`
- Sources: `foreground-records`

###### Alternating-current electricity (`forming_electricity`)

Meter actual attributable kWh including declared extraction/support, then multiply by3.6 MJ/kWh. On-site generation and purchased supply must not duplicate each other; no catalogue machine power times assumed hours.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_forming.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_forming`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Collected spent mineral hydraulic oil for external treatment (`spent_oil`)

Conditional actual removal, weighed independently from the retained oil stock and spill sorbent.

- Selected flow: Collected spent mineral hydraulic oil for external treatment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_forming.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_forming`
- Sources: `foreground-records`

##### Elementary flows

### Process: Solid-wire MAG joining (`welding`)

Actual solid manganese-silicon steel wire and supplied82vol%Ar/18vol%CO2 premix, documented procedure and weld disposition; no universal gas factor.

#### Inputs

##### Product flows

###### Solid manganese-silicon steel MAG welding wire (`weld_wire`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Solid manganese-silicon steel MAG welding wire
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_welding.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_welding`
- Sources: `foreground-records`

###### Supplied82vol%argon18vol%carbon-dioxide MAG shielding-gas mixture (`shielding_mix`)

One supplied formulation, not separate invented purchases of its constituents. Retain actual composition, net consumption and carbon provenance.

- Selected flow: Supplied82vol%argon18vol%carbon-dioxide MAG shielding-gas mixture
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_welding.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_welding`
- Sources: `foreground-records`

###### Alternating-current electricity (`welding_electricity`)

Meter actual attributable kWh including declared extraction/support, then multiply by3.6 MJ/kWh. On-site generation and purchased supply must not duplicate each other; no catalogue machine power times assumed hours.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_welding.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_welding`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Collected steel MAG-welding fume residue for external treatment (`collected_fume`)

Actual net measured exchange; record lot, state and transfer gate.

- Selected flow: Collected steel MAG-welding fume residue for external treatment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_welding.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_welding`
- Sources: `foreground-records`

##### Elementary flows

###### Elemental manganese released to the actual receiving air subcompartment (`manganese_air`)

Only actual final environmental release supported by species/subcompartment evidence, separate from generated or captured fume and workplace exposure. Do not invent an emission factor.

- Selected flow: Elemental manganese released to the actual receiving air subcompartment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_welding.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_welding`
- Sources: `foreground-records`

###### Argon released to the actual receiving air subcompartment (`argon_air`)

Actual supplied-mixture composition, retained gas and final release balance; volume percentage is not mass percentage.

- Selected flow: Argon released to the actual receiving air subcompartment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_welding.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_welding`
- Sources: `foreground-records`

###### Biogenic carbon dioxide released to the actual receiving air subcompartment (`biogenic_co2_air`)

Only documented biogenic carbon origin and actual release; separate it from the fossil-origin row and do not duplicate supplier-origin fractions.

- Selected flow: Biogenic carbon dioxide released to the actual receiving air subcompartment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_welding.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_welding`
- Sources: `foreground-records`

###### Fossil carbon dioxide released to the actual receiving air subcompartment (`fossil_co2_air`)

Conditional on documented fossil carbon origin and actual mixture/wire carbon release balance; supplied mixture mass is not CO2 mass. Other origins require separately identified actual flows.

- Selected flow: Fossil carbon dioxide released to the actual receiving air subcompartment
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_welding.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_welding`
- Sources: `foreground-records`

### Process: Complete bare-part acceptance, weighing and protection (`release`)

Same drawing/configuration accepted before downstream coating and installation; removable wrap only if used.

#### Inputs

##### Product flows

###### Alternating-current electricity (`release_electricity`)

Meter actual attributable kWh including declared extraction/support, then multiply by3.6 MJ/kWh. On-site generation and purchased supply must not duplicate each other; no catalogue machine power times assumed hours.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_release.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_release`
- Sources: `foreground-records`

###### Uncombined non-adhesive low-density-polyethylene shipping film (`ldpe_wrap`)

Only actual removable film, weighed separately and excluded from product M. Other packaging requires its own atomic row.

- Selected flow: Low-density polyethylene foil (PE-LD) `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- Flow property / unit: Mass / kg
- Amount rule: Apply normalize_mass to q_item; reference_mass; cp_release.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_release`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted complete bare welded non-alloy steel semi-trailer chassis crossmember (`finished_product`)

Reconcile sheet and retained weld metal to complete crossmember mass, separately measured offcuts/cutting and weld residues and rejects. Verify both chassis end attachments, the formed section and welded end plates against the same released drawing; impose no universal span, steel strength, load or fatigue-life default.

- Selected flow: Accepted complete bare welded non-alloy steel semi-trailer chassis crossmember
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow; collected per one accepted finished unit
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_mass`
- Sources: `foreground-records`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_campaign` | shared resources | First subdivide by actual order/configuration and submeter. Allocate unavoidable shared station/test/extraction burdens by evidenced causal time/load or another measured driver, with complete same-period denominator and sensitivity. Reject/rework burdens remain divided by actual accepted same-configuration output; never increase accepted count with rejects. | `foreground-records` |
| `scrap_disposition` | waste outputs | Keep unused stock return, internal reuse, external waste and a separately justified co-product distinct. Record actual recipient and treatment; no automatic avoided-material recycling credit, zero waste or co-product status merely from sale value. | `foreground-records` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_mass` | release | reference product | weighing_record | model; configuration; serial/lot; accepted net mass M; measured tare; calibrated scale readings; uncertainty; complete BOM and release identity | Weigh the accepted complete unit on a calibrated scale, excluding transport packaging; reconcile the same configuration and acceptance record. | kg | each accepted configuration/lot | actual stated period | declared product release gate | accepted net mass per unit | Original readings, calibration/tare/uncertainty and independent complete-configuration closure |
| `cp_cutting` | cutting | individual exchanges | production_record | row_id; order/configuration/lot; accepted units; original quantity/unit; issues/returns/opening/closing stock; meter allocation; actual waste recipient/species; rejects/rework; classification evidence | Collect each actual row separately with calibrated weighing or raw electricity meters. Net issues by returns and actual stock movement; keep retained product constituents, waste transfers and final emissions distinct. Convert electricity kWh to MJ before aggregation. Missing records, true zero and documented non-applicability are distinct. | kg for mass; MJ for electricity | each order/lot and actual observation | complete stated period and stock dates | Nitrogen-assisted sheet cutting and edge preparation | attributable exchange amount / accepted units | Raw quantity and stock records, actual same-configuration counts, supplier/receiver records and calibration |
| `cp_forming` | forming | individual exchanges | production_record | row_id; order/configuration/lot; accepted units; original quantity/unit; issues/returns/opening/closing stock; meter allocation; actual waste recipient/species; rejects/rework; classification evidence | Collect each actual row separately with calibrated weighing or raw electricity meters. Net issues by returns and actual stock movement; keep retained product constituents, waste transfers and final emissions distinct. Convert electricity kWh to MJ before aggregation. Missing records, true zero and documented non-applicability are distinct. | kg for mass; MJ for electricity | each order/lot and actual observation | complete stated period and stock dates | Press-brake forming | attributable exchange amount / accepted units | Raw quantity and stock records, actual same-configuration counts, supplier/receiver records and calibration |
| `cp_welding` | welding | individual exchanges | production_record | row_id; order/configuration/lot; accepted units; original quantity/unit; issues/returns/opening/closing stock; meter allocation; actual waste recipient/species; rejects/rework; classification evidence | Collect each actual row separately with calibrated weighing or raw electricity meters. Net issues by returns and actual stock movement; keep retained product constituents, waste transfers and final emissions distinct. Convert electricity kWh to MJ before aggregation. Missing records, true zero and documented non-applicability are distinct. | kg for mass; MJ for electricity | each order/lot and actual observation | complete stated period and stock dates | Solid-wire MAG joining | attributable exchange amount / accepted units | Raw quantity and stock records, actual same-configuration counts, supplier/receiver records and calibration |
| `cp_release` | release | individual exchanges | production_record | row_id; order/configuration/lot; accepted units; original quantity/unit; issues/returns/opening/closing stock; meter allocation; actual waste recipient/species; rejects/rework; classification evidence | Collect each actual row separately with calibrated weighing or raw electricity meters. Net issues by returns and actual stock movement; keep retained product constituents, waste transfers and final emissions distinct. Convert electricity kWh to MJ before aggregation. Missing records, true zero and documented non-applicability are distinct. | kg for mass; MJ for electricity | each order/lot and actual observation | complete stated period and stock dates | Complete bare-part acceptance, weighing and protection | attributable exchange amount / accepted units | Raw quantity and stock records, actual same-configuration counts, supplier/receiver records and calibration |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_mass` | all inventory rows | q_ref = q_item / M; q_item = exchange amount per one accepted finished unit; q_ref = exchange amount per 1 kg reference flow. | q_item; M; cp_mass | q_ref |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `product_completion` | reference product | Reconcile sheet and retained weld metal to complete crossmember mass, separately measured offcuts/cutting and weld residues and rejects. Verify both chassis end attachments, the formed section and welded end plates against the same released drawing; impose no universal span, steel strength, load or fatigue-life default. | Same-configuration BOM/drawing, independent original whole-product scale record and actual acceptance |
| `classification_evidence` | dataset | Require dedicated semi-trailer chassis part/drawing, HS8716.90 determination, passive non-lifting function, own-account production and bare physical product acceptance. Distinguish the chassis crossmember from a mechanically driven landing-gear crossover shaft or bracket of lifting machinery. | Non-operational supplier/product classification, ownership and production-account records |
| `quantity_evidence` | all inventory rows | No actual producer quantities, M or defensible empirical ranges were supplied. Require original acquisition, uncertainties and actual conditional observations; never invent a weight, recipe or factor to fill a warning. The exact reference-product UUID and inventory identities without an explicitly selected UUID remain unverified; the UUID-bearing selected flows retain their declared physical and supply-state scope. | Actual acquisition and separate identity review before quantitative completion/publication |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_classification` | dataset | Require dedicated semi-trailer chassis part/drawing, HS8716.90 determination, passive non-lifting function, own-account production and bare physical product acceptance. Distinguish the chassis crossmember from a mechanically driven landing-gear crossover shaft or bracket of lifting machinery. | `unsd-cpc3-white-2026`; `swva-crossmembers`; `cbp-chassis-parts`; `gmi-fabrication` |
| `validate_mass` | all inventory rows | Require independently measured positive same-configuration M and cp_mass. Every non-reference row applies normalize_mass using its actual protocol; the finished_product row is exactly1kg. Original counts, actual meter conversions and units must reconcile in both languages. |  |
| `validate_boundary` | dataset | Exclude paired landing gear, lifting legs, jack crossover shafts/parts, complete chassis or trailers, truck-body parts, general unmodified steel sections, axles/suspension/brakes, aluminium/tubular/rolled-beam or coated routes, customer installation, repair and load-carrying services. No HS8425/8431 lifting-machine item is admitted merely because it mounts on a trailer. Reconcile sheet and retained weld metal to complete crossmember mass, separately measured offcuts/cutting and weld residues and rejects. Verify both chassis end attachments, the formed section and welded end plates against the same released drawing; impose no universal span, steel strength, load or fatigue-life default. | `unsd-cpc3-white-2026`; `swva-crossmembers`; `cbp-chassis-parts`; `gmi-fabrication` |
| `validate_atomic` | inventory | Every row names one physical or chemical exchange. Add any missing actual material, packaging, utility, waste or species separately; no pooled placeholder, unverified UUID, assumed emission or hidden upstream burden may be called verified or complete. | `foreground-records` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground manufacturing dataset |
| downstream_use | Declared compatible product input after quantitative completion and separate study/scientific review |
| allowed_use | Accepted complete bare welded non-alloy steel semi-trailer chassis crossmember |
| excluded_use | Exclude paired landing gear, lifting legs, jack crossover shafts/parts, complete chassis or trailers, truck-body parts, general unmodified steel sections, axles/suspension/brakes, aluminium/tubular/rolled-beam or coated routes, customer installation, repair and load-carrying services. No HS8425/8431 lifting-machine item is admitted merely because it mounts on a trailer. |
| required_metadata | part/model and released drawing/BOM revision; actual material/constituent state and supplier gate; complete accepted configuration/serial/lot; mandatory classification and ownership evidence; actual site/period and accepted count; same-configuration calibrated net M, raw readings/tare/uncertainty; actual consumed supplies and separately measured waste/emissions; meter and stock records; actual causal allocation and exclusions; semi-trailer chassis identity; dedicated crossmember drawing and HS8716.90 determination; passive non-lifting function; actual channel/end-plate configuration and both attachment interfaces; non-alloy sheet and wire/gas certificates; bare completion separate from host, jack and coating |
| required_quality_disclosure | Scoped candidate method; actual M/count/stock/uncertainty and allocation; classified product/ownership evidence; unresolved identities and range evidence; actual upstream/transport/receiver links and scientific review status. No classification acceptance establishes product safety or a completed footprint. |
| update_trigger | Changed physical output, completion, material, route, classification/ownership, configuration, supplier or receiver requires renewed applicability and data review. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-white-2026 | official_guidance | UNSD CPC Version3.0, October2026 white-cover pre-edited publication, code49232; https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf | Classification and linked HS branch only; not all-leaf coverage or methodology approval. |
| swva-crossmembers | handbook | SWVA Truck Trailer Market, undated publisher page, crossmember and customization paragraphs; https://www.swvainc.com/Home/TruckTrailer | Dedicated trailer structural crossmember product family and drawing-specific end clips/hole patterns. Its rolled I-beam example does not establish this separately declared bent-sheet route, grade, section or coating. |
| cbp-chassis-parts | official_guidance | U.S. CBP N119544,27August2010, chassis/component-parts discussion; https://rulings.cbp.gov/api/ruling/N119544 | Historical corroboration of HS8716.90 chassis components including crossmembers; not a current ruling for this product or a duty-rate source. Lifting-equipment counterevidence N117597 remains excluded. |
| gmi-fabrication | handbook | Groupe Maillard Industrie, cutting/forming/welding capability sections, undated; https://www.groupgmi.com/en/expertise/metallurgy/machine-welding/ | Generic fabrication process context only; actual crossmember production order must verify this selected material, route and bare completion. |
| foreground-records | dataset | Required future actual producer records; no measured factory dataset supplied. | Raw calibrated measurements, stock/lot records, supplier and receiver identity and actual release evidence; no quantitative default. |
