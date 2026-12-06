---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.metal-treatment-and-coating-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll batch hot-dip galvanizing of fabricated steel parts

## 1. Scope and Applicability

Apply this PCR to a separately charged workshop batch hot-dip galvanizing order for one declared class of new, already fabricated, uncoated ordinary carbon-steel parts. The customer owns the parts from receipt through return. The processor delivers a corrosion-protective zinc coating service at the first documented conforming handback to the owner or its authorized pickup agent at the galvanizer's site. An inspection held open by a material reservation does not qualify as acceptance. SIGNUM and ERLEN document customer-supplied work, fees and acceptance. BHEL's published tender gives a buyer-side example of issuing, recovering and reconciling retained-title stock under a galvanizing contract. Confirm these relationships in the actual order. [erlen-galvanizing-terms; signum-galvanizing-terms; bhel-galvanizing-2020]

CPC 3.0 p. 481 identifies metal treatment and coating services and refers to the Division 88 note on p. 473, which requires another unit's inputs and output ownership and values the service by the fee. ISIC Rev. 4 class 2592 independently places metal surface treatment in the relevant activity class. The specified route is narrower than the CPC subclass. Exclude steelmaking, fabrication, general machining, continuous coating of strip or wire, other coating routes, standalone stripping or other separately commissioned treatment, field coating, installation and processor-owned coated goods sold as merchandise. [unsd-cpc3-2025; unsd-isic4-2592; jrc-ferrous-bref-2022]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.metal-treatment-and-coating-services |
| classification_refs | CPC 3.0 Metal treatment and coating services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Fee batch hot-dip galvanizing of one declared class of new, uncoated, already fabricated ordinary carbon-steel parts continuously owned by the customer, through first conforming handback. |
| excluded_products | Steelmaking, part fabrication or machining, continuous coatings, other coating methods, standalone pretreatment or stripping, field coating, installation and processor-owned coated goods. |
| representative_product | Batch hot-dip galvanizing service for one order-defined class of newly fabricated plain carbon-steel brackets. |
| production_route | At-site custody, integral surface preparation and batch coating burdens, inspection and first conforming handback. |
| market_state | Separately charged completed coating service with documented acceptance and return of the customer's coated parts at the galvanizer's gate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the ordered batch hot-dip galvanizing service through first conforming handback of the customer's fabricated steel parts. |
| How much | Service for 1 kg of net first-accepted coated parts, including the deposited coating and excluding packaging, fixtures and other tare. |
| How well | Meet the declared order and revision for the part class, coating and acceptance. Retain the cited applicable standard or agreed criteria, inspection lot, sampling coverage, required measurements such as thickness and coverage where specified, disposition and signed acceptance. [gaa-performance; signum-galvanizing-terms] |
| How long or cycle | One matched order and release cohort from site intake to first conforming handback, including attributable attempts and rework within the gate. |
| reference_flow_link | galvanizing_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll batch hot-dip galvanizing service for first-accepted coated steel parts |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | site and line; period and cohort keys; item class and ordinary carbon-steel grade or documented material designation; new uncoated condition; commissioned batch coating and separable fee basis; customer title and custody; acceptance specification and inspection record; matched receipt and first conforming handback; incoming and coated net masses and their respective states; actual tare; rejected and reworked disposition; stock and WIP; utility and release coverage |

