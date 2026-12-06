---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-farm-animal-husbandry
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract electric shearing of adult sheep at a fixed shed

## 1. Scope and Applicability

Use this PCR for a fee-based, full-fleece electric shearing service performed on grower-owned adult sheep at an identified fixed shed. It covers the specified run from grower hand-in at the shed pen to grower or delegate acceptance at the outlet, with attributable setup and closeout. The provider supplies the shearing work. The grower retains title to animals and fleece, even where the contractor handles the fleece until the agreed receiving point. Document the actual duties and utility and material providers. Separate subsequent clip preparation even when bundled commercially or performed at the same shed. The profile requires separately attributable purchased grid power and an observed, reconcilable handback. A mixed-power or bundled job without a separable record is outside this dataset profile.

The UNSD explanatory notes explicitly include sheep shearing in this subclass, alongside other support services. The relation is narrower because this PCR covers only the stated adult-sheep, fixed-shed electric route. Operation of the whole livestock production unit for a fee and veterinary services are separate classified services. Standalone crutching, wider husbandry support, own-account wool production and sale, supply of sheep, wool or equipment, and bare equipment hire are outside this service boundary. Separate classing, skirting, pressing and bale storage or transport, wool washing/scouring and later processing from the service. Incidental cleanup of the shearing work area remains within the service. This PCR governs environmental accounting for the service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-farm-animal-husbandry |
| classification_refs | See the corresponding manifest entry and canonical classification mapping. |
| covered_products | Fee-based full-fleece electric shearing of grower-owned adult sheep with a documented shed handback |
| excluded_products | Whole livestock-unit operation, veterinary work, standalone crutching or shed cleaning, live sheep or wool production and sale, supply or bare hire of equipment, downstream wool preparation and processing |
| representative_product | Full-fleece shearing of one eligible adult sheep on a grid-powered electric stand with accepted handback at the same shed |
| production_route | Identify run and receive grower sheep, set up stands, perform contracted electric shearing, record outlet tally and acceptance, transfer greasy fleece at the named handoff, close out and clean the work area |
| market_state | Shearing service accepted at the specified shed outlet for the same animal received at hand-in |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed full-fleece electric shearing service on one eligible grower-owned adult sheep |
| How much | One accepted sheep shearing event |
| How well | Contracted full-fleece work completed and reconciled between the observed outlet tally and documented grower or delegate acceptance. Repeated passes belong to the same event. |
| How long or cycle | One eligible sheep event within the declared run, with the run's attributable setup, rework and cleanup included in the inventory |
| reference_flow_link | `accepted_shearing_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted adult sheep shearing service at fixed-shed handback |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | shed location and declared run dates/stand roster; grower ownership and fee-service agreement; adult sheep group and applicable completion criterion; electric stand configuration and power supply; intake/outlet gates, observed tally and acceptance evidence; exception and rework states; fleece custody gate and recipient; treatment destinations and shared-load coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one completed, accepted event per eligible animal per service cycle. Use the observed outlet tally reconciled with intake, exceptions and authorized acceptance. Headcount is evidence for a service event, and fleece mass and elapsed hours are separate measurements. |
| electrical_energy | `grid_electricity` | Energy | kWh | Use traceable electrical consumption over matched intervals. Keep kW ratings and stand time as supporting data. If converting the reported energy, 1 kWh = 3.6 MJ. Store one exchange quantity only. |
| custody_mass | fleece and named solids | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Retain actual as-handled net mass and tare where weighed, plus material state and destination. A bin or lot can be identified without weight, but missing weight remains missing. Do not derive a fleece or waste mass from headcount. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Grower-owned adult sheep offered at the declared fixed-shed intake under an agreed shearing job. The shed and its grid connection already exist. |
| starting_condition_role | Custody and condition at hand-in define eligible work. Record the animal intake and exit on the job ledger without bringing the upstream animal-production burden through this service gate. |
| product_classification_scope | Fixed-shed fee-based electric shearing with accepted adult sheep handback, as a narrow farm animal husbandry support service |
| recursive_input_rule | If a subcontract dataset supplies an equivalent part of the shearing service, use its verified inventory instead of counting its work and resources again. Match the actual cohort, tasks and gates. |
| upstream_dataset_requirement | Link supplied electricity to the site's actual supply geography, voltage and reporting period. Match operational materials to actual suppliers and residuals to evidenced receiving routes. Record whether the upstream data already include transport or treatment. |
| disclosure | Declare contractor and grower responsibilities, separately accounted linked processes, any material exclusions, evidence gaps, and combined shed loads that cannot be separated. Report travel and existing shed and durable-equipment capital coverage separately from the operating service. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| identify_job | shed_shearing | Confirm a fee-based adult-sheep shearing job at one fixed shed, the actor allocating the run and the person authorized to accept the same animals at the outlet. Include the agreed site work regardless of who pays the power bill or supplies gear. | `unsd-cpc-3-0-explanatory-notes-2025`; `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |
| set_endpoints | shed_shearing | Include run-specific shed preparation, intake tally, electric stands, attributable on-site tool operation, fleece removal from the board up to documented custody transfer, outlet tally and handback, and run-specific closeout/cleanup. The sheep acceptance gate fixes service output. Closeout time may follow that gate and still belongs to the same job. | `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021`; `australia-ahcwol308-2024` |
| separate_operations | shed_shearing | Keep rearing, feed, farm grazing and veterinary services, off-shed animal movements and crew mobilization outside the shed operating inventory. Distinguish fleece handoff at the board or named receiving point from skirting, classing, pressing, storage, transport, scouring and further processing. Separate these loads and quantities even when the same worker, meter, shed or invoice covers them. If separation cannot be evidenced, mark scope incomplete. | `unsd-cpc-3-0-explanatory-notes-2025`; `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |
| observe_fates | shed_shearing | Document each actual material transfer from the job as fleece custody, usable return, retained stock, treatment or release. Record residual generation and external transfer separately if storage crosses the observation period. A drain or bin is an intermediate collection point unless a receiving route is documented. Characterize material direct releases by substance, receiving compartment and measured quantity or documented compatible factor before creating elementary exchanges. | `australia-ahcwol308-2024`; `awi-shearing-shed-design-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| shed_shearing | Fixed-shed electric shearing, handback and closeout | required | Declared fee job, adult sheep, identifiable fixed shed and run, attributable purchased grid power and documented handback | One operating service process, with job stages and separately recorded burdens, exceptions and fates | `accepted_shearing_service` |

