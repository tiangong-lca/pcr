---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.other-animal-husbandry-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Fixed-site overnight kennel boarding for dogs

## 1. Scope and Applicability

Use this PCR for paid, overnight accommodation of customer-owned dogs in assigned kennels at one declared commercial site. Include the provider's custody and lodging at the site, together with in-scope feed provision, drinking water, routine on-site exercise and husbandry, preparations, cleaning and closeout. The operating profile uses attributable purchased grid electricity and piped potable water. The customer retains title to the dog throughout. Intake and handback record custody. The delivered output is the accepted overnight boarding service.

The UNSD explanatory notes expressly include pet accommodation in kennels within Other animal husbandry services. The CPC relation is narrower because this PCR covers only the defined fixed-site dog overnight route. The same subclass also lists pet grooming, tattooing and ordinary pet training. Those activities are outside this PCR when separately provided. CPC separately identifies veterinary services (835), guard-dog training (85290), and training of sport and entertainment animals (96620). Also exclude day-only care, other species, domestic home boarding, breeding and sales, and travel or carriage of dogs outside the site, including separately contracted pickup and delivery. Separate the resources of bundled excluded services before using the profile.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.other-animal-husbandry-services |
| classification_refs | See the manifest classification reference and the canonical CPC 3.0 mapping. |
| covered_products | Paid overnight boarding of customer-owned dogs at a commercial fixed kennel site, with reconciled on-site custody, occupancy and handback |
| excluded_products | Day-only and home boarding, other species, separate grooming, tattooing or training, veterinary services, breeding, animal supply, and off-site carriage |
| representative_product | One accepted overnight lodging event for one dog in a declared fixed kennel |
| production_route | Receive and log the same dog and any supplies, assign kennel, document overnight lodging, reconcile custody at handback, and complete attributable turnover and closeout |
| market_state | Overnight boarding completed and accepted within a documented stay closed by handback at the same site to the owner or authorized recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Overnight accommodation of one customer-owned dog at the declared fixed kennel site |
| How much | One accepted dog-night |
| How well | The provider lodged the dog on-site under agreed paid custody for the full declared overnight window, verified from actual kennel occupancy and custody records. The night is reconciled to the completed service at documented handback to the owner or authorized recipient. |
| How long or cycle | One declared overnight window keyed to its local start date. The inventory also includes attributable intake, daytime work during the boarded stay, turnover and closeout. |
| reference_flow_link | `accepted_dog_night` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted overnight dog kennel boarding service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | site and reporting period; fee-service agreement and customer ownership; dog-only fixed kennel profile; local timezone and overnight window; reconciliation of deidentified custody with occupancy and authorized handback; exception and cutoff treatment; feed supplier and observed use; metered utility scope with shared-load and vacancy attribution; bedding and residual destinations |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted_night | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one accepted dog-night for each unique site, stable deidentified dog identifier and local overnight start date. Declare one overnight window across the cohort and record its local times and timezone before counting. A dog on the site for the full window may move between on-site kennels under the same custody. Two dogs sharing a kennel are two separately verified events. |
| meter_electricity | `grid_electricity` | Energy | kWh | Use measured electrical consumption for matched intervals. Use equipment runtime with measured or verified operating load when attributing shared electricity. Convert with 1 kWh = 3.6 MJ when needed and report the exchange once. |
| reconcile_water | `mains_water`, `sewer_wastewater` | Volume | m3 | Preserve metered or independently reconciled supply and discharge volumes. Convert with 1 m3 = 1,000 L. For an indirect discharge balance account for each documented liquid source, stock change and nonsewer fate. Deduct only the fraction of supplied water that demonstrably leaves by another route or stays on site. Include documented return flows to the measured sewer boundary. |
| net_material_quantity | As-supplied inputs and each measured solid residual | Mass | kg | Record physical state and gross and tare mass when weighed. Use as-supplied mass for feed and cleaning products, dry mass for reusable bedding stock and as-discarded net mass for each waste. Keep density, concentration or moisture basis when used to convert a measurement. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A customer-owned dog enters temporary custody at the declared fixed kennel under an agreed paid overnight stay. The site, utility connections and durable kennel plant already exist. |
| starting_condition_role | Intake establishes responsibility and eligibility for accommodation. Record the same dog's return or alternate handoff in the custody ledger. The customer's dog carries no upstream production or ownership burden into this operating service. |
| product_classification_scope | Paid fixed-site overnight kennelling of customer-owned dogs through on-site handback, a narrow pet-accommodation service |
| recursive_input_rule | For any subcontracted in-scope activity retain the verified service inventory matched to the actual task, site and period. Record its attributable quantity once. Transferred custody at a different accommodation site falls outside this profile. |
| upstream_dataset_requirement | Link electricity and drinking-water supply to the actual site and period. Match feed and consumables to their documented products and suppliers and externally managed residuals or laundry to the verified receiving route. Check whether linked datasets already include collection or transport. |
| disclosure | State dog and consumables ownership, custody gates, operating technology, shared and excluded activities, unmeasured loads and residual routes. Report existing building and durable kennel-plant capital, off-site travel, exclusions and any separately linked treatment coverage. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| confirm_service_scope | kennel_boarding | Confirm a commercial paid dog-only overnight service, site and physical hand-in and handback points. Record the provider's assumption of custody, actual kennel occupancy and authorized end of custody. Record any unresolved or alternate handoff. Separate independently supplied excluded services and their loads even if they share one facility or bill. | `unsd-cpc-3-0-explanatory-notes-2025`; `defra-dog-kennel-boarding-2026` |
| include_operating_work | kennel_boarding | Include identifiable setup, intake, kennel lighting, heating and ventilation, feed handling, water provision, routine on-site care and activity, occupancy, bedding use, washing and documented turnover and closeout. Follow attributable closeout past the service gate where needed. Maintain customer custody records separately from physical feed and other consumable exchanges. | `defra-dog-kennel-boarding-2026` |
| separate_other_services | kennel_boarding | Separate loads for day-only and home boarding, care for other species, separately supplied grooming or training, veterinary services and off-site dog transport. Treat off-site custody as an interruption when evaluating the overnight event. Report an incomplete operating inventory if material co-located loads cannot be attributed. | `unsd-cpc-3-0-explanatory-notes-2025`; `defra-dog-kennel-boarding-2026` |
| verify_residual_routes | kennel_boarding | Track origin, actual separations, interim stock, first receiving destination and responsible party. Link an actual sewer input to its treatment route. Characterize any material direct release by substance, receiving compartment and observed amount or a documented compatible factor. A collection bin or drainage point alone provides no destination evidence. | `defra-dog-kennel-boarding-2026` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| kennel_boarding | Fixed-site overnight dog kennel boarding and closeout | required | Paid customer-owned dog stays, attributable mains water and grid electricity, dated on-site custody and occupancy, and evidenced service closure | One operating process with separate custody, resource, cleaning, bedding and residual records | `accepted_dog_night` |

