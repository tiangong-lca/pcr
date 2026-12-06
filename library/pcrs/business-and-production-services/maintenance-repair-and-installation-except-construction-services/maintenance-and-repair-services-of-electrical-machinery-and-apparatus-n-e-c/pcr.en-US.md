---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-electrical-machinery-and-apparatus-n-e-c
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Workshop stator rewinding of failed industrial AC motors

## 1. Scope and Applicability

Use this PCR to inventory an identifiable paid workshop repair of a customer-owned conventional industrial AC motor taken out of service because of a documented stator winding fault. The repair restores the motor's existing duty by replacing the failed winding while retaining the original stator core and motor identity. The customer retains title to the motor during workshop custody. A work order, an accepted outcome under the contract's agreed verification basis, the return of the original serialized motor to the customer's custody, and evidence of payment for the repair establish the service. Equivalent replacements incidental to the contracted repair qualify when itemized and when the original duty and retained-core scope are supported. [Sources: `lakeland-motor-itb`; `lakeland-motor-award`]

The UN explanatory notes explicitly include electric motor rewinding in the broader subclass. The same-core, failed-winding, same-asset workshop route therefore supports a narrower relation. Lakeland's approved procurement separately prices rewind and reconditioning and requires a serial-linked intake document to accompany return. Portland and Flint procurement documents support the use of itemized repair records and verification records. First-party completed cases confirm that a faulty customer motor can be rewound and returned and that customer-furnished material may enter the repair. Their broader mechanical or specialty work does not establish eligibility for this method or quantify its foreground burdens. [Sources: `unsd-cpc3-87152`; `lakeland-motor-itb`; `lakeland-motor-award`; `portland-motor-rfp`; `flint-motor-itb`; `mandc-stator-repair`; `sulzer-motor-repair`]

Exclude preventive rewinds, reconditioning or bearing service alone, diagnosis alone, standalone testing, DC motors, generators, transformers, specialty certified equipment, rotor rewinds, core or asset replacement, redesign, rating or efficiency upgrades, production of new motors or stators, parts sales, independent scrap recovery, removal or reinstallation at the customer's premises, and later operation. A bundled ticket qualifies only if the covered repair and its attributable burdens can be isolated and the same-core restoration remains a distinct accepted service. Integral verification is part of the repair. Use its recorded result and agreed basis identifier for accounting. Engineering specifications, winding parameters, and test methods are outside this PCR. [Sources: `unsd-cpc3-87152`; `lakeland-motor-itb`; `flint-motor-itb`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-electrical-machinery-and-apparatus-n-e-c |
| classification_refs | CPC 3.0 87152 (narrower) |
| covered_products | Paid workshop restoration of an identified failed customer-owned conventional industrial AC motor by rewinding its retained stator core, with first successful agreed verification and authorized same-asset handback |
| excluded_products | Preventive or unrelated maintenance, standalone testing, specialty certified equipment, rotor rewind, replacement core or motor, performance upgrade, manufacturing, installation, operation, and independent recycling |
| representative_product | One accepted paid workshop repair of a conventional industrial AC induction motor with a diagnosed failed stator winding and retained original core |
| production_route | Provider custody at pickup or workshop intake → confirmed repair scope and attributable material and utility use → documented successful verification → authorized same-asset handback |
| market_state | Accepted paid workshop repair service with continuing customer ownership of the motor |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore the existing duty of one identified customer-owned conventional industrial AC motor after stator winding failure, by rewinding its retained stator core |
| How much | One accepted paid repair service for one identified motor |
| How well | Match the original asset serial or traceable asset key and confirmation of the retained core. Require documented completed repair, first passing verification under the agreed basis, authorized handback and actual payment evidence. |
| How long or cycle | One root job from first provider custody through accepted handback. Include all linked attempts up to acceptance; observe attributable residues through first documented transfer, even when later. |
| reference_flow_link | `accepted_motor_rewind` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted paid workshop stator rewind of one failed industrial AC motor |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Pseudonymized serial and root order key; conventional AC motor family and declared duty class; incoming failure type and documented retention of the original stator core and duty; intake and return custody gates, dates and sites; agreed verification basis identifier, outcome and authority; accepted handback and paid service evidence; repeat activity, logistics and subcontractor scope; comparison cohort, observation period, attributable utilities, materials, waste destinations and data gaps |