Within this process retain separate records for setup and intake, stand operation and wool-board handoff, acceptance, and cleanup/closeout. The count and fleece custody logs track the grower's property. When a downstream product system needs custody links, carry the traceable records and assign any burden-bearing sheep or wool product exchanges at the relevant grower boundary. No product credit or duplicate burden follows from the custody logs.

### Process: Fixed-shed electric shearing, handback and closeout (`shed_shearing`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`grid_electricity`)

Retain attributable stand electricity and evidenced shares of in-scope grinding, lighting, ventilation and cleanup loads. Separate downstream wool-room and unrelated farm loads before normalization.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered kWh for the matched run divided by the accepted event count.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `awi-shearing-shed-design-2021`

###### Shearing handpiece lubricating oil (`handpiece_oil`)

Include actual oil used for in-scope equipment regardless of who provides it. Separate any stock held for another job.

- Selected flow: Shearing handpiece lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Measured mass used for the run after reconciliation of issues and unused stock.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `awi-shearing-shed-design-2021`

###### Shearing equipment lubricating grease (`shearing_gear_grease`)

Record grease if used within the actual run or attributable in-scope gear maintenance.

- Selected flow: Shearing equipment lubricating grease
- Flow property / unit: Mass / kg
- Amount rule: Measured or traceable issued-and-used mass of grease.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `awi-shearing-shed-design-2021`

###### Emery paper for shearing-comb grinding (`comb_abrasive`)

Record the actual abrasive grade used on the combs when on-site grinding is attributable to the run. Retain issue and use evidence.

- Selected flow: Emery paper for shearing-comb grinding
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable mass, using traceable sheet mass if counted.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `awi-shearing-shed-design-2021`

###### Emery paper for shearing-cutter grinding (`cutter_abrasive`)

Record the actual abrasive grade used on the cutters. If comb and cutter grinding share one grade and stock issue, reconcile and book the same physical issue once.

