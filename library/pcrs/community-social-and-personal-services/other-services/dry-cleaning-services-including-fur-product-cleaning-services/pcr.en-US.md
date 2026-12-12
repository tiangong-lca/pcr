---
pcr_id: pcr.community-social-and-personal-services.other-services.dry-cleaning-services-including-fur-product-cleaning-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Closed-loop perchloroethylene dry cleaning of apparel

## 1. Scope and Applicability

This PCR covers a staffed commercial garment-care service for ordinary fabric apparel whose care instructions and condition support perchloroethylene cleaning. The same closed-loop dry-to-dry machine solvent-cleans, extracts and dries the load. The route requires a refrigerated condenser and an integral non-vented activated-carbon stage for residual drum vapor, with verified solvent filtration, distillation and liquid-phase water separation. Staff inspect and, where appropriate, spot-treat the garments, then inspect and finish the cleaned load for handover. A NIOSH field study documented this equipment family in operating shops in the United States; the Dry Cleaning Depot survey documented real garment loads, a dry-to-dry machine, recirculating carbon treatment reported by the operator, and separate exhaust hoods over spotting and pressing. A second field study describes actual closed-loop PCE garment cleaning with pre-spotting, filter/distillation and steam pressing. Sources: `niosh-depot`; `habib-pce-field`; `epa-pce-technology`.

