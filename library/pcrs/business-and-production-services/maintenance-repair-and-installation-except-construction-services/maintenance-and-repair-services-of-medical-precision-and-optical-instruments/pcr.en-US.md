---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-medical-precision-and-optical-instruments
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Workshop repair of standing medical platform scales

## 1. Scope and Applicability

This PCR covers a paid workshop service that corrects a documented fault on an identified, customer-owned standing medical platform scale. The customer retains ownership throughout pickup, repair and return. The service provider documents post-repair metrology verification by an authorized party and the customer accepts the same unit back. The representative configuration is the seca 877 digital flat scale intended for medical weighing in standing use, sent by provider-arranged road parcel to an authorized workshop. Another model qualifies when manufacturer or asset records establish the same medical device category, configuration class and service route. [Sources: `seca-877`; `seca-hospital-care`; `seca-nl-repair`; `seca-de-service-form`; `key-health-scales`]

CPC 3.0 subclass 87154 includes repair of instruments for measurement, checking and testing as well as other medical, precision and optical instruments. A standing platform scale documented for medical use is a medical measuring instrument. Fault correction with verification as part of its handback is the covered repair. The declared route is narrower than the subclass. Scope qualification relies on intended medical use of the specific model, not solely the place of use, its display, or a weighing approval class that could also occur in retail. [Sources: `unsd-cpc3-87154`; `seca-hospital-care`]