- Selected flow: Emery paper for shearing-cutter grinding
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable mass, using traceable sheet mass if counted.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `awi-shearing-shed-design-2021`

###### Replacement steel shearing comb (`shearing_comb`)

Record actual allocated consumption of replacement combs. A comb remaining in stock or continuing across jobs requires attribution evidence before charging its whole upstream burden.

- Selected flow: Replacement steel shearing comb
- Flow property / unit: Mass / kg
- Amount rule: Measured or supplier-verified part mass times the evidenced quantity consumed by the cohort.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `awi-shearing-shed-design-2021`

###### Replacement steel shearing cutter (`shearing_cutter`)

Record actual allocated consumption of replacement cutters independently of combs.

- Selected flow: Replacement steel shearing cutter
- Flow property / unit: Mass / kg
- Amount rule: Measured or supplier-verified part mass times the evidenced quantity consumed by the cohort.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `awi-shearing-shed-design-2021`

###### Piped drinking water for shed cleanup (`piped_cleaning_water`)

Use this row only when supplied drinking water is used for in-scope wet cleanup. Record another water origin as its own evidenced exchange when actually used.

- Selected flow: Piped drinking water for shed cleanup
- Flow property / unit: Volume / m3
- Amount rule: Metered volume or checked container records for the cleanup stage.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `australia-ahcwol308-2024`

###### Shearing board cleaning detergent (`board_detergent`)

When the job uses detergent, identify one actual supplied formulation at a time. Record each different product independently.

- Selected flow: Shearing board cleaning detergent
- Flow property / unit: Mass / kg
- Amount rule: Measure as supplied, using documented density at the recorded condition if converting a measured volume.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `australia-ahcwol308-2024`

#### Outputs

##### Product flows

###### Accepted adult sheep shearing service at fixed-shed handback (`accepted_shearing_service`)

One completed and accepted service event for one eligible animal; the outlet tally must be reconciled with the grower acceptance ledger.

- Selected flow: Accepted adult sheep shearing service at fixed-shed handback
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`; `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021`

##### Waste flows

###### Discarded swept shearing-board wool (`waste_floor_wool`)

Use only for separately identified swept wool actually consigned for treatment. Keep grower-owned fleece and wool recovered for the grower in the custody ledger.

- Selected flow: Discarded swept shearing-board wool
- Flow property / unit: Mass / kg
- Amount rule: Net as-collected mass matched with the actual treatment receiver.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `australia-ahcwol308-2024`; `awi-shearing-shed-design-2021`

###### Collected sheep manure from shearing shed (`waste_shed_manure`)

Use this row for manure collected during the declared run and actually sent to a treatment receiver. Record retained or returned material, untreated release and pre-existing deposits separately according to observed origin and fate.

- Selected flow: Collected sheep manure from shearing shed
- Flow property / unit: Mass / kg
- Amount rule: Net mass as collected, with observation and receiver records.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `australia-ahcwol308-2024`; `awi-shearing-shed-design-2021`

###### Discarded steel shearing comb (`waste_steel_comb`)

Record a retired comb that actually leaves for documented waste handling. Track held or reusable tools separately. If the receiver takes a combined stream, model only the documented joint stream once.

- Selected flow: Discarded steel shearing comb
- Flow property / unit: Mass / kg
- Amount rule: Actual separately observed net mass and documented destination.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `australia-ahcwol308-2024`; `awi-shearing-shed-design-2021`

###### Discarded steel shearing cutter (`waste_steel_cutter`)

Record a retired cutter that actually leaves for documented waste handling, independently of a separately observed comb stream. A joint shipment must not duplicate mass.

- Selected flow: Discarded steel shearing cutter
- Flow property / unit: Mass / kg
- Amount rule: Actual separately observed net mass and documented destination.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `australia-ahcwol308-2024`; `awi-shearing-shed-design-2021`

###### Shearing-board cleanup wastewater sent to sewer (`wastewater_to_sewer`)

Use only when actual wet cleanup wastewater enters a verified sewer receiving treatment. Separate nonsewer routes, stored liquid and measured direct releases.

- Selected flow: Shearing-board cleanup wastewater sent to sewer
- Flow property / unit: Volume / m3
- Amount rule: Actual metered or defensibly reconciled discharged volume, with endpoint documented.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `australia-ahcwol308-2024`; `awi-shearing-shed-design-2021`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_assign | shed_shearing | First assign directly observed electricity, supplies, cleanup and residuals to the run and actual work package. Include resources provisioned by the grower for contracted work if they are within this boundary. Keep dedicated classing, pressing, warehouse and unrelated farm loads separate. | `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |
| share_measured_load | shared on-site loads | Allocate only a measured common load that cannot be further subdivided. Use contemporaneous task logs and a causal driver such as measured energy by stand or energized minutes verified at comparable measured loads. Separate differing loads with measured powers or submeter evidence. Retain the entire measured pool, driver for each user and any unapportioned remainder. Fee, sheep price and fleece weight are unsuitable physical proxies. Missing attribution evidence leaves the declared inventory incomplete. | `awi-shearing-shed-design-2021` |
| service_and_fleece | accepted_shearing_service | Attribute the defined operating inventory to the shearing service. Track retained-title sheep and greasy fleece with custody ledgers. Apply no co-product allocation by fleece sales or mass and no avoided burden for grower return or a claimed recovery route. A grower linking the service into a broader sheep or wool study accounts for it once and applies that study's separate product allocation. | `unsd-cpc-3-0-explanatory-notes-2025`; `australia-ahcwol408-2025` |
| failed_work | shed_shearing | Retain the in-scope cohort's resource and residual totals including attributable failures, aborted attempts, rework and idle setup. One accepted rework completion counts once. Hold open work and its burdens together until closed, or keep a traceable bridge across reporting cutoffs. Exclude unresolved or other unaccepted events from the accepted count. | `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

