---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.iron-and-steel-casting-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Electric-induction green-sand casting services for grey iron blanks

## 1. Scope and Applicability

Apply this method to a fee or contract service in which a foundry receives customer-owned grey iron charge, melts it in an electric coreless induction furnace and pours it into uncored green-sand moulds. The customer retains title to the charge and the resulting cast blanks. Include shake-out, removal of the running and feeding system, basic mechanical cleaning and first acceptance at the foundry handover gate. The unmachined intermediate blanks must lack the objective characteristics that would identify a specific future-use article under the Harmonized System. A customer drawing or an intended later use alone is insufficient evidence. Verify the actual blank condition and the delivered contract service before selecting this method.

The UNSD notes for subclass CPC 3.0 89310 expressly include grey iron casting services and characterize the intermediate castings by their typical lack of future-use identification in the Harmonized System. The route, charge ownership, blank state and acceptance gate here cover a narrower subset. Malleable or spheroidal graphite iron, steel, nonferrous castings, other melting routes, other mould systems and castings using cores are excluded. Also exclude own-account cast goods, identifiable finished articles or parts, basic iron production, forging/forming, standalone recovery of metal scrap into secondary raw material, separately contracted machining, heat treatment, coating and transport after the handover gate. Classify distinct services or physical goods in their own right where applicable. An incidental internal return to the same casting route is part of the casting service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.iron-and-steel-casting-services |
| classification_refs | CPC 3.0:89310, narrower relation based on the grey iron service and the intermediate blank condition |
| covered_products | Contract casting service for customer-owned grey iron charge converted into uncored, unmachined intermediate grey iron blanks |
| excluded_products | Sale of cast goods, end-use-identifiable pieces, basic metal production, independent recovery or finishing services, steel and other iron families, nonferrous castings and other casting routes |
| representative_product | Electric-induction green-sand casting service for grey iron blanks |
| production_route | Verify and weigh charge → coreless electric induction melting and slag removal → mould making with conditioned green sand → pour and cool → shake out, remove gates and risers and clean → inspect and accept once for handover |
| market_state | Cleaned, unmachined intermediate blank in custody for handover at the foundry, with recorded net mass and contracted acceptance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the contracted casting service for an accepted customer-owned grey iron blank |
| How much | 1 kg of net accepted blank mass as the measure of service delivered |
| How well | The blank passes the contract's grade, geometry, defect and cleanliness acceptance criteria and remains an unmachined intermediate without a classifiable future-use identity |
| How long or cycle | From documented receipt of the charge to first accepted handover readiness at the foundry. Use a declared period that tracks the matched acceptance cohort and its actual processing history |
| reference_flow_link | casting_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Electric-induction green-sand grey iron casting service, measured by accepted blank mass |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | contract and charge ownership; traceable customer lot plus furnace heat and mould batch; grey iron grade evidence; coreless electric induction furnace and uncored green-sand mould route; blank state and future-use identification evidence; declared acceptance specification and inspection result and foundry handover gate; unique net accepted blank mass excluding detachable sand and gates and risers and packaging; site and period including set-up and failed or repeated work; material custody and upstream handoff; matched stock and return history; meter and emissions and residue coverage; allocation basis and excluded downstream work |

