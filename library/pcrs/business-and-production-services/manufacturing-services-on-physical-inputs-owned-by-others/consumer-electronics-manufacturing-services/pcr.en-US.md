---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.consumer-electronics-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Workshop assembly of customer-owned home tube headphone amplifier kits

## 1. Scope and Applicability

Apply this PCR to first paid manufacture at one fixed workshop of a new, complete, standalone, non-networked tube audio-frequency amplifier made for household headphones. The client acquired the documented unstarted physical kit before commissioning assembly, supplies it to the workshop, and retains title to the principal physical inputs and completed article throughout the job. Require a separately identifiable conversion fee and the first documented conforming acceptance and handback at the workshop gate to the owner or its authorized carrier. The kit supplies the declared amplifier's principal components and enclosure. Incidental shop supplies may be included in the service. Declare one model, revision and as-ordered configuration per cohort.

Exclude sales of kits or amplifiers, bundled procurement or sale of the finished article, partly built kits, existing completed articles, post-release repair, maintenance, modifications and upgrade orders, board-only or subassembly-only fabrication, standalone testing, instruction for self-builds, and site installation. Exclude freight outside the gate, downstream use and listening, audio performance claims, product design and firmware services. The PCR specifies retrospective environmental accounting and relies on existing acceptance results.

CPC Division 88 defines outsourced manufacturing on others' physical inputs with output held by another unit and the value recorded as the service fee. The note for 88744 refers to that division. ISIC Rev.4 class 2640 independently places manufacture of home-entertainment audio equipment in consumer electronics. The finished amplifier fits the goods context of audio-frequency electric amplifiers. This PCR covers a narrower portion of 88744. The goods classification supplies product context for the article in custody. The quantitative reference is the manufacturing service. See `unsd-cpc3-amplifier-services-2025`, `unsd-isic4-consumer-electronics` and `unsd-cpc3-audio-goods`.

The Bottlehead product specification establishes the unassembled home tube headphone amplifier route. The factory-authorized assembly technician quotes separate assembly for compatible models and responds to a prospective customer arranging to send a different, long-held kit. His assembly gallery documents completed customer headphone amplifiers. TheHeadAmpBuilder's 17 August 2021 customer review records receiving a complete amplifier associated with a service-price-only Bottlehead listing for a declared configuration. The review and listing title support the completed route and separate service offer. The exact order's acquisition date, unstarted intake condition, continuous title, acceptance paperwork and fee paid remain unverified in public records. Secret Chord documents completed workshop builds, integral checks and separately priced service and delivery for other tube products offered alongside its kits. Use that evidence for the physical gate only. For any actual dataset, verify custody, title, separate fee, intake condition, acceptance and handback for the same job. See `bottlehead-crack-kit`, `bottlehead-authorized-assembly`, `bottlehead-assembly-fee`, `bottlehead-build-gallery`, `headampbuilder-completed-service` and `secret-chord-build-service`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.consumer-electronics-manufacturing-services |
| classification_refs | CPC 3.0 `88744`, narrower. Use the fee, title, physical input and first release conditions in section 1. |
| covered_products | Paid manufacture at a fixed workshop of a complete, new, standalone, non-networked home tube headphone amplifier from an already acquired, unstarted kit held in continuing customer ownership |
| excluded_products | Own-account goods, bundled procurement, partly built kits, previously completed articles, repairs, upgrades, board-only work, standalone examination, installation and downstream use |
| representative_product | Workshop assembly service measured by one newly accepted complete tube headphone amplifier of the declared model and configuration |
| production_route | Identified physical intake, workshop manufacture, integral conformance closure and handback to the existing owner |
| market_state | Completed fee-based conversion at first documented acceptance and handback at the workshop gate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First completed fee-based manufacture, measured by one conforming new standalone home tube headphone amplifier assembled from an unstarted owner-supplied kit |
| How much | 1 accepted complete amplifier handed back to the same owner |
| How well | Match the as-ordered complete configuration and record the applicable inspection or integral acceptance criteria, result and sign-off for that completed unit. |
| How long or cycle | One service cycle from physical intake and acceptance into custody through first conforming acceptance and handback at the workshop gate, including attributable correction before first release |
| reference_flow_link | `completed_amplifier_assembly` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Assembly service for a conforming new customer-owned home tube headphone amplifier |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | workshop site and geography; reporting dates and matched cohort; order identifier and unit identifier; declared kit model and revision with its ordered configuration; dated proof of prior acquisition and unstarted physical receipt; continuing client title to principal inputs and completed article; separate paid conversion fee; acceptance criteria reference and first conforming result; release timestamp and authorized recipient; applicable rework and the disposition of stock and residuals; coverage of measured and allocated workshop loads |

