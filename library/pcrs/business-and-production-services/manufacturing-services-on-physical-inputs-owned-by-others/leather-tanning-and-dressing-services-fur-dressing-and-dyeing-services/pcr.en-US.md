---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.leather-tanning-and-dressing-services-fur-dressing-and-dyeing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract vegetable tanning and dressing of customer-owned bovine hides

## 1. Scope and Applicability

This PCR covers a paid contract to turn a customer's identified, legally eligible, previously salt-preserved bovine hides into hair-off, dry, flexible vegetable-tanned finished grain leather for return to that customer. Each model declares one site or identified site chain, one actual vegetable-tanning and dressing route, and one finished grade, thickness specification and finish. The converter has custody for processing and the customer retains title to the hides and the resulting leather throughout, including at any contract finisher. Verify the conversion fee, continued title and hide-to-piece lineage from the actual job records. [unsd-cpc3-2025; pergamena-tan-return-faq; pergamena-tan-return-route]

UNSD places outsourced conversion of someone else's physical inputs under Division 88 and requires the input and manufactured output to be owned by units other than the service provider, with the service valued by its fee. The selected route covers just the leather tanning and dressing part of subclass 88231. Luggage manufacture is 88232 and footwear manufacture is 88233. Exclude standalone finish-only work on received tanned leather, fur dressing or dyeing, textile work, a merchant's purchase and sale of leather, substitution from common stock, and later article manufacture. [unsd-cpc3-2025]

Pergamena describes a paid, marked-hide return order and offers dehaired vegetable-tanned bovine leather with finished options. Cotmarsh advertises cattle-hide tanning and return with standard batch finishing and distinguishes it from purchasing hides to sell on. British Pasture Leather shows vegetable tanning and off-site finishing for farm orders and describes batch-level traceability limits in its general supply. A shared vessel or finishing line can be within scope when continuous title and the actual piece lineage are evidenced. A farm group, generic provenance certificate or return of equivalent leather cannot establish either. Operator examples support scope and commercial feasibility. Site records establish an individual order's eligibility, quantities and fates. [pergamena-tan-return-faq; pergamena-tan-return-route; pergamena-bovine-leather; cotmarsh-tan-return; british-pasture-farm-service; british-pasture-traceability]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.leather-tanning-and-dressing-services-fur-dressing-and-dyeing-services |
| classification_refs | Narrower scope within the CPC 3.0 leather tanning and dressing and fur services subclass recorded in the manifest. See unsd-cpc3-2025. |
| covered_products | Paid vegetable tanning and dressing of eligible, customer-owned salt-preserved bovine hides through accepted dry, flexible hair-off finished grain leather for return to the same owner. |
| excluded_products | Material sale or substitution, standalone finishing, fur and textile work, mineral or mixed tanning routes, luggage and other later manufacture, and post-release distribution. |
| representative_product | The accepted conversion service for the measured area of one declared finished leather grade and finish. |
| production_route | Identified preserved-hide receipt, recorded conversion and dressing to the specified final state, conditioning, inspection, actual area measurement and first accepted release. |
| market_state | Released dry, flexible finished leather at the named service gate. Customer title continues through receipt, processing, subcontract transfers and release. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fee-based vegetable tanning and dressing of the customer's identified bovine hides through accepted finished grain leather. |
| How much | Conversion service for 1 m2 of unique, first accepted, conditioned finished leather surface in the declared grade and finish. |
| How well | Match the signed or traceable order specification for hair-off bovine grain leather, vegetable-tanning route, dry flexible state, finish, thickness and grade, with same-hide lineage and measured accepted area. |
| How long or cycle | From intake of eligible preserved hides at the first named site to first documented acceptance for release at the final named site, including pre-acceptance rework. |
| reference_flow_link | tanning_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract vegetable tanning and dressing service for customer-owned bovine hides |
| Reference flow property | Area `93a60a56-a3c8-19da-a746-0800200c9a66` |
| Reference unit group | Units of area `93a60a57-a3c8-18da-a746-0800200c9a66` |
| Reference unit | m2 |
| Required qualifiers | Fee order and title terms, customer and contractor roles, named site chain, preservation and intake eligibility, hide and child-piece lineage, actual vegetable-tanning and dressing route, single dry flexible finish and grade with thickness and acceptance criteria, conditioning and area method, first accepted unique area and event, observation period and work-in-progress, rework, shared burdens, material and residual destinations, limits and gaps |