Exclude stand-alone technical testing or certification that leaves the instrument unaltered, which is separate under the CPC technical-testing concept, and distinguish it from verification integral to a repair. Exclude general-purpose commercial and retail weighing scales, household scales, other medical weighing formats, on-site repair, scheduled maintenance alone, diagnosis-only and rejected jobs, unpaid warranty work, replacement-unit exchanges, technology upgrades and new manufacture. The acceptance record is evidence for environmental accounting. This method sets no metrology test procedure, settings, thresholds, patient data requirement or clinical use criteria. [Sources: `unsd-cpc3-83449`; `marsden-medical-warranty`; `seca-us-service`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-medical-precision-and-optical-instruments |
| classification_refs | CPC 3.0 87154 (narrower) |
| covered_products | Completed paid fault repair of an identified standing medical platform scale with authorized post-repair metrology verification and accepted return of the same unit |
| excluded_products | Stand-alone verification, household or commercial scales, other medical scale formats, maintenance alone, on-site work, unpaid warranty work, diagnosis-only jobs, rejected jobs, substitutions, upgrades and new manufacture |
| representative_product | One completed paid workshop repair of a customer-retained seca 877 standing medical flat platform scale |
| production_route | Authorized work order → provider-arranged road parcel pickup and workshop intake → bench fault correction and cleaning → documented authorized verification → road parcel return and acceptance of the same unit |
| market_state | Accepted paid repair service. The returned scale remains customer property. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore the documented function of one customer-owned standing medical platform scale by qualifying workshop fault repair |
| How much | One completed and accepted paid repair service for one identified scale |
| How well | Match model and serial or controlled asset key at intake and return. Require completed fault-correction and functional outcome records, acceptable post-repair metrology verification status documented by the authorized party, repair fee evidence and accepted handback. |
| How long or cycle | One linked job cycle from provider-arranged pickup to accepted handback of the same scale, including same-fault reopenings attributable to the original job and associated waste custody to the first documented transfer. Declare the observation period and closure rule. |
| reference_flow_link | `accepted_scale_repair` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed workshop repair of one standing medical platform scale |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | scale model, intended use and configuration; pseudonymized asset key and root work order; workshop and observation period; fault and performed repair category; authority, status and evidence identifier for post-repair verification; first pickup and accepted return dates; fee record; included route and repeat attempts; excluded services and failed-job handling; parts, energy, waste and data coverage |

The singular token `item` represents the same numerical count as native `Item(s)`. The service output has one count. The scale entering temporary custody and the scale handed back are matched physical transfers in the custody ledger. Neither is a purchased input, a sale or a second reference output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_repairs` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique accepted asset-and-root-job pair once. Same-job retests, transport repeats and corrective returns add activity to the same pair. This count is the denominator of attributable foreground activity. |
| `bench_energy_basis` | bench_electricity | Energy | kWh | Reconcile directly metered and shared electricity within the same meter interval. Convert recorded MJ to kWh by dividing by 3.6. Elapsed time supports attribution only when it comes with a measured load or a validated meter share. |
| `shipment_mass_distance` | inbound_road_parcel, outbound_road_parcel | Mass-distance | tkm | Use the attributed gross consignment mass in tonnes and the evidenced road distance in km by leg. Include actual packaging mass for the transported load. Preserve the provider unit and apply an evidenced conversion where necessary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Faulted customer-owned standing medical platform scale in its identifiable in-service configuration, accepted for a paid repair and taken into custody at provider-arranged pickup |
| starting_condition_role | foreground_start |
| product_classification_scope | Actual workshop fault repair of standing medical platform scales with integral authorized post-repair verification and accepted same-unit return |
| recursive_input_rule | Keep the customer asset as a custody transfer and record its received configuration, without recursive production modelling. Assign each subcontracted stage to a documented provider process or direct foreground inventory for the same stage once. |
| upstream_dataset_requirement | Link actual electricity supply, cleaning supplies, spare parts, packaging and parcel transport to compatible providers. Link evidenced downstream waste carriage and treatment beyond the first receiving gate. Disclose missing links. |
| disclosure | Declare custody gate, receiving and verification sites, authorization evidence type, inbound and outbound routes, shared-burden drivers, failed-job dispositions, exclusions, waste destinations and unquantified flows. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `custody_gate` | scale_repair | Include the covered inbound road collection, receipting, inspection and fault correction, attributable cleaning and site energy, post-repair verification, packaging, return and customer acceptance. Include any evidenced outsourced verification within the repair order. Match the same asset across all custody events. | seca-nl-repair; seca-de-service-form; key-health-scales |
| `scope_separation` | scale_repair | Treat prior manufacture and operation of the scale, clinical use, a loaner service, capital equipment, independent testing and unrelated work as outside this operational profile. In a bundled order isolate the actual covered service using job and invoice records. Disclose the scope of each separated activity. | unsd-cpc3-87154; unsd-cpc3-83449; seca-us-service |
| `failure_closure` | scale_repair | Keep failed initial verification, reopened same-fault jobs, extra parts and repeat transport on the eventual accepted job. Track permanently rejected, uneconomic or unresolved jobs separately with their activity and disposition. A later documented new fault qualifies as a new service only if it has its own qualifying start and acceptance. | seca-de-service-form; marsden-medical-warranty |
| `residual_custody` | scale_repair | Record each removed component, cleaning residue and packaging fraction by actual disposition. Include attributable onsite collection and storage to first documented transfer, including when transfer follows scale handback. Use linked carrier and treatment processes for subsequent routing. Record supplier returns and reusable packaging as traceable custody movements. |  |
| `actual_exchanges` | scale_repair | Add separate rows for each actual material, waste stream, utility or direct release within the boundary. A documented absence supports zero or non-applicability. Unknown quantity or destination remains a gap. Fuel and emissions already represented by a linked carrier or treatment process are counted there once. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| scale_repair | Standing medical platform scale workshop repair and accepted return | required | One matched paid order with documented fault repair, authorized verification and accepted return of the same scale | foreground_production | per reference flow |

### Process: Standing medical platform scale workshop repair and accepted return (`scale_repair`)

Build distinct intake and transport, bench repair and verification, accepted handback, and residual transfer records under the same root job. The cards below describe a service-route inventory. Candidate parts, cleaners, wastes and direct releases apply only where site evidence matches the named exchange. Resolve each flow identity before linking it to an instantiated dataset. The section 8 site ledgers provide job-level collection evidence. Link formal exchange-level protocols only after verifying the exact flow identity. For other observed exchanges, add distinct cards matching the actual material, condition and receiving compartment.

#### Inputs

##### Product flows

###### Inbound road parcel service (`inbound_road_parcel`)

Record the carrier service for collecting the packed customer scale and bringing it to the covered workshop.

- Selected flow: Inbound road parcel freight transport
- Flow property / unit: Mass-distance / tkm
- Amount rule: Sum the allocated gross consignment tonnes multiplied by evidenced road kilometres for the inbound leg. Split routed segments and keep the carrier dataset basis consistent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: seca-nl-repair; seca-de-service-form

###### Bench and verification electricity (`bench_electricity`)

Electricity operates the repair bench and the attributable verification equipment at the included sites.

- Selected flow: Low-voltage electricity delivered to the repair facility
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered bench and test electricity including repair, rework and allocable bench idle energy. Keep utility supply geography and shared loads traceable.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

###### Replacement load cell (`replacement_load_cell`)

A directly equivalent load cell can restore a localized weighing fault while keeping the same asset and configuration.

- Selected flow: Strain-gauge load cell for the declared scale configuration
- Flow property / unit: Number of items / item
- Amount rule: Count itemized installed replacement load cells and any issued cells consumed on same-job rework. Separate factory returns and other component types.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: seca-nl-repair

###### Replacement alkaline battery (`replacement_alkaline_cell`)

Use an AA alkaline cell row only for that battery type supplied as a repair or test consumable by the provider.

- Selected flow: AA alkaline primary cell
- Flow property / unit: Number of items / item
- Amount rule: Include only when the job issues and consumes this exact battery type. Classify other actual battery types separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: seca-877

###### Cleaning liquid (`ipa_cleaner`)

Use this formulation only if the site records identify the actual 70% by volume propan-2-ol solution. The input is mass of the whole solution. Record the supplier lot and the concentration basis used for any separate propan-2-ol calculation.

- Selected flow: Aqueous propan-2-ol solution at 70% by volume
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable net dispensed solution mass divided by N. Verify the batch and formulation and preserve the original reading. If measured by volume, use the documented density of that solution at compatible conditions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

###### Clean wipe (`clean_polyester_wipe`)

Account for the wipe substrate used with evidenced cleaning at intake, bench or return preparation.

- Selected flow: Single-use nonwoven polyester wipe
- Flow property / unit: Number of items / item
- Amount rule: Count clean wipes of this composition actually expended, including attributable intake or return cleaning.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

###### Corrugated shipping box (`corrugated_box`)

Record the actual newly consumed boxes or evidenced reuse share attributable to this service. Check the inbound and return provider scope before adding box manufacture or packaging service separately. Keep evidenced recirculated or returned boxes in their actual custody record.

- Selected flow: Corrugated fibreboard shipping box
- Flow property / unit: Mass / kg
- Amount rule: Use packaging mass attributable to actual route use, with pack mass and evidenced uses for reused boxes. Keep other packaging components separate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

###### Return road parcel service (`outbound_road_parcel`)

Record authorized parcel transport back to the customer as a separate leg from inbound transport.

- Selected flow: Outbound road parcel freight transport
- Flow property / unit: Mass-distance / tkm
- Amount rule: Use the evidenced outbound route and allocated gross return consignment mass. Include repeated return legs attributable to the same job and deduplicate any legs in a contracted provider dataset.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: seca-nl-repair; seca-de-service-form

#### Outputs

##### Product flows

###### Accepted repair service (`accepted_scale_repair`)

The service output is the paid repair completed and accepted for one returned scale. Count one only after matched custody, performed fault repair, authorized post-repair metrology verification, confirmed repair payment and accepted return are evidenced.

- Selected flow: Completed workshop repair of one standing medical platform scale
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: seca-nl-repair; seca-de-service-form

##### Waste flows

###### Discarded load cell (`discarded_load_cell`)

Coded component removal and receiving evidence establish whether the load cell becomes a waste flow.

- Selected flow: Discarded strain-gauge load cell from the declared configuration
- Flow property / unit: Mass / kg
- Amount rule: Use net mass actually transferred to a waste receiver. Distinguish supplier returns, retained repair stock and unresolved custody.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

###### Discarded alkaline battery (`discarded_alkaline_cell`)

Account for spent alkaline batteries transferred to the documented receiving stream.

- Selected flow: Discarded AA alkaline primary cell
- Flow property / unit: Mass / kg
- Amount rule: Use net mass handed to the evidenced collection stream. Add a distinct row if a different chemistry occurs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

###### Used cleaning wipe (`used_polyester_wipe`)

Record the actually transferred contaminated wipe stream in its as-received condition. Quantify any propan-2-ol retained on the wipe independently of this total wet mass when using a solvent balance. Document receiver and tare.

- Selected flow: Discarded nonwoven polyester wipe with propan-2-ol solution residues
- Flow property / unit: Mass / kg
- Amount rule: Record the net mass actually transferred in the separately identified stream. Record the receiving route and exclude wipes sent through another documented pathway from this row.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

###### Discarded corrugated box (`discarded_corrugated_box`)

Separate corrugated fibreboard discarded inside the service boundary from other packaging.

- Selected flow: Discarded corrugated fibreboard shipping box
- Flow property / unit: Mass / kg
- Amount rule: Count net packaging discarded within the gate. Packaging retained in reuse or handed back as packaging is recorded by custody disposition.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

##### Elementary flows

###### Propan-2-ol release to air (`ipa_to_air`)

Use this elementary flow only for attributable propan-2-ol released to environmental air within the covered work and residue-handling boundary. Count the same time window and receiving path once.

- Selected flow: Propan-2-ol emission to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable propan-2-ol mass released to air divided by N.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_before_shared` | scale_repair | Trace actual job-specific inputs and outputs first. Where a shared meter supplies several jobs, split the metered residual using interval-matched equipment run time weighted by measured draw, or an independently supported physical driver. Include all eligible jobs in that driver's denominator, including nonqualifying jobs sharing the resource. Reconcile the allocation to the source totals and disclose measured idle loads and their treatment. | ghgp-product-allocation |
| `account_attempts` | scale_repair | Retain direct burdens for permanently unsuccessful work in a separate attempted-repair account. Report the count and burden of those attempts and open jobs alongside accepted jobs so the resulting dataset is interpreted as accepted-job performance. Share common loads between accepted and other work with the same causal driver. Disclose the treatment of failed jobs and separately report any portfolio comparison across all attempts. |  |
| `residual_no_credit` | scale_repair | The service has one reference output. Keep removed components, supplier returns and reusable packs in their evidenced physical fates. Report any sale or external recovery separately from the repair inventory. Do not deduct scrap value, assumed avoided new scale manufacture or disposal credits from measured foreground exchanges. | ghgp-product-allocation |
| `routing_and_packaging` | inbound_road_parcel, outbound_road_parcel, corrugated_box | Prefer shipment-specific carrier activity. For consolidated movements, allocate by consistently recorded gross consignment mass or the evidenced carrier capacity driver and reconcile the manifest. Allocate reused packaging burden over evidenced uses and disclose the count and loss handling. | seca-nl-repair; seca-de-service-form |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | scale_repair | Reference count and custody | Job ledger and financial reconciliation | Root work order, model and intended use, serial or asset token, incoming condition and fault, repair action and functional result, custody events, authorized verification status and record ID, return acceptance, fee evidence, linked visits and terminal outcome | Cross-match work order, intake scan, verification record, return confirmation and settled invoice, receipt or equivalent reconciled evidence of payment of the repair fee. Use de-identified asset and job keys in the shared evidence. | item | Per pickup, attempt, verification, handoff and closure | Follow the accepted cohort through closure and include its recorded activity outside the reporting window. Reconcile open, failed and excluded jobs. | Named authorized workshop, verification provider, origin and return gates | Count each terminal accepted asset-and-root-job pair once and include earlier same-fault attempts under that key. Separate other dispositions. | Matched custody, signed or equivalent acceptance, repair fee line and evidence of payment, authorized verification record and linkage log |
| cp_energy | scale_repair | Bench and facility energy | Submeter and equipment activity ledger | Meter and interval ID, kWh or MJ, equipment channel, job and site, timestamps, weighted driver and idle load | Match meter readings to the job-activity log. Separate directly measured job loads and reconcile any shared allocation to the same meter interval. | kWh | Per job event and meter interval | All linked events for the same cohort and all jobs served by the shared meter interval | Workshop and any included verification site | Add direct plus allocated eligible kWh. Retain the control total and unknown share. | Meter record, draw evidence, activity schedule and interval reconciliation |
| cp_materials | scale_repair | Spare parts, cleaning and packaging | Job issue, stock and mass ledger | Asset and root job keys, stock code, supplier and formulation, installed or consumed count and package tare, net measured mass, disposition and reuse exposure | Match stock issue and return against actual installation or consumption. Use traceable weights or actual batch data for mass. Record reusable packaging cycles and resolve unknown composition. For cleaners retain batch or formulation identifier, original amount and unit, concentration convention and matching density and reference temperature where needed. Separate opened stocks, unused returns and the net issue into the cleaning boundary. Match packaging stock and reuse to the provider's actual coverage. | item or kg by exchange | At each issue, install, removal, cleaning, pack or stock return | Initial and repeat events through terminal closure | Workshop and provider packing points | Sum actual consumption by exchange for job, including attributable rework and evidenced reuse share. Reconcile unused returns. | Supplier part record, formulation record, issue and return records, weighing record and pack cycle log |
| cp_transport | scale_repair | Collection and return | Carrier leg and handoff ledger | Leg ID, root job, gross shipment mass, mode, route length, billed basis, co-load driver, custody timestamps and transport dataset scope | Join waybill, scale weight with packaging and carrier leg records. Use an evidenced road distance for each included leg and identify subcontracted transport already represented. | tkm | Each pickup, transfer and outbound return | Every included leg for the matched cohort, including repeats | Origin, workshop, verification site if used and return point | Sum attributed tonne-kilometres by actual direction and counted leg, using the same source boundary for allocation. | Waybill, carrier route evidence, load reconciliation and paired handoff |
| cp_residuals | scale_repair | Residuals and direct releases | Removal, waste and release ledger | Root job, material and destination, net mass, storage transfer date, waste acceptance record, measured or balanced cleaner release and retained fractions | Join part removal, weighing and receiver records across the custody interval. Check storage changes, supplier returns and evidence for directly emitted solvent, keeping an unresolved fate visible. For propan-2-ol retain identity, kg of the constituent in each disjoint stock or fate and the receiving path, plus measurement basis and uncertainty. Use separately evidenced residual fraction or constituent mass on wipes, retained in waste liquor, recovered or otherwise transferred. Keep confirmed wet wipe net mass as the waste exchange. | kg by exchange | Per removal, waste transfer and release monitoring interval | Through first evidenced transfer of each attributable waste, including transfers after handback | Workshop, linked verification site and first receiver | Sum by atomic stream. Match known mass and count across jobs or documented pooled waste while maintaining fate distinctions. | Weigh tickets, receiver record, stock and custody reconciliation, measurement or solvent balance with uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_count | accepted_scale_repair | N = number of distinct matched asset-and-root-job pairs with actual paid repair, qualifying documented verification and accepted same-unit handback. Stop when N is zero. | cp_order | N accepted service items | seca-nl-repair; seca-de-service-form |
| attributable_quantity | scale_repair | For each exchange sum linked quantities over the accepted cohort, including same-job repeat work, plus allocated shared quantities. Divide by N in the exchange's own unit. Cohort by accepted close date, preserving earlier linked activity. | cp_order; cp_energy; cp_materials; cp_transport; cp_residuals | Quantity per reference flow for each exchange | ghgp-product-allocation |
| energy_share | bench_electricity | Interval job electricity equals direct measured job kWh plus the allocable unassigned interval kWh multiplied by the job's driver share among all interval recipients. Reconcile assigned and explicitly outside-scope or unknown loads to the observed total. | cp_energy; cp_order | Attributable bench kWh by job | ghgp-product-allocation |
| road_leg_work | inbound_road_parcel, outbound_road_parcel | Sum the matched gross mass in tonnes times road route length in km over included legs, applying evidenced shared-movement allocation only once. Retain measured or estimated route coverage separately. | cp_transport; cp_order | Attributable inbound and outbound tkm by job | seca-nl-repair; seca-de-service-form |
| calculate_ipa_release | ipa_to_air | Use a representative released mass measurement when available. Otherwise close a matched job and time boundary in kg of propan-2-ol. Convert solution mass to constituent mass using the verified mass fraction. Where only volume fraction is known, use M_IPA = V_solution × phi_v × rho_IPA, with V_solution the verified solution volume, phi_v the documented volume fraction and rho_IPA the density of neat propan-2-ol at the compatible reference conditions, in kg/L when solution volume is measured in L. Derive V_solution from measured solution mass divided by the actual solution density when needed. A 70% volume fraction does not establish a 70% mass fraction. Add attributable opening constituent stock and gross inputs, then subtract ending constituent stock, unused returns and evidenced non-air transfers on disjoint bases. Resolve constituent retained on wipes, waste liquor, recovery, and any other verified fate. A residual represents an air release only when the relevant fates and receiving air path are substantiated at the stated uncertainty. Record unexplained differences, missing densities and unresolved fates as gaps. Keep overlap with monitored mass or linked waste treatment out of the foreground release amount. | cp_materials; cp_residuals; actual concentration convention and densities, verified same-constituent masses, receiving boundary or monitoring | Attributable kg of propan-2-ol released to documented air compartment before division by N | epa-cleaning-solvent-balance; ghgp-product-allocation |
| attempt_control | scale_repair | Reconcile eligible root orders into accepted, finally failed, excluded or unresolved open outcomes. Assign an event to one outcome and preserve the direct burdens of nonaccepted outcomes separately from the accepted cohort. | cp_order; cp_energy; cp_materials; cp_transport; cp_residuals | Outcome bridge and separate direct burden totals |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_asset | cp_order | Match one asset token and configuration through all custody and repair events. Require authorization and final verification status from the responsible party and positive fee and accepted-return evidence. | Intake and return matches, authorized report identifier, final disposition and fee record |
| dq_complete_cohort | scale_repair | Report accepted, failed, excluded and open orders for the reporting period. Include pre-period attempts associated with accepted jobs. Disclose unmatched records, missing stages and how unknown burdens affect interpretation. | Opening and closing order bridge, event ledger and documented exception status |
| dq_measured_coverage | cp_energy, cp_materials, cp_transport, cp_residuals | Preserve units, provenance, measured or allocated basis, provider coverage and uncertainty by exchange. Treat unknown material quantities as unresolved rather than zero. No public site intensity range is available for this scope. | Site meter and weighing records, interval allocation, carrier data and waste receipts |
| dq_privacy_scope | cp_order | Retain operational authorization and disposition metadata using job and asset tokens. Keep patient information and instrument readings outside the environmental inventory. | Redacted evidence manifest, authorized job and verification record references |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_route` | scale_repair | Require product evidence of a qualifying standing medical platform scale and work evidence of paid fault repair. Disallow diagnosis-only, independent verification, substitute assets and jobs whose scope or type cannot be distinguished. | unsd-cpc3-87154; unsd-cpc3-83449; seca-hospital-care |
| `validate_one_output` | accepted_scale_repair | Require one reference product output with 1 item, a unique functional-unit reference row and compatible flow support. Reconcile model and asset tokens, verification authority and final status, accepted handback and fee. An invoice, quote, shipment or certificate alone cannot establish output. | seca-nl-repair; seca-de-service-form; seca-us-service |
| `validate_inventory_cohort` | scale_repair | Match each activity and transfer to the accepted cohort or a separately documented residual allocation. Verify that acceptance counts are positive, event and trip keys are unique, failed attempts and same-fault repeats are accounted for, and direct and allocated amounts close to the recorded totals. |  |
| `validate_actual_burdens` | scale_repair | Confirm named atomic exchanges, units, geographic and provider scope, applicable flow identities, transport leg coverage and residual fates. Record evidence for zeros. Identify missing material links or unknown fates as incomplete coverage. |  |
| `validate_ipa_and_packaging` | Propan-2-ol basis and actual packaging coverage | Verify the measured released mass or the constituent balance with matching concentration, density, phase, stock and residual records. Verify that wet wipe mass is distinct from its retained constituent and that any provider-covered packaging is counted once. Preserve uncertainty and never recast an unexplained difference as an observed release. | epa-cleaning-solvent-balance; seca-nl-repair; ghgp-product-allocation |
| `validate_method_limit` | scale_repair | Report actual validation observations and unresolved method evidence explicitly. A complete environmental inventory check cannot establish calibration, legal conformity, clinical suitability or approval of the instrument. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Foreground or secondary service input for an LCA repair scenario covering the same workshop and asset boundary |
| allowed_use | Accepted paid repair of the declared standing medical scale configuration and verification route, with matched service and transport coverage |
| excluded_use | New scale supply, repair of other equipment types, independent certification, clinical or metrological decisions, assumed replacement avoidance and population-wide repair averages |
| required_metadata | Reference qualifiers, jurisdiction and workshop, observation period and cohort closure, scope and custody gates, transport modes and aggregation, meter allocation, external providers and treatment links, exclusions and unresolved exchanges |
| required_quality_disclosure | Job counts by outcome, measured and allocated shares, data completeness by stage, uncertainty and limits, unresolved identities, destination and provider coverage, any separate capital scope |
| update_trigger | Changes to asset configuration, service or authorization route, reference acceptance, logistics, parts, cleaning, energy allocation, waste handling or material evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87154 | official_guidance | [United Nations Statistics Division, CPC 3.0 Explanatory Notes, pp. 468–469](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=468) | Official inclusion of measuring instrument repair and narrower category reasoning |
| unsd-cpc3-83449 | official_guidance | [United Nations Statistics Division, CPC 3.0 Explanatory Notes, p. 428](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=428) | Separate technical testing and analysis that leaves the object unchanged |
| seca-877 | handbook | [seca 877 manufacturer product profile](https://www.seca.com/en_nl/products/all-products/product-details/seca877.html) | Standing flat platform configuration and battery-powered device identity |
| seca-hospital-care | handbook | [seca hospital care technical brochure, seca 877](https://www.seca.com/fileadmin/documents/Marketing_Material/HOSPITALCARE_4-pager_en-calibrated.pdf) | Manufacturer's intended medical standing weighing use |
| seca-nl-repair | handbook | [seca Netherlands repair service](https://www.seca.com/en_nl/support/technical-service/repair-service.html) | Paid pickup, actual repair, documented reinspection, cleaning and return route |
| seca-de-service-form | handbook | [seca service and pickup form, p. 1](https://www.seca.com/fileadmin/downloads/service/Reparatur/seca_Pick_up_Service_Formular_de.pdf) | Model and serial intake fields, flat scale repair fee, separate verification and return freight |
| seca-us-service | handbook | [seca US repair service information, p. 2](https://us.secashop.com/documents/en/seca_SUS_repair_service_information.pdf) | Separate service-center and transport route, flat service fee and requested calibration documentation |
| key-health-scales | handbook | [Key Health Solutions medical scale service and equipment list](https://www.keyhealth.uk/service-equipment/weighing-scales-and-height-measures) | Independent confirmation that 877 is in medical scale service coverage, with varying delivery and approved partner channels |
| marsden-medical-warranty | handbook | [Marsden medical scale warranty and service terms](https://www.marsden-weighing.co.uk/pages/warranty-policy) | Independent evidence that fee-quoted non-warranty repairs are distinguished from free covered workshop work and exchanges |
| ghgp-product-allocation | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 8–9](https://ghgprotocol.org/product-standard) | Site data quality, process subdivision and physical allocation principles used in the operational profile |
| epa-cleaning-solvent-balance | method_factor | [US EPA, Control Techniques Guidelines: Industrial Cleaning Solvents, EPA 453/R-06-001, Appendix C, Fig. C-1 and balance on printed p. C-3](https://www3.epa.gov/airquality/ctg_act/200609_voc_epa453_r-06-001_ind_cleaning_solvents.pdf#page=148) | Method for separating solvent from water, contaminants, collected liquor and retained wipe fractions over a defined boundary. No emission factor is adopted. |