The singular `item` is the normalized token for the native item count. The customer's physical motor crosses the custody gate in both directions. Record both movements under the same asset key in the custody ledger. The motor carries its pre-existing identity and is outside purchased material, motor production and the service output count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_motor_service` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each qualifying asset and root order combination once at accepted handback after the first qualifying passing verification. Multiple installed coils, invoices, attempts or verifications on that root order add no output. Use the accepted count as the foreground denominator. |
| `meters_by_phase` | repair_electricity, verification_electricity | Energy | kWh | Use metered electricity or allocated metered totals for the corresponding job phases. Preserve meter identity and interval. Divide recorded MJ by 3.6 for kWh; a motor nameplate value or elapsed time alone is insufficient to infer electricity. |
| `weighed_net_material` | winding_copper_wire, polyester_resin, removed_insulated_copper, copper_wire_offcuts, cured_polyester_residue | Mass | kg | Use net mass with packaging and container tare removed. Distinguish supplied material, net unused returns, installed amount, returned owner material and waste. Report insulated scrap on the mass basis actually weighed; a metal-only mass needs an evidenced composition or separated weighing. |
| `carrier_mass_distance` | inbound_road_freight, outbound_road_freight | Mass-distance | tkm | Multiply attributed loaded tonnes by evidenced road kilometres per included leg. Include transported packaging in the gross consignment mass and reconcile the carrier reference basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified failed customer-owned conventional industrial AC motor enters provider custody under a qualifying paid repair order or an intake record subsequently linked to that order. |
| starting_condition_role | foreground_start |
| product_classification_scope | Same-core restoration by workshop stator rewinding, with integral documented verification and accepted return of the original motor |
| recursive_input_rule | Record motor custody and its original configuration without recursing into its manufacture or prior use. Link new replacement materials on actual consumed amounts regardless of who supplied them. Record each subcontracted stage once through a complete linked dataset or through attributable direct activity records. |
| upstream_dataset_requirement | Use compatible providers for the evidenced metered power supply, consumed materials and packaging, covered freight, and waste carriage and treatment following first custody transfer. Disclose incompatible or missing links and the receiving point for each waste. |
| disclosure | Declare gate locations and periods, service and asset eligibility, cohort and acceptance rule, included offsite work and transit, allocation drivers, unresolved meter shares, departures from the route, and the treatment boundary and evidenced fate of each residue. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `custody_and_terminal_gate` | motor_rewind | Include provider-arranged road legs where responsibility is documented, intake, repair-linked inspection, actual fault correction and ancillary resource use, agreed verification, handback packaging and authorized acceptance. Where customer transport is independent, use workshop receipt and collection as the respective custody boundaries and disclose the excluded legs. | lakeland-motor-itb; portland-motor-rfp; mandc-stator-repair |
| `same_job_and_subcontract` | motor_rewind | Include repeat work, parts, verification and transport before successful handback under the same root job. Map each subcontracted event to a distinct site and record span. When a linked process already covers its materials, utility, waste or transit, use that process once and remove the overlapping direct quantities from the foreground. | lakeland-motor-itb; sulzer-motor-repair; ghgp-product-allocation |
| `physical_fates` | motor_rewind | Include on-site sorting, storage and management of attributable materials to first evidenced transfer. Use distinct linked activities for downstream waste transport and treatment. Track owner-returned residuals as custody transfers, disclosing destination and evidence coverage. Classify discarded streams by actual composition and transfer record. Record an unresolved quantity or destination as a gap. | ghgp-product-allocation |
| `separate_service_and_use` | motor_rewind | Exclude the motor's prior manufacture, prior and subsequent use, driven equipment, site removal or installation, and independent certification. Classify a separately documented replacement, upgrade or standalone activity outside this profile. A repair and its integral verification remain one service. | unsd-cpc3-87152; lakeland-motor-itb; flint-motor-itb |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| motor_rewind | Industrial AC motor rewind and accepted handback | required | Qualifying paid workshop repair with evidenced same-core restoration, passing verification and accepted same-asset handback | foreground_production | per reference flow |