Area measures the service output. The incoming hides and returned finished leather have their own measured physical quantities and separate exchanges. A verified native area property and unit group establish the measurement basis. A compatible native service flow requires separate identity and compatibility verification. [unsd-cpc3-2025; iso-leather-area-2023]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_leather_area | tanning_service | Area | m2 | Measure each conforming finished piece in its documented conditioned dry, flexible state by the electronic leather surface method of ISO 19076:2023. Record one surface per piece, the actual accepted outline using the stated method and any excluded area under the agreed grade rule. Where acceptance is partial, separate and measure the accepted pieces or use a traceable accepted-area determination on that same measured outline. Count only accepted area once. [iso-leather-area-2023] |
| area_traceability | accepted piece and release record | Area | m2 | Store raw area and unit, instrument ID, calibration and check results, conditioning state, outline and exclusion basis, piece ID, method revision and acceptance record. Convert actual ft2 by multiplying by 0.09290304. Area inferred from tape length multiplied by width, shipping dimensions, raw-hide mass, piece count or nominal trade area cannot supply Q. Tape can document local dimensions or exclusions on a verified outline. Alternate methods require separate equivalence evidence for the same class of irregular conditioned pieces and cannot be merged by unit conversion alone. [iso-leather-area-2023] |
| actual_stream_quantity | material, utility and residual entries | Native exchange property | row unit | Keep original readings and convert once. Record pre-tare and net material weights on their actual states and moisture bases. Convert kWh to MJ by multiplying by 3.6 and L to m3 by dividing by 1000 where required. Use documented, basis-matched density for volume-to-mass conversion. Water intake, effluent, work-in-progress and mass changes each need their own evidence. [jrc-tanning-bref-2013] |
| matched_service_basis | all inventory | Native exchange property | row unit | Normalize each attributable native-unit quantity A_i to the same positive first accepted area Q in m2. Bring forward linked work-in-progress and rework once. A rejected or replaced release revision generates no additional Q. [iso-leather-area-2023; ec-pef-primary-data] |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified customer-owned salt-preserved bovine hides accepted into custody at the contracted first site, with eligibility, net as-received mass and condition recorded against the fee order. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Fee tanning and dressing of eligible hides through acceptance of dry, flexible finished grain leather in the declared grade and finish. |
| recursive_input_rule | Record actual net incoming hide and finished leather quantities as distinct linked physical exchanges with continuing title. Keep upstream animal production, slaughter, hide removal and pre-gate preservation in the customer material system. Place the conversion burden once on the service and reuse that burden once at the customer product boundary. |
| upstream_dataset_requirement | Link attributable purchased water, electricity, fuel, heat, actual consumables, included transport and supported waste treatment. Match each utility's geography and supply, and a waste route's actual receiver and process. Do not pull a whole-leather production inventory into a toll-service line. |
| disclosure | Record the two gates, actual route and sites, order and title, receiving and release lot condition, grading and area method, activity period, unfinished stock, attempts, allocations, actual waste destinations and known evidence gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_gates | tanning_job | Include intake and attributable accepted-hide storage, preparation, vegetable tanning, drying and finishing, conditioning, grading, measurement, required line cleaning and rework through first authorized release accepted under the order. Include documented subcontract finishing and transport between in-scope sites. Exclude inbound movement before the first gate, post-release delivery and downstream articles. | unsd-cpc3-2025; pergamena-tan-return-route; cotmarsh-tan-return; jrc-tanning-bref-2013 |
| b_title | customer materials and contract | Keep incoming and returned materials, rejects and residual transfers traceable through split and custody events. Treat the commercial fee as consideration for conversion. Count physical transfers and the service separately, with the conversion burden attached only once in the customer model. | unsd-cpc3-2025; pergamena-tan-return-faq; british-pasture-traceability |
| b_waste | effluent and solid residuals | Classify each residual from its observed material state and destination. Track actual treatment transfers, separately evidenced final direct releases, and on-site treatment inputs and outputs without duplicating intermediate wastewater. Keep residual treatment attributable after the service gate when evidenced. | jrc-tanning-bref-2013; ec-pef-primary-data |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| tanning_job | Contract bovine-hide conversion and acceptance | required | One identified paid route from eligible salt-preserved bovine hides to first accepted hair-off vegetable-tanned finished grain leather with continuing customer title. | foreground | tanning_service |

### Process: Contract bovine-hide conversion and acceptance (`tanning_job`)

Tag actual activities by site, job, run, stage and time interval. The exchange cards give individually identifiable flows to inspect. Include an actual chemical, utility, packaging material, residue or emission as its own exchange with evidence. Where an example is absent, document the applicability decision. Retain actual material names, product specifications and consumed quantities in site evidence, with no recipes or operating parameters. Use Section 8 ledgers to record evidence while native flow identities are pending.

#### Inputs

##### Product flows

###### Salt-preserved bovine hide (`preserved_bovine_hide`)

Record one actual input on its net as-received salt-preserved basis and identify the order and hide. Exclude container tare. Reconcile separately removed salt by its actual mass. Preserve moisture and preservation evidence. Attribute earlier material burdens at the customer product boundary.

- Selected flow: Salt-preserved bovine hide
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; jrc-tanning-bref-2013

###### Purchased grid electricity (`grid_electricity`)

Use the actual site supply and meter interval. Include attributable storage, operation, finishing, drying and measurement and reconcile shared or independently supplied electricity.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013; ec-pef-primary-data

###### Mains water (`mains_water`)

Use actual water supply readings at each covered site. Keep purchased mains water, other evidenced source water, internal recirculation and actual effluent volumes distinct.

- Selected flow: Mains water
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Purchased natural gas (`natural_gas`)

Use the actual gas supplied for the work on the supplier's verified meter basis. Reconcile actual burned quantity and independently evidenced unburned losses. Keep fuel supply, actual combustor releases and any separately purchased heat disjoint.

- Selected flow: Purchased natural gas
- Flow property / unit: Volume / m3
- Amount rule: Attributable gas burned plus independently evidenced eligible unburned losses in m3 / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013; ec-pef-primary-data

###### Purchased delivered heat (`purchased_heat`)

Where heat is purchased by energy, use its measured delivered quantity and supplier boundary. Separate purchased steam tracked as a physical exchange where applicable and reconcile overlapping inventory.

- Selected flow: Purchased delivered heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013; ec-pef-primary-data

###### Chestnut tanning extract (`chestnut_tannin_extract`)

Use this card only for actual consumption of the identified chestnut extract. Record delivery and net issue after documented unused returns, with supplier identity and supplied basis. Record other actual tanning agents or auxiliaries individually.

- Selected flow: Chestnut tanning extract
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Corrugated fibreboard carton (`corrugated_carton`)

Record this separately where an actual carton is consumed for an in-gate transfer or forms part of the specified accepted release. Keep tare separate from the retained leather mass.