The route applies to a documented facility and period where this solvent and operating route were eligible. Declare the legal and equipment context of the reporting interval, including any phaseout or site restrictions relevant to reuse. The United States has adopted a PCE dry-cleaning phaseout. No future availability or regulatory compliance may be inferred from this PCR or its field examples. Require contained collection of PCE-bearing process wastes and separator water for documented offsite treatment. Exclude fur and leather, upholstery and industrial wipes, professional aqueous wet cleaning (97130), pressing-only orders (97140), self-service laundry (97110), open/vented and transfer-machine routes, and other cleaning solvents including hydrocarbon or silicone. A small amount of aqueous spotting aid or a finishing press in an otherwise eligible job is part of that solvent-cleaning service. Sources: `unsd-cpc3-drycleaning`; `epa-pce-phaseout`; `epa-pce-waste`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.dry-cleaning-services-including-fur-product-cleaning-services |
| classification_refs | CPC 3.0 97120, narrower. UNSD includes dry cleaning of apparel and other textile, fur and leather articles. |
| covered_products | Attended garment dry-cleaning service using perchloroethylene in a single closed-loop machine with refrigerated condensation and non-vented secondary carbon adsorption. |
| excluded_products | Aqueous wet cleaning, separate pressing, other solvents or machine control designs, fur/leather and other out-of-scope article types, untreated outlet of process contact water, and stand-alone offsite cleaning or delivery. |
| representative_product | One accepted garment service cohort for PCE-compatible ordinary fabric apparel, such as eligible woven trousers and jackets, with documented treatment and release criteria. |
| production_route | Receipt and care/condition check → eligible sorting and actual spotting → closed-loop PCE cleaning, spin extraction and drying → solvent recovery and residue handling → quality check, necessary finishing, and garment handover. |
| market_state | Completed service at the operator's handover point for customer-owned garments, already handed back to the customer or its nominated agent. Waiting garments are tracked as unfinished stock. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Return PCE-cleaned apparel to the contracted garment-care condition at the operator's declared handover point. |
| How much | Service for 1 kg of accepted apparel on its observed dry intake mass basis before processing, net of hangers and carriers. |
| How well | Confirm care compatibility before processing. On completion, inspect for agreed stain outcome, dryness, garment integrity and necessary shape/appearance restoration, and record accepted exceptions and actual release. Use garment-specific checks with controlled basis for material or trim changes. The presence of an end-of-cycle vapor signal identifies a control state. It does not establish cleanliness or garment solvent residue. |
| How long or cycle | One documented order history from inspection and weighing through release including actual pretreatment, drying/finishing, recleaning and time held on site. Attribute aborted or rejected jobs to the contemporaneous route burden without counting them as service output. |
| reference_flow_link | `accepted_apparel_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed closed-loop perchloroethylene apparel dry-cleaning service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Site and operating interval; article and fibre class; care and soil conditions; dry-intake mass and tare method; batch and order tracking; PCE grade and delivered quantities; machine model and refrigerant; condenser and carbon control state; operating and repeat cycles; actual spotting and finish; garment release condition and holding time; air outlet and retained garment solvent measures; contact water and residue destination; asset lifetime attribution and data coverage. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `intake_and_acceptance` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use a calibrated scale before solvent, steam or spot treatment and subtract measured carriers and tags if part of the tare. Use dry-as-received garments with the documented ambient or conditioning convention. Identify any stock held across periods and use the linked intake weights of the same released articles, counting each only once. Any damp, pre-soaked or untraceable intake belongs outside the accepted cohort. |
| `liquid_identity_and_mass` | solvent, spot chemicals, separator water and residues | Mass | kg | Use tetrachloroethylene (PCE, CAS 127-18-4) as species identity. If only volume is available, convert using documented liquid density at the measured condition. For waste use weighed stream mass or the measured volume and matched composition/density, then calculate its PCE content from representative concentration on the same wet basis. Never substitute the weight of waste for its solvent mass or group PCE with trichloroethylene. |
| `air_basis` | solvent and other airborne emissions | Mass | kg | Integrate mass concentration against matching net exhaust or other documented release volume and time. Convert any volume-based gas concentration using its measured gas conditions and molecular identity. Normalize mass, not ppm or personal exposure. Separate incoming outdoor background where relevant and retain uncertainty and below-detection handling. |
| `utility_basis` | heat, steam and electrical equipment | Energy | MJ | Convert delivered electricity at exactly 3.6 MJ/kWh. For supplied steam determine net delivered enthalpy from metered steam and measured supply/return conditions. Where the plant makes steam, count its generation utilities and water and use internal heat only as an allocation/activity measure. Record measured utility evidence rather than installed nameplate power. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned, dry-as-received fabric apparel identified on receipt and checked against the selected PCE route and documented release criterion. |
| starting_condition_role | Establishes the order, garment class, net intake basis and any incoming contaminant or solvent carry-in. The cleaning service allocates no upstream clothing manufacture to the reused article. |
| product_classification_scope | Attended solvent dry cleaning of eligible apparel, including integrated preparation and necessary finishing, in an evidenced non-vented dry-to-dry control configuration. |
| recursive_input_rule | Recleaning the same article is a repeat processing event within the route. An externally cleaned batch is a separately performed service; this PCR requires in-house traceability of the core cycle and must segregate any such outsourcing. |
| upstream_dataset_requirement | Link actual solvent grade, treatment additives, utility and material supplies, equipment manufacture and replacement, and waste transport with documented disposal or recovery. Track PCE mass that accompanies garment return for consistent downstream fate. |
| disclosure | Facility, period, garment care and intake and exit conditions, recovery and vapor control coverage, net solvent and stock basis, product carryout, air and waste analyte coverage, receiving treatment, exclusions and failed-job allocation. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `garment_route_boundary` | all eligible jobs | Include intake sort, affinity and stain check, documented pre-spotting, manual handling, one enclosed cleaning/extraction/drying route, recovery, release assessment, actual necessary steam or pressing, packaging and onsite holding pending handover. Include attributed retries and failures. Verify solvent compatibility for garment fabric, dyes, trims and care label. Exclude consumer travel, unrelated repair/alteration, manufacture and use of the garments and separate pressing/wet cleaning. | `unsd-cpc3-drycleaning`; `habib-pce-field`; `iso-pce-care` |
| `closed_loop_cut` | process circulation and utilities | Trace the in-machine loop from cleaning/extraction to filtration or still purification, from drying to condenser, and from vapor polishing/desorption to recovered liquid and the phase separator where installed. Match recovered PCE mass and quality at the relevant internal return, and confirm actual operation of each control. Declare separate steam demand, cooled-water makeup, refrigeration, standby and no-load conditioning. Total circulating solvent is throughput only and the recurring return offsets matching internal withdrawals in the service inventory. | `epa-pce-process`; `epa-pce-technology`; `niosh-depot` |
| `site_air_cut` | air from spotting, machine, holding and finish | Follow PCE from fill/transfer, machine seals and door events, still and waste handling, spot treatment, pressing and garment holding to actual outdoor release. Include captured hood or enclosure exhaust, diffuse exit routes and abnormal releases if they occurred in the reporting period. Internal vapor before treatment and workplace or breathing-zone concentrations are diagnostic observations. Report air mass crossing the facility boundary once per named species and split independently observed distinct outlets. Count residual PCE leaving on released garments as product carryout, separate from measured onsite air. | `epa-pce-process`; `epa-pce-technology`; `niosh-depot`; `epa-fabric-retention` |
| `contained_residue_cut` | PCE-bearing contact water and residues | Weigh still bottoms, spent filter cartridges, filter cake, carbon media, contaminated lint and any liquid solvent sent out individually when generated. Count the aqueous PCE from washer/dryer condensate separation or carbon regeneration only once in the measured contact-water stream, including actual contained spot runoff using a separate stream where handled apart. Link classified wastes and receiving record to specific treatment, reclamation or disposal with transport. Keep gross waste and its measured PCE content separate. The eligible route uses contained collection and offsite treatment of PCE-bearing contact water. Uncontrolled direct releases require documented receiving media and evaluation against applicability. | `epa-pce-waste`; `epa-pce-process` |
| `ancillary_and_extension_cut` | capital, supporting materials and unlisted exchanges | Include allocated manufacture, installation, repair, replacement and retirement of the cleaner, condenser, adsorption/recovery equipment, finishing equipment and site infrastructure, avoiding nested component duplicates. Include actual packaging return/waste, ventilation and work consumables. Add a separately identified flow and quantity method for each verified material solvent, spotting constituent, refrigerant, packaging component and environmental release absent from the illustrations. Follow actual incidental PCE releases to each environmental compartment if in scope and disclose any contamination or remediation outside the routine service boundary. | `ilcd-allocation`; `epa-pce-technology`; `epa-pce-waste` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `receive` | Intake, inspection and localized spot treatment | required | Inspect every eligible order. Spot-treat only with evidence of stain, garment and actual product used. | foreground preparation | per reference flow |
| `cycle` | Single-drum PCE wash, extraction and controlled dry | required | Use one eligible closed-loop machine with operating condenser and carbon device. Include repeats and startup. | foreground garment treatment | per reference flow |
| `reclaim` | Solvent purification, reuse and controlled residue handoff | required | Verify actual liquid filtration, distillation, condensate separation and subsequent return. Characterize residues at the disposal boundary. | solvent loop and waste separation | per reference flow |
| `finish` | Acceptance, finishing and release | required | Verify actual release; include steam or shaping only where performed and correlate hold time with PCE carryout. | foreground reference output | per reference flow |
| `support` | Whole-site air, enabling utilities and capital | required | Attribute real air losses and site utilities to the declared service; record the asset service life scope. | foreground environmental release and capital | per reference flow |

Cards are single material, utility, waste or elementary exchanges. Internal garment and solvent transfers preserve both measured counterpart identities. Waste composition is recorded as an attribute of its bulk transfer; it is not a duplicate environmental release.

### Process: Intake, inspection and localized spot treatment (`receive`)

#### Inputs

##### Product flows

###### Dry-as-received customer fabric apparel (`incoming_apparel`)

Weigh identifiable garments before spot treatments or steam, net of carriers. Record carry-in PCE separately if the garments have identifiable residuals.

- Selected flow: Dry-as-received customer fabric apparel
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_orders.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `unsd-cpc3-drycleaning`; `habib-pce-field`

###### Supplied tap water (`spot_water`)

Count only measured water from an actual localized spotting or pad-rinse operation. Trace captured runoff.

- Selected flow: Supplied tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_supplies.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplies`
- Sources: `habib-pce-field`

