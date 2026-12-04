---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wearing-apparel-manufacturing-services-except-fur-apparel
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract manufacture of woven cotton button-front shirts

## 1. Scope and Applicability

Apply this rule to fee-based cut, make and trim (CMT) at one declared factory for one specified style of new, nonprotective long-sleeve button-front shirt. The factory receives customer-owned finished woven poplin whose main fabric is 100% cotton. The factory cuts the cloth to the approved pattern, sews and trims the shirt, presses it and inspects it against the approved order specification. Verify continuing customer title to the principal fabric and resulting shirts, custody at both gates and the distinct service fee. Record which party supplies each trim or consumable under the contract.

CPC 3.0 subclass 88221 covers wearing apparel manufacturing services except fur apparel within the ownership and fee conditions of Division 88. This rule covers one woven shirt route within that subclass. Fur apparel manufacturing (88222), knitted or crocheted apparel manufacturing (88223), production of knitted or crocheted fabric (88214), and stand-alone textile finishing (88213) have separate scopes. Weaving, dyeing, stand-alone garment decoration such as printing or embroidery, protective apparel, repair, own-account garment production and sale, separately contracted packing, external transport, garment use and end of life lie outside this service boundary. Mechanical garment pressing forms part of the scoped sewing and release operation. A finished shirt physically returned in custody falls under the applicable apparel goods classification, with service delivery classified separately.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wearing-apparel-manufacturing-services-except-fur-apparel |
| classification_refs | CPC 3.0 subclass 88221, narrower woven shirt manufacturing service |
| covered_products | Fee-based cutting, sewing, trimming, pressing and release of a new nonprotective long-sleeve button-front shirt made from customer-owned finished 100% cotton woven poplin |
| excluded_products | Fur and knitted or crocheted apparel, fabric manufacture, wet finishing, stand-alone decoration, repair, own-account apparel goods and separately contracted packing and distribution |
| representative_product | Contract manufacture service for one accepted woven cotton button-front shirt |
| production_route | Verify incoming fabric rolls and approved order, lay and cut the woven fabric, sew and trim bundles, make buttonholes and attach buttons, press, inspect and record the first release |
| market_state | Accepted unpacked shirt at the documented factory release gate under continuing customer title and a separate manufacturing fee |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Cut, sew, trim, press, inspect and release a customer-owned woven cotton long-sleeve button-front shirt under an eligible service order |
| How much | Service for one distinct accepted finished shirt at its first documented factory release |
| How well | Meet the approved style and size measurements and documented tolerances, seam and appearance checks, button and buttonhole function, and actual order inspection and disposition requirements |
| How long or cycle | Matched order, style, factory, line and reporting cohort from custody receipt to documented first accepted release, with linked stock, rework and reject dispositions |
| reference_flow_link | `woven_shirt_cmt_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract manufacture service for a woven cotton button-front shirt |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | contract title and fee basis; factory and line; order and cohort cutoff; style and size assortment with approved specification and inspection criteria; main fabric composition and weave with finish and width by roll lot; actual trim bill of materials and ownership; heat and metering route; distinct accepted release count; return and waste destinations; upstream linkage and allocation |

One item of service corresponds to the documented manufacture and first accepted factory release of one shirt. The crossing of the physical shirt into the custody of the customer or its nominated receiver has its own quantity and handoff record. Use the same order and lot trace to reconcile both.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_shirt_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count unique accepted first factory releases by piece or controlled nonoverlapping lot, style, size and release quantity. Identify reversals, holds, re-inspections and accepted rework. Exclude duplicate releases, unaccepted rejects, retained or destructive samples and unfinished work from the count. An inspection sample size measures the inspection. Use the eligible quantity authorized by the inspection disposition and released at the gate for the service count. |
| `matched_denominator` | all inventory rows | Number of items | Item(s) | Divide each attributable cohort exchange by the same positive accepted release count. Keep actual mass and count separate and use calibrated net weights or supported conversions for the same material lot and measured state. |
| `fabric_mass_basis` | main fabric custody and cutting | Mass | kg | Use net roll, fabric panel and residual mass with tare and measurement state recorded. Convert measured fabric length to mass only with usable or full width as appropriate to the material measured and representative measured areal mass from that actual lot. Account separately for excluded selvage if usable width is used and include uncertainty. Marker efficiency is a layout check. Measured cutting outcomes and stock movements establish mass. |
| `utility_unit_basis` | electricity and purchased steam | Energy; mass | kWh; kg | Use electricity meter readings in kWh and multiply by 3.6 to obtain MJ where needed. Quantify steam from its actual meter and state. Convert to delivered heat only with measured or supported supply and return enthalpy on the declared boundary, including any documented condensate return and its basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identifiable customer-owned finished rolls of woven cotton poplin and documented order specifications received at the factory custody gate, with trims issued by lot and supplying party |
| starting_condition_role | Custody receipt and stock control of fabric ready to cut are the foreground start |
| product_classification_scope | Contract manufacturing on customer-owned physical inputs, with a separate fee and customer ownership of the resulting shirts |
| recursive_input_rule | Keep spreading, cutting, bundle transfers, pressing, rework and staged stock internal. Keep custody flows distinct from the service and prevent recursive links to the service output. |
| upstream_dataset_requirement | Link actual operator-provided inputs, utilities and attributable treatment. Preserve the custody inventory so customer-supplied fabric and trims, including measured consumption through rejected work and cutting loss, can be linked exactly once in the integrated garment model. |
| disclosure | Record eligibility, declared gates, meter and cohort coverage, any actual subcontract or separately modelled stage, net material usage, custody and waste destinations, and the node holding each upstream material burden. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_fee_title` | contract eligibility | Verify a distinct manufacturing fee and customer title to the main fabric and shirts through the first factory release. Reconcile customer-provided fabric with custody records and identify the supplier and owner of each trim. Compare the actual contract with the defined one-factory woven shirt route. | `unsd-cpc-3-2025`, `ec-garment-traceability-2017`, `sdf-cut-and-sew` |
| `boundary_factory_operations` | factory foreground and gates | Include receipt inspection, fabric staging, marker making, spreading, cutting and bundling, sewing, specified fusing and trim attachment, thread trimming, pressing, inspection and recorded release. Include attributable setup, operating loads, downtime, cleaning, rework and reject handling. Record any activity performed elsewhere and resolve site representativeness before applying this single-factory method. | `nistir-apparel-glossary-1995`, `sdf-cut-and-sew` |
| `boundary_custody_links` | retained materials and transfers | Track returned shirts and usable returns by custody. Link customer material production once at the declared node with measured consumed and lost amounts; preserve gross movements and stock for reconciliation. Treat rejected transfers according to documented status and route. Where the operator accounts for treatment, link attributable treatment once. | `unsd-cpc-3-2025`, `ec-garment-traceability-2017` |
| `boundary_route_exclusions` | related scopes | Distinguish woven shirt manufacture from knitwear, fur, fabric production, wet treatment and separate decoration. Keep own-account goods and downstream garment activity separately modelled. | `unsd-cpc-3-2025`, `unsd-cpc-apparel-goods-2025`, `sdf-cut-and-sew` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `woven_shirt_manufacture` | Woven shirt receipt, cutting, assembly, pressing and release | `required` | Eligible customer-owned finished fabric and approved shirt order at the declared factory | Foreground service, with stage-level measurements reconciled to the factory process | 1 Item(s) of woven shirt manufacture service |