- Selected flow: Corrugated fibreboard carton
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-primary-data

###### Hydrated lime for recorded beamhouse use (`hydrated_lime_in`)

Record the separately issued product on its supplied basis only with verified actual lime grade and supplied physical state. Identify Ca(OH)2 and keep alternative salts and already linked formulations disjoint. Keep product issue and measured releases separate.

- Selected flow: Hydrated lime for recorded beamhouse use
- Flow property / unit: Mass / kg
- Amount rule: Attributed net issue of actual Ca(OH)2 product kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_chemicals`
- Sources: `jrc-tanning-bref-2013`

###### Sodium sulfide for recorded beamhouse use (`sodium_sulfide_in`)

Record the separately issued product on its supplied basis only with verified actual sodium sulfide grade and hydration or solution basis. Identify Na2S and keep alternative salts and already linked formulations disjoint. Keep product issue and measured releases separate.

- Selected flow: Sodium sulfide for recorded beamhouse use
- Flow property / unit: Mass / kg
- Amount rule: Attributed net issue of actual Na2S product kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_chemicals`
- Sources: `jrc-tanning-bref-2013`

###### Sodium hydrosulfide for recorded beamhouse use (`sodium_hydrosulfide_in`)

Record the separately issued product on its supplied basis only with verified sodium hydrosulfide grade and solution or solid basis. Identify NaHS and keep alternative salts and already linked formulations disjoint. Keep product issue and measured releases separate.

- Selected flow: Sodium hydrosulfide for recorded beamhouse use
- Flow property / unit: Mass / kg
- Amount rule: Attributed net issue of actual NaHS product kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_chemicals`
- Sources: `jrc-tanning-bref-2013`

###### Ammonium sulfate for recorded deliming (`ammonium_sulfate_in`)

Record the separately issued product on its supplied basis only with verified deliming formulation and actual active ingredient. Identify (NH4)2SO4 and keep alternative salts and already linked formulations disjoint. Keep product issue and measured releases separate.

- Selected flow: Ammonium sulfate for recorded deliming
- Flow property / unit: Mass / kg
- Amount rule: Attributed net issue of actual (NH4)2SO4 product kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_chemicals`
- Sources: `jrc-tanning-bref-2013`

###### Ammonium chloride for recorded deliming (`ammonium_chloride_in`)

Record the separately issued product on its supplied basis only with verified deliming formulation and actual active ingredient. Identify NH4Cl and keep alternative salts and already linked formulations disjoint. Keep product issue and measured releases separate.

- Selected flow: Ammonium chloride for recorded deliming
- Flow property / unit: Mass / kg
- Amount rule: Attributed net issue of actual NH4Cl product kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_chemicals`
- Sources: `jrc-tanning-bref-2013`

###### Supplier-identified emulsifiable fatliquor (`emulsifiable_fatliquor_in`)

Use the actual supplied product only where the finished-leather route has documented fatliquoring and verified emulsifiable formulation. Record supplied mixture as one compatible product or independently purchased constituents with disjoint coverage. Exclude internal emulsion circulation and unused stock.

- Selected flow: Supplier-identified emulsifiable fatliquor
- Flow property / unit: Mass / kg
- Amount rule: Attributed net issue of supplied fatliquor kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_chemicals`
- Sources: `jrc-tanning-bref-2013`

###### Separately purchased ethyl acetate for leather finishing (`ethyl_acetate_finishing_in`)

Use only independently issued and supplier-identified ethyl acetate in an actual included finishing job. Where it is only a constituent of purchased formulated coating keep it in that product exchange instead. Use the actual supplied grade and net issue.