The service output uses the net transferred coated mass as its physical measure. The coated parts are traced independently as customer property. A compatible native product flow for the service remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated net mass of the coated, drained and visibly dry parts at first accepted handback. Record the observed weighing state and subtract actual packaging, fixture and other tare. Record segregated accepted sublots separately when a batch is partly accepted. |
| measured_states | matched substrate and coated parts | Mass | kg | Weigh uncoated input and coated handback independently for the same keyed parts or physically segregated sublots. Preserve actual receipt and return states, surface contamination where observed, scale identity, gross and tare, and any non-coating mass changes. Treat a gross or incomparable paired difference as unresolved. |
| commercial_basis | service billing | Declared billing basis and measured net mass | kg for the reference | Preserve quoted, billed, issued-stock and weighed quantities with their original basis. ASI records weighing after galvanizing and negotiated unit prices. Hereford describes a pre-coating quote and a post-coating billed weight. BHEL identifies issued-stock accounting weights for billing. Use direct accepted net weights as the service denominator in each case. [asi-galv-cost-2018; hereford-galv-cost; bhel-galvanizing-2020] |
| cohort_basis | all inventory rows | Declared row property | Declared row unit | Sum unique eligible net first-accepted coated masses to positive Q for the same declared order, part class, line and site. Divide attributable cohort quantities by Q once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | New fabricated uncoated ordinary carbon-steel parts received at the galvanizer under a fee order with traceable title, custody, item class, net mass and initial state. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower than metal treatment and coating services, limited to the declared toll workshop batch coating and conforming handback. |
| recursive_input_rule | Received fabricated steel is an upstream owner material. Internal work in process, attributed rework and onsite recirculation carry their quantities and burdens within the same service. Track any separately purchased service as an identified input only when inside the declared boundary and independently evidenced. |
| upstream_dataset_requirement | In the linked product model include the owner's documented steel and fabrication burdens, associated losses and inbound transport once, alongside actual utility and consumable supplier burdens and external treatment. |
| disclosure | State the physical and contract boundaries, included line and support operations, sampling and attribution coverage, opening and closing work in process, owner-material links, and residual outlets. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_route | batch_galvanizing | Include attributable onsite handling, integral surface preparation, coating, inspection, return staging to handback, energy, water, consumables, pollution controls and onsite treatment. Record measured site-specific exchanges even when omitted from the example inventory cards, using one exchange per substance or commodity. | jrc-ferrous-bref-2022 |
| b_title | customer property and service | Verify continuing customer title, physical custody and a separable service fee from the actual order. Link the returned coated parts and the separately delivered service without assigning an additional sale of steel. | unsd-cpc3-2025; bhel-galvanizing-2020; signum-galvanizing-terms; erlen-galvanizing-terms |
| b_gate | galvanizing_service | Start at the site's intake and stop for each qualifying item or sublot at its first conforming handback. Require linked inspection clearance, acceptance and return custody. Include attributable failed attempts before acceptance and documented final reject dispositions for closed qualifying orders. Keep later storage, transport, field work, warranty and subsequent use outside. Reserve open work and burdens for documented final disposition. | signum-galvanizing-terms; gaa-performance |
| b_outlets | site emissions and residuals | Distinguish internal loops, captured material, offsite waste transfers and actual environmental releases. Place offsite waste treatment beyond the site gate and link its verified route in the broader inventory. Record no on-site discharge only with evidence of the particular pathway and period. | jrc-ferrous-bref-2022 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| batch_galvanizing | Toll batch galvanizing and accepted handback | required | Declared workshop line and matched order cohort, with separate evidence for custody, coating, supporting operations, inspection, release and outlets. | foreground | galvanizing_service |

### Process: Toll batch galvanizing and accepted handback (`batch_galvanizing`)

#### Inputs

##### Product flows

###### Uncoated fabricated carbon-steel part (`steel_in`)

Use traced net customer material attributable to the closed cohort. Account for issue, unused return, unaccepted return, losses and stock separately.

- Selected flow: Uncoated fabricated carbon-steel part
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: bhel-galvanizing-2020

###### Grid electricity (`grid_power`)

Use measured purchased electricity for the line and attributable support. Reconcile dedicated and shared metering without overlap.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Natural gas at site supply (`natural_gas`)

Use recorded gas volume and matching reference state and heating value for net attributable external supply. Include evidenced in-gate nonburn losses after returns, retransfers and unconsumed stock. Verify actual combustion separately.

- Selected flow: Natural gas at site supply
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Supplied tap water (`supplied_water`)

Record metered withdrawal from the network and allocate shared uses. Track recirculation apart from external make-up. Add separately identified water sources if present.

- Selected flow: Supplied tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Zinc metal ingot (`zinc_metal`)

Reconcile recorded external ingot supply and issues against inventory and bath stock change. Track separately any externally supplied recovered metal and internal returns.

- Selected flow: Zinc metal ingot
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Aqueous hydrochloric acid (`hydrochloric_acid`)

If recorded as purchased and consumed, track its as-supplied mass and the documented reporting basis independently of other purchased substances.