### Process: Industrial AC motor rewind and accepted handback (`motor_rewind`)

Join intake and custody, workshop activity, verification, handback and residual records by root job. Use the following atomic exchanges where their physical definitions match. Add a distinct row for every other evidenced input or output, including actual insulation, incidental equivalent components, gas or heat, water, packaging, liquid waste and individually quantified releases with a named receiving compartment. A documented absence supports zero. Missing evidence remains an unresolved gap. Section 8 ledgers provide the activity evidence. Formal exchange-level links require verified flow identity.

#### Inputs

##### Product flows

###### Inbound road freight (`inbound_road_freight`)

This freight input records road collection of the failed customer asset within the provider's custody boundary.

- Selected flow: Provider-contracted road freight of the identified failed motor
- Flow property / unit: Mass-distance / tkm
- Amount rule: Use manifested gross consignment mass and evidenced distance for provider-custody inbound and intermediate road legs. Assign each leg once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: lakeland-motor-itb

###### Workshop repair electricity (`repair_electricity`)

This input covers measured and attributable grid electricity for work completed at the repair site.

- Selected flow: Grid electricity supplied to the repair workshop
- Flow property / unit: Energy / kWh
- Amount rule: Use submetered electricity plus attributable metered shares for intake, fault correction and workshop overhead, excluding verification-only channels.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ghgp-product-allocation

###### Agreed verification electricity (`verification_electricity`)

This input accounts for metered electricity consumed during the agreed verification, at the site where that verification occurred.

- Selected flow: Grid electricity supplied at the verification site
- Flow property / unit: Energy / kWh
- Amount rule: Use actual interval electricity attributable to within-scope verification, including retries. Reconcile cross-phase and subcontractor overlap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: lakeland-motor-itb; ghgp-product-allocation

###### Replacement winding copper wire (`winding_copper_wire`)

This input is previously unused insulated copper wire consumed by the covered job when documented in its material issue ledger.

- Selected flow: Enamel-insulated copper winding wire
- Flow property / unit: Mass / kg
- Amount rule: Use net issued mass less measured unused returns, including attributable rework. If supplied as a finished replacement coil, record that coil as a separate input and avoid duplicating its contained wire.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: lakeland-motor-itb; sulzer-motor-repair

###### Winding insulation resin (`polyester_resin`)

Use this input where the work order consumed the indicated insulation resin and the supporting stock record identifies the formulation.

- Selected flow: Polyester electrical insulation resin
- Flow property / unit: Mass / kg
- Amount rule: Use net dispensed mass for the verified polyester formulation. Separate stock returns, retained resin and evidenced residue; use separate rows for other formulations.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: lakeland-motor-itb

###### Slot liner made of Nomex Type 410 aramid paper (`nomex_410_slot_liner`)

Use only if the actual rewind installs a separately issued single-material Nomex Type 410 slot liner. Match the retained stator job, liner drawing or preparation record, article thickness, supplier grade, batch and stock evidence. Keep laminates and different grades separate. Exclude liner already included in a received coil assembly. Reconcile the whole issued article to installed mass, separately identified cuttings and unused stock or returns.

- Selected flow: Slot liner made of Nomex Type 410 aramid paper
- Flow property / unit: Mass / kg
- Amount rule: Documented eligible issued mass net of unused returns and carryover divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `dupont-nomex-rotating-equipment`

###### Return road freight (`outbound_road_freight`)

This freight input records the verified and accepted original motor's transport leg for the service provider's contractual return.