- Selected flow: Separately purchased ethyl acetate for leather finishing
- Flow property / unit: Mass / kg
- Amount rule: Attributed net issue of supplied ethyl acetate kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_chemicals`
- Sources: `jrc-tanning-bref-2013`

##### Elementary flows

###### Groundwater abstracted on site (`abstracted_groundwater`)

Record only measured actual abstraction with named groundwater source and flow meter. Do not duplicate abstraction already carried by purchased water or count internal reuse as new abstraction.

- Selected flow: Groundwater abstracted on site
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

#### Outputs

##### Product flows

###### Contract vegetable tanning and dressing service for customer-owned bovine hides (`tanning_service`)

One reference flow represents the service delivered for 1 m2 of first accepted conditioned finished grain leather. Preserve the documented charge and original owner-hide to accepted piece cross-reference.

- Selected flow: Contract vegetable tanning and dressing service for customer-owned bovine hides
- Flow property / unit: Area / m2
- Amount rule: 1 m2
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; iso-leather-area-2023

###### Returned dry finished vegetable-tanned bovine grain leather (`accepted_finished_leather`)

Measure actual unwrapped net mass of the accepted pieces, with their lot, state, grade and linked area. The material remains the customer’s property. Record the modeled physical handoff while assigning the conversion only once.

- Selected flow: Returned dry finished vegetable-tanned bovine grain leather
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; iso-leather-area-2023

###### Returned vegetable-tanned bovine leather split (`returned_bovine_split`)

If a separately useful tanned split is returned, weigh it and record its state, use, title and destination. Keep it out of the reference-grade area and separately review any genuine co-product treatment.

- Selected flow: Returned vegetable-tanned bovine leather split
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013; ec-pef-primary-data

###### Rejected finished bovine leather returned in custody (`returned_rejected_leather`)

Record only when a rejected customer piece is physically returned as material with continuing title. Weigh it separately, preserve the rejection and return records and keep its area out of Q.

- Selected flow: Rejected finished bovine leather returned in custody
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; jrc-tanning-bref-2013

##### Waste flows

###### Spent hide-preservation salt (`removed_preservation_salt`)

Measure separately collected discarded salt and its actual material condition and receiver. Where dissolved, the documented liquid route accounts for it and the solid entry is absent.

- Selected flow: Spent hide-preservation salt
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Untanned bovine hide trimmings (`untanned_hide_trimmings`)

Weigh the actual untanned trimmings as collected, keep wet basis and tare and trace the receiver. Keep this material separate from fleshings and tanned trimmings.

- Selected flow: Untanned bovine hide trimmings
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Bovine hide fleshings (`bovine_fleshings`)

Weigh this stream separately when generated. Record physical state, measured tare and actual receiving or treatment record.

- Selected flow: Bovine hide fleshings
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Recovered bovine hair residual (`removed_bovine_hair`)

Record separately captured hair where present, with measured moisture basis and actual destination. Disclose hair carried in the evidenced effluent route separately from collected solids.

- Selected flow: Recovered bovine hair residual
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Vegetable-tanned leather trimmings (`tanned_leather_trimmings`)

Record actual solid trimmings by their stated tanned and finish state, measured mass and documented recipient. Quantify usable returns under their identified material exchanges.

- Selected flow: Vegetable-tanned leather trimmings
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Vegetable-tanned leather shavings (`tanned_leather_shavings`)

Where separately generated and retained, weigh shavings as their own residual with condition and custody. Reconcile separately held inventory before assuming off-site treatment.

- Selected flow: Vegetable-tanned leather shavings
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Collected leather buffing dust (`buffing_dust`)

Record collected dust separately when such an operation is in the declared route. Establish any direct air release through separate evidence.

- Selected flow: Collected leather buffing dust
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Discarded rejected finished bovine leather (`discarded_finished_leather`)

Record rejected finished leather actually discarded and its receiving evidence, independently of returned rejects, trimming, or still-open rework.

- Selected flow: Discarded rejected finished bovine leather
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Tannery wastewater sent to treatment (`tannery_wastewater_transfer`)

Use measured volume at the covered site’s actual external treatment transfer, with receiver and any treatment already performed identified. Keep internal routing in the site ledger. For an in-scope treatment unit record its inputs and evidenced final outputs.

- Selected flow: Tannery wastewater sent to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Tannery wastewater treatment sludge (`tannery_treatment_sludge`)

When generated by in-scope treatment, measure net mass and report as-weighed moisture basis. Link the actual site, receiver and fate, and avoid duplicating treatment already included in the other system.

- Selected flow: Tannery wastewater treatment sludge
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

##### Elementary flows

###### Chloride directly released to surface water (`chloride_surface_water`)

Only for a verified in-boundary final surface-water release of this constituent, use measured load or matching volume and representative concentration. Keep transfer to external treatment and the receiving-water release distinct.

- Selected flow: Chloride directly released to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013

###### Fossil carbon dioxide released to air (`fossil_co2_air`)

Record evidenced direct fossil combustion releases from covered assets with matching measurement or a separately reviewed factor and fuel quantity. Disclose any missing coverage and preserve the fuel supplier boundary.

- Selected flow: Fossil carbon dioxide released to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-tanning-bref-2013; ec-pef-primary-data

###### Hydrogen sulfide from included tannery process sources (`beamhouse_hydrogen_sulfide_air`)

Use compatible post-control measurements or independently justified actual release for verified beamhouse, in-boundary effluent handling or treatment. Separate contained, scrubbed and external treatment quantities. Odour observations and charged sulfide do not establish air mass.

- Selected flow: Hydrogen sulfide from included tannery process sources
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct H2S to air / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_process_air`
- Sources: `jrc-tanning-bref-2013`

###### Ammonia from included tannery process sources (`beamhouse_ammonia_air`)

Use only evidence matched to actual deliming or other identified included process and its ambient outlet, with actual controls. Keep ammonium salt supply, retained liquor and final air release disjoint.

- Selected flow: Ammonia from included tannery process sources
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct NH3 to air / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_process_air`
- Sources: `jrc-tanning-bref-2013`

###### Filterable dust from actual leather buffing emitted to air (`buffing_filterable_dust_air`)

Use actual outlet filterable particulate mass for the eligible buffing stage after any installed control. Exclude dust captured for waste and distinguish total filterable mass from narrower size cuts or condensables.

- Selected flow: Filterable dust from actual leather buffing emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct filterable buffing dust to air / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_process_air`
- Sources: `jrc-tanning-bref-2013`

###### Ethyl acetate from included coating or drying released to air (`finishing_ethyl_acetate_air`)

Use a species-resolving outlet measurement or independently attributed release balance with actual covered controls, capturing and retained leather/solvent state. Keep total VOC evidence separate and do not infer species from an aggregate, label alone or solvent purchase.

- Selected flow: Ethyl acetate from included coating or drying released to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct ethyl acetate to air / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_process_air`
- Sources: `jrc-tanning-bref-2013`

###### Ammoniacal nitrogen as N directly released to surface water (`ammoniacal_nitrogen_surface_water`)

Use only compatible measured NH3/NH4 aggregate on its N mass basis at the actual direct surface-water outlet. Preserve laboratory coverage and keep any total-N or single-species representation disjoint.

- Selected flow: Ammoniacal nitrogen as N directly released to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct ammoniacal nitrogen as N / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_water_loads`
- Sources: `jrc-tanning-bref-2013`

###### Sulfide as sulfur directly released to surface water (`sulfide_as_s_surface_water`)

Use the actual assay-defined sulfide result on its verified sulfur mass basis and sampling conditions at the final direct outlet. Keep gaseous H2S, sulfate and aggregate or constituent overlaps separate, and do not infer sulfide from purchased sulfur chemicals.