The mass represents the physical amount of accepted blank on which the service was performed. The service is the sole quantitative reference. The returned blank is the corresponding customer-owned material handover, recorded separately so its inherited metal burden and service addition can be joined once.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `ref_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh accepted dry, cleaned blanks with a calibrated scale after removal of loose sand, gates and risers and before packaging. Use the sum of first accepted net masses for the matched cohort as the denominator. The service reference row is 1 kg. |
| `electricity_units` | purchased electricity | metered electrical energy | MJ | Retain raw meter units and convert an observed kWh value to MJ once using 1 kWh = 3.6 MJ. Integrate logged power only across the actual measured interval. Verify the selected provider's native flow property, unit and supply geography independently. |
| `solids_basis` | sand and residue accounting | Mass | kg | Keep dry mineral and additive solids distinct from water. Record weighed wet mass and sampled moisture where needed, and identify whether the reported fraction is wet-basis or dry-basis before converting. Keep iron removed from mould sand and the sand fraction separate using actual separation evidence. |
| `air_basis` | emissions to air | Mass | kg | Preserve pollutant identity, fraction, sampling basis and gas conditions. Match concentration and volumetric flow on the same dry or wet reference basis and use corresponding operating time. |
| `single_normalization` | all inventory rows | stated exchange property | per reference flow | Retain raw readings, assign each exchange to an eligible cohort, then divide once by the same cohort's accepted kg. A zero-acceptance collection period has retained burdens but no unit result. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Custody receipt of segregated customer-owned grey iron charge with contract ownership, material provenance, grade and incoming mass; actual service supplies enter at their site receipt points |
| starting_condition_role | Starting point for casting-service activity and custody tracking; inherited burden of the customer charge joins through the customer material model |
| product_classification_scope | Fee-based coreless electric-induction and uncored green-sand casting of customer-owned grey iron as unmachined intermediate blanks, first accepted after basic cleaning |
| recursive_input_rule | Tie recirculated metal and sand to the source heat or sand ledger; cancel matched internal issues and returns at the integrated gate. Link a truly external material or service once to its actual upstream provider |
| upstream_dataset_requirement | Use compatible site, time, material grade and supply data for service inputs. For a connected blank inventory, link the original customer charge and its upstream burden once at actual consumed or lost quantities, with evidenced source and custody |
| disclosure | Report start and acceptance gates, customer and provider ownership, processing and logistics inside the gate, linkage of physical and service accounts, covered site and cohort, distinct residual destinations, excluded stages and data gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `sb_service` | applicability | Verify charge ownership, casting contract, actual mould and furnace, blank physical state and the absence of an identifiable future-use article at the gate. Use the service as reference and retain the physical handover record without a second service output. Identify and exclude unrelated work, including standalone finishing, sales of goods and standalone recovery services. | `unsd-cpc3-2025`; `jrc-foundries-2024` |
| `sb_route` | complete foundry route | Include receipt/preparation, melting, actual holding or ladle preparation, slag removal, evidenced chemistry adjustment, mould-sand make-up and conditioning, moulding, pouring, cooling, shake-out, gate/riser removal, basic mechanical cleaning, inspection and first acceptance. Include actual utility supply to the defined operations, cooling, extraction, sand returns, residue handling, maintenance of the shared route and burdens of set-up, idle time and failures. End at accepted readiness for handover, before storage for subsequent dispatch, outward transport, machining, heat treatment or coating. | `jrc-foundries-2024`; `eu-foundries-bat-2024` |
| `sb_material` | metal transfers | Track external customer charge and physical blank return as distinct custody transfers. Use these records to attach actual customer charge supply once in a connected blank model, including the attributable external charge lost to rejects and residues. The service-only inventory carries actual conversion, service-added material and attributable residue handling burdens; disclose the separately represented inherited charge and its stock and lost quantities. Never count an internal return as another external receipt or a sale. | `jrc-foundries-2024`; `jrc-ilcd-2010` |
| `sb_emissions` | on-site controls and discharges | Attribute emissions after control to the actual releasing source and medium with channelled and fugitive coverage reported separately. Keep caught material in its physical residue stream and record its actual fate. Link subsequent treatment or disposal of service-generated wastes where required by the study, with clear handoff so the treatment burden is counted once. | `jrc-foundries-2024`; `eu-foundries-bat-2024`; `jrc-ilcd-2010` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| casting_route | Grey iron casting service from receipt to first accepted handover readiness | required | Verified charge custody, electric coreless induction, uncored green sand and qualifying unmachined blank | Integrated foreground with separate heat, moulding, acceptance and control subledgers | casting_service; 1 kg |

Keep four operation subledgers within the integrated foreground. The first records custody, charge preparation, heat, tapping and actual holding. The second records sand make-up and circulation, mould making, pouring and cooling. The third records shake-out, running-system removal, cleaning and inspection. The fourth records utility, emission control, discharge and externally transferred residue by the operations they serve. Retain identifiable internal metal, sand and work-in-process transfers for reconciliation without repeating those exchanges at the integrated boundary.

The cards specify atomic exchanges relevant to this route and include conditional candidates. Confirm actual supplies, chemical identities, emitting compartments and waste destinations. If the site handles usable externally recovered grey iron returns or discards other physically distinct waste such as spent shot or furnace lining, add their atomic exchanges and identify each actual transfer status. Add each actual material exchange or emission missing from this finite set as a separate site row before declaring completeness. Distinguish absent, below quantification and missing evidence. Site readings establish actual quantities. The sources delimit operations and evidence needs, leaving lot yield, recipes, energy, emission factors and matched uncertainty to site collection.

### Process: Grey iron casting service (`casting_route`)

#### Inputs

##### Product flows

###### Customer-owned grey iron furnace charge (`customer_charge`)

Record the externally supplied, source-segregated grey iron charge once on actual receipt. Record lot, owner, grade and mass. Link its historical supply in the connected customer material model and preserve withdrawals and stock outside the accepted cohort.

- Selected flow: Customer-owned grey iron furnace charge
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `jrc-ilcd-2010`

###### Grid-supplied alternating current electricity (`electricity`)

Record the electricity supplied to the actual site and equipment. Reconcile metered melting, holding, sand conditioning, shake-out, cleaning, controls, cooling, idle loads and shared auxiliary supply. Preserve voltage and provider and confirm the native property before binding.

- Selected flow: Grid-supplied alternating current electricity
- Flow property / unit: Metered electrical energy / MJ
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Natural gas (`natural_gas`)

Include only when a distinct actual ancillary operation such as ladle preheating uses natural gas. Reconcile burn, documented attributable nonburn losses, returns and retained stock under calc_ancillary_gas_balance, preserving metering basis, composition and mass conversion. Melting uses electric induction.

- Selected flow: Natural gas
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`