- Selected flow: Provider-contracted road freight of the original repaired motor
- Flow property / unit: Mass-distance / tkm
- Amount rule: Sum gross consignment tonne-kilometres for return legs and repeats under provider responsibility. Retain same-asset handback evidence.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: lakeland-motor-itb

#### Outputs

##### Product flows

###### Accepted paid repair (`accepted_motor_rewind`)

The reference output is the same-asset fault restoration service counted at authorized handback once a corresponding paid fee is evidenced.

- Selected flow: Accepted paid workshop stator rewind of one failed industrial AC motor
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: unsd-cpc3-87152; lakeland-motor-itb; lakeland-motor-award

##### Waste flows

###### Discarded removed winding (`removed_insulated_copper`)

This waste output is the original insulated copper winding discarded under a documented waste transfer route.

- Selected flow: Discarded insulated copper motor winding
- Flow property / unit: Mass / kg
- Amount rule: Use net weighed mass of discarded insulated winding by transfer and receiving route. Record recovered metal grade only when evidenced; keep owner returns and independently identified non-waste material output out of this row.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ghgp-product-allocation

###### Discarded new winding wire offcuts (`copper_wire_offcuts`)

This waste output is the discarded new wire fraction generated from issued winding material under the repair order.

- Selected flow: Discarded enamel-insulated copper winding wire offcuts
- Flow property / unit: Mass / kg
- Amount rule: Use separately weighed discarded new wire offcuts with matched issue and receiving records. Keep removed original winding and intact stock returns separate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ghgp-product-allocation

###### Discarded cured insulation resin (`cured_polyester_residue`)

Use this waste output for cured polyester residue identified and weighed independently from other discarded materials.

- Selected flow: Discarded cured polyester electrical insulation resin
- Flow property / unit: Mass / kg
- Amount rule: Use net measured mass of separately identifiable cured polyester residue, where discarded. Keep uncured liquid and resin on mixed materials as separate streams where evidenced.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: lakeland-motor-itb; ghgp-product-allocation

###### Discarded Nomex Type 410 aramid paper slot liner (`discarded_nomex_410_slot_liner`)

Use only for actually discarded, separately identified Type 410 liner. Record original removed liner and fresh cuttings separately in the ledger. An old liner requires specific identity evidence for that motor. Keep combined winding scrap, adhered resin or composite liner material in its own documented stream. Collect tare and the actual waste receiver record. Owner returns and held stock are recorded in their actual custody.