- Selected flow: Sulfide as sulfur directly released to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct sulfide as S / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_water_loads`
- Sources: `jrc-tanning-bref-2013`

###### Sulfate directly released to surface water (`sulfate_surface_water`)

Use measured direct-outfall sulfate on a documented molecular or convertible sulfur basis. Do not treat total sulfur, captured solids or wastewater transfer as ambient sulfate.

- Selected flow: Sulfate directly released to surface water
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct sulfate / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_water_loads`
- Sources: `jrc-tanning-bref-2013`

###### Methane from included natural-gas combustion (`gas_combustion_methane_air`)

Use actual burner exhaust, with compatible fuel, technology, run and start/stop condition. Keep unburned distribution leakage and any process-treatment methane separate, with verified origin where applicable.

- Selected flow: Methane from included natural-gas combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct combustion CH4 / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_combustion`
- Sources: `epa-tannery-natural-gas`

###### Nitrous oxide from included natural-gas combustion (`gas_combustion_n2o_air`)

Use only actual combustion measurement or a factor for the matched firing unit, fuel and operation. Keep in-boundary process or biological sources separate.

- Selected flow: Nitrous oxide from included natural-gas combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct combustion N2O / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_combustion`
- Sources: `epa-tannery-natural-gas`

###### Nitrogen oxides expressed as nitrogen dioxide from included natural-gas combustion (`gas_combustion_nox_air`)

Use a verified compatible NO2-equivalent aggregate with documented species coverage and actual combustor load and controls. Keep measured molecular constituents disjoint if used.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide from included natural-gas combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct NOx as NO2 / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_combustion`
- Sources: `epa-tannery-natural-gas`

###### Carbon monoxide from included natural-gas combustion (`gas_combustion_co_air`)

Match actual combustor category, control and firing load. Use direct measured CO or compatible rates with the represented start, stop and running coverage.

- Selected flow: Carbon monoxide from included natural-gas combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct combustion CO / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_combustion`
- Sources: `epa-tannery-natural-gas`

###### Biogenic carbon dioxide from included verified supply-gas combustion (`gas_biogenic_co2_air`)

Use only for verified biogenic carbon in gas actually burned in the declared equipment, with a matching carbon-origin balance or resolved measurement. Separate fossil carbon and any total that already includes these masses.