The `item` token denotes one count in the native Number of items basis (reference unit Item(s)). The service and owner-custody exchanges have separate roles even though the counted release has one article and one service item. Verify a dedicated compatible service flow before assigning its native product-flow UUID.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_first_handback` | service and accepted custody release | Number of items | item | Join the unique job and unit identifier to the first documented pass and handback at the gate. Count each qualifying unit once. Multiple checks, corrections and test events add no items. Held, rejected and unreleased units contribute zero items to the service count. |
| `measure_by_component` | customer property, additions, packaging and residuals | Number of items or mass | item, kg | Reconcile discrete components by exact part identity and lot in count. Record bulk supplies, packaging and residuals by separately tared net mass. Convert a count to mass only with measured net mass for the same specification, condition and lot or a documented representative sample; disclose sampling and keep the original count. |
| `measure_workshop_electricity` | electricity and meter hierarchy | Energy | kWh, MJ | Record actual workbench and integral acceptance energy in kWh over the matched job intervals. Retain original readings and the meter hierarchy. Multiply kWh by 3.6 if exporting MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified physical, unstarted kit previously acquired by the client and accepted into custody at the fixed workshop for the declared configuration on a separate fee order |
| starting_condition_role | Customer-property intake after upstream manufacture and procurement of the kit |
| product_classification_scope | Fee-based first manufacture of the complete new home tube headphone amplifier under continuing owner title through documented first acceptance and handback |
| recursive_input_rule | Cancel duplicate internal transfers. Classify repeats and pre-release corrections as internal job events. Carry separately identified unused parts and finished or rejected hardware crossing the gate under the actual custody or waste status. |
| upstream_dataset_requirement | Link the service's consumed electricity, workshop-supplied inputs and applicable residual treatment once. The owner goods model adds independently made kit and principal components, plus applicable off-site logistics, once and connects the matched service inventory. |
| disclosure | Declare the fee and continuing title evidence, site and gate, kit variant, matched cohort and closure cut, actual workbench and acceptance energy coverage, component tracing, packaging, rework, residual responsibility and burden ownership. Explain material gaps and the infrastructure treatment. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_paid_owner_conversion` | agreement, intake and gate release | Link the separate paid service, prior kit ownership, unstarted intake, continuing title and acceptance with handback to the same client or its representative to the same order and physical identifier. Keep longer-term storage, outside transport and goods purchase separate. | `unsd-cpc3-amplifier-services-2025`; `bottlehead-assembly-fee`; `headampbuilder-completed-service` |
| `boundary_workshop_operations` | included stages | Include intake checks and short staging, job setup, physical manufacture, inspection and integral conformance checking, documented pre-release correction and retest, on-site packaging, staging for handback and residual handling up to the gate. Include attributable workshop support and disclose coverage of equipment and infrastructure under the study's system boundary. | `bottlehead-build-gallery`; `secret-chord-build-service`; `eu-pef-method-2021` |
| `boundary_cohort_close` | cohort and first release | Define the cohort by one site, declared configuration and job-entry window. Follow the cohort to a declared closure cut and reconcile each job to passed-and-handed-back, held, rejected, owner return or treatment. Carry actual attributable same-cohort correction and failed-attempt resources and disclose any open work and its burden. Segregate separately commissioned work. | `unsd-cpc3-amplifier-services-2025`; `eu-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `owner_kit_intake` | Owner-kit intake and custody | required | All eligible jobs | Verify and trace each actual physical component received from the owner. | 1 item reference flow |
| `amplifier_workshop` | Workshop manufacture and acceptance | required | All eligible jobs | Account for attributable manufacture, integral checks, corrections and residuals. | 1 item reference flow |
| `gate_handback` | Packaging, first accepted handback and fate reconciliation | required | All eligible jobs | Evidence service output, physical return and disposition. | 1 item reference flow |

Record physical kit identifiers in the custody ledger and count separate components by actual received type, part and lot. Expand the inventory for other documented exchanges, with a separate row for each material, part, utility, waste or elementary release. When listing constituent parts separately, use the kit identifier for traceability and avoid an additional aggregate kit exchange. Split owner-supplied and workshop-supplied amounts in the evidence even for the same part. Keep in-process movements internal when consolidating the service. Distinguish documented absence, an applicable measured zero, and an unknown quantity. Inventory cards provide routes for confirmed physical exchanges. Site records under section 8 establish amounts. Published commercial examples offer no transferable ranges for energy, consumables, losses, packaging or emissions.

### Process: Owner-kit intake and custody (`owner_kit_intake`)

#### Inputs

##### Product flows

###### Customer-owned small-signal vacuum tube (`owner_signal_tube`)

Count this part by actual specification and lot when physically received for the declared variant. Carry the originating job ID on any fitted, rejected or returned piece.

- Selected flow: Customer-owned small-signal vacuum tube
- Flow property / unit: Number of items / item
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bottlehead-crack-kit`