The inventory below describes the starting material, the service, custody transfers and specific examples of trims, utilities and residues. Use each conditional exchange only when its actual material identity, quantity and fate are supported. If the bill of materials, meter boundary or waste ledger shows an additional or different material, utility or waste, add one explicit exchange per actual flow. Examples include a separate care label, an operator-owned carton used inside the boundary, make-up water entering an onsite steam generator and discarded thread. Document the actual electricity supply and use one nonoverlapping supply exchange per verified source, preserving the meter or estimating record by cutting, sewing, pressing and attributable support. Treat directly released elementary flows separately from wastes sent to treatment. Confirm evidence of absence for any documented zero and keep missing paths or quantities visible. Section 8 provides independent site evidence ledgers.

### Process: Woven shirt receipt, cutting, assembly, pressing and release (`woven_shirt_manufacture`)

#### Inputs

##### Product flows

###### Finished 100% cotton woven poplin (`cotton_poplin_input`)

Track customer-owned rolls by net received mass, lot and approved width and finishing specification. Reconcile actual issue and stock change, including the fabric attributable to replacement pieces, failed work and cutting losses.

- Selected flow: Finished 100% cotton woven poplin
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-garment-traceability-2017`, `nistir-apparel-glossary-1995`, `sdf-cut-and-sew`

###### Polyester sewing thread (`polyester_sewing_thread`)

Where this thread is specified, reconcile net spool issues and returns for the measured order, excluding spool tare and including thread used on rework and discarded work.

- Selected flow: Polyester sewing thread
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nistir-apparel-glossary-1995`, `sdf-cut-and-sew`

###### Polyester resin garment button (`polyester_resin_button`)

Use this row for the actual specified button material only. Reconcile issued, attached, included spare, damaged and returned buttons by type and lot. Track replaced buttons in rework.