###### Virgin silica moulding sand (`silica_sand`)

Record only fresh silica sand makeup on its declared dry basis and match it to the actual sand lot and moulding line. Internal circulating sand is a tracked process transfer.

- Selected flow: Virgin silica moulding sand
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Bentonite binder (`bentonite`)

Record the actual weighed make-up of bentonite and the mass basis of the supplied material. Quantify the moisture correction from evidence when the sand balance uses a dry basis.

- Selected flow: Bentonite binder
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Pulverized coal moulding additive (`coal_dust`)

Include only if the buyer or supplier documents actual pulverized coal in the charge to the sand system. Account for an alternative additive according to its own identity and measured amount.

- Selected flow: Pulverized coal moulding additive
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Supplied process water for conditioning moulding sand (`mould_water`)

Record separately metered net fresh water to sand mixing and measure the moisture of returned sand. Use measured density or independently justified site conversion for volume measurements.

- Selected flow: Supplied process water for conditioning moulding sand
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Supplied process water for furnace cooling makeup (`cooling_water`)

Include actual external makeup water for the cooling circuit. Reconcile recirculated water by the utility ledger, including measured discharge and concentration or evaporation where applicable.

- Selected flow: Supplied process water for furnace cooling makeup
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`

###### Ferrosilicon inoculant (`ferrosilicon`)

Include only when used and document actual received specification and weighed additions by heat. Keep compatible native product identity and upstream provider linked to the actual supply.

- Selected flow: Ferrosilicon inoculant
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`

###### Steel cleaning shot (`steel_shot`)

Apply only if steel shot is the actual cleaning medium. Record new shot entering the line, inventory and any discarded shot by actual fate. Use a separate named row if an alternative medium is used.

- Selected flow: Steel cleaning shot
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Silica furnace lining refractory (`silica_refractory`)

Include only where the furnace maintenance record establishes silica lining. Record actual input and shared maintenance attribution, and document other lining materials using separate rows.

- Selected flow: Silica furnace lining refractory
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`

#### Outputs

##### Product flows

###### Electric-induction green-sand grey iron casting service, measured by accepted blank mass (`casting_service`)

Sole quantitative service output. Count the first acceptance of an eligible, unique, dry, cleaned blank. Use the accepted net mass on the same traced cohort as the input and release records.

- Selected flow: Electric-induction green-sand grey iron casting service, measured by accepted blank mass
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `unsd-cpc3-2025`; `jrc-foundries-2024`; `jrc-ilcd-2010`

###### Accepted customer-owned grey iron casting blank (`accepted_blank`)

Physical custody handover measured on the same net accepted mass as the service. Record the customer lot and custody return in the metal ledger and preserve the link to the separately modelled customer material. This row belongs to the physical material account.

- Selected flow: Accepted customer-owned grey iron casting blank
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `jrc-ilcd-2010`

###### Unused customer-owned grey iron furnace charge (`unused_charge_return`)

Include when unused, usable charge physically returns to its owner. Identify original stock and actual return. Distinguish physical return from foundry waste and from delivery of an accepted blank.

- Selected flow: Unused customer-owned grey iron furnace charge
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `jrc-ilcd-2010`

##### Waste flows

###### Grey iron induction furnace slag (`furnace_slag`)

Weigh the actual furnace slag transferred and assay the metallic content needed by the metal balance. Distinguish internal recovery of metal from the remaining residue and document the final receiver.

- Selected flow: Grey iron induction furnace slag
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`

###### Spent green moulding sand (`purged_sand`)

Record only the actual spent sand crossing the foundry boundary. Report weighing, moisture and dry solids and identify disposal or external treatment. Keep unconverted sand stock and internal returns in the sand ledger.

- Selected flow: Spent green moulding sand
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Captured green-sand shake-out filter dust (`captured_dust`)