###### Customer-owned output vacuum tube (`owner_output_tube`)

Count the received output tube independently of the small-signal tube. Apply the identified part and lot to every custody movement and correction.

- Selected flow: Customer-owned output vacuum tube
- Flow property / unit: Number of items / item
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bottlehead-crack-kit`

###### Customer-owned mains power transformer (`owner_power_transformer`)

Use the separately recorded receipt of this transformer for the job. Trace any unused or rejected piece by the same component identity.

- Selected flow: Customer-owned mains power transformer
- Flow property / unit: Number of items / item
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bottlehead-crack-kit`

###### Customer-owned aluminum chassis plate (`owner_chassis_plate`)

Use for a confirmed aluminum plate of the actual received kit. Count the plate independently of both the nonmetallic base and the finished amplifier.

- Selected flow: Customer-owned aluminum chassis plate
- Flow property / unit: Number of items / item
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bottlehead-crack-kit`

###### Customer-owned wooden amplifier base (`owner_wooden_base`)

Count the identifiable wooden base supplied with the kit if present. Report the actual input state and follow the job's physical disposition record.

- Selected flow: Customer-owned wooden amplifier base
- Flow property / unit: Number of items / item
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bottlehead-crack-kit`

#### Outputs

##### Product flows

###### Unused customer-owned output vacuum tube returned to owner (`unused_tube_return`)

Record unused conforming pieces that cross the gate back to the owner under the release record. Keep other returned components in their own rows.