- Selected flow: Polyester resin garment button
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nistir-apparel-glossary-1995`, `sdf-cut-and-sew`

###### Polyester woven fusible interlining (`fusible_polyester_interlining`)

If the approved collar or cuff uses this interlining, record net consumption by lot inclusive of cut losses and rejected parts, with separate fabric and interlining stocks.

- Selected flow: Polyester woven fusible interlining
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nistir-apparel-glossary-1995`, `sdf-cut-and-sew`

###### Woven polyester brand label (`woven_polyester_label`)

If specified, count actual woven polyester brand labels issued, sewn in, replaced, discarded and returned. Account for other labels as separately identified exchanges.

- Selected flow: Woven polyester brand label
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-garment-traceability-2017`, `sdf-cut-and-sew`

###### Low-voltage electricity (`low_voltage_electricity`)

When this is the evidenced supply, combine its nonoverlapping meter quantities for the actual cutting, sewing, trim-attachment, pressing and attributable support loads. Distinguish on-site steam generator electricity from separately purchased steam.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sdf-cut-and-sew`

###### Purchased process steam for garment pressing (`purchased_pressing_steam`)

Include only where purchased steam crossed the factory boundary for the declared pressing operations. Trace the amount and state and document the actual condensate destination or return.

- Selected flow: Purchased process steam for garment pressing
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nistir-apparel-glossary-1995`, `sdf-cut-and-sew`

###### Pipeline natural gas (`site_pressing_boiler_gas`)

Use only when an actual on-site pipeline gas boiler generates steam for the covered ironing operation. Reconcile attributable metered supply as actual fired gas plus documented attributable unburned losses once. Exclude unused or unrelated fuel and retain supplier origin, heating value and unit conditions. Link supply-only data when modeling foreground combustion or loss.

- Selected flow: Pipeline natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Actual attributable MJ in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Fresh supplied water for on-site pressing steam (`site_pressing_steam_makeup`)

Include metered fresh water entering an actual in-scope steam generator. Verify source and grade. Account for condensate or other internal return in the balance, with fresh external makeup counted once.

- Selected flow: Fresh supplied water for on-site pressing steam
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable m3 in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `us-doe-steam-sourcebook`

###### JUKI New Defrix Oil No. 1 sewing-machine lubricant (`defrix_no1_sewing_oil`)

Include only the documented actual as-supplied grade issued to compatible covered sewing equipment. Reconcile unused return and stock. Keep any other documented formulation individually identified. Stored or recirculating machine charge adds no new supply.

- Selected flow: JUKI New Defrix Oil No. 1 sewing-machine lubricant
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable kg in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `juki-ddl8700`

###### DB × 1 industrial sewing needle (`dbx1_sewing_needle`)

Include actual individually issued, compatible DB × 1 needles consumed in operating or correcting the matched work. Verify actual size, material and article identity. Usable held stock and returns do not enter net use.

- Selected flow: DB × 1 industrial sewing needle
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable item in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `juki-ddl8700`

#### Outputs

##### Product flows

###### Contract manufacture service for a woven cotton button-front shirt (`woven_shirt_cmt_service`)

One authorized, distinct first accepted factory release of an eligible finished shirt completes one item of this service. Reconcile release records by order, controlled lot or piece and size.

- Selected flow: Contract manufacture service for a woven cotton button-front shirt
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-garment-traceability-2017`, `sdf-cut-and-sew`

###### Accepted woven cotton button-front shirt in customer custody (`accepted_shirt_custody`)

Record accepted shirts physically handed back to the customer or nominated receiver. Reconcile the handoff with the first factory release and retain separately measured net shirt mass and any release-to-handoff lag.

- Selected flow: Accepted woven cotton button-front shirt in customer custody
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-garment-traceability-2017`, `sdf-cut-and-sew`

###### Reusable woven cotton poplin returned in customer custody (`unused_poplin_custody`)

Record net return mass by original roll or lot for unused or recovered cloth with a documented usable disposition. Reconcile any internally reused remainder in stock or rework only once.

- Selected flow: Reusable woven cotton poplin returned in customer custody
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-garment-traceability-2017`, `sdf-cut-and-sew`

###### Rejected woven cotton button-front shirt returned for customer evaluation (`rejected_shirt_custody`)

Where an unaccepted shirt is returned for documented evaluation or authorized further work as a retained article, record the distinct physical count and net mass. Link the first disposition without entering this handoff in the eligible release count.