###### Aqueous textile spot-remover formulation (`spot_aqueous_formulation`)

Record each actually applied formulation by supplier and product. If its upstream is compiled from constituents, record each known substance with composition evidence and reconcile to the same dose.

- Selected flow: Aqueous textile spot-remover formulation
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_supplies.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplies`
- Sources: `habib-pce-field`

###### Tetrachloroethylene spot-cleaning solvent (`spot_pce`)

Only when actual spotting uses this identified compound. Measure net transfer from supply stock and separate internal dosing from new site purchases.

- Selected flow: Tetrachloroethylene spot-cleaning solvent
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_solvent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent`
- Sources: `epa-pce-phaseout`; `habib-pce-field`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Apparel cleared for PCE cleaning (`sorted_apparel_out`)

Carry traceable prechecked or spot-treated garments into the specific eligible batch, linked to the dry intake and any actual measured transfer weight.

- Selected flow: Apparel cleared for PCE cleaning
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_orders.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `habib-pce-field`

##### Waste flows

###### PCE-bearing spotting rinse liquid (`spot_pce_rinse`)

When collected separately from separator water, measure this waste and its PCE content and confirm the contained treatment destination.

- Selected flow: PCE-bearing spotting rinse liquid
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residue`
- Sources: `epa-pce-waste`

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Single-drum PCE wash, extraction and controlled dry (`cycle`)

#### Inputs

##### Product flows

###### Apparel cleared for PCE cleaning (`sorted_apparel_in`)

Match sorted_apparel_out for the same garments and batch, including documented reprocessing identities without doubling intake weights.

- Selected flow: Apparel cleared for PCE cleaning
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_orders.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `habib-pce-field`

###### Recovered tetrachloroethylene (`recirculated_pce_in`)

Match uniquely metered or otherwise documented recovery return to reclaim_pce_out. Exclude repeatedly circulated quantities from purchased PCE.

- Selected flow: Recovered tetrachloroethylene
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_solvent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent`
- Sources: `epa-pce-process`

###### Delivered grid electricity (`cycle_electricity`)

Meter actually attached drum, pumps, control, fans and refrigerated condensation, including idle and no-load conditioning when applicable. Separate other equipment meters.

- Selected flow: Delivered grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `epa-pce-technology`; `niosh-depot`

###### Purchased process steam (`cycle_steam`)

Include purchased steam only where delivered for the same drum's actual heat duty. Account for measured steam state and return; locally generated steam stays internal.

- Selected flow: Purchased process steam
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `epa-pce-process`

###### Supplied tap water (`cycle_charge_water`)

Measure water deliberately dosed as part of the solvent charge; separate process, cooling and utility water.

- Selected flow: Supplied tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_supplies.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplies`
- Sources: `epa-pce-process`

###### PCE-compatible dry-cleaning detergent formulation (`cycle_detergent`)

Measure actual dose of each identifiable formulation including later top-up. Segregate water/solvent components in the formulation and avoid duplicate purchase inventory.

- Selected flow: PCE-compatible dry-cleaning detergent formulation
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_supplies.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplies`
- Sources: `epa-pce-process`

###### Dry-cleaning grade tetrachloroethylene (`pce_makeup_in`)

Account for actual virgin solvent drawn for the cleaning system, separately from spotting use. Reconcile all site supplier receipts, allocated draw and stock. Fresh and externally recycled sources with different production origins use separate inventory rows; internally recovered solvent never enters this row.

- Selected flow: Dry-cleaning grade tetrachloroethylene
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_solvent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent`
- Sources: `epa-pce-process`; `epa-pce-technology`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Extracted PCE cleaning liquor (`extracted_pce_out`)

Track extracted cleaning liquor to measured or reconciled filtration/still feed in the actual circulation loop. Identify carrier liquid and PCE fraction.

- Selected flow: Extracted PCE cleaning liquor
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_solvent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent`
- Sources: `epa-pce-process`; `habib-pce-field`

###### PCE-bearing dryer-recovery condensate (`dryer_condensate_out`)

Track condenser-recovered liquid delivered to the separation train. When carbon desorption condensate takes a separate route, record it as a separate transfer with its measured solvent content.

- Selected flow: PCE-bearing dryer-recovery condensate
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_solvent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent`
- Sources: `epa-pce-process`; `epa-pce-technology`

###### PCE-cleaned apparel from the drum (`dry_cleaned_apparel_out`)

Record transferred garment quantity and identity on unloading, including the dry cycle and any hold or second process. Track physical mass with associated solvent sampling where needed.

- Selected flow: PCE-cleaned apparel from the drum
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_orders.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `habib-pce-field`; `epa-fabric-retention`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Solvent purification, reuse and controlled residue handoff (`reclaim`)

#### Inputs

##### Product flows

###### Extracted PCE cleaning liquor (`extracted_pce_in`)

Match extracted_pce_out at the filtration or purification boundary and account for short-term vessel stocks.

- Selected flow: Extracted PCE cleaning liquor
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_solvent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent`
- Sources: `epa-pce-process`; `epa-pce-waste`

###### PCE-bearing dryer-recovery condensate (`dryer_condensate_in`)

Match dryer_condensate_out before water separation and distinguish free solvent and aqueous transfer.

- Selected flow: PCE-bearing dryer-recovery condensate
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_solvent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent`
- Sources: `epa-pce-process`

###### Delivered grid electricity (`reclaim_power`)

Meter recovery and separation equipment, including distillation or adsorber regeneration if separately powered. Do not duplicate integrated cycle equipment.

- Selected flow: Delivered grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `epa-pce-process`

###### Purchased process steam (`reclaim_steam`)

Where used, identify actual imported steam for still or carbon regeneration. Reconcile with utility allocations and condensate route.

- Selected flow: Purchased process steam
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `epa-pce-process`

###### Activated carbon (`adsorber_carbon`)

Use documented fresh carbon replacement mass and installation period. Retain regenerations and any service-provider allocation record.

- Selected flow: Activated carbon
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_supplies.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplies`
- Sources: `epa-pce-technology`; `epa-pce-waste`