Identify each actual feed grade, cleaning formulation, bedding material and receiving route. Cards below represent named physical flows and one outsourced task. For a materially different product or route used in a concrete site dataset, use a separate flow that matches its composition and fate. Include the upstream burden of feed actually used at the site irrespective of its supplier. Customer-owned dogs, returned unconsumed feed and temporarily held belongings are custody entries.

### Process: Fixed-site overnight dog kennel boarding and closeout (`kennel_boarding`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`grid_electricity`)

Cover kennel lighting, electric conditioning and ventilation, feed storage, water heating, laundry and cleaning loads in the declared boundary. Record each separate supply region or voltage when applicable.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Metered attributable kWh for the matched cohort.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Piped potable water (`mains_water`)

Include on-site use for drinking bowls, feed handling, kennel washing and in-house laundry. Retain substantiated sub-use estimates without adding them again to the metered total.

- Selected flow: Piped potable water
- Flow property / unit: Volume / m3
- Amount rule: Metered and attributable mains-water volume.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Dry extruded dog kibble (`dry_dog_food`)

Apply when this feed is used. Identify the supplied formulation and lot and distinguish operator purchases from customer provision and unused return. Where used, each distinct formulation requires a separate record.

- Selected flow: Dry extruded dog kibble
- Flow property / unit: Mass / kg
- Amount rule: As-supplied net mass issued and used for boarding, including discarded portions and excluding unused returns or stock.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Canned wet dog food (`wet_dog_food`)

Apply only where canned wet feed is used. Document customer and operator sources by actual product. Retain packaging tare and identify any material separately managed packaging exchange in the site inventory.

- Selected flow: Canned wet dog food
- Flow property / unit: Mass / kg
- Amount rule: As-supplied food mass after container tare, including discarded portions and excluding unused returns or stock.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Neutral liquid kennel cleaning detergent (`kennel_detergent`)