- Selected flow: Biogenic carbon dioxide from included verified supply-gas combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct gas-origin biogenic CO2 kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tanning_combustion`
- Sources: `epa-tannery-natural-gas`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | job-specific input, activity and loss | Assign directly measured quantities, attributable line cleaning, storage and pre-acceptance work to the recorded jobs and subdivide site activities before sharing. Link a subcontractor's actual attributable exchanges or a boundary-matched supplied service dataset once, and reconcile any overlapping material or utility lines. | ec-pef-primary-data; jrc-tanning-bref-2013 |
| a_shared | shared resources and labor | For each shared resource and meter interval choose the observed physical driver that explains use, such as logged energy demand or equipment occupancy with comparable load for shared equipment. Use time records to assign dedicated labor and justify shared labor with the logged work driver. Keep labor hours as activity evidence and as a utility driver only where the measured demand independently supports it. Reconcile cohort, other jobs, idle use and residual unassigned amounts to the measured total. | ec-pef-primary-data; jrc-tanning-bref-2013 |
| a_rework | revisions, failed starts and unfinished stock | Count only first accepted unique pieces of the declared grade. Charge recorded in-gate failed attempts and rework to the order they served. Carry open orders and related resources forward, linking them exactly once. Preserve closed zero-output orders and justify the attribution of their burdens to the cohort they served or disclose them separately. Establish the cohort and assignment before calculating intensity. | ec-pef-primary-data; iso-leather-area-2023 |
| a_residual | returned material, other grades and residual streams | A returned finished piece is the customer's material. Track useful splits or other saleable outputs individually with verified title, quantity and destination. When a genuine co-product or a separately accepted grade shares burdens, subdivide first. Document and review any remaining allocation under the applicable study method. Leave unresolved shares visible and withhold a complete intensity when material. Scrap or recovery manifests alone confer no credit. | unsd-cpc3-2025; jrc-tanning-bref-2013; ec-pef-primary-data |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | tanning_job | Scope, fee and continuous title | Contract and custody register | Order and customer IDs, charge, title clause, supplier roles, hide and child-piece IDs, dated transfers, receiving state, permitted material evidence, refusal and acceptance events | Link the signed or electronically confirmed fee order to intake inspection, marks or equivalent piece identifiers and every custody transfer and release. Preserve parent-child lineage for splits and replacements. | record | Each intake, transfer and disposition | Complete order from first receipt through final disposition | Each named site and carrier between them | One closed lineage per physical piece, aligned to the order and versions | Fee invoice or equivalent, terms, receiving records and signed or system-audited transfer receipts |
| cp_area | tanning_job | Denominator and accepted physical output | Raw electronic area and acceptance log | Lot, piece, grade, thickness, finish, conditioning, machine ID and check, acceptance status, revision, raw area and unit, measured accepted outline and first release event | Apply the stated electronic method and record the agreed accepted area on a verified outline. Reconcile the measurement to the inspection and first accepted release and supersede older measurement revisions. | m2 | Each finished piece, measuring revision and release event | First conditioned release for each closed eligible order | Final acceptance site | Sum current verified area for unique first accepted pieces of the declared grade | Machine records, calibration, raw area file, grading log, release evidence and repeat-check results |
| cp_material | tanning_job | Hide, finished leather and individually recorded consumables | Scale, stock and issue ledger | Order, hide or piece, material identity, site, mass unit, gross, tare, net, basis, state, moisture evidence, opening and closing stock, issue and return references | Weigh each incoming hide and accepted output lot or piece on identified scales. Weigh or read each actual material issue and unused return on a matched unit and identify its supply. Keep materials in distinct ledger rows. | kg or native unit | Each lot receipt, material movement, issue, return and release | All matched batches including unfinished stock | Storage, tannery and any contracted finisher | Aggregate net use and physical transfers by exchange, actual state and matched order | Calibrated scale tickets, stock records, material identity, supplier evidence and documented stock adjustments |
| cp_utilities | tanning_job | Utilities, labor and shared resources | Site meter and activity log | Site, asset, meter ID, start and end, original unit, readings, supply, run and batch IDs, actual load, labor minutes, driver and unassigned share | Join dated meter and delivery records to the jobs. Subdivide direct reads and record in-scope carrier distances and loads separately. Use driver data for unresolved shared measurements only when causal and evidenced. | kWh, MJ, m3, kg, labor h or transport unit as applicable | Each attributable run, charge or meter interval | Include storage, processing, cleaning, rework and inter-site activity attributable to the closed cohort | Each site and any in-scope carrier | Reconcile direct and shared totals, idle and unexplained to original measurements | Meter calibration, tariffs or fuel issue records, run and time logs, carrier records and allocation checks |
| cp_residual | tanning_job | Actual residual and effluent fate | Stream, discharge and receiving register | Site, batch, stream ID, mass, tare, moisture or liquid volume, pathway, transfer or discharge point, sampling dates and units, receiver, disposition, opening and closing stores | Tare and weigh each separate solid stream, read actual effluent volume independently and match treatment or discharge records to the measured interval. Record constituent and compartment for any supported direct release. | kg or m3; mg/L where measured | Each transfer and representative discharge measurement interval | Keep production, stock changes and downstream handoff linked to the matched cohort | Each generation and treatment or release point | Aggregate by actual state, destination and consistent measurement basis, retaining unknowns | Weigh tickets, liquid meters, laboratory records, receiving manifests, stock reconciliation and direct-release evidence |
| cp_tanning_chemicals | tanning_job | Actual individually identified process chemistry | Supplier formulation, weigh, stock and job use ledger | Site and stage ID, hide lot and batch, product, supplier and documented active components, supplied grade and physical state, received, issued, returned, density where used, inventory and shared duty, linked supplier scope | Cross-check actual ingredient formulation and delivered-state measurement. Join materials to actual beamhouse, deliming, dressing or finishing jobs and record whether each is formulated or independently supplied. | kg supplied product by grade, retained original units | Each lot receipt and each issue/return/run | Same eligible closed order through accepted area including retries | Eligible sites, job bath or finishing station only | per reference flow | Check identified actual purchases, mass units, repeat work, overlap and unresolved composition. |
| cp_tanning_process_air | tanning_job | Actual process air outlets | Stack or outdoor source test and operating logs | Site, process and outlet source, batch, controls and bypass, air flow and runtime, compound and filterable or size fraction, analytical method and state, limits, gas basis, uncertainty and modeled supplier coverage | Match measured or independently supported source- and stage-specific release to actual outdoor outlet and job interval. Keep capture and distinct transferred-treatment operations separate. | mg/m3 or original rate basis, m3 or compatible flow and hours, kg by constituent | Each valid sampled or otherwise represented interval | In-boundary process stages and closed order only | Identified outdoor outlets and supported fugitive paths | per reference flow | Verify oxygen, temperature, pressure and moisture volume conventions if relevant, actual post-control operation and unresolved measurement windows. |
| cp_tanning_water_loads | tanning_job | Actual direct final surface-water loads | Route, flow meter and laboratory evidence | Discharge point and receiving compartment, batch and volume/interval, treatment stage and bypass, actual analytical method and analyte identity, molecular or element mass basis, detection limits and overlaps | Pair real environmental outlet and representative sample period with measured discharge volume. Separate wastewater sent to third parties and actual retained solids. | m3, mg/L and original units or verified equivalent | Each supported discharge interval and sample | Same closed eligible cohort and attributable site treatment | Final direct surface-water point only | per reference flow | Preserve actual sampling, scope and state, technical metrics and overlapping compound totals separately. |
| cp_tanning_combustion | tanning_job | Actual gas combustion, supply and matched outlet | Fuel bill, metered use, combustor and source measurement | Site and asset, burner/load and controls, supply and meter grade/basis, actual burned volume and heat basis, relevant leakage or unburned loss, carbon origin, temperature-pressure basis, outlet and represented periods, linked heat coverage | Reconcile actual burner use against upstream meter and split off verified unburned loss, returns or other user loads. Match measurement or verified factor to actual burn and control. | m3 at documented conditions, MJ and kg by actual species | By actual fuel interval and burner outlet or firing mode | Same matched order and attributable heat duties | In-scope burners or verified separately supplied heat | per reference flow | Keep purchased heat and fuel production, in-house burn and linked full-use coverage disjoint. Document unknown grades or controls and actual separate loss fate. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_accepted_area | tanning_service | Q is the sum of current verified single-face areas of unique first accepted pieces in the one declared grade and route. Preserve split lineage and superseded readings. Include only the released portion when acceptance is partial. Require Q greater than zero. | cp_order, cp_area, piece lineage, accepted-outline evidence and release records | Matched accepted output Q in m2 | iso-leather-area-2023; pergamena-tan-return-faq |
| c_reconcile_lots | material receipts, stock, rework and outputs | Balance evidenced receipts and actual in-gate stock movements against releases and residuals by lot and stream. Calculate net mass as gross minus measured tare. Reconcile material and water quantities where comparable with the recorded states, moisture and stock changes. Report measured or unresolved differences, including retention or evaporation, without forcing a balance by converting preserved-hide mass into finished area or by treating the difference as effluent. | cp_order, cp_material, cp_utilities, cp_residual, moisture and stock evidence, acceptance and exception records | Reconciled physical material and water ledgers, with unresolved differences recorded | jrc-tanning-bref-2013 |
| c_shared | resource and activity quantities | For a shared quantity add direct use to each measured shared total times the eligible cohort's fraction of the evidenced driver for that same interval. Check the sum of assigned, idle and unresolved shares against the measured total. | cp_utilities, direct and shared readings, driver, work-in-progress, run and failed-attempt records | Attributable quantity A_i per actual exchange | ec-pef-primary-data; jrc-tanning-bref-2013 |
| c_tanning_chemicals | actual process chemical exchanges for the eligible job | Reconcile supplied material in actual physical state by opening stock plus receipts = closing stock plus returns, actual issues, other use and separately documented loss. Attribute actual eligible net issues, counting independently evidenced attributable product loss only when it is outside the measured issue. Keep documented purity and supplier formulation basis, with chemical mixtures and their separately inventoried components disjoint. Only use recipe or batch records to verify actual separately issued quantities. | cp_tanning_chemicals, matched supplier, scale and stock records | Raw kg by actual product and measured state before division by Q | jrc-tanning-bref-2013 |
| c_tanning_process_air | actual process air emissions by source | Use compatible measured mass or match representative concentration in mg/m3 to actual discharged air volume in m3 on the same moisture, standard-condition and oxygen basis and multiply by 0.000001 kg/mg. If volume is derived, use matched flow rate times evidenced runtime. Sum only eligible post-control windows and independently evidenced fugitives, segregating recovery and other routes. For a separately supported balance retain the chemical identity and actual outgoing fates. Do not use indoor air concentration, odour, captured dust or total VOC as a proxy for individual outdoor load. | cp_tanning_process_air, source data, measured abatement and runtime | Raw ambient air mass in kg by constituent and source prior to Q | jrc-tanning-bref-2013 |
| c_tanning_combustion | actual gas supply, combustion and fossil or biogenic carbon | Reconcile supplied gas and meter scope to actual burner gas consumed, separately evidenced loss, other recipient, or stock. Include actual burn plus independently evidenced attributable unburned loss once for upstream supply and record actual loss fate. Calculate actual exhaust mass by measurement or matched pollutant-specific actual burned volume or heat × applicable factor. Match exact meter conditions and factor energy basis, gas composition and origin, burner class, load, controls and represented starts/idle/running. Keep purchased heat or full operation coverage disjoint. Record separate evidenced process or noncombustion release and unresolved burner species rather than entering unsupported zeros. | cp_tanning_combustion, cp_utilities, documented meter basis, actual factors and coverage | Attributable raw gas supply and emitted masses by source and species | epa-tannery-natural-gas |
| c_direct_load | separately evidenced final direct surface-water releases | Match direct volume V in m3 and representative concentration C in mg/L for each eligible outlet and interval. Sum V × C × 0.001 kg by independently measured compound or stated elemental assay basis. Verify molecular or as-element conversions only for known constituents, and keep totals and any included species disjoint. Keep COD and BOD as separately characterized analytical evidence without assigning molecular identities. Actual retained sludge and transferred wastewater are separate fates, and exclude unmeasured intervals or report limits from claimed coverage. | cp_residual, cp_tanning_water_loads, actual discharge volumes, matched assays and receiving compartment | Raw compatible compound or elemental mass in kg for each verified path before Q | jrc-tanning-bref-2013 |
| c_normalize | all inventory rows | For each exchange report its matched attributable quantity A_i divided by Q per reference flow. The service output is 1 m2. Trace the physical leather output separately by its own measured net mass and matching piece-area record. Carry the resources of attributable attempts and rework once. | Q, A_i, qualified site ledgers and documented missing data | Actual normalized exchange quantities by original identity and output basis | iso-leather-area-2023; ec-pef-primary-data |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_eligibility | Work order and piece lineage | Prove the charge for conversion, eligibility and actual intake state, title continuity, named sites and for each accepted piece its exact owner-hide lineage. | Order, fee receipt, title terms, hide marks, split ledger and dated custody handoffs |
| q_area | Finished release | Check instrument condition and calibration, raw area and method, grade, finish, thickness, conditioning, accepted outlines and first release. Recompute Q by unique pieces and reconcile revisions and partial acceptance. | Calibration results, raw readings and units, piece and grade log, supersession evidence and first release record |
| q_match | All measured quantities | Match time, site and cohort boundaries including open stock, storage, multi-site work, failed attempts and rework. Reconcile shared driver and idle-use totals and flag material gaps. | Dated meters, scale tickets, stock checks, run logs, labor and transfer evidence, reconciliation and exception ledger |
| q_fate | Residuals and wastewater | Verify measurement basis, distinct quantity, treatment or release path and documented fate. Flag incompatible concentration and volume windows and record missing quantities separately from supported zero and inapplicable. | Calibrated scale or meter data, representative tests, transfer and receiver records, compartment and uncertainty |
| q_native | Native flow compatibility and limitations | Verify the service UUID and its area property linkage and separately verify each exchange identity, unit and direction before native dataset qualification. Publish measured coverage and uncertainties relevant to comparative use. | Native flow records and unit relationships, provenance and coverage review, explicit evidence gaps |

JRC provides an industrial tannery activity and environmental inventory framework, including wet and dry streams. Its plant configurations, raw-hide weight bases and industrial observations do not establish transferable quantities for this contract's conditioned finished area, sites or grade. This PCR supplies no default tanning yield, chemical recipe, utility or effluent factor, or numerical guardrail for quantities per accepted m2. [jrc-tanning-bref-2013; iso-leather-area-2023]

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | each service order | Reject use when the fee, eligibility, continuous customer title, actual route, grade or first accepted gate is unverified. Reject substitution, undocumented pooling and merchant purchase. For shared sites reconcile each accepted piece to the identified customer hide and every transfer. | unsd-cpc3-2025; pergamena-tan-return-faq; british-pasture-traceability |
| v_area | area and downstream basis | Independently rebuild Q from verified unique accepted pieces on the stated conditioned basis. Flag nominal areas, unsupported equivalence, duplicate sides or revisions, rejected grade and unverified partial acceptance. Withhold an intensity where Q is missing, nonfinite or nonpositive. | iso-leather-area-2023 |
| v_match | attributable quantities, partial acceptance and rework | Verify each measured amount is finite, nonnegative for its exchange direction, converted once, and has matching site, cohort and coverage. Reconcile work-in-progress, closed failures, allocations and member orders, and prevent duplicated transport, subcontract or treatment. | jrc-tanning-bref-2013; ec-pef-primary-data |
| v_fate | separately tracked materials and residuals | Review receipt, returned material, actual residuals, and each disposal, recovery or direct release evidence trail. Flag missing quantities, receiving or release scope and unknowns presented as zero. Link direct loads only to evidenced receiving compartments. | jrc-tanning-bref-2013; ec-pef-primary-data |
| v_native | native dataset | Flag unresolved identities, incompatible flow properties and material evidence gaps. Withhold native dataset qualification while those conditions remain. Compare service results only where the route, gate, period, basis and accepted grade are compatible. | iso-leather-area-2023; ec-pef-primary-data |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific gate-to-gate contract service inventory after foreground evidence, native exchange verification and applicable independent review. |
| downstream_use | Match the service once to eligible accepted area in the customer's leather system. Carry upstream hide and material burden on that system's verified starting inventory and reconcile physical transfers once. |
| allowed_use | Retrospective environmental inventory of a separately paid, same-hide return route within the specified sites, material condition and release grade. |
| excluded_use | Generic finished-leather product footprint, farm or abattoir operation, tanning instructions, fur or textile work, compliance certification, later leather article manufacture or automatic recovery credits. |
| required_metadata | Title and fee order evidence, site chain, cohort and observation windows, receipt and release conditions, lineage, area and grading method, acceptance and rework, quantities, resource sharing and documented destinations. |
| required_quality_disclosure | State uncertainty and coverage for metering, mass, conditioning and area, actual allocation and its basis, evidence for verified fates, unmatched periods, unknown quantities and unresolved native identities. |
| update_trigger | Changes to custody terms, preservation or tanning route, contracted sites, grade or conditioning, accepted area method, measured resource attribution or residual destination. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 476–477](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | Fee and ownership tests, narrower subclass scope and separation from luggage and footwear manufacture. |
| pergamena-tan-return-faq | literature | [Pergamena, tan-and-return customer FAQ](https://www.pergamena.net/new-page-34) | Order, deposit, identification, same-hide return and separately charged return shipping as commercial evidence. |
| pergamena-tan-return-route | literature | [Pergamena, traceable tanning process](https://www.pergamena.net/tnrprocess) | Intake inspection, order confirmation, vegetable-tanning route and finish options for a return order. |
| pergamena-bovine-leather | literature | [Pergamena, leather and available finishes](https://www.pergamena.net/leather) | Actual hair-off, vegetable-tanned leather production and finished bovine options. |
| cotmarsh-tan-return | literature | [Cotmarsh Tannery CIC, hide enquiry](https://www.cotmarshtannery.co.uk/hide-enquiry) | Cattle tan-and-return offer with outside batch finishing, distinguished from the separate hide purchase offer. |
| british-pasture-farm-service | literature | [British Pasture Leather, service for farms](https://britishpastureleather.com/work-with-us/service-for-farms) | Actual multi-site vegetable tanning and finished leather return for farm orders. |
| british-pasture-traceability | literature | [British Pasture Leather, FAQs](https://britishpastureleather.com/faqs) | Farm-batch traceability limits in the general supply. Group identification cannot verify same-hide return. |
| jrc-tanning-bref-2013 | official_guidance | [EC Joint Research Centre, Tanning of Hides and Skins, JRC83005, chapters 2–3, especially §§ 3.4–3.7 and 3.9](https://publications.jrc.ec.europa.eu/repository/handle/JRC83005) | Tannery foreground activity, separate water and wastewater, energy, solids, treatment and emission categories. Industrial observations apply to their own plants and bases. |
| iso-leather-area-2023 | standard | [ISO 19076:2023, Leather — Measurement of leather surface — Electronic techniques](https://www.iso.org/standard/84414.html) | Electronic piece-surface measurement for flexible finished dry leather. Site method, conditioning and acceptance evidence are required. |
| ec-pef-primary-data | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I, PEF method, § 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Prioritize activity subdivision and physically justified burden sharing with traceable site evidence. |
| epa-tannery-natural-gas | method_factor | [U.S. EPA AP-42 §1.4, Natural Gas Combustion, October 2026 correction, §1.4.3 and Tables 1.4-1–2](https://gaftp.epa.gov/ap42/ch01/s04/final/c1s4_10_2026.pdf) | Separates actual firing equipment, fuel volume and mode, and carbon dioxide, non-CO2 gases and criteria pollutants. A general gas factor is not a tannery-site release quantity. |