###### Dry-cleaning solvent filter cartridge (`filter_cartridge_input`)

Audit each installed cartridge for actual configuration and weigh or recover net supplier mass. Keep adsorbent or other media separately when supplied independently.

- Selected flow: Dry-cleaning solvent filter cartridge
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_supplies.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplies`
- Sources: `epa-pce-waste`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Recovered tetrachloroethylene (`reclaim_pce_out`)

Measure the purified solvent returned to the cycle system on the same PCE composition basis as recirculated_pce_in. Attribute any newly purchased makeup separately.

- Selected flow: Recovered tetrachloroethylene
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_solvent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_solvent`
- Sources: `epa-pce-process`; `epa-pce-waste`

##### Waste flows

###### PCE-bearing separator contact water (`pce_separator_water`)

Measure post-separator aqueous stream, including any verified condensate routed to it. Verify contained offsite transfer and use wet-basis PCE assay; record free solvent phase separately.

- Selected flow: PCE-bearing separator contact water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residue`
- Sources: `epa-pce-process`; `epa-pce-waste`

###### PCE-bearing distillation still bottoms (`pce_still_residue`)

Weigh withdrawn still bottoms with a content result representative of the removed lot, transfer and treatment record. Avoid counting material recirculated inside the still.

- Selected flow: PCE-bearing distillation still bottoms
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residue`
- Sources: `epa-pce-process`; `epa-pce-waste`

###### PCE-bearing solvent filter cake (`pce_filter_cake`)

Include separately collected muck or filter cake actually discharged. When recovered before collection, use the retained residue after recovery and reconcile separated solvent.

- Selected flow: PCE-bearing solvent filter cake
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residue`
- Sources: `epa-pce-waste`

###### Spent PCE-bearing filter cartridge (`pce_spent_filter`)

Record drained spent cartridges separately from separated filter solids, using actual weighing and PCE characterization.

- Selected flow: Spent PCE-bearing filter cartridge
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residue`
- Sources: `epa-pce-waste`

###### Spent PCE-bearing activated carbon (`pce_spent_carbon`)

Record spent carbon only as it leaves the system for verified replacement or reclamation. Regeneration that returns carbon to operation remains internal.

- Selected flow: Spent PCE-bearing activated carbon
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residue`
- Sources: `epa-pce-technology`; `epa-pce-waste`

###### PCE-bearing garment lint (`pce_contaminated_lint`)

Weigh lint removed from the trap as its own collected stream where separated. Retain any measured PCE fraction and document aggregation if packaged with another residue.

- Selected flow: PCE-bearing garment lint
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residue`
- Sources: `epa-pce-waste`

###### Spent liquid tetrachloroethylene cleaning solvent (`pce_spent_solvent`)

Weigh actual liquid that leaves for external treatment or reclamation. Retain composition and recovery destination. Recorded in-process purified solvent stays internal.

- Selected flow: Spent liquid tetrachloroethylene cleaning solvent
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residue`
- Sources: `epa-pce-waste`

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Acceptance, finishing and release (`finish`)

#### Inputs

##### Product flows

###### PCE-cleaned apparel from the drum (`dry_cleaned_apparel_in`)

Match dry_cleaned_apparel_out by job and processing history. Link any failed finishing outcome to later repeat or rejection.

- Selected flow: PCE-cleaned apparel from the drum
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_orders.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_orders`
- Sources: `habib-pce-field`

###### Delivered grid electricity (`press_power`)

Meter actually used equipment, vacuum and pressing auxiliaries. Allocate attributable standby; exclude separately sold pressing activity.

- Selected flow: Delivered grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `habib-pce-field`; `niosh-depot`

###### Purchased finishing steam (`press_steam`)

Meter actual purchased steam for finishing linked to the cleaned items. Allocate onsite steam as internal with generating resources recorded at supply.

- Selected flow: Purchased finishing steam
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `habib-pce-field`

###### Low-density polyethylene garment bag (`garment_bag`)

Only if material identity is verified and actually supplied to the customer. Record net weight issued and treat returned reusable packaging on its demonstrated use basis.

- Selected flow: Low-density polyethylene garment bag
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_supplies.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplies`
- Sources: `habib-pce-field`

###### Steel wire clothes hanger (`handover_hanger`)

Model the issued steel wire hanger on its weighed mass, with actual return/reuse basis. Other material or component identities require separate rows.

- Selected flow: Steel wire clothes hanger
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_supplies.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_supplies`
- Sources: `habib-pce-field`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Completed closed-loop perchloroethylene apparel dry-cleaning service (`accepted_apparel_service`)

Reference amount 1 kg of the accepted linked garment cohort measured dry at intake. Retain pickup evidence and any documented solvent carryout on these garments as a quantity attribute.