Apply when this cleaning formulation is observed. Record each product independently, using supplier information to distinguish the supplied preparation from its in-use solution.

- Selected flow: Neutral liquid kennel cleaning detergent
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable mass as supplied, from stock or verified volume and density.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Supplied aqueous sodium hypochlorite solution (`hypochlorite_solution`)

Apply only where a separately identified aqueous sodium hypochlorite product is used. Record its supplied concentration for dataset matching and track any on-site dilution water in the water ledger.

- Selected flow: Supplied aqueous sodium hypochlorite solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable mass of the supplied solution at the recorded concentration.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Reusable polyester kennel blanket (`polyester_kennel_bedding`)

Apply when this bedding material is used. Reconcile clean stock, product purchases, issues, returns, laundering, retirements and usable remainder. Include only the attributable consumption of the actual textile stock.

- Selected flow: Reusable polyester kennel blanket
- Flow property / unit: Mass / kg
- Amount rule: Dry stock mass attributed using observed service life and actual boarding use.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Commercial laundering of reusable polyester kennel blankets (`outsourced_blanket_laundry`)

Apply only to separately evidenced third-party laundering of these blankets. Match supplier task and return records to bedding actually serviced. Include attributable pickup and delivery once if part of the verified laundry supply.

- Selected flow: Commercial laundering of reusable polyester kennel blankets
- Flow property / unit: Mass / kg
- Amount rule: Verified dry textile mass sent for the laundry service and reconciled to its return and any loss.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

#### Outputs

##### Product flows

###### Accepted overnight dog kennel boarding service (`accepted_dog_night`)

One event for one eligible dog and one declared local overnight window. Reconcile actual occupancy and custody, exceptions and closure at the authorized same-site handback.