- Selected flow: Rejected woven cotton button-front shirt returned for customer evaluation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ec-garment-traceability-2017`, `sdf-cut-and-sew`

##### Waste flows

###### Discarded cotton poplin cutting offcut (`discarded_poplin_offcut`)

Weigh separately collected poplin offcuts destined for waste management. Confirm collection and actual recycling, recovery or disposal route, and distinguish reusable stock and interlining offcuts.

- Selected flow: Discarded cotton poplin cutting offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nistir-apparel-glossary-1995`, `sdf-cut-and-sew`

###### Discarded assembled woven cotton button-front shirt (`discarded_shirt`)

Track assembled shirts discarded from the order by net mass, and keep a separate piece-disposition record. Include any destroyed fully assembled samples in the evidenced waste route and distinguish unaccepted shirts returned as retained articles.

- Selected flow: Discarded assembled woven cotton button-front shirt
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted shirt releases
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-garment-traceability-2017`, `sdf-cut-and-sew`

###### On-site pressing-steam blowdown sent to treatment (`site_pressing_steam_blowdown`)

Record only separately evidenced blowdown transferred to treatment from included steam generation. Track recovered water within the system balance and identify any actual direct outlet separately by its measured constituents and receiving compartment.

- Selected flow: On-site pressing-steam blowdown sent to treatment
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable m3 in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `us-doe-steam-sourcebook`

###### Separately discarded DB × 1 sewing needle material (`retired_dbx1_sewing_needle`)

Use the measured net mass of separately received discarded needles or their fragments from the verified equipment and matches to the actual receiver. Keep mixed or attached material in its evidenced combined waste transfer rather than duplicating it.

- Selected flow: Separately discarded DB × 1 sewing needle material
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable kg in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `juki-ddl8700`

##### Elementary flows

###### Fossil carbon dioxide to air (`gas_combustion_fossil_co2_air`)

Report the carbon dioxide attributable to independently supported fossil carbon in gas actually fired by the covered equipment. Match the measurement or fuel-carbon basis and oxidation to the actual source. Retain any physically evidenced biogenic share separately.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable kg in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`

###### Biogenic combustion carbon dioxide to air (`gas_combustion_biogenic_co2_air`)

Use only where physical supply evidence identifies biogenic carbon in the actual covered gas. Separate its combustion carbon dioxide from fossil combustion and process emissions. A contractual claim alone supplies no physical fuel share.