- Selected flow: Completed closed-loop perchloroethylene apparel dry-cleaning service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_orders`
- Sources: `unsd-cpc3-drycleaning`; `iso-pce-care`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Whole-site air, enabling utilities and capital (`support`)

#### Inputs

##### Product flows

###### Delivered grid electricity (`facility_power`)

Record actual attributable local exhaust, general ventilation, lighting, cooling water pumps and shop control after subtracting separately metered equipment.

- Selected flow: Delivered grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `niosh-depot`; `ilcd-allocation`

###### Supplied tap water (`plant_makeup_water`)

Measure makeup for actual separate cooling or steam production on its own supply branch. Verify clean utility water outflow and distinguish any cross-contamination.

- Selected flow: Supplied tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `epa-pce-process`

###### Closed-loop perchloroethylene dry-to-dry machine (`dry_to_dry_asset`)

Use actual configured machine mass and evidenced lifetime driver. Integrated condenser, solvent still and carbon vessels follow the same asset boundary unless separately replaced.

- Selected flow: Closed-loop perchloroethylene dry-to-dry machine
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `epa-pce-technology`; `ilcd-allocation`

###### Commercial garment steam press (`press_asset`)

Use actual equipment inventory and physical lifetime share for the associated finishing route, including other uses in the denominator.

- Selected flow: Commercial garment steam press
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `habib-pce-field`; `ilcd-allocation`

###### Standalone dry-cleaning solvent still (`separate_still_asset`)

Include where installed separately, using actual configuration and evidenced lifetime solvent processed. Reconcile against integrated machine asset scope.

- Selected flow: Standalone dry-cleaning solvent still
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `epa-pce-process`; `ilcd-allocation`

###### Delivered grid electricity (`steam_generator_power`)

If the steam supply is an onsite electric generator, separately meter actual electricity and allocate the delivered steam loads without counting the internal steam as purchased supply.

- Selected flow: Delivered grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `epa-pce-process`

###### Piped natural gas (`steam_generator_gas`)

For locally made steam with piped gas, match measured fuel and metering conditions to supplier's period-specific lower heating value and declared allocation. Keep combustion emissions distinct from gas supply.

- Selected flow: Piped natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `epa-pce-process`; `epa-ap42-gas`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Waste flows

###### Non-contact cooling water blowdown to sewer (`cooling_blowdown`)

Where separately discharged and proven free of process contact, account for actual cooling blowdown and treatment. Investigate cross-contamination before classifying.

- Selected flow: Non-contact cooling water blowdown to sewer
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_utility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_utility`
- Sources: `epa-pce-process`

##### Elementary flows

###### Tetrachloroethylene to outdoor air (`pce_to_air`)

Use measured environmental boundary release or an evidenced same-route site model. Track process and service event source contributions without adding internal or personal concentrations as emissions. Include pre-handover off-gassing.

- Selected flow: Tetrachloroethylene to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `niosh-depot`; `epa-pce-technology`; `epa-pce-process`

###### Tetrachloroethylene to soil (`pce_to_soil`)

Only when separately evidenced as a release occurring during the scoped operating interval; do not count captured spill material or historical cleanup in this release.

- Selected flow: Tetrachloroethylene to soil
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residue`
- Sources: `epa-pce-waste`

###### Tetrachloroethylene to groundwater (`pce_to_groundwater`)

Use solely for measured or evidenced direct site entry into groundwater, without duplicating PCE already assigned to soil and later modelled as fate. Investigate scope and historical attribution.

- Selected flow: Tetrachloroethylene to groundwater
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_residue`
- Sources: `epa-pce-waste`

###### Fossil carbon dioxide to outdoor air (`support_gas_co2`)

For the gas-fired steam generator, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Fossil carbon dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Methane to outdoor air (`support_gas_ch4`)

For the gas-fired steam generator, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Methane to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Nitrous oxide to outdoor air (`support_gas_n2o`)

For the gas-fired steam generator, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Nitrous oxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Nitrogen oxides as nitrogen dioxide equivalents to outdoor air (`support_gas_nox`)

For the gas-fired steam generator, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Nitrogen oxides as nitrogen dioxide equivalents to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Carbon monoxide to outdoor air (`support_gas_co`)

For the gas-fired steam generator, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Carbon monoxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Sulfur dioxide to outdoor air (`support_gas_so2`)

For the gas-fired steam generator, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Sulfur dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Fine combustion particulate matter below 2.5 micrometres to outdoor air (`support_gas_pm25`)