- Selected flow: Unused customer-owned output vacuum tube returned to owner
- Flow property / unit: Number of items / item
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-amplifier-services-2025`

### Process: Workshop manufacture and acceptance (`amplifier_workshop`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`workshop_grid_electricity`)

Where the site uses this supply, measure actual bench demand, integral acceptance, attributable corrections and shared workshop support for the matched order intervals. Preserve the grid region and remove duplicate meter coverage.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Tin–silver–copper solder wire (`tin_silver_copper_solder_wire`)

Use only when the actual issue record confirms this alloy and wire supply form. Record cored wire at the whole supplied level. Use a separately verified identity for any different actual alloy or solder form. Reconcile unused stock and retain attributable pre-release correction usage.

- Selected flow: Tin–silver–copper solder wire
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

#### Outputs

##### Waste flows

###### Separately issued amplifier hand-soldering flux (`amplifier_hand_flux_in`)

Use this row only for identified flux applied separately during actual in-gate hand soldering or approved pre-release correction. Keep any core flux in the net quantity of its actual wire or combined supply. Enter its own compatible form and identity only where issued separately.

- Selected flow: Separately issued amplifier hand-soldering flux
- Flow property / unit: Mass / kg
- Amount rule: Divide the matched cohort's measured attributable net mass by the positive first-accepted and handed-back count N.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `bottlehead-hand-assembly-consumables`; `rosin-solder-primary-aldehyde-experiment`

###### Discarded insulated copper wire offcut (`discarded_insulated_copper_wire`)

Where segregated and discarded, measure the net mass of the documented wire offcuts, including eligible correction losses. Identify the actual recipient or treatment.

- Selected flow: Discarded insulated copper wire offcut
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Discarded output vacuum tube (`discarded_output_tube`)

Use when the separately identified component is discarded. Retain the originating part ID, occurrence and destination. Track owner returns separately as custody transfers.

- Selected flow: Discarded output vacuum tube
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Removed amplifier hand-solder capture residue (`amplifier_solder_capture_residue_out`)

Include only a separate actual workshop transfer of removed extractor deposits or condensate to treatment. Retain actual physical state and destination. Keep solder residues or contaminants still borne on an intact unit, used filter or other transferred carrier in that physical stream.

- Selected flow: Removed amplifier hand-solder capture residue
- Flow property / unit: Mass / kg
- Amount rule: Divide the matched cohort's measured attributable net mass by the positive first-accepted and handed-back count N.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `dguv-solder-fume-capture`

###### Removed amplifier hand-solder capture media (`amplifier_spent_solder_filter_out`)

Include only actual spent extraction media removed and transferred to an evidenced receiver. Use the net as-transferred weight excluding container tare. Retained fume loading is part of that same material transfer.

- Selected flow: Removed amplifier hand-solder capture media
- Flow property / unit: Mass / kg
- Amount rule: Divide the matched cohort's measured attributable net mass by the positive first-accepted and handed-back count N.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `dguv-solder-fume-capture`

### Process: Packaging, first accepted handback and fate reconciliation (`gate_handback`)

#### Inputs

##### Product flows

###### New corrugated paperboard shipping carton (`new_corrugated_carton`)

Where consumed, record the material-specific net mass of new cartons issued for the gate handback. Record reused cartons in the custody ledger and their actual movements.

- Selected flow: New corrugated paperboard shipping carton
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `headampbuilder-completed-service`

###### New expanded polyethylene protective insert (`new_expanded_polyethylene_insert`)

Use only for protective inserts confirmed as expanded polyethylene. Record the net mass by actual material as a separate quantity from the carton.

- Selected flow: New expanded polyethylene protective insert
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

#### Outputs

##### Product flows

###### Assembly service for a conforming new customer-owned home tube headphone amplifier (`completed_amplifier_assembly`)

Record the separately paid workshop conversion at the first conforming accepted handback. This is the quantitative reference.

- Selected flow: Assembly service for a conforming new customer-owned home tube headphone amplifier
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-amplifier-services-2025`

###### Conforming customer-owned home tube headphone amplifier (`accepted_amplifier_handback`)

Record the physical device returning to the owner or its authorized carrier at the first release. Report the eligible physical unit count in its separate custody record.

- Selected flow: Conforming customer-owned home tube headphone amplifier
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-audio-goods`

###### Nonconforming customer-owned tube headphone amplifier returned to owner (`rejected_amplifier_return`)

Where the job disposition records owner return of a rejected complete unit as property, preserve its unit ID and status. Exclude it from accepted service count.

- Selected flow: Nonconforming customer-owned tube headphone amplifier returned to owner
- Flow property / unit: Number of items / item
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-amplifier-services-2025`

##### Waste flows

###### Discarded assembled tube headphone amplifier (`discarded_amplifier`)

Where the rejected unit enters an identified waste route, measure its actual net mass excluding packaging. Keep prior custody, unit ID and the boundary of any board, part and solder still attached. Assign separately removed items to their own evidenced fates and record the remainder actually transferred as the rejected unit.

- Selected flow: Discarded assembled tube headphone amplifier
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Discarded corrugated paperboard carton (`discarded_corrugated_carton`)