Include this captured solid when evidenced. Identify the collector, the physical stock and the actual destination. Record other distinct collector residues separately when assayed or sent to another fate.

- Selected flow: Captured green-sand shake-out filter dust
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Rejected grey iron casting sent off-site as waste (`externally_discarded_cast`)

Include only irrecoverable or unaccepted blanks actually moved off-site in a waste transfer. Track internal remelt, separate recovered metal products and customer custody separately with the corresponding measured transfer status.

- Selected flow: Rejected grey iron casting sent off-site as waste
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `jrc-ilcd-2010`

###### Furnace cooling circuit blowdown wastewater (`cooling_blowdown`)

Include only if liquid is discharged to treatment from the cooling circuit. Record actual water mass, transfer and treatment path. Direct releases to receiving water require applicable elementary species and actual monitoring conditions.

- Selected flow: Furnace cooling circuit blowdown wastewater
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

##### Elementary flows

###### Carbon monoxide to air (`carbon_monoxide`)

Quantify measured, representative carbon monoxide from actual pouring, cooling, shake-out or ancillary combustion sources, separating monitored outlets and fugitive estimates. Count carbon monoxide captured in a measured common-outlet total once.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Fossil carbon dioxide to air (`fossil_co2`)

Assign only measured or otherwise evidence-supported carbon dioxide whose fossil origin is established for the actual casting and ancillary combustion. Apply calc_ancillary_gas_release to actual firing with evidenced fossil origin and reconcile with casting sources and common-outlet readings. Disclose separate source and accounting basis for other carbon fractions.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Methane from actual ancillary gas firing (`gas_combustion_methane`)

Use for actual gas-fired ancillary equipment when representative firing exhaust or a compatible combustion factor supports methane. Track evidenced unburned gas losses and their actual fate separately.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributed mass of the released species by positive net first-accepted blank mass of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `site_ancillary_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitrous oxide from actual ancillary gas firing (`gas_combustion_nitrous_oxide`)

Use for actual ancillary gas firing when measured or supported on the actual equipment, firing duty and control basis. Keep the substance distinct from nitrogen oxides as NO2.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributed mass of the released species by positive net first-accepted blank mass of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `site_ancillary_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitrogen oxides from actual ancillary gas firing (`gas_combustion_nox`)

Use for evidenced ancillary gas firing and a source result reported or compatibly converted as NO2. Keep casting-source records and combustion-source records distinct before aggregation by compatible basis.

- Selected flow: Nitrogen oxides as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributed mass of the released species by positive net first-accepted blank mass of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `site_ancillary_gas`
- Sources: `epa-ap42-natural-gas-combustion`

###### Formaldehyde measured from green-sand operations (`green_sand_formaldehyde`)

Use when site records identify formaldehyde in an attributable outdoor release from uncored green-sand pouring, cooling or shake-out. Use representative species-specific measurements for the actual outlet or source.

- Selected flow: Formaldehyde to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributed mass of the released species by positive net first-accepted blank mass of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `site_green_sand_species`
- Sources: `epa-iron-foundry-pcs-2012`; `eu-foundries-bat-2024`

###### Phenol measured from green-sand operations (`green_sand_phenol`)

Use when site records specifically identify phenol at an attributable outdoor release from the uncored green-sand operations. Preserve detection limits and avoid inferring phenolic binder or borrowing its BAT values.

- Selected flow: Phenol to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributed mass of the released species by positive net first-accepted blank mass of the same cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `site_green_sand_species`
- Sources: `epa-iron-foundry-pcs-2012`

###### Benzene to air (`benzene`)

Quantify benzene conditionally from representative sampling or a separately supported site method for the actual mould additives and controls. Keep any below-quantification result with its method limit.

- Selected flow: Benzene to air
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Toluene to air (`toluene`)

Use only when actual mould additives or measurements make this species relevant. Maintain the measured speciation, and disclose whether an aggregate VOC test already includes the constituent.

- Selected flow: Toluene to air
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

###### Airborne particulate matter at or below 10 μm aerodynamic diameter (`pm10`)

Use only with compatible size-fraction measurement or documented inference with uncertainty. Where only filterable total dust is monitored, retain the observed metric in the ledger until a compatible exchange is justified. Exclude captured solids and avoid adding overlapping particulate fractions.