For the gas-fired steam generator, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Fine combustion particulate matter below 2.5 micrometres to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `physical_subdivision` | shared shop and equipment | Subdivide by actual meters, solvent tanks and batch or job links first. For remaining shared solvent loss and recovery, choose evidenced activity by solvent or quantified loss source, such as observed door events by load class, metered circulating solvent processed or analyzed residue PCE. Use measured heat or steam duty for common thermal supply and observed airflow and equipment duty for ventilation. Use measured physical timing for idle support; use area and time only for premises loads causally driven by footprint and occupation. Include all uses, losses and excluded service lines in the allocation pool and close the shares. Revenue, solvent purchases alone, and staffing count cannot establish a physical allocation. | `ilcd-allocation`; `niosh-depot` |
| `attempts_and_recovery` | failed jobs, repeat processes and recovered solvent | Link each attempt to a traceable order and garment or explicit homogeneous service cohort. Attribute all cleaning, repeated spotting, redo pressing and rejected or aborted cycle inputs and release to the same eligible route where caused. The reference denominator counts each ultimately accepted returned garment once, even after multiple attempts. Recovered internal PCE is physically returned and has no market coproduct or avoided production credit. Offsite recovery is a measured waste treatment with its actual destination; disclose any selected compatible programme's separate allocation approach without counting an avoided solvent twice. | `ilcd-allocation`; `epa-pce-waste` |
| `capital_service_share` | machine, vapor recovery, still, press and premises | For each physical asset apply the attributed period activity divided by the asset's complete lifetime activity for identically bounded use. Use evidenced equipment cycles or hours for the dry-to-dry machine, actual circulated or distilled solvent activity for a separate still, actual pressing/steam duty for presses, and documented serviced area-time for premises infrastructure where causal. Include other products, standby or downtime charges where causally appropriate, legacy duty and forecast remaining activity. Apply the fraction to the same configuration's manufacturing, installation and retirement inventory. Reconcile distinct parts and repair events, nonoverlapping periods and route shares cumulatively to one at end of life. Support remaining-life estimates with commissioning, counters and documented service history; unknown lifetime totals leave evidence incomplete. | `ilcd-allocation` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_orders` | finish | intake, transfer, handover and product carryout | calibrated mass, order and controlled sampling | order and item IDs, dry intake gross and tare, fibre/trim, care instruction, stains and prior treatment, each attempt and cycle ID, exit condition, holding time, acceptance and handover, exit net mass and sampled PCE content | Weigh and link actual garment or identifiable weighed subcohort. Assess accepted outcome from the order and condition inspection. Sample solvent carry-in and release when material using a validated method and strata that represent fibre and finish/hold state. Reconcile pending inventory and retain exposure/equipment diagnostics separately. Aggregate each matching garment's dry intake mass once and normalize attributable resources and product attributes to this total. | kg, min, mg/kg | each order and transfer; representative matched garment assays | same reporting interval with opening/closing unfinished cohort reconciliation | individual documented facility, garment/finish cohorts and actual handover | per 1 kg reference flow | Scale and assay calibration, garment identifiers, approved condition check and actual handover evidence. |
| `cp_solvent` | reclaim | pure solvent purchase and internal transfers | supplier receipt, inventory and liquid-phase readings | solvent grade and batch, received and dispensed volume and temperature, density, purity, tank and still contents, returned stream, spot use, carbon charge and media inventory, condenser/recovery station status | Weigh liquid or combine calibrated metering/gauges with supplier density and actual phase composition. Use matching opening and closing physical boundaries for free liquid, media and retained solvent stocks. Reconcile fresh receipts against stock and actual treatment/cohort allocation, and cancel matched internal transfers. Normalize measured PCE on the scoped service denominator. | kg, L, mass fraction, °C | event and meter interval, with reconciled opening and closing inventory | common reporting period with balanced cutoff | machine, cleaner, supply room, spotting bench, still, adsorption and recovery units | per 1 kg reference flow | Receipt and gauge match, uncertainty, recovery topology and PCE-specific composition proof. |
| `cp_supplies` | receive | additives, packaging, carbon and filter purchases | supply record, dosage or material inspection | product and relevant ingredient identifiers, certified composition, density, tare, sample dose, pack unit and mass, restock and return, filter or media lot/serial | Measure or reconcile actual purchases and consumption against stock and distribution. Match applicable ingredient fractions to the actual batch and avoid counting the complete formulation plus each upstream constituent. Reconcile return and waste logs. Use only scoped route supplies and normalize on matching accepted mass. | kg, L, mass fraction | receipt, dose/change and period closure | matching period with stock change | point of dosing, staff, equipment/spares and packing | per 1 kg reference flow | Supplier safety data or other composition documentation, weighing and calibrated applicator, pack material and return history. |
| `cp_utility` | support | heat, refrigeration, ventilation and water | submeter, runtime, supplier statement | meter and utility type, steam mass and state, condensate return and state, electricity, water stream, gas quantity/reference conditions and lower heating value, runtime/idle, other shop uses | Map actual process, stage and recovery equipment to submeters or validated estimates. Reconcile purchased totals after allocating standby; measure actual utility consumption and discharge by route. Keep external steam separate from onsite generation. Normalize measured physical attribution on matching accepted mass. | kWh, MJ, kg, m³, min, °C | each duty interval plus invoice and service events | site reporting period with matching loads | named machines, pressing, recovery and shared supply/ventilation by site | per 1 kg reference flow | Meter calibration, delivered/return records, actual allocation weights and balance. |
| `cp_air` | support | net airborne solvent, combustion or other releases | measured outlet, enclosure estimate and branch event log | species, outdoor background, concentration/time basis and capture fraction, gas volume and conditions, outlet, event type, local exhaust overlap, control state, fuel where applicable, detection/uncertainty | Map all actual exits. Measure outlet concentration and gas volume in the same operating states, or substantiate an equivalent facility measurement/partition model. Cover loading, air release at unloading, leaks, maintenance, pressing, spotting and storage/standby. Require a justified evidence method for events concealed by shared outlets. Normalize solely actual outdoor or defined environmental boundary releases on the matched service mass. | kg, mg/m³, m³, min | sampled study intervals spanning representative operations and abnormal events | aligned with reported events, operating hours and service cohort | facility envelope and identifiable independent outlets | per 1 kg reference flow | Instrument calibration, sampling point and representativeness, ventilation balance, detection limits, extrapolation and uncertainty. |
| `cp_residue` | reclaim | solids, water and liquid solvent shipments, and non-air incidents | weighing and assay, receiver and incident record | waste identity, gross/tare, wet mass or volume/density, PCE wet fraction, analyte method and limit, lot, date, contents of held containers, shipment and final destination, recorded receiving compartment if released | Individually characterize collected wastes and treatment/transport destinations, reconcile accumulation to shipping without counting the same lot twice. Separate captured spills from environmental releases. Use matched PCE concentration and waste mass. Normalize attributable stream and species quantities on matching garment accepted mass. | kg, L, mg/L, mg/kg | each collection, representative assay or incident and each shipment | common operation period and closing storage reconciliation | solids containers, contact-water tank, filter/coolant servicing, identifiable receiving media | per 1 kg reference flow | Assay and uncertainty, manifest and offsite acceptance, separate handling of lots and receiving compartment. |
| `cp_assets` | support | dedicated and shared equipment/capital | asset and maintenance history | device serial/configuration, supplier inventory, net mass, dates installed and retired, measured duty and all use groups, changes, remaining supported usage estimates | Verify physical boundaries and integration of equipment and maintenance replacements. Track causal activity through linked cycle/thermal/throughput records and use consistent lifetime denominators across all periods and services. Derive allocated asset quantities before normalization to accepted mass. | kg and asset driver unit | commissioning, each renewal/repair event, reporting close and retirement | entire service life and nonoverlapping report subsets | each site asset, separately metered equipment and defensible common infrastructure | per 1 kg reference flow | Historical duty, bounded forecast and supplier records, route/time reconciliation and avoided duplication. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_service` | all inventory rows | Divide each directly measured or physically allocated service exchange by the summed net dry intake kg of the unique garments accepted and handed back in the same cohort. Include attributions for failed jobs, repeats and cross-period unfinished stock using consistent cutoffs. If measured subsamples are expanded, document all strata, actual job counts and the allowed mass equivalence before applying the ratio. | cp_orders; same-cohort attributable activity | Exchange quantity in its stated unit per 1 kg reference flow | `niosh-depot` |
| `site_pce_balance` | PCE whole-site ledger | Opening PCE stock plus received pure PCE and relevant measured PCE carry-in equals closing PCE stock plus PCE in outgoing waste and transfers, residual PCE on outgoing garments, onsite environmental release by compartment, and a signed unexplained difference. Use stocks for tanks, still, bound media, stored wastes and held garments. Boundary flows include PCE content from incoming mixtures. Count fresh receipts, external regenerated solvent and delivered formulation PCE separately. Internal returns and withdrawals cancel. Record the mismatch explicitly against uncertainty. A residual may bound a missing destination but does not prove an air release or other pathway. | cp_solvent; cp_orders; cp_residue; cp_air; cp_supplies | Closed PCE mass ledger with unexplained difference and separate pathway estimates | `epa-pce-process`; `epa-pce-waste`; `epa-fabric-retention` |
| `pce_waste_contents` | each PCE-bearing residue and contact-water exit | Multiply weighed gross stream mass in kg net of its container by analyzed wet-basis PCE mass fraction. For a measured liquid volume and mg/L result, multiply matched L and mg/L and divide by 1,000,000 for kg PCE, preserving phase separation. Independently link the entire waste mass to its actual transfer and destination. | cp_residue; cp_solvent | Gross waste mass and conserved species-specific content in kg | `epa-pce-waste`; `epa-pce-process` |
| `net_air_release` | outdoor releases | For each independent exit, sum concentration excess over matched background times the actual corresponding airflow and interval, with conversion to kg. Use a representative test or mass-flux model with evidence of net escape, representativeness and known overlaps. An equivalent aggregate may replace those sub-outlet measurements if it covers the same exit space once. The result excludes garment carryout and in-room accumulation still within the declared reporting interval. | cp_air; cp_orders; cp_utility | Mass by named species and environmental outlet | `niosh-depot`; `epa-pce-process` |
| `lifetime_attribution` | capital exchange rows | Multiply the nonoverlapping service-driver fraction for eligible work by the identical asset system's inventory or measured asset mass. Total lifetime driver includes all users and attributable age-driven nonproduction; reconcile lifetime assigned and forecast shares before reference normalization. | cp_assets; cp_orders; cp_solvent; cp_utility | Service-attributable equipment mass or supplier inventory and full share reconciliation | `ilcd-allocation` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `equipment_and_batch_binding` | applicability and reference | Require linked garment, solvent, machine and batch evidence; verify the exact installed closed-loop equipment and functioning controls rather than the equipment generation label alone. Record accepted condition and actual handover; no releases inferred from drum sensors, stains or receipts alone. | Equipment record, control activity, garment tracking and acceptance log. |
| `chemical_pathway_coverage` | mass/compartment completeness | Represent all named PCE pathways for the declared boundary, including residual garments, both ends of actual internal transfers, onsite air, each mass of outbound waste, any accidental releases and inventory change. Non-detects require analytical limits and sensitivity assessment; unobserved pathways require evidence or a gap, not a zero. | Exact assay/meter window, opening/closing ledger, paired streams, recipient records and disclosure of uncertainties. |
| `full_service_pool` | cofactors, attempts and capital | Reconcile matched site records and all concurrent uses, including failed attempts and ancillary/asset lifetime share. A forecast asset life requires evidence and closure at retirement; plant data must describe uncertainty and relevant time and technology coverage. | Meter and load trace, causal pool reconciliation, installed capital record and life activity estimate. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_route` | dataset applicability | Reject unidentified or mixed solvent without separate evidence, excluded garment care, transfer-machine or open-cycle data, wrong vapor controls, absence of the actual contained disposal route, or absence of original eligibility evidence for the site and period. A study of modern uptake or future eligibility must independently verify its scenario. | `unsd-cpc3-drycleaning`; `epa-pce-technology`; `epa-pce-phaseout`; `epa-pce-waste` |
| `validate_service` | output and all exchanges | Reject a missing, nonfinite or nonpositive accepted-mass denominator, substituted rated machine weight, unsupported tare, missing acceptance or pickup, or repeated garment IDs in the output. Verify repeat and failure quantities, lot and interval alignment, and accepted material and endpoint. | `habib-pce-field`; `iso-pce-care` |
| `validate_solvent_closure` | PCE mass and destinations | Reject duplicated circulation as new solvent, omitted opening or closing stocks, air identified solely from workplace ppm, waste masses treated as pure PCE, undocumented destination, or crediting unverified avoided production. Reject mass difference beyond measured uncertainty without documented resolution; missing or unresolved material species or compartment evidence makes an inventory incomplete. | `epa-pce-process`; `epa-pce-waste`; `niosh-depot`; `epa-fabric-retention` |
| `validate_allocation` | allocation and capital | Reject shares borne wholly by the scoped route without segregating other uses, unsupported allocation drivers, nonpositive lifetime denominators, overlapping intervals or component inventories, and shares outside reconciled physical totals. Verify follow-up reconciliation of estimated remaining lifetime activity when actual data arrives. | `ilcd-allocation` |
| `validate_comparison` | comparisons and public claims | Compare only compatible article classes, cleaning and finish outcomes, reference mass conventions, emission and carryout scope, treatment geography, historical eligibility, asset boundaries and datasets. For later garment emissions connect the documented carryout to a declared fate scenario separately. This method does not certify care, workplace exposure or compliance. | `iso-pce-care`; `epa-fabric-retention`; `epa-pce-phaseout` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Represent evidenced attended closed-loop PCE apparel cleaning in the named equipment, service interval, end state and geography. |
| allowed_use | Process and product-system modelling for eligible comparable garments when the solvent, actual controls, declared handover, wastewater and residue treatment, and PCE fate boundary match the intended case. |
| excluded_use | Projected or future operations without eligibility verification; workplace or household safety claims; solvent substitutes, wet cleaning or pressing-only comparisons without matching the actual agreed function or adding independently evidenced stages. |
| required_metadata | Reference qualifiers, reporting interval and site, scope of installed vapor and solvent recovery controls, garment denominator and care state, sizing/cycle/finishing and recovery evidence, fate and lifetime allocation. |
| required_quality_disclosure | Record PCE-specific pathway and stock closure, all significant omitted or estimated rows and their uncertainties, cutoff and carryout, treatment data, sampling coverage and material restrictions for applicable periods. |
| update_trigger | Change in solvent, machine, vapor cutoff and controls, recovery/residue or finishing route, relevant site/date eligibility, goods cared for, or changed evidence of PCE pathway and asset boundary. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-drycleaning | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed pp. 530–531, subclasses 97110, 97120, 97130 and 97140. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=531 | Classifies apparel dry cleaning and separates wet washing, coin-operated laundry and pressing-only services. The PCR further restricts articles and equipment. |
| niosh-depot | literature | Burroughs, NIOSH ECTB 240-15, In-depth survey report at Dry Cleaning Depot, New York, November 1999, printed pp. 1–4 and 5–7. https://doi.org/10.26616/NIOSHECTB24015 | Field evidence for actual dry-to-dry operation, reported carbon recirculation, spotting/pressing exhaust, garment load and emission-event tracing. Occupational concentrations do not give facility releases per kg. |
| habib-pce-field | literature | Habib, Ahmed, Al-Muhairi and Ziad, Journal of Environmental and Public Health, 2018, Article 1732906, §§2.1–2.3 and Fig. 1. https://doi.org/10.1155/2018/1732906 | Four surveyed PCE shops and description of actual inspection, spotting, closed-loop cleaning, distillation and steam pressing. The study does not quantify mass releases, product residues or specific secondary carbon configurations. |
| epa-pce-process | official_guidance | U.S. EPA, Locating and Estimating Air Emissions from Sources of Perchloroethylene and Trichloroethylene, EPA-450/2-89-013, August 1989, Dry Cleaning, printed pp. 85–89 and Fig. 12. https://www.epa.gov/sites/default/files/2020-11/documents/perchloroethylene-trichloroethylene.pdf#page=96 | Supports solvent washing/extraction/drying, filtered or distilled solvent return, phase separation and multiple release paths. Diagram includes alternative older pathways outside this scope and historical emission factors are not applied. |
| epa-pce-technology | official_guidance | U.S. EPA, National Perchloroethylene Air Emission Standards for Dry Cleaning Facilities Technology Review, signed technical prepublication text 20 December 2024, pp. 9–10. https://www.epa.gov/system/files/documents/2024-12/san-8391_final-rule-perc_drycleaning-mact-gact-tr-12.09.2024.admin__1.pdf#page=10 | Distinguishes closed-loop refrigerated condensation with secondary carbon treatment and variants with vapor monitoring. Technology description only; no uniform concentration or regulatory compliance assumption. |
| epa-pce-waste | official_guidance | U.S. EPA, RCRA in Focus: Dry Cleaning, EPA530-K-99-005, June 1999, printed pp. 4, 7 and 11–13. https://www.epa.gov/sites/default/files/2015-01/documents/dryclean.pdf#page=9 | Distinguishes liquid solvent return, contaminated media, still bottoms, wastewater and material sent for managed treatment. Do not generalize historical legal codes or treatment quantities. |
| epa-fabric-retention | literature | U.S. EPA, Evaluation of Perchloroethylene Emissions from Dry Cleaned Fabrics, EPA-600/2-88-061, October 1988, §§3.A, 3.C and 5.B–E, printed pp. 10, 13 and 37. https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=9100C58S.TXT | Fabric chamber and test-house measurements establish post-pickup release and show variation with fabric and handling. The study reports that its direct residual-extraction data were unreliable. No residue value, holding time or release factor transferred. |
| epa-pce-phaseout | official_guidance | U.S. EPA, Risk Management for Perchloroethylene under TSCA, “Managing Risks from PCE” and dry-cleaning uses, accessed 3 December 2026. https://www.epa.gov/assessing-and-managing-chemicals-under-tsca/risk-management-perchloroethylene-pce | Documents the U.S. PCE dry-cleaning phaseout and changing regulatory context. Separately verify actual date and location eligibility; this PCR does not establish legal compliance. |
| iso-pce-care | standard | ISO 3175-2:2017, edition 3 with December 2019 correction. ISO standard page https://www.iso.org/standard/65154.html?browse=tc Official ISO public abstract https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/06/51/65154.html?browse=ics | The public abstract confirms only the scope of commercial-machine dry cleaning with tetrachloroethene (perchloroethylene) for fabrics and garments made of normal and sensitive materials. Localized staining and stain removal are outside that scope. The full text was not verified. No test values were adopted and no conformity is claimed. |
| ilcd-allocation | official_guidance | European Commission JRC, ILCD Handbook General Guide for Life Cycle Assessment, detailed guidance, March 2010, §§7.9.2–7.9.3, printed pp. 255–257 and 263–268. https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf#page=275 | Supports subdivision before physical allocation for attributional use. Drivers and lifetime reconciliation remain foreground requirements. |
| epa-ap42-gas | method_factor | U.S. EPA AP-42, Fifth Edition, Vol. 1, §1.4 Natural Gas Combustion, October 2026, §§1.4.1–1.4.3 and Tables 1.4-1–1.4-3. https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf | Species and activity basis for gas-fired steam generation only when equipment category and monitoring apply; no default factor is adopted. |