- Selected flow: Aqueous hydrochloric acid
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Zinc chloride (`zinc_chloride`)

Record independently issued zinc chloride only when separately identified by purchasing and issue records. A purchased mixed preparation requires its own specific identity and basis.

- Selected flow: Zinc chloride
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Ammonium chloride (`ammonium_chloride`)

Record independently issued ammonium chloride only when separately identified by purchasing and issue records. Avoid duplicate accounting with any purchased preparation.

- Selected flow: Ammonium chloride
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Wooden pallet (`wood_pallet`)

Include actual pallet provision attributable through handback. Record transferred and reusable pallets by issue and actual reuse, excluding pallet tare from the reference.

- Selected flow: Wooden pallet
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

#### Outputs

##### Product flows

###### Toll batch hot-dip galvanizing service for first-accepted coated steel parts (`galvanizing_service`)

Count only positive net coated mass that has cleared inspection and first accepted handback; the physical custody transfer is a separate row.

- Selected flow: Toll batch hot-dip galvanizing service for first-accepted coated steel parts
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: signum-galvanizing-terms; gaa-performance

###### Accepted hot-dip galvanized carbon-steel part (`coated_return`)

Record the same accepted mass Q in the custody ledger, including deposited coating. The transfer records the customer property at the gate.

- Selected flow: Accepted hot-dip galvanized carbon-steel part
- Flow property / unit: Mass / kg
- Amount rule: Q / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: bhel-galvanizing-2020; signum-galvanizing-terms

###### Unused uncoated fabricated carbon-steel part (`uncoated_return`)

Record actual unused returns as customer property and preserve the separate uncoated state.

- Selected flow: Unused uncoated fabricated carbon-steel part
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: bhel-galvanizing-2020

###### Rejected galvanized carbon-steel part returned to owner (`coated_reject_return`)

Use actual net return mass and ownership records for rejected parts returned as customer property. Exclude this mass from qualifying handback.

- Selected flow: Rejected galvanized carbon-steel part returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: signum-galvanizing-terms; bhel-galvanizing-2020

##### Waste flows

###### Discarded galvanized carbon-steel part (`coated_steel_scrap`)

Use measured scrap mass with evidence for coating state, owner authorization and outlet. Record uncoated scrap separately if it occurs.

- Selected flow: Discarded galvanized carbon-steel part
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Zinc dross from batch galvanizing (`zinc_dross`)

Track segregated net dross sent offsite and its verified outlet. A documented recovered product requires a separate justified identity and modelling decision.

- Selected flow: Zinc dross from batch galvanizing
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Zinc ash skimmings from batch galvanizing (`zinc_ash`)

Record measured skimmings sent offsite separately from dross and onsite stock returns.

- Selected flow: Zinc ash skimmings from batch galvanizing
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Spent hydrochloric pickling liquor (`spent_acid`)

Where transferred for external treatment or recovery, record actual net liquor mass, measured composition when needed, transport and recipient.

- Selected flow: Spent hydrochloric pickling liquor
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Captured zinc-bearing filter dust (`filter_dust`)

Track weighed dust removed from onsite controls to its documented outlet. Capture quantities and environmental emissions are different ledger entries.

- Selected flow: Captured zinc-bearing filter dust
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Galvanizing wastewater treatment sludge (`water_sludge`)

Report net sludge mass with its measured condition and destination. Use separate composition data for metal balances.

- Selected flow: Galvanizing wastewater treatment sludge
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Galvanizing wastewater conveyed for external treatment (`effluent_transfer`)

Record actual volume sent offsite for treatment and link receiving treatment evidence. Keep sewer transfers distinct from direct environmental discharge.

- Selected flow: Galvanizing wastewater conveyed for external treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

##### Elementary flows

###### Fossil carbon dioxide to air (`fossil_co2_air`)

For onsite fossil combustion use matched emitted mass or a documented calculation using actual burned fuel, compatible calorific basis and evidence. Exclude upstream supplier emissions from this direct row.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Fossil methane from actual heater combustion to air (`heater_fossil_methane_air`)

Use matching source measurement or compatible factor for actual fired activity. Track independently verified unburned-gas loss by its actual outlet and composition.