Measure segregated corrugated cartons actually discarded at the workshop. Keep cartons leaving as useful protective packaging in the handback records.

- Selected flow: Discarded corrugated paperboard carton
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_first` | bench electricity, shared workshop support and materials | Subdivide and assign direct metered resources and physical issues first. For an inseparable shared electricity interval, apportion only the unassigned pool by a demonstrated causal driver, such as bench occupation time for comparable loads. Keep all eligible and other users of the pool in that denominator. Record the driver, evidence of comparability, period and uncertainty. A missing positive, representative driver leaves the shared amount unresolved. | `eu-pef-method-2021` |
| `allocate_corrections_to_cohort` | corrections, rejects and incomplete jobs | Assign attributable pre-release correction, retest and normal failures to the matched production cohort. Divide the attributable cohort totals by first accepted handbacks. Segregate demonstrably distinct work and disclose any partial cut or excluded resources before reuse. No service result can be normalized for a cohort with zero first accepted handbacks. | `eu-pef-method-2021` |
| `allocate_owner_fates` | owner property, returned materials and residual fate | Treat the completed amplifier and unused returned parts as custody transfers. Identify treatment from actual documented disposition for each waste. Keep reused packaging accountable separately from newly issued packaging. Apply any recycling treatment or credit only under the declared study method with documented fate and the accounting responsibility; avoid duplicate treatment or credits in the owner model. | `unsd-cpc3-amplifier-services-2025`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_owner_intake` | `owner_kit_intake` | Owner property movements and eligibility | Order, acquisition and component custody log | Job and unit ID, dated acquisition evidence, title terms, fee record, kit identity and unstarted intake condition, part, lot, measurand, quantity, origin, issue, fitted, closing stock and disposition | Match the service order and owner evidence to signed physical intake and separately reconcile counted or weighed movements by part, lot and source. | item, kg | Every receipt, issue and fate plus closure cut | Cohort intake through stock and fate closure | Fixed workshop and owner transfer gate | Reconcile by part, lot, source and native unit before reporting per reference flow. | Signed intake and movement records, calibrated scale and tare when mass is used, traceable title and fee evidence |
| `cp_bench_energy` | `amplifier_workshop` | Direct and shared attributed electricity | Interval meter and job activity records | Site, supply region, meter ID and topology, interval opening and closing readings, bench/job IDs, setup, manufacture, checks, retests, shared pool uses and causal driver | Match measured interval energy and job logs. Separate direct bench and acceptance components where independently metered. Remove overlapping parent coverage and preserve matched records for shared loads. | kWh | Each measured job operation and each shared metering interval | Cohort job intervals plus associated shared support windows | Fixed workshop bench supply and applicable workshop support meters | Sum directly assigned energy and attributable residual shared loads for the cohort. Report per reference flow. | Meter logs, calibration checks or traceable meter identity, topology, supply record and documented driver |
| `cp_material_fates` | `amplifier_workshop` | Consumables, rejects, releases and waste | Material issue sheet and disposition log | Job, part lot or material identity, receipt and issue amounts, rework replacements, waste stream, gross and tare, date, receiving destination, any measured substance and receiving compartment | Match actual stock issues, corrections and disposition to the job. Use net weights or traceable recorded quantities and recipient documents. Record each actual elementary release individually when applicable, in its relevant unit. Include counted disposition of discrete components for the custody balance when the waste exchange is recorded by mass. | item, kg | Each issue, correction and fate event | Matched cohort through closure and recorded waste handoff | Workshop stores, workbench and on-site waste transfer | Reconcile each flow identity and fate separately, then report per reference flow. | Original issue or incident records, scale and tare evidence, treatment transfer or justified emission evidence |
| `cp_amplifier_hand_solder` | `amplifier_workshop` | Actual hand soldering, extraction, capture and final releases | Issue sheets, bench and correction records, extraction monitoring and waste transfers | unit and order, soldering interval, actual wire form, alloy and core, separate flux grade and lot, issues, returns and stock, actual terminal or lead joints, preassembled supplied components, correction and removal and unit disposition, extractor state, media and recirculation, terminal exhaust and fugitive conditions, concentration and matched flow volume, species and detection limit | Use the eligible order and actual physical activity for attribution. Join consumed and retained solder to unit and waste records. Verify actual net outside exhaust, indoor return or capture and link to monitoring and control service periods. | kg, h, mg/m3, m3 | Each job interval, capture and transfer or representative monitoring period | Matched jobs through attributable pre-release correction and cohort closure | Actual hand-solder bench, extraction and terminal outlets at the fixed workshop | Reconciled actual use and final releases by lot, work and fate | Order and lot records, weights, outlet and control coverage, sampling and detection and receiving proof |
| `cp_acceptance` | `gate_handback` | First accepted service output and owner handback | Acceptance, hold and signed release records | Job and unit ID, criteria reference, result, acceptance timestamp, corrections, hold and reject status, disposition, handback timestamp and authorized recipient | Join the acceptance record and handback evidence for the same identifiable article. Use approved release and carrier custody evidence for remote delivery. | item | Each acceptance event and handback or other exit | Same cohort intake through declared closure cut | Fixed workshop gate | Count first passed-and-handed-back unit IDs once. Reconcile all other jobs to a separately stated status. | Signed release record, owner acknowledgment or authorized carrier record and reconciliation to order |
| `cp_packaging` | `gate_handback` | New, reused and discarded packaging | Packing, stock issuance and return record | Job and unit IDs, material, new or reused status, origin, net weight, movements and disposal route | Read packing records and take material-specific tare measurements or documented representative net sample weights. Match received or reused articles to the actual handback or waste fate. | kg | Each packaging issue, reuse, release and discard | Same cohort and closure cut | Workshop intake, staging and release gate | Account by actual material and origin once. Report newly consumed packaging, returning physical packaging and waste separately per reference flow. | Packing sheet, scale and tare or observed sample evidence and destination report |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service_count` | `completed_amplifier_assembly`, `accepted_amplifier_handback` | N = count of unique eligible unit IDs with matched first conforming acceptance and workshop handback by the closure cut. The accepted custody count equals N. | `cp_owner_intake`, `cp_acceptance`, closure cut | N service items and N accepted physical transfers in separate records | `unsd-cpc3-amplifier-services-2025`; `headampbuilder-completed-service` |
| `calc_component_balance` | physical property, workshop materials, packaging and residuals | For each identified material or part in one unit, reconcile opening stock plus receipts to installed or consumed quantity plus documented unused transfers plus waste plus closing stock. Cancel internal movements. Include owner and workshop stock separately and disclose residual differences. | `cp_owner_intake`, `cp_material_fates`, `cp_packaging`, recorded cut | Matched part and material balances and unresolved discrepancy list | `bottlehead-crack-kit`; `eu-pef-method-2021` |
| `calc_workshop_energy` | `workshop_grid_electricity` | Cohort kWh = directly assigned kWh plus the sum of each nonoverlapping residual pool kWh multiplied by the cohort's evidenced driver share. The share divides the cohort driver by the positive all-user driver total for the same interval. Conversion to MJ uses kWh × 3.6. | `cp_bench_energy`, interval pool and driver totals | Attributable cohort energy | `eu-pef-method-2021` |
| `calc_hand_solder_fate` | Terminals, leads and other actual hand-soldered connections | For each job, lot and supplied form reconcile opening stock and new issues less usable returns and closing stock. Track retained solder and flux film, separately removed parts and residues, used capture media and actual discarded or returned units in distinct fates. Use actual material transferred for each waste flow. Retained capture on transferred media belongs to the same waste exchange. Keep preassembled purchased parts and their embedded solder or flux with the incoming part. Upstream soldering or reflow remains outside this job. Retain unresolved mass and uncertainty. | `cp_amplifier_hand_solder`, `cp_material_fates`, `calc_component_balance` | Attributable raw quantities and disjoint custody and waste pathways | `bottlehead-hand-assembly-consumables`; `dguv-solder-fume-capture` |
| `calc_hand_solder_outlet` | Direct releases from actual in-gate hand solder and pre-release correction | Match actual solder and flux chemistry, duty, interval and controls to final releases. Use representative final outlet species mass or compatible concentration times net outward volume for the same outlet and interval, with unit conversion to kg. An estimate requires site-specific applicability to the hand process, actual formulation, activity, control and environmental discharge. Keep room recirculation separate and count any subsequent outdoor release only when evidenced and reconciled to common exhaust coverage. Do not use occupational readings, totals expressed as formaldehyde or laboratory species identification as an outdoor load. Report a distinct elementary flow only when actual species, mass and compartment are verified. Retain gaps, detection limits and unresolved chemical identities. | `cp_amplifier_hand_solder`, `cp_material_fates`, `calc_hand_solder_fate` | Independently verified terminal species mass and coverage | `rosin-solder-primary-aldehyde-experiment`; `niosh-rosin-solder`; `dguv-solder-fume-capture` |
| `calc_per_service` | all inventory rows | Divide each attributable, reconciled cohort total by positive N to obtain its amount per reference flow. Preserve the numerator unit and keep owner transfers distinguished in the result. Report cohort totals, coverage and the original units. | `calc_service_count`, `calc_component_balance`, `calc_workshop_energy`, `calc_hand_solder_fate`, `calc_hand_solder_outlet`, individual measured quantities and fates | Exchange quantity per item of service | `eu-pef-method-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_same_job` | eligibility and reference count | Bind fee, prior acquisition, input and output title, unstarted receipt, accepted unit and handback to the same identifiable order. Keep records for all cohort jobs, including correction and held outcomes. | Dated order and payment evidence, traceable intake, acceptance and custody closure |
| `quality_matched_coverage` | meters, supplies and cohort time | Check site and interval coverage, downstream and unrelated activity exclusions, the meter hierarchy and the representativeness of actual shared load assignments. Disclose unmeasured and open items or extrapolation, and review any material gap before reuse. | Logged timestamps and meter diagrams, source records and cohort selection and closure log |
| `quality_stock_fate` | physical transfers, site waste and elementary releases | Keep explicit provenance and fate, separate residuals sent to treatment from releases to the environment, and support claims of zero separately from missing amounts or unsupported identities. | Component ledger, packaging and weighing records, transfer and fate receipts, traceable monitoring or disclosed estimate |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_release` | order, custody and accepted denominator | Confirm one declared configuration and site, prior acquisition, retained title across intake and release, separate paid fee, unstarted intake and first documented conforming handback. Verify N is positive, equals the number of distinct eligible IDs, and agrees with physical handbacks. Reject duplicate release IDs, ineligible work and incompatible scope. | `unsd-cpc3-amplifier-services-2025`; `bottlehead-assembly-fee`; `headampbuilder-completed-service` |
| `validate_workshop_attribution` | numerator and closure | Require finite nonnegative physical quantities, count integrality in original unit records, documented unit conversions and consistent scope and stock cut. Reconcile part-specific receipts and fates plus corrected or failed jobs. Review shared meter coverage and pool reconciliation. Record evidence-backed zero, exclusions and unresolved amounts individually. | `eu-pef-method-2021` |
| `validate_inventory_identity` | service and inventory integration | Verify separately the native service and physical item identity and all assigned unit support. Reconcile any upstream kit or part linkage and waste treatment with the owner model to prevent omissions and duplicate burden. Disclose checked and skipped scope, findings, missing evidence and completeness. Material unresolved identity, title, energy or disposition must enter review before validated reuse. | `unsd-cpc3-amplifier-services-2025`; `unsd-cpc3-audio-goods`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset |
| downstream_use | A traceable gate-to-gate conversion-service dataset for a matching customer-owned kit, workshop route and release configuration |
| allowed_use | Connect the per-item service to a matching goods model with independently accounted upstream kit burden and relevant logistics, and disclose the source and applicability decision. |
| excluded_use | Generic electronics industry proxy, complete amplifier footprint, new goods purchasing, repair, comparisons of audio performance, product use energy or proof of product certification |
| required_metadata | Service and physical ownership boundary, date and region, site, kit model and configuration, criteria summary, fee evidence reference, eligible unit count, reporting cut, treatment responsibility and external linkages |
| required_quality_disclosure | Direct and allocated coverage, exclusions and unresolved amounts, unreleased and reworked job treatment, identity and unit limitations, residual fate, treatment allocation and representativeness |
| update_trigger | Change of kit or model configuration, title or fee model, workshop, scope of acceptance, meters, major consumables or packaging, residual fate, or evidence that changes the coverage or validity of the source cohort |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-amplifier-services-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 481](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Outsourced physical conversion, continuing other-party ownership and separate service fee, with narrower candidate under subclass 88744 |
| `unsd-isic4-consumer-electronics` | official_guidance | [UNSD ISIC Rev.4 class 2640](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2640) | Independent support for manufacture of home-entertainment audio equipment as consumer electronics |
| `unsd-cpc3-audio-goods` | official_guidance | [UNSD CPC Version 3.0 subclass 47330](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/47330) | Context for the physical audio-frequency amplifier article in custody |
| `bottlehead-crack-kit` | handbook | [Bottlehead Crack 1.1 Headphone Amplifier Kit product specification](https://bottlehead.com/products/crack-1-1-otl-headphone-amplifier-kit) | Example of an unassembled standalone home tube headphone amplifier kit |
| `bottlehead-authorized-assembly` | handbook | [Bottlehead Kit Assembly Service](https://forums.bottlehead.com/forums/kit-assembly-service.42/) | Manufacturer's identification of its factory-authorized assembly technician |
| `bottlehead-assembly-fee` | handbook | [Paul Birkeland, Kit Assembly Pricing, posts 1–4 as published](https://forums.bottlehead.com/threads/kit-assembly-pricing.11207/) | Assembly-only offer and a separate prospective shipment inquiry for a different previously held kit |
| `bottlehead-build-gallery` | handbook | [Paul Birkeland, Kit Assembly Gallery, posts 7 and 13](https://forums.bottlehead.com/threads/kit-assembly-gallery.11205/) | First-party completed customer headphone amplifier builds |
| `headampbuilder-completed-service` | handbook | [TheHeadAmpBuilder shop, August 2021 Bottlehead review and linked listing title](https://www.etsy.com/shop/TheHeadAmpBuilder) | First-person receipt of completed amplifier tied to a service-only listing title for a declared variant. The public review identifies the listing. The individual listing is unavailable. |
| `secret-chord-build-service` | handbook | [Secret Chord Analogue tube amplifier kit build service and delivered-build review](https://secretchordanalogue.au/products/kit-build-service) | Physical completion, integral conformance checking and separately shown fee and freight for other models sold alongside kits. Ownership terms for a matching job require separate proof. |
| `bottlehead-hand-assembly-consumables` | extension_guidance | [Bottlehead, kit assembly tools and consumables](https://bottlehead.com/blogs/bottleblog/what-do-i-need-to-build-my-own-bottlehead-kit) | Primary hand-solder kit guidance and solder form options. Actual workshop chemistry and quantity remain job-specific. |
| `rosin-solder-primary-aldehyde-experiment` | literature | [Smith et al., airborne aldehydes from heating rosin-core solder and liquid rosin flux](https://pubmed.ncbi.nlm.nih.gov/10772621/), 2000 | Original experiment on conditional gas-phase species and sample blank influence. No workshop air discharge quantity. |
| `niosh-rosin-solder` | official_guidance | [NIOSH, rosin-core solder pyrolysis products reporting basis](https://www.cdc.gov/niosh/npg/npgd0547.html) | The occupational aggregate expressed as formaldehyde differs from species-specific outdoor formaldehyde mass. |
| `dguv-solder-fume-capture` | literature | [DGUV, Soldering Fume Emission, BIA 3060](https://www.dguv.de/ifa/forschung/projektverzeichnis/bia_3060-2.jsp) | Standardized hand-bench research distinguishes capture and filtration. Verify actual workshop configuration and environmental outlet separately. |
| `eu-pef-method-2021` | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32021H2279) | General life cycle inventory, subdivision, physically attributable allocation and waste evidence |