- Selected flow: Airborne particulate matter at or below 10 μm aerodynamic diameter
- Flow property / unit: Mass / kg
- Amount rule: Use the measured and attributed site quantity normalized once by the matched accepted mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-foundries-2024`; `eu-foundries-bat-2024`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `al_subdivide` | processing and shared equipment | Directly trace each heat, job, sand lot, return and cleaning operation where feasible. Submeter electricity and controls. For indivisible shared loads, use a measured driver that tracks the exchange, such as measured power multiplied by operating duration or a demonstrated proportional load. Compare assigned totals to the site meter and disclose driver, alternatives and uncertainty. Accepted mass may allocate a physically comparable shared load only when its proportionality is demonstrated. | `jrc-ilcd-2010`; `jrc-foundries-2024` |
| `al_rework` | remelt, rejects and idle work | Carry first-pass rejects, rework, idle, startup and shutdown through their material and burden ledgers. Retain original heat and return links and attribute each remelt's incremental load to the receiving operation once. Transfer documented inherited burdens with stocks crossing the period and record first acceptance only once. Assign terminal rejects and dedicated failed runs to the responsible contract or comparable service cohort. If a period has no accepted output, retain the burdens with the identified cohort or disclose the failed job separately; calculate no unit result for that period. | `jrc-foundries-2024`; `jrc-ilcd-2010` |
| `al_residues` | external metal, slag, dust and sand | Establish legal transfer status, owner, mass, receiving fate and any distinct co-function. Internal metal or sand returns create no sale or credit. Waste sent off-site retains attributable handling and treatment duties. An actual secondary output or recovery co-function requires an explicit allocation or recycling approach consistent with the intended study and transfer condition. A positive scrap price alone does not establish avoided virgin metal or a zero-burden input. | `jrc-foundries-2024`; `jrc-ilcd-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These collections produce the physical and service accounts. Keep the recorded calibration, source documents, sample scope and actual units as evidence for future native exchange binding.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `site_acceptance` | `casting_route` | Service acceptance and customer-material handover | Contract, inspection, weighing and custody records | Contract and owner, blank drawing and physical state, inspection specification and results, scale ID, net mass, first acceptance and custody handover, customer lot, heat, mould batch and rejection or rework disposition | Link recorded inspection, weighing, acceptance and handover to each customer lot, heat and mould batch. | kg net accepted blank | Each lot | Matched acceptance cohort through first acceptance, with delivery releases and subsequent returns retained in the trace | Same foundry | Sum unique accepted net masses. Track delivery releases and subsequent returns without counting past service again. | Contract and ownership evidence, drawing and physical-state evidence, inspection results, scale calibration and custody handover record |
| `site_metal` | `casting_route` | Metal stock, processing and transfer | Stock, weighing, chemistry and transfer records | Opening and closing customer charge, furnace heel, work in process and internal return stock by owner and lot, external receipt and withdrawal weights, tapped and poured weights, rejects, gates, risers, spill, slag and captured metal-bearing dust | Record stock by owner and lot, weigh receipts, withdrawals, tapped and poured metal, and preserve chemistry reports and assays where needed. | kg for metal weights and recorded assay units | Each receipt, heat, return and transfer | Opening and closing stock and the receipt, heat, return and transfer histories matched to acceptance | Foundry casting route and associated stocks and transfers | Match customer lots and acceptance history. Cancel internal transfers only after reconciling age, custody and amounts. | Chemistry reports, assays where needed, and external transfer documents |
| `site_sand` | `casting_route` | Sand stocks, make-up, reuse and discard | Batch, stock and waste-transfer records | Opening and closing conditioned sand and mould stock, weighed silica and bentonite additions, actual additive identities, water, batch moisture or dry solids, shake-out return, sand purge, adhering sand and captured dust | Weigh silica and bentonite additions. Record stock changes, actual additives and water, batch moisture or dry solids, and return and discard quantities. | kg on stated wet or dry mass basis, with actual water and moisture units recorded | Each sand make-up batch and stock or transfer interval | Opening and closing stock, make-up batches and matched stock and transfer intervals | Same casting line | Separate wet and dry values, return sand and separated iron. | Batch and stock readings, moisture or dry-solids evidence and actual waste manifests |
| `site_energy` | `casting_route` | Metered electricity and any auxiliary fuel | Incomer, submeter and fuel records | Meter IDs, coverage, reading times and raw kWh or kW time series, heat or product IDs, operating state and coverage of holding, cooling, sand plant, shake-out, cleaning, extraction and set-up or downtime, and metered quantity and reference conditions for any actual auxiliary fuel | Keep timed incomer and submeter readings and link coverage to heats or operations. Preserve actual auxiliary fuel readings and reference conditions. | kWh or kW for raw electricity records and the metered unit for actual auxiliary fuel | Each heat or interval supported by the instrument | Timed readings covering the documented operating states and operations, including set-up or downtime | Casting-line submeters and the site incomer | Reconcile line submeters to the site total, separating other routes and isolating estimated allocations. | Meter IDs, stated coverage, reading times, calibration and any fuel reference conditions |
| `site_consumables` | `casting_route` | Alloy additions, cleaning media and linings | Supplier, receipt, consumption and stock records | Supplier and specification, receipts, actual usage or stock changes, as-received and relevant dry mass of alloy additions, cleaning media and furnace or ladle lining | Record actual usage or stock change from receipt, material and usage records. | kg as received and on the applicable dry basis | Direct additions by heat and other usage by documented maintenance batch or campaign, with no fixed interval specified | Matched heats or documented maintenance and production periods | Casting operations served by the recorded consumables | Match direct additions to heats and allocate documented maintenance batches or campaigns to the operations served. Avoid counting assay fractions as separate purchases. | Supplier and material specification, receipt and usage or stock records |
| `site_air_waste` | `casting_route` | Air releases and captured residues | Sampling, monitoring, residue weighing and treatment records | Sampling location, phase and load, controls, dates and method, analyte and fraction, detection limits, paired flow and concentration, wet or dry and volume reference state, corresponding runtime, fugitive basis and captured-residue weights | Sample representative operations stratified by phase or control state. Pair flow and concentration and retain actual runtime, fugitive estimation basis and captured-residue weights. | Recorded concentration, flow and operating-time units and kg residue mass | Representative operations by phase or control state, with no fixed sampling interval specified | Corresponding monitored operating times within the same period, with coverage gaps disclosed | Same casting line and recorded sampling locations and controls | Reconcile net releases and captured residues separately. State gaps for unmonitored sources and nonrepresentative sampling. | Sampling dates and method, detection limits, reference state, fugitive estimation basis and treatment receipts |
| site_ancillary_gas | casting_route | Ancillary supply, fuel burned and release | Supply and burner meter, operating and monitoring logs and applicable factor documentation | supply, equipment, outlet and heat IDs, grade and composition, metering window, standard-volume temperature and pressure or heating-value basis, firing times and load, controls, nonburn fates, measured release or factor and source category | Align gas supply, active firing and heat records and reconcile downstream purge, bypass, return and losses. Verify emissions measurement and coverage or the factor's fit to operation. | kg or convertible standard m³ or MJ, and kg emission | Each traceable operation interval | Firing, rework and carryover matched to acceptance cohort | Actual gas-fired ancillary device and associated outlet | per 1 kg reference flow | Meter checks, gas supply and composition records and operating and release coverage evidence |
| site_green_sand_species | casting_route | Formaldehyde and phenol from uncored green sand | Mould batch and site air sampling records | mould recipe and batch, heat and stage, source, capture and control state, analyte, method, detection limit, concentration, paired gas volume or flow, wet or dry and reference conditions, runtime | Match speciated measurements to the actual mould route, release point, operating state and compatible air volume. Record fugitive coverage and monitoring gaps. | Documented concentration, gas volume and time, or measured kg released | Each representative operating interval and outlet | Corresponding pouring, cooling and shake-out and matched acceptance cohort | Declared line and actual outdoor outlet or verified fugitive source | per 1 kg reference flow | Speciation method and detection limits, paired gas flow, and attribution evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_cohort` | accepted cohort and shared loads | Match charge IDs, heats and mould batches to unique first acceptances and apply rework/stock carryover before normalization. Compare observed and assigned period load by exchange, including the vectors assigned to opening/closing work and separate jobs. | site_acceptance; site_metal; site_sand; site_energy; site_consumables; site_air_waste | Accepted kg and once-attributed exchange numerators | `jrc-foundries-2024`; `jrc-ilcd-2010` |
| `calc_metal` | metal ledger | Compare external metal inflow plus opening metal stocks with closing metal stocks, net accepted blank mass, externally returned unused charge/rejects and metallic or elemental contents of measured losses and residues. Reconcile the tracked metal basis and record the residual and uncertainty. Use assays for relevant elemental closure where oxidation, carbon loss or slag mineral content would otherwise distort a gross-mass comparison. For diagnostics, report accepted net kg divided by measured poured kg on the same tracked cohort. Keep the actual tapped and poured masses visible and identify all repeated melts or pours included in the diagnostic denominator. | site_metal; site_acceptance; site_air_waste | Metal closure and observed accepted-to-poured mass ratio | `jrc-foundries-2024` |
| `calc_sand` | moulding sand ledger | On a common dry basis compare opening sand solids plus fresh solids with closing sand solids, actual purge, weighed/assayed captured solids and adhering material. Track measured binder degradation and other supported losses where material. Report unresolved balance and moisture separately. | site_sand; site_air_waste | Sand closure, makeup and discard by route with remaining gaps | `jrc-foundries-2024`; `eu-foundries-bat-2024` |
| `calc_electricity` | electrical work | Use meter differences or observed power integrated over the same interval. Reconcile non-overlapping submeter totals plus demonstrated shared and unassigned loads with the incomer difference. Assign substantiated shares to eligible heats/operations and transfer the matched burden with work in process. Quantify observed meter residual and uncertainty. Preserve MJ and the original readings in kWh when applicable. | site_energy; site_acceptance | Matched site electricity and unassigned residual | `jrc-foundries-2024`; `eu-foundries-bat-2024` |
| `calc_emission` | measured channelled air emissions | Multiply paired concentration in mg per reference cubic metre by gas flow in equivalent reference cubic metres per hour and matched operating hours, then multiply by 0.000001 to obtain kg. Sum compatible intervals. Apply a separately justified estimate and uncertainty for fugitive releases. Do not add nested particulate fractions or species already represented by an aggregate. | site_air_waste; site_energy | Attributable kg released by analyte, outlet and interval | `jrc-foundries-2024`; `eu-foundries-bat-2024` |
| `calc_service` | inventory exchanges | Divide the attributed exchange quantity by accepted net blank kg of the same cohort exactly once. Preserve the raw quantity and separate physical customer-transfer view. Do not divide by charged, poured, shipped or gross casting mass. With zero accepted kg retain the load and withhold a normalized result. | Accepted cohort and attributed numerators from calc_cohort | Exchange per 1 kg reference flow | `jrc-ilcd-2010` |
| calc_ancillary_gas_balance | `natural_gas` | Reconcile opening stock and supply against fuel burned, other uses, documented nonburn losses, returns and ending stock on a common basis. Use burner readings as burn only during evidenced active firing with downstream nonburn fates resolved. Assign fuel burned and documented attributable losses to supply and trace loss fate separately. | site_ancillary_gas; site_acceptance | Attributed kg of supply and actual burn by equipment and interval | `epa-ap42-natural-gas-combustion`; `jrc-ilcd-2010` |
| calc_ancillary_gas_release | Air releases from gas firing | Use representative measured mass for the same outlet, species and interval, or derive it under calc_emission. For gaps, multiply actual fuel burned by a factor matched to equipment, fuel, load and controls after converting to its standard volume or higher/lower heating-value basis. Count the combustion fraction already covered by a measured common outlet once and trace it separately from casting sources and gas controls. Use supply-only background when compiling direct firing releases separately. Track nonburn loss fate separately and leave missing evidence unresolved. Normalize under calc_service. | site_ancillary_gas; site_air_waste; calc_ancillary_gas_balance | Attributed kg released by species, outlet and operating state | `epa-ap42-natural-gas-combustion`; `jrc-ilcd-2010` |
| calc_green_sand_species | `green_sand_formaldehyde`; `green_sand_phenol` | Attribute measured species mass or mass calculated under calc_emission with compatible wet or dry, reference temperature and pressure and, where relevant, oxygen reporting bases. Record detection limits and coverage gaps separately. Exclude estimates based on BAT limits, total VOC or other mould profiles. Normalize under calc_service. | site_green_sand_species; site_acceptance; calc_emission | Outdoor release by species in kg | `epa-iron-foundry-pcs-2012`; `eu-foundries-bat-2024` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_trace` | custody and gate | Verify lot-to-heat-to-mould-to-acceptance trace and identify shared heats and partial acceptance. Record independent grade and dimensional/visual evidence dated to the acceptance cohort. | Signed contract, inspection record, scale log and handover document |
| `dq_close` | physical balances | Compare mass and energy residuals with site measurement uncertainty and disclose causes and unresolved coverage. Never infer a missing destination, yield or emission from a residual alone. | Stock takes, calibration and assay reports, assigned vs. metered load and variance explanation |
| `dq_modes` | representative collection | Characterize operations and emissions during startup, shutdown, normal production, line stops and rework. Document sampling coverage, site supply and emission uncertainty, and partition mixed-route data using demonstrable drivers. | Time logs, meter and monitoring records, performance and waste receipts |
| `dq_native` | concrete dataset exchanges | Verify native identity, state, medium and reference property/unit before binding any row and confirm material and electricity provider consistency. Quantify supported site values and keep identity or measurement gaps explicit. | Direct native records plus site and provider evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | reference and gate | Require contract/customer material ownership, verified route, grey iron grade, matching gate acceptance and physical intermediate classification evidence. Check one service reference and a separate, non-reference material handover. Reject downstream finished-goods or end-use-identifiable blank equivalence. | `unsd-cpc3-2025`; `jrc-foundries-2024` |
| `val_mass` | all inventory rows | Check accepted clean net kg with the correct lot and scope. Recompute the common denominator from unique first acceptances; verify the original scale records and the application of one normalization per row. Check positive accepted kg before reporting a unit result. | `jrc-ilcd-2010`; `jrc-foundries-2024` |
| `val_reconcile` | ledger integrity | Reconcile charge, returns, accepted blanks and documented exits without double counting stock or gates/risers. Check that internal sand is not purchased anew, caught dust is not also emitted, and energy assignment accounts for losses, idle loads and failed work with matching periods. Verify treatment and inherited metal are each joined once in their applicable model. | `jrc-foundries-2024`; `eu-foundries-bat-2024`; `jrc-ilcd-2010` |
| `val_no_defaults` | unresolved and conditional coverage | Require actual values, documented absence or explicit limitations by flow and mode. Keep non-detects with their coverage and quantification limit, and disclose missing measurements. Reject unsupported yields, recipes, generic energy intensity, emission factors derived from BAT limits and avoided-material credit. Require compatible native binding before producing a concrete native dataset. | `jrc-foundries-2024`; `eu-foundries-bat-2024`; `jrc-ilcd-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground casting service; once verified, a secondary dataset for comparable contract foundry work |
| downstream_use | Add to a connected blank model with the customer material supply represented once and actual subsequent operations modelled separately |
| allowed_use | Same service, material class, furnace/mould route, clean unmachined gate and comparable site, period and allocation context |
| excluded_use | Product cradle-to-gate surrogate, cross-grade or cross-route proxy, service-plus-metal result with the customer material added again, impact comparison against finished machined or coated products |
| required_metadata | Contract function and ownership, retained material link, casting grade, site/time, route and gate, unique accepted kg, utility suppliers, measured exchange coverage, physical balance and allocation evidence |
| required_quality_disclosure | Representativeness, measured vs. estimated data, unknown native identities, missing periods/outlets, source and method limits, allocation uncertainties and treatment handoffs |
| update_trigger | Ownership or gate change, process or charge-grade change, change to site, mix, emission controls, waste destination, measurement coverage or allocation basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes (30 June 2025)](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=487), pp. 480, 487–488 | Grey iron casting inclusion and typical inability to identify the intermediate casting by future use under HS; scope distinction from basic metal manufacture, nonferrous casting, forming and standalone recovery |
| jrc-foundries-2024 | official_guidance | [European Commission JRC, Smitheries and Foundries BREF (2024), JRC140209](https://publications.jrc.ec.europa.eu/repository/handle/JRC140209), Fig. 2.5, Table 2.15 and §§ 2.2.4.3.1, 2.2.5.3.1, 2.2.5.5, 2.2.6.1, 2.2.7.1–2.2.7.2, 2.3.1.2, 2.3.2.9, 2.3.8.2, 3.2.1.4.2.1 | Supports unit operations, condition-specific material and energy tracking, sand reuse, measured emissions and yield evidence. Report values have different plant and process bases and are not matched defaults for this service |
| eu-foundries-bat-2024 | official_guidance | [Commission Implementing Decision (EU) 2024/2974, Annex](https://eur-lex.europa.eu/eli/dec_impl/2024/2974/oj/eng), BAT 2, 6, 12, 18, 25, 27 and 30 | Input/output inventory, monitored channelled releases from lost moulds and cleaning, applicable dust capture and green-sand controls. Use process and monitoring distinctions; concentration limits are not per-kg emission factors |
| epa-ap42-natural-gas-combustion | official_guidance | [US EPA AP-42 §1.4, Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §§1.4.3, 1.4.5 and Tables 1.4-1 and 1.4-2 | Actual gas combustion species, influencing conditions and factor bases. Apply factors only when equipment, fuel, operation and controls match. |
| epa-iron-foundry-pcs-2012 | official_guidance | [US EPA draft Emission Estimation Protocol for Iron and Steel Foundries, §5.3.1 and Table 5-3](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101H8DZ.TXT) | Screens formaldehyde and phenol in green-sand pouring, cooling and shake-out. Actual species release requires site data and uses no tabulated profile values. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC, ILCD Handbook, General Guide for LCA, detailed guidance (2010)](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157), §§ 6.4 and 7.9 | Functional unit and matching reference flow, subdivision and justified treatment of multifunctional exchanges |