- Selected flow: Fossil methane from actual heater combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Divide verified attributable released mass by the matched positive cohort Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006

###### Nitrous oxide from actual heater combustion to air (`heater_nitrous_oxide_air`)

Include only for an evidenced fuel-fired in-gate unit with a matching chemical measurement or applicable factor.

- Selected flow: Nitrous oxide from actual heater combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Divide verified attributable released mass by the matched positive cohort Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006

###### Carbon monoxide from actual heater combustion to air (`heater_carbon_monoxide_air`)

Use matching post-control data or a compatible factor where the actual heater combustion source supports material CO.

- Selected flow: Carbon monoxide from actual heater combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Divide verified attributable released mass by the matched positive cohort Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement

###### Heater nitrogen oxides reported as NO₂ to air (`heater_nitrogen_oxides_air`)

Include material aggregate NOₓ on a verified NO₂-equivalent basis where the actual burner and outlet are supported. Distinguish any separately resolved species and prevent overlap.

- Selected flow: Heater nitrogen oxides reported as NO₂ to air
- Flow property / unit: Mass / kg
- Amount rule: Divide verified attributable released mass by the matched positive cohort Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement

###### Hydrogen chloride to air (`hcl_air`)

Record site-evidenced environmental release from the relevant monitored outlet and explicitly assess unmeasured fugitive coverage.

- Selected flow: Hydrogen chloride to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Total particulate matter to air (`dust_air`)

Use this row for site monitoring reported as total particulate matter at a documented outlet. Retain the measurement method and add separately measured size classes only when needed, with their distinct identities and reviewed overlap.

- Selected flow: Total particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

###### Zinc in kettle particulate to air, as Zn (`kettle_zinc_particulate_air`)

Use actual identified post-control zinc in discharged kettle or flux particulate. Record mass as Zn and separately verify any named compound and its mass basis.

- Selected flow: Zinc in kettle particulate to air, as Zn
- Flow property / unit: Mass / kg
- Amount rule: Divide verified attributable released mass by the matched positive cohort Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-hot-dip-galvanizing-study

###### Ammonium chloride in flux particulate to air (`flux_ammonium_chloride_air`)

Use only when the actual flux or finishing event and final discharge evidence establish ammonium chloride as a measured or otherwise verified particulate compound. Track gas-phase chemistry separately.

- Selected flow: Ammonium chloride in flux particulate to air
- Flow property / unit: Mass / kg
- Amount rule: Divide verified attributable released mass by the matched positive cohort Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-hot-dip-galvanizing-study

###### Zinc to receiving water (`zinc_water`)

Use matched measured zinc fraction and discharged water volume for a documented direct release. For indirect transfer, keep the load as a wastewater characterization and attribute any receiving-water release to treatment once.