The ledgers below establish the site's cohort and activity evidence. Site records are collected independently of Tiangong exchange selection. A ledger observation does not authorize linking an unverified exchange or reporting a guessed quantity.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_tally | shed_shearing | Fee job and sheep acceptance | Intake, outlet and exceptions ledger | site_id; fee_job_id; run_id; adult_group; tag or controlled pen roster; in_time; out_time; stand_id; completion_status; decision; decision_time; authorized_receiver; rework_link | Observe and reconcile intake, stand or pen tallies and independent outlet count. Retain acceptance of the reconciled count by the grower or authorized receiver. Individual identifiers or controlled non-overlapping pens and exception links must demonstrate that no animal can be counted twice. | Item(s) | Each run, exception, rework and handback | Setup through authorized handback and any late reconciliation | Same named shed, job and adult sheep cohort as other ledgers | per reference flow | Observed count sheets, cohort reconciliation, contract and signed or otherwise traceable handback. Invoice is a cross-check. |
| cp_meter_loads | shed_shearing | Shed electricity and shared-load evidence | Interval meter and activity log | meter_id; meter_location; reading_start; reading_end; timestamp; multiplier; supply geography; voltage; stand_id; task; consumed_kWh; user_group; excluded_load; measured_load; energized_minutes; attribution; uncertainty | Read dedicated meters before and after matching intervals. For shared circuits use synchronized task logs and metered or checked load-specific energy attribution. Record unrelated loads and missing intervals. | kWh; min | Each shift or meter interval, including setup and closeout | All included runs and attributable reruns or closeout in the reported cohort | Service equipment and any actual common shed circuits | per reference flow | Meter calibration or verification, raw readings, meter map, task records and reconciliation against common meter total |
| cp_materials_cleaning | shed_shearing | Operations and cleaning inputs | Issue, use, return and stock ledger | run_id; operation; supply_party; supplier; item_or_formulation; lot; issued_quantity; unused_quantity; retained_quantity; unit; meter_or_container_id; actual_cleaning_method; cleaning_area | Use metered or checked volume, scale records, traceable parts data or stock reconciliation matched to each actual task. Observe whether cleanup is dry or wet and identify each material used. | kg; m3; Item(s) auxiliary | Each issue/return, cleanup and documented shared task | Setup, run, correction and cleanup | Supplies and equipment actually used in the declared shed job | per reference flow | Issue records from both parties, meter or scale evidence, task log and stock reconciliation |
| cp_custody_fleece | shed_shearing | Grower fleece handoff | Lot custody ledger | run_id; mob_id; wool_lot_id; owner; board_handoff_time; receiver; as_handled_state; gross_mass; tare; retained_lot; exception; evidence_id | Match handoff containers or lots to the observed run. Where weighed, retain as-handled weight and net mass. Record retained, segregated and pending material and keep a named receiver record. | kg where weighed; lot identifiers auxiliary | Each handoff, retained lot and exception | Same run and any subsequently evidenced custody closure | Board to declared grower or delegate receiving point | per reference flow | Signed or traceable lot receipt, run ledger and scale check for measured weights |
| cp_residual_fate | shed_shearing | Actual residuals and direct releases | Residual generation, stock and destination ledger | run_id; event_id; material_or_species; state; generation_time; net_quantity; quantity_unit; stock_change; receiver; destination; medium; release_method; receipt_id | Measure residuals separately when distinguishable, check residues left in storage, and match outward transfers to receipt or treatment record. For a material direct emission identify substance and compartment and record measurement or a compatible documented factor with activity basis. | kg or m3 by flow | Each generated stream and observed transfer or release | Setup to closeout, with traceable stock bridge to actual receipt | Actual shed, intermediate store and first receiving point | per reference flow | Scale or drainage measurement, receiving record, stock reconciliation and direct-release evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| reconcile_accepted_tally | accepted_shearing_service | T = N + U + P. T is the unique live sheep received for the declared job. N is the unique completed, accepted handbacks. U is the unique other closed outcomes with recorded disposition, including not shorn, incomplete or completed but unaccepted. P is the unique cases still pending at cutoff. Repeated handling and rework update the original event. Resolve mismatches, use N > 0 for the reported cohort and match the resource window to it, including traceable bridges for open cases when needed. | cp_job_tally | Matched accepted event count N | `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |
| reconcile_meter | grid_electricity | Compute each interval as final minus initial reading times verified meter multiplier. Run electricity is the sum of dedicated intervals and attributable nonoverlapping shares of measured common intervals. Compute a common share as interval energy times the run's causal driver divided by the total driver for that interval. Reconcile all in-scope, excluded and unattributed shares to the measured total. Record meter overlap, resets, missing intervals and attribution uncertainty. | cp_meter_loads | Attributable run electricity in kWh | `awi-shearing-shed-design-2021` |
| normalize_event | all measured inputs and outputs | Divide each single attributable exchange total for the declared cohort by N once. For a multi-run result, sum compatible run totals and divide by the sum of their distinct accepted events. Keep full run totals and the reconciliation. Use the same population, shed and supported period for numerator and denominator, including attributable corrections and burdens of closed failures. | cp_job_tally, cp_meter_loads, cp_materials_cleaning, cp_residual_fate | Site-specific quantities per accepted shearing event |  |
| close_fate_records | custody and residual ledgers | Reconcile transfers against observations and any opening and closing stock in the same measured unit and material state. When weighed, net mass equals gross mass minus recorded tare. Report unweighed lots separately. Keep grower handoff out of waste totals. Do not impose a balance between live headcount and fleece or residual mass. | cp_custody_fleece, cp_residual_fate | Lot and residual ledger reconciliation in native observed units | `australia-ahcwol408-2025`; `australia-ahcwol308-2024` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| cohort_integrity | shed_shearing | Keep unique event and cohort lineage through remobilization or rework. Describe how records cover date, season, flock and actual stand configuration. Consolidate only comparable, nonoverlapping runs. | Observed intake/stand/outlet tally, exceptions register, authorization and timestamped acceptance |
| measured_coverage | grid_electricity and site supplies | Confirm coverage of concurrent loads and included intervals, traceable units, meter boundaries and attributable consumption. Record data gaps and uncertainty for each amount or allocation. Mark absence only with operational evidence. | Meter readings/intervals, allocation worksheets, supplies records, scope map and quality notes |
| atomic_and_fate | all material exchanges | For any actual route or material outside the named inventory cards, identify the exact exchanged product, waste or elementary substance, its property and unit, receiver or compartment, measured amount and treatment responsibility. Split incompatible exchanges and never duplicate a measured stream. Distinguish zero supported by observations from unknown mass, identity or fate. | Material and supplier details, measured amounts, stock and recipient records, Tiangong identity and unit/property evidence |
| disclose_no_default | shed_shearing | The technical sources establish observable operations, roles and records. They provide no transferable default kWh, input or residual ranges per accepted service, fleece yield, failure rate, disposal share or direct emission factor. Use site evidence and preserve representative ranges only for the measured site and cohort. | Actual quantities, observation window, method, data coverage, uncertainty and any factor pedigree |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_eligibility | shed_shearing | Require a grower-owned eligible adult sheep group, fee service, declared fixed electric shed, exact gate, completion criterion and receiving role. Flag inseparable mixed job or power scopes. | `unsd-cpc-3-0-explanatory-notes-2025`; `awi-shearing-shed-design-2021` |
| check_acceptance | accepted_shearing_service | Validate reconciled observed intake, outlet and accepted counts, unique animal coverage and traceable grower or delegate signoff. Require a positive accepted count and exactly 1 Item(s) for the service reference. Keep any pending, declined, failed and reworked events visible. Billing alone is insufficient. | `australia-ahcwol408-2025`; `awi-shearing-shed-design-2021` |
| check_numerator | all inventory amounts | Test period and cohort consistency, coverage of in-gate cleanup and unsuccessful work, one normalization and no overlapping meter or stock totals. If measured shared loads do not reconcile or a site extent is materially missing, report coverage as incomplete instead of assuming an amount. | `awi-shearing-shed-design-2021`; `australia-ahcwol308-2024` |
| check_custody | custody and residual ledgers | Require an independently traceable fleece recipient and lot or a documented pending status. Separate fleece custody from service output and residual fates. Check measured masses against tare and route-specific evidence. Unknown fate or material uncategorized direct release remains an inventory gap. | `australia-ahcwol408-2025`; `australia-ahcwol308-2024` |
| check_claim_and_identity | all exchanges and dataset claims | Inspect actual data sources, site-specific exchange identities and compatible native properties and units before releasing a concrete dataset. A definition or mechanical count check does not establish scientific approval, meat or wool product system coverage, or regulatory or animal-welfare conformity. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site- and cohort-specific foreground unit process for operating a fixed-shed electric shearing service through accepted handback |
| downstream_use | One service input to a grower study, or comparisons among services with equivalent task, cohort, gate and capital/logistics coverage |
| allowed_use | Application to the documented service and matched electricity, material supply and waste conditions |
| excluded_use | Complete livestock husbandry, live sheep or wool product footprint, wool washed/scoured or further processed, emissions from a different flock or shed, or animal treatment or outcome certification |
| required_metadata | Actual scope, shed, fee basis and ownership, site dates, flock and stand configuration, supply geography, measured and accepted counts with exception handling, fates and responsible parties, unresolved identities and linked upstream data coverage |
| required_quality_disclosure | Meter and stock reconciliation, missing periods, denominator closure, omitted or separately modelled travel and existing capital, measured coverage and uncertainty, treatment and direct-release gaps |
| update_trigger | New shed, material change in flock, gate, scope or power mix, new allocation/residual evidence or verified exchange identities |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [UNSD Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, p. 463](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=463) | Subclass inclusion of sheep shearing and distinction from whole-unit operation and veterinary service |
| australia-ahcwol408-2025 | official_guidance | [Australian National Training Register, AHCWOL408 Release 1, 2025, Elements 1–4](https://training.gov.au/assets/AHC/AHCWOL408_R1.pdf) | Work planning and roles, sheep count, clearing the board, distinct clip handling and grower documentation |
| awi-shearing-shed-design-2021 | handbook | [Australian Wool Innovation, Shearing Shed Design Considerations Guide, December 2021, pp. 10, 17–19, 23, 25–30](https://www.wool.com/globalassets/wool/people/shearing-sheds-and-sheep-yard-design/gd4394-shearing-shed-design-considerations-manual_6_hr_final.pdf) | Count-out and independent reconciliations, work-area separation, electric stands, site loads, and contractor or grower-provided items |
| australia-ahcwol308-2024 | official_guidance | [Australian National Training Register, Assessment Requirements for AHCWOL308 Release 1, 2024, p. 2](https://training.gov.au/TrainingComponentFiles/AHC/AHCWOL308_AssessmentRequirements_R1.pdf) | Shed hygiene, maintenance, contamination and observed waste-handling responsibilities |