- Selected flow: Discarded Nomex Type 410 aramid paper slot liner
- Flow property / unit: Mass / kg
- Amount rule: Verified separate discarded net mass actually transferred, divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `dupont-nomex-rotating-equipment`; `easa-aemt-retained-core-2021`; `ghgp-product-allocation`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_before_shared` | motor_rewind | Assign direct readings and job-specific quantities first. For the remaining metered pool use an interval-matched physical driver such as measured load multiplied by observed active time. Include every recipient of the shared pool, including failed, open and out-of-scope jobs. Reconcile measured totals with direct, allocated, outside-scope and unresolved shares. Disclose the treatment of evidenced idle loads. | ghgp-product-allocation |
| `failed_orders` | motor_rewind | Attach pre-handback retries to their root repair. Keep terminal rejects, cancellations, unaccepted returns and open orders in a separate attempt account with quantities and disposition. Their direct burdens stay there. Report rates and burdens beside accepted-job results so that the acceptance selection is visible. A later repeat service needs an independently qualified new fault and root order to add an item; track same-fault returns after the first handback separately as warranty follow-up without a second item. | lakeland-motor-itb; ghgp-product-allocation |
| `residual_fate_and_credit` | removed_insulated_copper, copper_wire_offcuts, cured_polyester_residue | Assign each fraction once to evidenced customer return, recovery, treatment or unresolved storage/fate. Receipts and ownership determine the physical classification; scrap proceeds alone do not establish a non-waste co-product. When evidence identifies a separate non-waste material output, disclose its grade, owner, market handoff and any method for partitioning a shared burden as a separately identified scenario under the study's allocation rules. Keep measured foreground quantities and report any revenue, avoided new motor or displaced primary copper scenario separately. | ghgp-product-allocation |
| `consolidated_transit` | inbound_road_freight, outbound_road_freight | Prefer carrier activity for the consignment. For shared trips, reconcile each consignment mass and distance basis with the manifest and use a measured or evidenced capacity driver for allocating any remaining vehicle activity exactly once. Include empty running only when evidenced and absent from the linked provider factor. | lakeland-motor-itb; ghgp-product-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job | motor_rewind | Service count and custody | Work order, finance and custody ledger | Asset key, original serial, customer title, class and duty, fault record, original core confirmation, contracted scope, verifications with dates and agreed basis identifier, disposition, handback authorization, settled fee evidence | Match signed or traceable equivalent work order, intake and return records, verification report reference, acceptance and reconciled payment. Share pseudonymized keys and outcome fields. | item | At each intake, attempt, verification and handback; update at payment and cohort close | Select by accepted handback date within the reporting interval; follow linked earlier events and reconcile open, rejected and post-handback warranty records | Workshop, verification site, original owner and authorized custody endpoints | One item per eligible asset and root order matched through acceptance and payment. Separate out-of-scope, open and unsuccessful outcomes. | Signed or equivalent receipts and held evidence of asset, scope, accepted verification, custody and payment |
| cp_meter | motor_rewind | Workshop and verification electricity | Submeter and utility ledger | Site, meter, interval, phase, job, readings, units, equipment active time, measured load, measured pool and missing shares | Join interval readings to logged job activity. Use direct submeter data where available and reconcile remaining shared quantities to the parent meter without overlap. Join the actual included removal, cleanup, impregnation and cure intervals to the correct equipment and meter. Record the actual electrical versus fuel-fired power source and any supplier operation coverage. | kWh | Each metered interval, job phase and verification attempt | All linked accepted-cohort activity and all users of its shared meter intervals | Repair and verification sites, including an included contractor with separated data | Sum direct and allocated quantities by site and phase and retain unassigned amounts and utility context. | Calibrated meter or utility record, load and activity provenance, control totals and reconciliation |
| cp_material | motor_rewind | Replacement materials and stock | Material issue and mass ledger | Root order, stock ID, formulation, supplier or owner source, unit, net issued, returned, retained, segregated offcut and other loss quantities | Reconcile stock issue and unused return against actual job use, with calibrated weights or traceable item-specific source weights. Distinguish vendor-assembled coils from their composition. For a separately issued slot liner retain actual grade, laminate or single-material form, dimensions or thickness, batch, net issue and stock return. Link retained liner and documented fresh cuttings to the job. Confirm any separately issued impregnant or cleaner by its actual product and formulation record. | kg or item by exchange | Each issue, consumption, reuse and stock return | All linked workshop events including repeated work before acceptance | Workshop and included subcontractors | Net same-material use is issued quantity less unused returns. Track installed and consumed-on-rework fractions, with material-specific balance differences. | Source stock data, weight/tare evidence, job and material records and reconciliation signed or equivalent |
| cp_freight | motor_rewind | Custody freight | Leg register | Route key, phase, origin and destination, custody responsibility, gross consignment mass, evidenced road distance, carrier coverage and allocation driver | Match weigh or carrier data to waybills and custody handoffs. Deduplicate included carriers and record excluded customer-managed legs separately. | tkm | Each road movement and repeat | First covered custody movement through accepted handback, including intermediate covered legs | Provider-controlled road legs, receiving and dispatch points | Sum included attributed mass-distance by direction using disjoint legs. | Matched consignment record, route basis, documented provider responsibility and shared-load reconciliation |
| cp_residue | motor_rewind | Removed mass, waste and emissions | Weighing, stock, dispatch and release ledger | Job key, material or named emitted substance and compartment, tare, net quantity, phase, storage state, waste status, receiver and fate, transfer date, method and uncertainty | Pair equipment removal and material issue with segregation, weigh tickets and documented owner return, stock reuse or receiver acceptance. Use attributable monitoring or a substantiated material balance for releases; retain unresolved losses. Trace separately identified existing slot liner, clean cuttings, any spent media, and captured residue to independently verified custody or disposal. For potential direct releases retain the actual equipment or outlet, job and phase, substance, monitoring basis and actual receiving compartment. Document the measured or supported fuel-fired contribution where relevant. Record controls and capture or other fates distinctly from residual release. | kg by material or substance | At removal, transfer or monitoring interval | Through first documented transfer for each stream, including after handback | Repair and verification sites and first receiver | Close the accounting per actual stream, separating new wire offcuts from original windings and recovered copper; distinguish transfer mass from any subsequent composition-based reporting. | Job-level records or reconciled pooled waste records, weigh tickets, receiver or owner receipt, measured or substantiated release evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_count | accepted_motor_rewind | N = count of unique asset and root-order pairs with documented qualifying fault and original core, first passing verification, accepted same-asset handback and paid fee. Require N greater than zero. | cp_job | N accepted service items | unsd-cpc3-87152; lakeland-motor-itb |
| job_energy | repair_electricity, verification_electricity | In each interval add the job's direct kWh to the assignable unduplicated shared kWh multiplied by the job driver divided by the total driver. With no defensible positive driver, keep the share unresolved. Reconcile direct, allocated, excluded and unresolved kWh to the meter total. | cp_meter; cp_job | Attributable kWh by job and phase | ghgp-product-allocation |
| material_reconciliation | motor_rewind | For each issued material, reconcile net issued less unused return against the retained amount, documented transferred material and evidenced loss or release on the same basis. Balance original removed windings separately from new material. Preserve differences and measurement uncertainty. | cp_material; cp_residue; cp_job | Net quantities by material and documented fate | ghgp-product-allocation |
| freight_work | inbound_road_freight, outbound_road_freight | Sum attributed gross consignment tonnes multiplied by evidenced road kilometres for the included legs. Reconcile counted legs against custody and carrier provider coverage. | cp_freight; cp_job | Attributed tonne-kilometres by direction | lakeland-motor-itb; ghgp-product-allocation |
| measure_rewind_phase_releases | Actual rewind-phase releases by substance and receiving compartment | For an observed process release from included stripping, cleaning, impregnation or curing, use compatible measured emitted mass or an applicable species-specific factor multiplied by matched actual activity. An applicable outlet method may integrate pollutant mass concentration multiplied by volumetric flow and active time on the same temperature, pressure and moisture basis. Use material balance only with substantiated constituent mass, transformation and fate coverage. Keep captured media or liquid in the material-fate ledger. Where equipment is demonstrably fuel-fired, its combustion estimate uses actual burn and a source-specific factor or measured mass. Use measured combined-outlet quantities once and resolve contributions only with evidence. Distinguish fumes generated by the work from fuel combustion and from linked carriers. Retain unresolved quantity and identity as gaps, including any unidentified loss from resin, old winding or liner. | cp_meter; cp_material; cp_residue; identified operation, species, compartment and receiving path | Attributable kg released by identified substance before division by N | easa-aemt-retained-core-2021; epa-stationary-sampling-2023; ipcc-stationary-combustion; ghgp-product-allocation |
| per_service_quantity | motor_rewind | For each exchange sum direct and allocated foreground quantity for the accepted cohort, retaining linked pre-acceptance attempts and attributable first residue transfers. Divide the quantity by N in that exchange's own unit. Keep attempts that produce no accepted service in the disclosed attempt account. | accepted_count; cp_job; cp_meter; cp_material; cp_freight; cp_residue | Quantity per reference flow | ghgp-product-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_same_asset | cp_job | Retain linked proof of failure, customer title, unchanged asset identity and core, completed paid repair, agreed verification result and signed or equivalent authorized same-asset handback. A quoted or invoiced fee without reconciled payment does not qualify. | Work order, serial or mapped asset key, verification record identifier, handback and finance records |
| dq_cohort | motor_rewind | Report start and closing dates, accepted, failed, open and excluded counts, pre-period linked activity, follow-up exposure, declared duty/configuration class and separately reported nonaccepted burdens. Stratify materially different motor classes, service boundaries or site routes. | Outcome bridge, job-event keys and qualifying scope |
| dq_environment | cp_meter, cp_material, cp_freight, cp_residue | Report geography, measured, allocated and missing coverage, materially different supplier and carrier conditions, and uncertainty. Public records do not support a quantitative site-intensity range. Treat only documented absence as zero. | Site and carrier ledgers, weight and meter verification and proof of fate |
| dq_source_integrity | motor_rewind | Show direct versus background-linked stages, compatible basis for each link and which same-scope burdens the provider already covers. Use restricted identifiers for contracts and serials in shared data. | Source and provider coverage map, pseudonymized linkage and record traceability |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_route` | motor_rewind | Reject eligibility if the motor, initial documented fault, retained core, original duty, or paid repair cannot be established. Flag inseparable higher-scope work and independent testing. | unsd-cpc3-87152; lakeland-motor-itb; portland-motor-rfp |
| `validate_accepted_service` | accepted_motor_rewind | Require the unique linked product output with 1 item and compatible reference support. Match asset and root order from intake to acceptance, successful verification and settled fee. Unaccepted and duplicate records contribute zero accepted count. | lakeland-motor-itb; lakeland-motor-award; flint-motor-itb |
| `validate_metrology` | motor_rewind | Require finite nonnegative quantities, coherent own units and a positive accepted denominator. Reconcile phases, all shared pool recipients, measured totals and one occurrence of each covered road or subcontract event. Record missing evidence and uncertainty without substituting zero or nameplate energy. | ghgp-product-allocation |
| `validate_residuals` | motor_rewind | Reconcile issued and removed material on their own bases, with declared tolerance supported by weighing uncertainty. Verify one evidenced fate per fraction, treatment coverage, compositional claims and any separate non-waste output. Flag unsupported copper credits or treating owner returns as both scrap and custody. | ghgp-product-allocation |
| `validate_liner_and_releases` | Specific insulation, disposition and phase emissions | Require actual grade and form, verified issue or receipt and first documented fate for each separately reported liner mass. Match any emitted amount to actual job phase, species, control boundary and receiving compartment. Reconcile any shared release interval or contracted module to count each exchange once. Treat unsupported formulations, emissions and destinations as missing evidence. | dupont-nomex-rotating-equipment; easa-aemt-retained-core-2021; ghgp-product-allocation |
| `validate_dataset_linkage` | motor_rewind | Flag absent service flow identity, unidentified material or incompatible provider units for dataset linking. A review or comparison based on incomplete coverage must disclose that limitation and the exchange affected. | ghgp-product-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground unit process per accepted paid same-core workshop stator rewind |
| downstream_use | Repair-stage input in a separately defined motor life-cycle study or comparison within matched workshop repair cohorts |
| allowed_use | Attributional environmental inventory for the stated motor class, duty, boundary, sites and observed paid-and-accepted cohort |
| excluded_use | New motor or upgrade proxy, generic maintenance, technical performance certification, service-life prediction, or claim of avoided motor manufacture or copper production |
| required_metadata | Required reference qualifiers, observation dates and sites, event linkage, workshop and subcontractor accounting, utility and material units, freight gates and residual receiver coverage |
| required_quality_disclosure | Direct versus allocated burden, matched-job and linked-stage coverage, out-of-scope and unmatched records, nonaccepted and warranty outcomes, mass uncertainty and missing quantities, provider or fate gaps, status of dataset identities |
| update_trigger | Changes in supported motor class, paid acceptance or custody route, covered verification and workshop boundary, actual utility and material data, residue destination or flow identity |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87152 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, p. 468](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=468) | Electric motor rewind is explicitly included in subclass 87152. This PCR observes a narrower retained-core service. |
| lakeland-motor-award | official_guidance | [City of Lakeland commission minutes, 16 January 2024, pp. 17–19](https://www.lakelandgov.net/portals/CityClerk/City%20Commission/Agendas/2024/02-05-24/Minutes%20-%20Commission%20Jan%2012-16%202024.pdf) | Commission approved separately priced rewind and reconditioning procurement for utility motors. Evidence of contracting. Completed job and payment records are required separately. |
| lakeland-motor-itb | official_guidance | [City of Lakeland agenda item VIII-C-4, ITB 2023-ITB-176, sections 3.1–3.4 and 3.6–3.7](https://www.lakelandgov.net/portals/CityClerk/City%20Commission/Agendas/2024/01-16-24/VIII-C-4%20-%20JohnMaderAgmtMemo.pdf) | Separate rewind price and scope, owner motor pickup and serial-linked receipt and return, contractor materials and recorded outcomes. |
| portland-motor-rfp | official_guidance | [City of Portland, Tennessee, Wastewater Pump/Motor Maintenance Services RFP, April 2024, p. 14](https://cityofportlandtn.gov/DocumentCenter/View/896) | Primary procurement model for invoiced parts, labour and equipment identifiers; evidence of record requirements. |
| flint-motor-itb | official_guidance | [City of Flint P26-543 Electric Motor PM, May 2026, PDF pp. 22–23, 27](https://www.cityofflint.com/wp-content/uploads/2026/05/P26-543-Electrical-Motor-PM.pdf) | Bid specification distinguishes reports and separate rewind, cleaning and purchasing price categories; corroborates records only. |
| mandc-stator-repair | literature | [Marthinusen & Coutts, completed pump-motor stator repair cases, 2021](https://www.mandc.co.za/mc-breaks-new-ground-rewinding-large-submersible-pump-motor-stators/) | First-party fault, workshop material issue and actual same-motor return evidence in broader repair work. Its specialty configurations and quantities are outside the declared cohort. |
| sulzer-motor-repair | literature | [Sulzer, completed workshop motor repair case](https://www.sulzer.com/en/shared/case-studies/mitigating-deadly-mining-risks) | First-party evidence for customer-furnished materials, performed workshop work, documented verification before repackaging and delivery; specialty-case data do not transfer to the declared cohort. |
| ghgp-product-allocation | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 8–9](https://ghgprotocol.org/product-standard) | Data quality, subdivision, physical burden allocation and disclosure of recycling approaches. |
| dupont-nomex-rotating-equipment | handbook | [DuPont, Nomex papers and pressboards, printed pp. 12–13 (PDF p. 13 for rotating equipment)](https://www.dupont.com/content/dam/dupont/amer/us/en/safety/public/documents/en/NA_ES_K17461-1_Setting_the_Standard.pdf#page=13) | Identifies Type 410 aromatic polyamide insulating paper and its use as a motor slot liner. Conditioned on actual verified material and issue records. |
| easa-aemt-retained-core-2021 | handbook | [EASA and AEMT, Good Practice Guide to Maintain Motor Efficiency, 2021, §§3.3–3.4 and 4.6](https://www.theaemt.com/static/7e1eebd2-b565-49d7-912e2d2722eee4c5/Good-Practice-Gd-v1021-UK.pdf#page=21) | Evidence of retained-core removal and cleanup, residual slot insulation and impregnation or cure as documented stages. No formulation, release factor or operating settings are transferred. |
| epa-stationary-sampling-2023 | method_factor | [US EPA, Method 1, Sample and Velocity Traverses for Stationary Sources, §§1–2](https://www.epa.gov/system/files/documents/2023-09/2023%20Final%20MS%20%20Method%201_0.pdf#page=1) | Supports checking applicability and representative flow and pollutant observations at an actual duct or stack. |
| ipcc-stationary-combustion | method_factor | [IPCC 2006 Guidelines, Vol. 2, Ch. 2, §2.3](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf) | Conditional source-matched stationary fuel combustion methods where the actual installed equipment qualifies. |