- Selected flow: Zinc to receiving water
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ferrous-bref-2022

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | batch_galvanizing | Use subdivision and direct meter, material and job records first. Attribute identifiable setup, idle, failed runs and rework to the causing orders. Keep open material and its attributable burdens with the eventual disposition. Include order-attributable terminal failures in the burdens of an otherwise qualifying closed order. A wholly failed order has zero service output and requires separate disclosure and an explicit study treatment. | jrc-ilcd-2010 |
| a_shared | shared utilities, stocks and controls | Reconcile shared resources by time window and meter or stock boundary across all served orders and lines. Use an evidenced physical driver suited to the burden, such as observed hours times measured equipment load or documented heating demand. Use processed mass as a driver only after demonstrating it explains the shared burden across the served classes and states. Attribute idle, check sum of shares, and disclose unassigned quantities and sensitivity. | jrc-ilcd-2010; jrc-ferrous-bref-2022 |
| a_custody | customer material | Treat inbound substrate, returned articles and authorized losses as physical custody or fate records. Keep purchased zinc, consumables and applied-service burdens traceable to the service. In a linked product model count owner upstream fabrication and any attributable losses once. The fee and steel value do not partition environmental burdens. | unsd-cpc3-2025; bhel-galvanizing-2020; jrc-ilcd-2010 |
| a_recovery | zinc residues and scrap | Track internal return as a closed loop with its stock change and actual attributable burdens. For material crossing the site gate document amount, composition if used, owner, recipient and final known treatment. Treat a demonstrable independently useful output as multifunctional only with evidence of quality, destination and use, and review subdivision or a justified allocation under the study method. A recycling receipt alone gives no substitution or avoided-treatment credit. | jrc-ilcd-2010; jrc-ferrous-bref-2022 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These are standalone site record requirements. Preserve the primary records and reproducible joins even when native flow identities are unresolved.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | batch_galvanizing | order, title and substrate reconciliation | fee order and custody ledger | Order, accepted part class and grade designation, supplier and owner, lot and trace keys, issued net mass and state, actual gross and tare, stock movement, pricing basis, reject and return keys, WIP and carried burdens | Join signed job terms, the owner's issues and the site intake, inspection and return records by order and part or segregated sublot | kg, item for reconciliation | Each intake, issue, disposition or period close | Receipt through returned or other documented final disposition, including carry-in | At-site receiving, custody and handback | Reconcile all unique custody quantities by key and state. Keep invoice and measured intake and handback mass separately | Signed terms, custody tickets, calibrated scale, material journal and disposition records |
| cp_acceptance | batch_galvanizing | inspection, claim resolution and first accepted handback | inspection results, weigh and handback record | Part or sublot IDs, grade and item class, gross and observed tare, scale, coated weighing state, coating specification and revision, required inspection results, sampling coverage, failed attempts, reservations and final accepted time and handback signature | Match weighed coated parts and inspection findings to signed acceptance and handback. Weigh segregated accepted parts if only part of a lot qualifies | kg, item for checks, inspection-specific units | Each eligible handback and related retest | Declared closure window plus earlier attempts attributable to that cohort | Inspection and outbound gate at the galvanizer | Count first eligible accepted coated net mass once for each eligible key. Maintain records for held, rejected and returned-uncoated states | Calibration, signed acceptance and return, traceable inspection records and uncertainty |
| cp_heater_flux | batch_galvanizing | Actual heater firing and flux fume | Branch meter, unit and job logs, final outlet sampling | unit and outlet, gas grade, reference state and heating value, net supply and active firing state and interval, nonburn paths and fates, duty and control, wet or dry flux arrangement and actual grade, immersion and finishing events, aerosol or gaseous species, capture and control, exhaust or fugitive volume and compatible sampling basis | Separate actual fuel-fired kettle, drying or auxiliary units from pickling, fluxing, immersion and finishing outlets. Match firing, actual material and control coverage to the relevant job and interval. | kg, reference m3, MJ and kg per pollutant | Each relevant operating mode, actual control or release event and interval | Matched cohort including attributable start, stop, upset and rework | In-gate heater, pickle, flux and kettle sources and their actual final outlets | Reconciled supply, actual burn, nonburn fate and nonoverlapping species releases | Meter and fuel basis, work and material records, actual control and outlet evidence |
| cp_utilities | batch_galvanizing | energy, water and shared site support | utility, fuel and time logs | Utility type, meter location and opening and closing readings, reading time, period losses and nested meters, measured load, duration, served job keys, gas conditions and heating value, water source, recirculation and stock | Synchronize line, site and branch measurements with the covered workload. Check meter hierarchy, representativeness and time-matched physical drivers | kWh, MJ, m3, h, kW | Each measured interval, job and statement period | Operating, standby and attributable failed and reworked operations of the cohort, including carry-in | Declared line and common site infrastructure within the gate | Attribute direct data first. Distribute shared measured amounts across all causal users, reconcile to source totals and retain unassigned differences | Meter map and calibration, invoices, gas basis, operating logs and physical-driver measurements |
| cp_materials | batch_galvanizing | consumables, coating and zinc stock | receipts, issues, inventories and material evidence | Consumable identity, supplier and lot, as-supplied mass and basis, jobs served, opening and closing stock and bath estimates, metallic zinc additions, internal returns, available coating and residue zinc mass fractions and non-coating mass changes | Reconcile deliveries, inventories and issues. Use validated composition data and paired masses where supported. Keep accounting entries separate from internal recirculation | kg, kg/kg | Each delivery, issue, linked work batch and inventory close | Stock and consumption intervals covering the same service and shared users | Consumable stores, line, identifiable onsite circuits and held residue stock | Compute net attributable external use and matched stock changes by material. Track internal returns separately and avoid double counting | Supplier and stock records, scale evidence, composition analyses and estimated stock uncertainty |
| cp_outlets | batch_galvanizing | residuals, external treatment and direct releases | weigh manifests and air or water monitoring | Stream identity and physical state, opening and closing held mass, gross and tare, recipient and route, source or outfall, compartment, measurement duration and flow, matched concentration, reference conditions and detection limits, applicable fuel data | Link actual physical movements to manifests and receipts. Match site monitoring or supported estimate to the source and period. Identify captured, direct, indirect, unobserved and absent pathways separately | kg, m3, mg/m3 or mg/L as recorded, h | Each transfer and monitoring interval or reporting period | Complete matched cohort on an evidenced allocation basis | Declared control equipment, stack or fugitive source, sewer connection and actual discharge boundary | Sum attributable net transfers and release mass once by stream and compartment. Keep captured residues separate from releases | Weigh tickets, outlet and receiver records, monitoring and laboratory evidence and period linkage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | galvanizing_service | For each unique qualifying handback subtract observed tare from measured coated gross mass. Sum first-accepted net masses in the matched closed cohort to Q greater than zero. Failed, pending, repeated or uncoated returns contribute no service output. | cp_custody; cp_acceptance | Positive Q in kg of net accepted coated parts and its constituent keys | signum-galvanizing-terms; bhel-galvanizing-2020; gaa-performance |
| c_substrate | substrate custody and coating uptake | Reconcile unique incoming parts and opening WIP with accepted, held, returned and scrapped dispositions in a custody ledger. Compare paired incoming and outgoing net masses only on matching keys and compatible measurement states. Report their difference as net mass change. Quantify deposited zinc separately from verified composition or a validated balance that accounts for substrate and contamination loss, residual moisture and other mass changes with uncertainties. | cp_custody; cp_acceptance; cp_materials; cp_outlets | Count-based custody closure, matched measured masses, evidence-qualified zinc deposition and unexplained difference | bhel-galvanizing-2020; jrc-ferrous-bref-2022 |
| c_zinc | zinc balance | At a common site boundary and period compare external zinc-bearing inputs plus opening zinc stock with zinc in finished, rejected or otherwise returned items, external residue transfers, direct releases and closing stock. Convert stream mass to zinc mass only with traceable composition and basis. Treat internal recovery as an internal movement. Report unresolved terms and the balance difference without forcing closure. | cp_custody; cp_acceptance; cp_materials; cp_outlets | Zinc reconciliation by compartment and stream with uncertainty and gaps | jrc-ferrous-bref-2022 |
| c_share | attributable utilities, material and outlets | For each compatible interval add directly traced amounts and each unduplicated shared total multiplied by the target cohort's supported driver share of all users. Reconcile all shares, idle and unattributed amounts to the measured or reconciled source total. | cp_custody; cp_utilities; cp_materials; cp_outlets | Per-stream attributed quantities and closure checks | jrc-ilcd-2010 |
| c_heater_firing | Actual fuel-fired kettle, dryer and other relevant in-gate units | Reconcile net external fuel supply, actual burn and nonburn fate. Use burner metering for actual burn only with verified active firing and after reconciling meter-downstream bypass, purge, recovery, returns and other unburned gas paths. Use matched net release measurement or actual burned activity times a species factor compatible with gas grade, equipment, mode, controls and units. Link external fuel and purchased heat once in their respective pathways. Trace unburned gas by actual species and fate. | cp_heater_flux; cp_utilities; c_share | Actual device burn and attributable species releases by source | epa-ap42-natural-gas-combustion-supplement; ipcc-stationary-fuel-2006 |
| c_flux_species | Actual flux, immersion and finishing fume | Record actual wet or dry flux, immersion and finishing conditions and match ducted or fugitive final outlets and controls. Use matched species mass, or compatible concentration times discharged volume converted to kg. Without independent chemical evidence retain total chlorides, total PM, captured zinc dust and flux composition as evidence only. Trace measured particulate Zn and any separately resolved compound against their reporting bases and total particle coverage to avoid duplication. Keep kettle fume distinct from fired exhaust and pickling HCl, and use any common monitoring once for its covered sources. | cp_heater_flux; cp_outlets; c_zinc | Attributable fume mass by actual species, phase and outlet | epa-hot-dip-galvanizing-study; jrc-ferrous-bref-2022 |
| c_release | direct environmental release | Derive released mass for each monitored substance and matched interval from concentration times measured discharge volume in compatible units. Use representative coverage or a documented site calculation when direct measured mass is unavailable. For fuel factors retain factor scope, heating convention and unit conversion. Keep independently assessed fugitive coverage and detection-limit treatment explicit. | cp_utilities; cp_outlets; c_heater_firing; c_flux_species | Attributable discharge by substance and compartment with coverage and uncertainty | jrc-ferrous-bref-2022 |
| c_normalize | all inventory rows | Divide each attributable numerator by Q in kg once, retaining source values and units. Keep the service at 1 kg and return custody at Q divided by Q. Include closed-order reject and rework burdens and exclude open WIP burdens from this cohort until resolved. | cp_custody; cp_acceptance; cp_utilities; cp_materials; cp_outlets; cp_heater_flux; c_heater_firing; c_flux_species | Service inventory and a separately auditable chain of material custody | jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_applicability | order, title and gate | Demonstrate an identifiable fee, retained title, specified part class and site-specific batch coating with contract-conforming handback. | Executed order, signed custody reconciliation, linked job, inspection and first handback records |
| dq_mass | reference and inventory | Require positive mass, actual tare and same-key paired states. Record scale range and calibration, linkage coverage, actual sampling and site-justified uncertainty. Investigate material differences before reporting quantitative claims. | Scale tickets, order keys, material evidence, inspection reports and uncertainty record |
| dq_closure | cohort, utilities and zinc | Retain all in-scope attempts and dispositions, opening and closing stocks, measurement period alignment and shared-user and idle coverage. Explain significant differences and disclose unmatched terms. | Inventory and WIP journals, utility reconciliation, allocation record, material balances and uncertainty |
| dq_fate | treatment, recovery and emissions | Support waste and recovery with destination evidence and emissions with source and period coverage. Distinguish measured, estimated, below detection, evidenced absence and missing. Record material gaps as unresolved. | Outlet and treatment receipts, source maps, site monitoring, calculation evidence, methods and detection limits |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_fit | dataset applicability | Verify the executed fee and customer property, new uncoated fabricated part class, identified batch route and first conforming onsite handback. Stop applicability review if the coating contribution cannot be separated from fabrication, field work or sale of parts. | unsd-cpc3-2025; unsd-isic4-2592; bhel-galvanizing-2020; signum-galvanizing-terms |
| v_basis | galvanizing_service | Confirm one fixed 1 kg service reference normalized by positive and unique first-accepted coated net Q. Require mass and tare evidence for the accepted part or segregated sublot. Reject invoice, gross or estimated zinc-adjusted weights as substitutes. | asi-galv-cost-2018; hereford-galv-cost; bhel-galvanizing-2020 |
| v_reconcile | attribution and traceability | Check common boundaries between the cohort and each allocated source interval. Require closure of custody and shared totals with documented differences and uncertainty. Check that internal returns, WIP, direct releases and separately linked upstream burdens are counted once. | jrc-ilcd-2010; jrc-ferrous-bref-2022 |
| v_fate | emission and residual evidence | Check that paired weighing differences are not asserted as zinc deposition without supporting evidence and that residue destinations, composition and monitoring coverage justify any quantified releases or recovery treatment. Review all consequential gaps before declaring completeness. | jrc-ferrous-bref-2022 |
| v_identity | native reuse and comparison | Verify each required native exchange identity and its compatibility before constructing a linked native dataset. Require equivalent part class, acceptance basis, cohort scope, metering, allocation and fate treatment before comparisons. | jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use a qualified galvanizing-service dataset as one attributed stage in an owner's coated-part inventory or a study of the same service. Link the actual substrate, transport, later use and end-of-life on their own evidence where required. |
| allowed_use | An evidenced match of batch route, part class, net accepted coated reference, gate, site and period representativeness, and modelling rules. |
| excluded_use | Complete coated steel article inventory, steel manufacturing, installation, coating durability claims, other treatment routes and unverified cross-class comparisons. |
| required_metadata | All reference qualifiers and key links, selected rule versions, records and period coverage, disaggregation and allocation basis, exclusions, compartment boundaries, upstream links and fate. |
| required_quality_disclosure | Disclose gaps in measurement, balance and monitoring coverage, identities, uncertainty and review topics. The evidence cited here does not establish a numerical consumption, zinc uptake, yield, emission or recovery range on the selected matched net coated and accepted handback basis. Record actual values and preserve the original basis of any external comparators. |
| update_trigger | Change in contractual title or acceptance, substrate class, route or site, denominator or boundary, utility supply, pollution control, attribution or residue outlet. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 481](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and fee boundary, metal treatment and coating subclass and adjacent machining exclusion. |
| unsd-isic4-2592 | official_guidance | [UNSD, ISIC Rev. 4, class 2592](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2592) | Independent activity context for metal surface treatment and machining. |
| erlen-galvanizing-terms | handbook | [ERLEN, general terms and conditions of the work contract, §§4–7](https://www.erlen.cz/wp-content/uploads/2024/ERLEN_GTC_EN.pdf) | Provider terms on supply of workpieces, fee and acceptance. |
| signum-galvanizing-terms | handbook | [SIGNUM, terms and conditions for hot dip galvanizing, §§3–6](https://signumcz.com/wp-content/uploads/Terms_and_conditions_for_hot_dip_galvanizing.pdf) | Customer material, service fee, billing basis, written handback and acceptance. |
| bhel-galvanizing-2020 | handbook | [BHEL Ranipet, tender 650002E for annual rate contract, 2020–21, Section V §3](https://www.bhel.com/sites/default/files/arc-galvanizing-2020-21-1601471569.pdf) | Buyer-issued material, return, declared accounting weights for billing and documented retention of title. |
| asi-galv-cost-2018 | extension_guidance | [Australian Steel Institute, Cost factors for hot dip galvanised coatings INGALSM3, 2018](https://www.steel.org.au/resources/elibrary/resources/cost-factors-for-hot-dip-galvanised-coatings-ingal/) | Coated weighing and negotiated per-unit pricing context. |
| hereford-galv-cost | extension_guidance | [Hereford & Shropshire Galvanizers, How much will my hot dip galvanizing cost?](https://galvanizers.co.uk/faq/how-much-will-my-hot-dip-galvanizing-cost/) | Distinction between pre-coating quotation and application of the rate to coated weight. |
| gaa-performance | extension_guidance | [Galvanizers Association of Australia, Statement of Performance](https://gaa.com.au/statement-of-performance/) | Sample-based inspection and reporting of measured coating thickness when agreed. |
| jrc-ferrous-bref-2022 | official_guidance | [European Commission JRC, Best Available Techniques Reference Document for the Ferrous Metals Processing Industry, 2022, §§6.2–6.3 and 9.10](https://publications.jrc.ec.europa.eu/repository/handle/JRC131649) | Batch route and measured environmental stream categories, consumption and emission coverage, capture, residues and discharge pathways. |
| epa-hot-dip-galvanizing-study | official_guidance | [US EPA, Emissions from Hot-Dip Galvanizing Processes, 1976](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=94001BY2.TXT), §§1.2, 1.3, 3.2, 4 and 5 | Fume and control from documented flux, immersion and optional chloride finishing. Actual site and chemically compatible evidence determine species and amounts. |
| epa-ap42-natural-gas-combustion-supplement | official_guidance | [US EPA AP-42 §1.4 Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §§1.4.2–1.4.4 and Tables 1.4-1 and 1.4-2 | Conditional combustion species where actual fuel, equipment, mode and control match. |
| ipcc-stationary-fuel-2006 | official_guidance | [IPCC 2006 Guidelines, Volume 2 Chapter 2 Stationary Combustion](https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf), §2.3.1 and Equation 2.3 | Actual burned activity and compatible technology greenhouse gas factors. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC, ILCD Handbook, General Guide for Life Cycle Assessment, Detailed Guidance, 2010, §§7.4 and 7.9](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | LCI system documentation, subdivision and physical allocation, treatment of multifunctionality and evidence quality. |