- Selected flow: Accepted overnight dog kennel boarding service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`; `defra-dog-kennel-boarding-2026`

##### Waste flows

###### Kennel wash wastewater sent to the municipal sewer (`sewer_wastewater`)

Use for the actual wastewater collected and discharged to the documented sewer receiver. Identify the scope of each drain, including in-house laundry where combined, and record nonsewer and retained liquid paths independently.

- Selected flow: Kennel wash wastewater sent to the municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Metered or independently reconciled discharged volume matched to the sewer receiver.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Separately collected kennel dog faeces (`separate_dog_faeces`)

Use only for a separately evidenced faecal waste stream actually sent to a documented receiver. If collected with other kennel refuse, report the actual combined waste flow once and retain any measured internal breakdown in the ledger.

- Selected flow: Separately collected kennel dog faeces
- Flow property / unit: Mass / kg
- Amount rule: As-collected net mass reconciled to transfer or stock evidence.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Discarded dry dog kibble (`dry_kibble_waste`)

Apply only where separately observed and sent for waste handling. Match to actual food issues and distinguish accepted unused return and retained stock from discard.

- Selected flow: Discarded dry dog kibble
- Flow property / unit: Mass / kg
- Amount rule: Actual separately evidenced discard mass at the recorded state.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Discarded wet dog food (`wet_dog_food_waste`)

Apply only for separately observed wet food waste with confirmed receiving fate. Retain liquid, container and mixed refuse routes separately where measured and distinguishable.

- Selected flow: Discarded wet dog food
- Flow property / unit: Mass / kg
- Amount rule: Actual as-discarded wet-food mass minus container tare.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

###### Discarded polyester kennel blanket (`discarded_polyester_blanket`)

Use only for blankets retired and sent to a documented residual receiver. Track reissued, laundered and returned bedding and bedding still in storage in the stock or custody ledger. Where a blanket leaves in mixed waste, use the evidenced waste stream once.

- Selected flow: Discarded polyester kennel blanket
- Flow property / unit: Mass / kg
- Amount rule: Net as-discarded mass with condition, destination and stock reconciliation documented.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `defra-dog-kennel-boarding-2026`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_direct_first | kennel_boarding | Assign kennel-specific metered utility loads, feed issues, cleaning work and residuals to the covered operation first. Keep the independently observed loads for day care, grooming and other services separate. Keep booked and cancelled nights as supporting service records. | `defra-dog-kennel-boarding-2026` |
| assign_shared_and_vacant | Shared operations and vacant kennel capacity | Allocate measured common loads with a documented causal driver specific to the interval and equipment. Use submetered consumption or verified load and runtime for active equipment, conditioned floor area and time for demonstrably similar space-conditioning loads, and measured cycle volume or dry load mass for applicable cleaning or laundry. Include the full measured standing load of boarding-dedicated zones during vacancy in the period. For genuinely shared standby loads, use a justified physical capacity or service-availability basis that preserves vacant time. Reconcile direct, shared, excluded and unassigned portions to the measured total. Flag material unresolved portions as incomplete. | `defra-dog-kennel-boarding-2026` |
| retain_custody_separate | accepted_dog_night | Attribute the defined resources to the boarding service. Record the returned dog and belongings in the custody ledger. Include used feed supplied by either party once, track unused returns and stocks separately, and assign any measured discards to actual routes. Give no co-product allocation or avoided-burden credit for returning the dog, supplies or bedding. | `unsd-cpc-3-0-explanatory-notes-2025`; `defra-dog-kennel-boarding-2026` |
| carry_actual_exception_loads | kennel_boarding | Include attributable work for incomplete or failed boarding attempts, preparatory work for cancellations when it occurred, repeat cleaning and corrections without adding accepted nights. Keep interrupted nights, rejected service and pending closure as distinct evidence states. Link late activity to the original cohort with a documented cutoff bridge so other periods do not count the same quantity. | `defra-dog-kennel-boarding-2026` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use a continuous reporting period defined by whole local overnight-start dates at one site and keep all in-scope activity, including low-demand and vacant intervals. Attribute setup, daytime boarding and turnover or rework through the site and job ledgers. A traceable stock or timing bridge preserves activity outside the meter period that belongs to the reported cohort and removes corresponding activity attributed to other cohorts. The protocols below specify independent operating records. An identified activity or measured quantity does not establish a compatible native exchange.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_dog_night | kennel_boarding | Custody, occupancy and acceptance | Deidentified stay, nightly roster and handback register | site_id; stable dog_key; stay_id; fee agreement reference; kennel_id; in_time; out_time; timezone; window_start; window_end; occupancy verification; exception status; accepted night decision; authorized handback event and time; transfer links | Reconcile actual intake against the dated kennel assignment and observed occupancy. Compare the same dog's departure and closure to the agreed service and traceable authorized handback. Document moves, partial nights, non-arrivals, cancellations, interruptions and disputed outcomes without using customer names, addresses, contact details or animals' raw identifiers in the dataset. Cross-check invoices for discrepancies only. | Item(s) and timestamps | Each arrival, night, occupancy change, exception and departure | Full reporting cohort plus linked closure and cutoff events | Declared site, named kennel zones and custody gates | per reference flow | Deidentified register, occupancy checks, custody and signed or equivalent acceptance evidence, and deduplication audit |
| cp_site_meters | kennel_boarding | Electricity, water and shared attribution | Utility meter and operating-state log | meter_id; interval; previous and current readings; multiplier; unit; service zone; equipment load and runtime; plumbing use; occupants; vacant interval; excluded activities; chosen driver; measured remainder | Read the dedicated or verified common meters. Reconcile meter resets, overlap, blind intervals and measurement extent. Align physical allocation drivers to the same interval, and check meter totals against supplier records. Track non-drinking versus drinking water consumption where needed to reconcile discharge. | kWh; m3; auxiliary load and runtime | At each reading interval and material change of use | Continuous period including setup and turnover, with a cutoff bridge | Site electricity and water meters, kennel zones and separately tracked shared or excluded users | per reference flow | Meter and plumbing map, calibration or verification, interval readings, matched workload or space logs and checked totals |
| cp_supplies | kennel_boarding | Feed and cleaning material inputs | Issue, use, return and stock ledger | site_id; stay_id or task; supplier and provision role; product and lot; prepared or as-supplied state; opening and closing quantities; receipts; issues; unused returns; discards; paired waste record; scale or container tare; density or concentration if used | Record measured quantities and actual product types separately. Reconcile owner and operator sources, evidence of use, remaining stock and returned supplies. Distinguish issued, consumed and discarded feed. Retain supporting product descriptions and measured conversions. | kg or L before supported conversion | Each issue, return, discard or verified stock count | All included stays, attributable cleanup and stock at period endpoints | In-scope food and cleaning supply storage, issue and use | per reference flow | Product label or SDS where relevant, traceable issue and return records, observed measurements, closing stock and linked fates |
| cp_bedding | kennel_boarding | Bedding stock, laundering and retirement | Bedding use, wash and fate ledger | stock or item_id; material; dry_mass; owner; issue and return times; actual uses; laundry_batch; provider; dry batch mass; onsite_meter_ids; retirement; retained or returned stock; disposal receiver | Follow the same item or homogeneous stock through deployed use, return, in-house wash or documented external laundry and actual waste handoff. Record dry stock weights and observed lifetime use. Match wash loads to site meters or verified external provider records. | kg dry textile; observed use counts | Each issue, wash load, return, retirement and stock check | Entire reporting period with prior stock and any late return or waste handoff bridged | Bedding used for covered dog boarding and identifiable related laundry handoffs | per reference flow | Stock records, wash log, observed service life, scale evidence, provider records or waste receipt |
| cp_residuals | kennel_boarding | Wastewater, separated waste and verified direct releases | Waste generation, stock, routing and receipt ledger | source zone; waste or substance; generation date; meter or scale_id; gross mass; tare; volume; retained balance; receiving route and operator; transfer date; receipt_id; receiving compartment and evidence for direct releases | Read discharge meters or use an independently checked documented water balance. Weigh each separately handled solid stream. Reconcile generation, retention and external transfer or release with a receiver record or with documented evidence of the release point and mass. | m3 by liquid route; kg by solid flow or direct substance | Each observed transfer, discharge measurement, stock count or release event | Generation through stock at cutoff and documented receipt, with timing bridge as needed | Declared site drains, waste storage and first documented receiver | per reference flow | Drain map and receiver confirmation, scale or meter verification, manifests or receipts and release identity evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| derive_accepted_count | accepted_dog_night | Calculate N as the count of distinct site, dog key and local overnight start date triples with the full site custody and lodging window, actual occupancy evidence and an accepted outcome at documented handback. Mark each observed or booked potential night as accepted, other closed, or pending. Retain excluded and duplicate source rows with reasons, and update the same event for movements and corrections. Require N greater than zero for dataset normalization. Resolve closure before counting and report any material unresolved cohort coverage. | cp_dog_night | Positive confirmed accepted dog-night count N and the reconciliation ledger | `defra-dog-kennel-boarding-2026` |
| reconcile_measured_totals | Utilities and shared activities | Calculate interval use as the verified difference of meter readings times the meter multiplier. For any common measured pool, multiply the quantity by the boarding causal driver divided by the sum of justified drivers for all users in that interval. Add its share to nonoverlapping direct loads. Check the entire measured pool, reconcile the timing bridge and record any unmatched quantities. | cp_site_meters, cp_dog_night, cp_bedding | Attributable measured utility quantities and documented residual meter balance |  |
| reconcile_material_fates | Feed, bedding and residuals | For each exact product or stream and consistent units, reconcile opening stock plus receipts with closing stock, unused returns, quantities used without discard, and separately evidenced discard. Count each quantity in one balance term. For newly generated residuals reconcile opening stock plus generation with deliveries, other documented fates and closing stock. Distinguish feed eaten from discard and unused returns. Avoid counting food mass again inside a larger measured waste exchange. Attribute common reusable bedding's dry mass over observed usable cycles and assign the share for actual boarding uses, disclosing sparse life evidence. Keep preparation mass and in-use solution distinct. | cp_supplies, cp_bedding, cp_site_meters, cp_residuals | Reconciled material consumption and distinct route quantities in their measured units | `defra-dog-kennel-boarding-2026` |
| normalize_boarding | All measured exchanges | Divide each total attributable exchange quantity for the matched kennel cohort by N once. Keep completed and unsuccessful in-scope workload, dedicated vacancy and attributable late closeout in the numerator. For a pooled result use summed nonoverlapping exchange totals and the corresponding deduplicated N. Use the reported coverage and uncertainty with the normalized results. | cp_dog_night, cp_site_meters, cp_supplies, cp_bedding, cp_residuals | Site-specific operating exchanges per accepted dog-night |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| deidentified_matching | accepted_dog_night | Use a stable site-controlled dog key that is consistent across stays and register corrections without disclosing personal identifiers. Retain each night's link to occupancy evidence and closure. Report coverage of missed observations, interruptions, multi-dog kennels and overnight windows around timezone changes. | Deidentified custody and occupancy records, closure evidence, uniqueness and cutoff audit |
| measured_scope | All operating inputs and residuals | Report site, season and report duration, utility coverage, excluded services, allocation assumptions and data uncertainty. Keep a separate coverage status for unknown or unresolved quantities. Treat an absent exchange as zero only with observations covering the activity. | Utilities, receipts, scale and stock records, metering extent and attribution checks |
| verified_waste_destinations | All material residual streams and releases | Check the receiver, treatment responsibility, route, moisture or dilution basis and measurement window. Describe actual atmospheric or other direct releases when identified, together with their evidence. Preserve unknown route as an inventory gap. | Waste receipt, drain or transfer map, documented endpoint and compatible measured data or factor |
| quantitative_limits | kennel_boarding | The classification and operational sources identify the service and observable record types. Obtain site-specific electricity, water, food, bedding and waste measurements. The sources supply no transferable rates, emission factors, overnight window or functional performance thresholds for this PCR. | Site quantities and coverage, measured variability, route-specific factor provenance where relevant |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_boundary | kennel_boarding | Require the charged service, fixed dog-only site, distinct custody points, declared overnight window and appropriately attributed electricity and water. Flag bundled services, off-site carriage or treatment and inseparable co-located loads if included in the boarding inventory. | `unsd-cpc-3-0-explanatory-notes-2025`; `defra-dog-kennel-boarding-2026` |
| check_event_count | accepted_dog_night | Require one unique qualifying event for one dog in one local window, exact reference quantity 1 Item(s), N greater than zero and evidenced handback. Reject counts derived solely from invoices, bookings, kennel availability or elapsed time. Retain the handling of partial stay, shared room, cancellation, rework and unresolved closure evidence. | `defra-dog-kennel-boarding-2026` |
| check_matched_numerator | All reported exchange amounts | Confirm that all materially relevant quantities match the same site, operating cohort and scope as N. Validate vacancy allocation, measured shared pools, any cutoff bridge and normalization applied once. A zero accepted cohort cannot produce a normalized dataset. |  |
| check_material_custody_and_fate | Feed, bedding, wastewater, solids and direct releases | Identify owner-supplied feed used, unconsumed returns or stock and measured waste routes separately. Test cleaning and laundry overlap, bedding stock change, mass tare, water balance and the receiving evidence for finished waste transfers. Check that unknown destinations or unmeasured material direct releases are disclosed as coverage gaps. | `defra-dog-kennel-boarding-2026` |
| check_native_identity | All exchanges and dataset claims | Verify the site's actual native flow, property and unit compatibility before using a TIDAS exchange. Keep unresolved identities, quantities and gaps visible in validation. Limit claims to the documented operating service and supporting evidence. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific foreground operating unit process for fixed-site dog kennel boarding per accepted dog-night |
| downstream_use | Service input for a study requiring this route, or a comparison matched for overnight window, care scope, occupancy and standby coverage, season, utilities and downstream treatment |
| allowed_use | Covered kennel service, with compatible service and waste-treatment links and declared geography, period and operational scope |
| excluded_use | Whole-life ownership of a dog, day-only or home boarding, other species, veterinary or training services, transport and travel, existing building or durable kennel-plant capital, and legal compliance or welfare certification |
| required_metadata | Site and period, timezone and overnight window, supply geography, operating conditions, custody trace and accepted count, feed provision, meter coverage, vacancy and shared allocations, bedding accounting, waste fates and compatible native exchange identities |
| required_quality_disclosure | Cohort exceptions and open items, missing occupancy or meter intervals, seasons and occupancy distribution, meter and stock boundaries, allocation drivers and uncertainty, actual residual destinations, and omitted or separately linked services |
| update_trigger | Material change in site, overnight window, service mix, observable occupancy, meter configuration, utility supply, bedding or receiving routes, or resolution of flow and data gaps |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [UNSD Central Product Classification 3.0 Explanatory Notes, 30 June 2025, pp. 463–464](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=463) | Pet kennel accommodation within subclass 86129 and separation of veterinary and specified training services |
| defra-dog-kennel-boarding-2026 | official_guidance | [Defra, Dog kennel boarding licensing guidance, updated 1 June 2026, Part A §§5.5, 6–7, 9.1, 9.5 and Part B §§7.3–7.6, 9.1](https://www.gov.uk/government/publications/animal-activities-licensing-guidance-for-local-authorities/dog-kennel-boarding-licensing-statutory-guidance-for-local-authorities) | Operational evidence context for cleaning, feed, water, occupied kennel records, bedding and arrival/departure. The PCR derives its inventory rules independently of the source's England-specific obligations, thresholds and rates. |