- Selected flow: Biogenic combustion carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable kg in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`

###### Combustion methane to air (`gas_combustion_ch4_air`)

Use actual post-control methane in the operating equipment exhaust or an independently applicable fired-activity factor for the same gas and combustion duty. Separate gas-side leaks and vents using their own evidence.

- Selected flow: Combustion methane to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable kg in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Combustion nitrous oxide to air (`gas_combustion_n2o_air`)

Use actual exhaust nitrous oxide or a supported emission factor matching the installed burner and its documented controls and duty. Match gas and emission units and retain uncertainty.

- Selected flow: Combustion nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable kg in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Combustion carbon monoxide to air (`gas_combustion_co_air`)

Use measured post-control carbon monoxide or a supported factor for the actual equipment and firing condition. Keep operating states that differ from the measurement or factor coverage explicit.

- Selected flow: Combustion carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable kg in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Combustion nitrogen oxides as NO₂ to air (`gas_combustion_nox_air`)

Use measured outlet NOx or a factor matched to size, firing, applicable burner controls and reported NO₂-equivalent mass. If the native model uses a compatible NOx aggregate, report the same supported quantity once.

- Selected flow: Combustion nitrogen oxides as NO₂ to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable kg in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Unburned gas methane to air (`gas_unburned_ch4_air`)

Include actual methane released from a gas-side leak or vent inside the declared boundary only where source evidence establishes the release and mass. Use measured methane or measured released gas with its verified methane content and compatible conditions. Recovered, transferred or subsequently fired gas is excluded from this released mass.

- Selected flow: Unburned gas methane to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable kg in the matched cohort divided by the positive first accepted shirt count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_then_shared` | equipment and utilities | Use direct batch measurements first. Reconcile overlapping electricity meters before attributing energy by stage. Allocate shared equipment and support only to eligible use with justified causal records such as metered load times actual duty. Use elapsed time alone only when equipment loads are demonstrably comparable. Account for the full shared reading across served orders, disclose unassigned load and test sensitivity to the chosen driver. | `sdf-cut-and-sew`, `nistir-apparel-glossary-1995` |
| `allocate_order_effort` | setup, rejected work and rework | Assign cutting preparation, startup, tests, recuts, failed lots and authorized rework to the relevant order or documented production pool serving the same declared style. Retain the actual extra material, energy and treatment. Reinspection or rework creates at most one first accepted service item for a shirt. Where no eligible pieces are released, retain the evidence and resolve the failed order's attribution before producing a normalized factor. | `sdf-cut-and-sew`, `nistir-apparel-glossary-1995` |
| `allocate_custody_and_waste` | custody and residuals | A customer-owned shirt or documented usable returned cloth is a custody transfer and provides no co-product credit for this service. Follow the evidenced recovery or treatment route and its contractual responsibility once. If a separately marketable co-product actually arises, document the basis, ownership, mass, destination and allocation in a separately justified multi-output model. Keep the fee as contract evidence; shared burdens follow measured physical drivers. | `unsd-cpc-3-2025`, `ec-garment-traceability-2017` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `shirt_order_and_release` | `woven_shirt_manufacture` | Ownership, quality and first service release | Contract, order, specification and release ledger | Fee and title terms; order, factory, line, style, size and lot or piece IDs; approved sample and technical specification; inspection method, actual test or measurement results and authorized disposition; release and custody dates and quantities | Reconcile approved measurements and tolerances, seam and appearance checks, button and buttonhole function, sampling or individual inspection, hold and reject status, and approved first releases. Use serialized pieces or nonoverlapping lot quantity and disposition events. Follow release, rework and eventual custody transfer using the same identifiers. | Item(s) of service; physical shirt counts by disposition | Each order setup, quality release and physical transfer, including later updates to disposition | From incoming custody to first accepted release, with eventual handoff and documented disposition closure | Declared factory and line and their inspection, release and handoff points | Count first authorized accepted releases once across all overlapping release events. Reconcile physical counts at handoff in a distinct custody ledger. | Signed or authenticated contract and release, approved technical specification, sampling plan when used, inspection data and handoff evidence |
| `fabric_and_trim_stock` | `woven_shirt_manufacture` | Fabric custody, cutting and trim consumption | Batch stock, cutting and bill of materials ledger | Owner, supplier, roll or trim lot, weave and composition, finish, width and areal mass; marker, plies, lengths and panels; net receipts, issues and returns; opening and closing stock including work in process; trim counts or mass by type | Verify against the approved bill of materials. Use calibrated net weights for rolls, panels and residuals or lot-calibrated length conversion. Record actual thread, buttons, label and interlining issues and returns by type and lot, including material for rework and rejects. Match the cut record to sewing bundles and physical dispositions. | kg of net material and Item(s) for counted trims; m, g/m² and number of plies where measured | Each receipt, issue, cutting lay, trim movement, rework run and stock close | Matched stock cutoffs and actual lay or bundle records for the same release cohort | Declared factory fabric store, cutting room, sewing line and attributable stock | Reconcile each material separately, keeping receipts and issue movements distinct and counting internal transfers once. Use net quantities attributed to the service cohort. | Roll tags and batch specifications, bill of materials, calibration and tare, marker or cutting sheets, recounts and balance records |
| `line_energy_and_steam` | `woven_shirt_manufacture` | Electricity, steam and attributable shared loads | Meter, circuit map and equipment duty ledger | Meter, circuit and supply IDs; units and timestamps; interval reads; cutter, sewing and pressing equipment and duty; setup, stop, cleaning and rework events; steam mass and state, condensate data and supply evidence if applicable For actual on-site steam, identify generator and heat source; record each fresh makeup meter, internal condensate return, steam loads, separately documented discharge and fate, and actual billed delivery boundaries for external steam. | Meter stage loads and reconcile them against parent readings. Use measured or evidenced load and duty for shared equipment and support. Where steam is used, verify whether it is generated onsite or purchased and record actual energy and applicable water, fuel or steam flows on the correct boundary. | kWh, run hours, and kg of steam with declared state where applicable | Each meter interval and operation, setup, rework or shared-load event | Matched production cohort, including relevant startup, downtime and shutdown | Declared factory lines, equipment, utility meters and attributable support footprint | Sum nonoverlapping quantities once by source. Account for actual electricity used by internal steam generation or imported steam as applicable. Document the allocation tie to the source totals. | Timestamped meter records, calibration, circuit map, production events, duty and actual utility source documentation |
| `sewing_maintenance` | `woven_shirt_manufacture` | Sewing oil and replaceable needle stocks and fates | Equipment, issue and treatment ledger | Equipment and work order IDs, actual oil grade and lot, as-supplied mass or volume and verified density, needle system and size, new issues, internal charge, opening and closing stock, returns, recovered used oil, retired or broken needles, waste mass and receipt | Match equipment service and issued part or oil grade to the covered activity and lot. Compare net stock changes with service, correction and transfer logs. | kg lubricant, item needles, kg verified waste | Per issue, maintenance or transfer and period closure | Matched work orders and documented shared machine service window | Covered sewing and observed receipt of separately collected service wastes | Keep each supplied grade and needle type distinct. Attribute direct issues first and shared stock losses or consumption by verified machine duty. | Manufacturer or supplier documentation, actual issue weights and count, confirmed receiver |
| `cp_stationary_gas` | `woven_shirt_manufacture` | Stationary gas supply, firing and distinct outlet or loss | Meter and burner log, supplier and stack or incident records | Supply and burner IDs, fuel origin and composition, standard volume and conditions or heating value basis, start/stop, operating state, pilot and restart, controlled outlet and units, measured or estimated factor-compatible duty, gas-side loss and actual fate, external heat coverage | Join readings and incidents to actual covered operation and beneficiary intervals. Identify the supported exhausted or released mass by source and species and retain calibration, sampling and factor applicability evidence. | MJ on declared basis or standard m3, kg emitted | Per firing, meter interval, test or incident | Covered lot and all loads sharing the same period | Disclosed route’s existing on-site pressing-steam boiler and in-boundary gas source only. | Assign direct measurements first. Reconcile residual physical allocations and quantities represented by external supply. | Supplier specification, meter conditions, source tests or compatible factor, incident and release evidence |
| `defects_and_material_fate` | `woven_shirt_manufacture` | Rework, usable returns, rejects and waste | Disposition, rework and waste shipment ledger | Roll, bundle or piece IDs; original and revised dispositions; replacement and repair materials; weighed net offcuts and rejected pieces; usable return, stored sample, treatable waste route and receiving party | Track rework and any later release to the original piece or controlled lot. Weigh and identify unusable offcuts, rejected work and destructive samples by fate. Record reuse, custody return as an article, retention, or transfer to treatment with documentary evidence. Distinguish separately collected residues from emissions and composite discarded garments. | Item(s) by shirt disposition; kg of net mass by material and route | Each defect, recut, rework, lot release, custody return and waste collection or shipment | Matched order from earliest cutting through rework and disposition closure | Declared factory and traceable custody or waste destinations from its gate | Reconcile both piece status and mass by unique disposition. Keep held stock as stock until resolved and avoid counting the same offcuts or assembled reject in multiple destinations. | Corrective-action and disposition records, calibrated weights, signed return evidence, transporter or treatment receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `first_release_count` | service denominator | Sum distinct quantities of eligible shirts at first authorized factory release to obtain N. Reconcile lot splits, reversals and rework release with the physical counts. The inspection sample and invoice are corroborating records where applicable. | unique piece or controlled lot, style and size, acceptance status and release history | N, first accepted shirt releases | `unsd-cpc-3-2025`, `ec-garment-traceability-2017`, `sdf-cut-and-sew` |
| `fabric_stock_reconciliation` | poplin material and fate | Compare opening raw stock plus opening work in process and net measured incoming poplin with closing raw stock plus closing work in process, usable returns, poplin incorporated into pieces leaving the cohort, offcuts and other verified fabric losses. Define stock states consistently, count each destination once and report moisture-state differences on a comparable basis. Check the conversion from actual measured length and width in metres times measured areal mass in g/m², divided by 1000, if used. Keep whole shirt mass separate from its poplin mass. Use actual component or bundle mass, or a supported lot-specific constituent estimate for mixed outcomes. Report the unexplained difference. | allowable moisture state and scale uncertainty, stock and cutting records, weighed shipments and constituents, reusable returns and waste fates | kg of poplin by cohort and destination and unexplained mass difference | `nistir-apparel-glossary-1995`, `ec-garment-traceability-2017`, `sdf-cut-and-sew` |
| `trim_reconciliation` | actual bill of materials | Reconcile each purchased or received trim on its original lot and unit basis with stock change, installed trim, unused returns and losses including rework. Stock and weighings, or counted units and documented per-unit conversion where used, establish consumption. | actual bill of materials, supplier, ownership, issues, returns, rejects, mass and counts | net cohort usage and reconciliation gap for each trim | `ec-garment-traceability-2017`, `nistir-apparel-glossary-1995` |
| `calc_stationary_gas` | Metered supply, actual stationary firing and gas-side loss | Reconcile attributed supply to gas actually fired, documented unburned loss and other recorded fates and stocks. Resolve or disclose the remaining difference. Exclude unburned losses from the combustion activity. For each fired source and operating interval, use supported post-control species mass or multiply matched gas actually fired by an applicable equipment, fuel, firing and control factor. Match standard gas volume and its temperature/pressure or match energy and heating value basis before converting to kg. Attribute directly where possible, then use reconciled measured physical duty across all served loads. Split combustion CO₂ using the evidenced fossil and biogenic fuel carbon. Record supported gas-side air loss by separate source evidence, using its measured methane mass or compatible gas quantity and composition. Reconcile purchased heat or combustion-inclusive background coverage so each represented source is counted once. Record unresolved species quantities or fates as incomplete. Use the existing normalization rule once on the resulting matched totals. In-scope steam production is an internal use stage. For measured external steam use the supplier delivery record and keep the supplier’s boiler outside the direct foreground. | cp_stationary_gas, applicable outlet, custody and activity evidence | Attributed MJ of supply and kg of independently identified species by source and fate before normalization | `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon` |
| `calc_sewing_maintenance` | Actual sewing-maintenance supply and discarded needles | Reconcile opening stores and receipts against closing stores, unused supplier returns and confirmed issues. Match issues to installed amounts and actual use including attributable rework. Separate usable carryover, internal machine charge and recovery. Assign shared use with documented causal operating data over all supported loads. Report independently measured and verified separate needles or fragments at waste handover. Add other observed waste or release only after confirming its identity, transferred or emitted quantity and fate. Normalize matched raw totals once. | sewing_maintenance, fabric_and_trim_stock, defects_and_material_fate | Actual attributable oil mass, needle count, and separate discarded mass in original units before normalization | `juki-ddl8700` |
| `calc_pressing_steam_water` | Press-water supply and evidenced fates | Reconcile external fresh makeup, opening and closing generator stock, verified recovery or return and disjoint actual losses and discharges. Internal return adds no fresh supply. Match measured blowdown to its actual receiver and link any direct discharge only by measured compatible outlet and constituent. Attribute concurrent covered steam duty across verified users; normalize the matched input and separate discharge totals once. | line_energy_and_steam; defects_and_material_fate | Attributed fresh and transferred water in m3 and reconciled internal ledger | `us-doe-steam-sourcebook` |
| `normalize_to_first_release` | all inventory rows | Divide each measured or supported and attributable cohort total by positive N. Preserve each exchange's numerator unit. Keep direct and allocated contributions traceable, and reconcile the supporting stock dispositions and site meter totals before division. | exchange amount with original unit, attributable portion and N | exchange quantity per reference flow | `unsd-cpc-3-2025`, `sdf-cut-and-sew` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_order_alignment` | scope and acceptance | Match the factory, line, style, order and size record across the approved specification, fabric lot, work in process and both release and custody ledgers. Document size mix and sampling decisions, and reconcile authorizations and releases even if handoff occurs later. | signed or authenticated order, technical pack, inspection sheets and release authorizations, handoff reconciliation |
| `quality_site_measurements` | fabric mass, material quantities and utilities | Document calibration and measurement state for scales and meters, the actual electricity and steam coverage, the treatment route and each shared allocation. Disclose unmeasured quantities and cutoffs. Set site-specific tolerances based on documented measurement uncertainty and investigate unresolved differences. | calibration records, original weights, actual meter footprint, event logs and disposition receipts |
| `quality_quantitative_limits` | transferred values and site evidence | No transferable fabric mass, cutting yield, trim usage, energy intensity, defect fraction or inspection threshold is established for this scope. Derive actual values and acceptance limits from the matched site and the approved order; disclose uncertainty and the limits of transfer. | lot data, agreed inspection thresholds, meter readings and source scope |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_route_and_contract` | applicability | Require the service contract, fabric title, manufacturing fee, fixed factory, approved woven cotton poplin and nonprotective shirt specification. Record missing evidence and check the actual site and route against the excluded activities and gate. | `unsd-cpc-3-2025`, `ec-garment-traceability-2017`, `sdf-cut-and-sew` |
| `validate_reference_release` | count and release | Require one selected service reference and a positive count of unique first accepted releases. Check that holds, retained samples, unaccepted rejects, recuts, repeated inspections, return records and duplicate releases do not inflate that count. Reconcile actual inspection disposition, authorized released quantity and returned physical quantity. | `unsd-cpc-3-2025`, `sdf-cut-and-sew` |
| `validate_balances_and_coverage` | physical inventory and utility coverage | Trace the cohort back to material bills, actual issue, carryover and cutting records. Reconcile measured fabric and trim masses or counts, net electricity and conditional pressing steam supply, reject and offcut routes, and responsibility for treatment. Flag incomplete rows or unmatched totals outside documented uncertainty. | `ec-garment-traceability-2017`, `nistir-apparel-glossary-1995`, `sdf-cut-and-sew` |
| `validate_pressing_and_maintenance` | Stationary gas supplies, outlets and results | Check that the supplied and fired quantities reconcile, actual equipment and controls are documented, factor basis matches the measured activity, known releases and other fates remain disjoint, and supplier overlap is resolved. Keep any material unsupported source or amount explicitly unresolved. Do not reuse aggregate exhaust measures as known species mass. Independently check the matched steam water ledger and each documented maintenance grade, stock or retired-material receiver. | `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`, `us-doe-steam-sourcebook`, `juki-ddl8700` |
| `validate_linkage_and_claims` | native identities and downstream use | Independently verify the native service flow and its count basis as well as the physical and utility exchange identities and compatible units. Record uncovered checks and verify that customer materials, actual waste treatment and shared loads are each linked once. Require separate evidence for full product footprint, wear performance, safety or certification claims. | `unsd-cpc-3-2025`, `unsd-cpc-apparel-goods-2025`, `ec-garment-traceability-2017` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for the defined service after applicable evidence and review requirements are fulfilled |
| downstream_use | Link once as the factory conversion service in a matching garment model. Keep customer material mass, loss and custody records aligned with the garment model's upstream linkage. |
| allowed_use | The declared site, service ownership and gate, fabric and shirt construction, observed size mix and pressing supply under comparable operating and documented release conditions |
| excluded_use | Complete garment product footprint or comparison, other apparel construction, own-account goods supply, protective performance, durability or certification claims |
| required_metadata | Contract and ownership, factory and period, production lots and release rules, fabric and trim specifications and actual quantities, stock and disposition closure, utility source coverage and shared-load allocation |
| required_quality_disclosure | Positive accepted release count, completeness, temporal and technological representativeness, physical balances and uncertainty, gap resolution, database linkage status and location of upstream custody material burdens |
| update_trigger | Change in contract custody, fabric or garment construction, represented size mix, process or utilities, site and period, release criteria, or residual management route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | PDF pp. 473 and 476 establish Division 88 title and separate service fee and distinguish subclasses 88213, 88214, 88221, 88222 and 88223. |
| unsd-cpc-apparel-goods-2025 | official_guidance | [UNSD CPC Version 3.0, Division 28](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/28) | Group 282 identifies nonfur apparel as goods and supports its separation from the service. |
| ec-garment-traceability-2017 | literature | [European Commission, Background Analysis on Transparency and Traceability in the Garment Value Chain](https://international-partnerships.ec.europa.eu/document/download/f39d9410-45e7-4b85-9176-ebf1be7d4356_en?filename=european_commission_study_on_background_analysis_on_transparency_and_traceability_in_the_garment_value_chain.pdf&prefLang=el) | Product ownership and contracting, printed p. iii, distinguishes buyer-supplied fabric and specifications in CMT from full-package manufacturing. |
| nistir-apparel-glossary-1995 | handbook | [NISTIR 5572, Apparel Manufacturing Glossary for Application Protocol Development](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir5572.pdf) | Entries for marker, marker efficiency, bundle and tailoring inform cutting and sewing inventory and measurement terminology. |
| sdf-cut-and-sew | literature | [SDF Clothing, Cut and Sew Service](https://sdfltd.com/cut-and-sew-service/) | Factory service example for buyer fabric, woven shirts, trim attachment, line checks, pressing, final inspection and a separate CMT price. Supplier values for pricing, quality and process performance are specific to its offer. |
| juki-ddl8700 | literature | [JUKI DDL-8700 Instruction Manual, Specifications and §§6, 8](https://juki.com/pub/media/wysiwyg/products/DDL-8700_manual.pdf) | Documents a compatible separately supplied oil and needle system for an industrial lockstitch machine. Actual assembly equipment and article issue control applicability. |
| us-doe-steam-sourcebook | official_guidance | [US Department of Energy, Improving Steam System Performance, 2nd ed., Section 2 and Appendix B glossary](https://www.energy.gov/sites/prod/files/2014/05/f15/steamsourcebook.pdf#page=59) | Distinguishes steam system makeup, condensate return and blowdown. Site records determine the actual configuration and fates. |
| epa-ap42-natural-gas-2026 | official_guidance | [US EPA, AP-42 §1.4, Natural Gas Combustion, §§1.4.1–1.4.4 and Tables 1.4-1/2 (October 2026 correction)](https://gaftp.epa.gov/ap42/ch01/s04/final/c1s4_10_2026.pdf) | Nominates stationary equipment, control and fired-volume applicability for CO₂, CH₄, N₂O, CO and NOx as NO₂. Validate each site match and reporting basis. |
| ipcc-gas-stationary-carbon | official_guidance | [IPCC 2019 Refinement, Vol. 2, Ch. 2, §2.3.3.4](https://efdb.ipcc-nggip.iges.or.jp/public/2019rf/pdf/2_Volume2/19R_V2_2_Ch02_Stationary_Combustion.pdf#page=4) | Separate fossil and biogenic combustion CO₂ on the actual physical fuel carbon basis. |
