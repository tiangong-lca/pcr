---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-other-goods-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Workshop puncture repair by inner tube replacement on conventional bicycles

## 1. Scope and Applicability

This rule covers a paid, separately identifiable workshop repair of one existing customer-owned nonmotorized bicycle with one confirmed puncture in a previously installed inner tube. The shop replaces the tube with a compatible one, retains the existing tire and wheel, checks the repaired wheel on the bicycle and returns the same bicycle to the customer. The workshop takes temporary custody of the bicycle. The customer retains ownership. The unit of analysis is the accepted service.

The CPC 3.0 Explanatory Notes on p. 471 expressly include bicycle repair. This method covers a subset of that subclass. REI describes paid flat repair with a tube fitted at purchase, and Rugeley Bicycle Repairs separately offers puncture repair by fitting a replacement inner tube. Their offers establish that workshops sell the physical repair as a distinct service and can supply a tube during the job. Workshop acceptance, resource quantities and residual destinations need records from the study site.

Exclude parts-only sales, loose tires and wheels that cannot be tied to an accepted repair on the identified bicycle, pressure top-ups, patch-only repairs, tubeless work or conversions, routine maintenance and unrelated repairs, performance upgrades, motorized bicycles and electrical troubleshooting. New frame-up bicycle assembly for a fee belongs to the manufacturing service described in CPC 3.0 88827. Ordinary bicycle use, rental, customer travel and later end-of-life lie outside this service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-other-goods-n-e-c |
| classification_refs | CPC 3.0 87290 (narrower) |
| covered_products | Accepted workshop restoration of one conventional bicycle following one confirmed inner-tube puncture, with compatible replacement and same-bicycle handback |
| excluded_products | Parts-only sales, unmatched wheel or tire work, patch-only repair, ordinary bicycle use, e-bikes, unrelated repairs and upgrades, and new manufacturing or assembly |
| representative_product | One accepted workshop repair replacing the punctured rear-wheel inner tube on an identified customer-owned nonmotorized commuter bicycle |
| production_route | Identified bicycle intake and puncture confirmation → replacement inner tube and restored wheel assembly → documented passing bench check → customer acceptance and same-bicycle handback |
| market_state | Paid and completed physical repair with check and handback evidence |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore one existing conventional bicycle after one confirmed inner-tube puncture by fitting a compatible replacement tube |
| How much | One accepted repair job on one identified bicycle |
| How well | Verify tube size and valve compatibility with the existing tire and rim, acceptable pressure retention and bead seating, and secure wheel fit and free rotation on the bicycle. Confirm operation of the affected brake if disturbed and record pass criteria, result and customer acceptance. |
| How long or cycle | One repair episode from workshop intake through the first documented successful normal bench check and customer acceptance at same-bicycle handback, with the first documented transfer or unresolved custody of each attributable residual tracked separately |
| reference_flow_link | `accepted_repair` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted workshop bicycle puncture repair by inner tube replacement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | original repair episode and anonymized bicycle identifier; workshop and observation period; affected wheel and tire/rim sizes; puncture confirmation; replacement tube identifier; its documented dimensions / valve / material; part supply ownership; inspection criteria; final pressure and check results; customer acceptance and same-bicycle handback; manual or powered inflation; attributable rework and outcomes; removed tube custody and any shared resource basis |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one accepted original repair episode per bicycle using the joined workshop and handback records. Keep repeat tickets, checks and visits for the same unresolved fault on the original episode. If a same-defect revisit invalidates a prior acceptance, reopen that episode and count one accepted release after the first valid pass. Keep later independent punctures separate. |
| `tube_basis` | replacement_tube, discarded_tube | Mass | kg | Keep piece counts for parts reconciliation. Where a compatible supplier dataset requires mass, convert by measured net mass for the same part and configuration, including its valve and excluding packaging. Keep discarded mass by actual condition and material. Do not infer old tube mass from the replacement specification. |
| `electricity_basis` | workshop_electricity | Energy | kWh | Use direct metered electricity or an attributable share of a reconciled common meter. Where a linked provider uses MJ, use 1 kWh = 3.6 MJ. Manual pump activity documents the inflation route. Activity time or strokes alone do not measure energy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One identifiable existing customer-owned conventional bicycle received at the shop with its affected wheel and tube-type tire and a confirmed puncture in the installed inner tube |
| starting_condition_role | foreground_start |
| product_classification_scope | Paid workshop repair of one punctured inner tube by compatible replacement and accepted handback of the same conventional bicycle |
| recursive_input_rule | Record the received bicycle and its existing parts as custody and condition records. Separate any independently supplied repair stage using its stated operation and gate, and keep that stage out of the workshop's own inventory. Use the applicable part-production datasets for the actual replacement supplies. |
| upstream_dataset_requirement | Use geographically and temporally compatible links for replacement tube and separately supplied material production, grid electricity and externally supplied compressed air where used. Link actual onward residual transport and treatment separately from on-site segregation and storage. |
| disclosure | Record case cohort, intake and release evidence, retained bicycle and wheel, actual supplied and consumed parts, meter or manual-route evidence, residual first transfer and destination or open custody, and material coverage gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `repair_gate` | puncture_repair | Include controlled intake, scope confirmation, tube replacement and attributable adjustments, normal bench check, handback and attributable workshop cleanup. Record the applicable tire and rim pressure limits, the shop's criterion for acceptable pressure retention and the check results before customer acceptance. A wheel temporarily removed during this task remains matched to the bicycle. | rei-bike-shop; rugeley-workshop; schwalbe-tire-fitting |
| `separate_services` | puncture_repair | Isolate the paid physical repair from retail sales, bundled maintenance, unmatched wheel work, upgrades, e-bike and electrical work, and fee assembly of a new bicycle. Prior bicycle manufacture and use, customer trips and normal riding after release fall outside this workshop boundary. | unsd-cpc3-bicycle-services; rei-bike-shop; rugeley-workshop |
| `parts_ownership` | replacement_tube | Include every replacement tube actually consumed within the job, even if customer-provided or supplied at zero separate charge. Document its origin and supply link. A tube returned unused stays in stock or customer custody and leaves the consumption numerator. Historical production of the retained bicycle and the removed pre-existing tube stays outside this repair boundary. | rei-bike-shop; rugeley-workshop; ghgp-product-standard |
| `workshop_resources` | workshop_electricity, supplied_air | Include attributable workshop operations including power for on-site compressed air and shared bench loads with a justified causal basis. Record manual inflation as activity evidence. Treat fixed building and tool manufacture as capital outside this operating inventory and disclose the exclusion. Represent any additional material exchange observed at the site individually with its own quantity and evidence. | ghgp-product-standard |
| `residual_boundary` | discarded_tube, discarded_carton | Track residuals by recorded fate from removal or unpacking through first verified transfer, including on-site segregation and storage. Record old tube return to the owner as custody with onward fate unspecified unless separately evidenced. For shop-retained waste, record stream and recipient and separately link evidenced transport and treatment. Reconcile any residual still in storage and disclose an unverified onward destination. | ghgp-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| puncture_repair | Workshop inner tube replacement and handback | required | One identified bicycle with a confirmed single inner-tube puncture and evidence of accepted repair | foreground_production | per reference flow |

### Process: Workshop inner tube replacement and handback (`puncture_repair`)

#### Inputs

##### Product flows

###### Replacement bicycle inner tube (`replacement_tube`)

Record the actual compatible part, whether from shop stock or supplied by the customer. Keep separate records for different part specifications, sources and material grades when they change the supply link.

- Selected flow: Replacement bicycle inner tube
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count actual net consumption by part, including tubes used up in attributable rework or failed attempts. Record measured net part mass when needed for a mass-based provider link.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rei-bike-shop`; `rugeley-workshop`; `schwalbe-tube`

###### Grid electricity at the workshop (`workshop_electricity`)

Record where grid electricity serves the job through powered inflation or attributable supporting loads. Include compatible supply voltage and grid region. A hand pump alone does not establish the absence of bench electricity.

- Selected flow: Low-voltage grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Meter directly attributable energy and allocate the justified part of the remaining shared meter total once. Record an evidenced absence if there is no attributable grid electricity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard`

###### Externally supplied compressed air (`supplied_air`)

Record this exchange only when compressed air from an external provider crosses the workshop boundary. Record manual inflation or air produced on site in the equipment and activity ledger. For on-site compression, include its operational inputs.

- Selected flow: Compressed air
- Flow property / unit: Volume / m3
- Amount rule: Use documented delivered or metered volume attributable to this service, stated at the same reference temperature and pressure as the supply record. Preserve the connection and attribution basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Accepted workshop bicycle puncture repair by inner tube replacement (`accepted_repair`)

Close the original paid repair episode at recorded customer acceptance and same-bicycle handback after the passing normal bench check.

- Selected flow: Accepted workshop bicycle puncture repair by inner tube replacement
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rei-bike-shop`; `rugeley-workshop`

##### Waste flows

###### Discarded bicycle inner tube (`discarded_tube`)

Record a shop-retained discarded tube, including a failed replacement in the same waste stream where supported. Track original removed parts and failed replacements separately in the custody ledger. Split incompatible material streams or treatment routes before linking providers.

- Selected flow: Discarded bicycle inner tube
- Flow property / unit: Mass / kg
- Amount rule: Use net discarded mass from weighing or measured representative net mass by matched tube type and condition multiplied by observed discarded count. Track customer returns and unused stock returns separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard`

###### Discarded paperboard inner tube carton (`discarded_carton`)

Include this specific packaging stream when the shop discards paperboard cartons from tubes used on attributable orders. Check whether the upstream tube dataset already includes incoming packaging production.

- Selected flow: Discarded paperboard inner tube carton
- Flow property / unit: Mass / kg
- Amount rule: Use net discarded paperboard carton mass for the matched cases, with actual counts and measured representative mass if weighed in batches.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_job_assignment` | puncture_repair, accepted_repair | Assign direct tube consumption, bench activity and residuals to the original repair episode. Subdivide bundles with work-order lines, logs or meters before assigning common burdens. Retain qualifying failed attempts and repeat work in the matched cohort's burden with no additional service count. Disclose attempts excluded because they fall outside the declared route. | ghgp-product-standard |
| `shared_electrical_loads` | workshop_electricity | Use dedicated meter readings first. For a common remainder, use a causal driver supported by records covering every user in the identical meter period. For example, use measured compressor load and run time or bench-occupancy time for a confirmed stable bench-lighting load. Record the covered services, fraction, closure to the meter total and uncertainty. Flag any unresolved share as incomplete. | ghgp-product-standard |
| `waste_without_credit` | discarded_tube, discarded_carton | Assign service operation to the repair. The retained bicycle and any old tube returned to its owner are custody records. Keep discarded tubes and cartons as physical waste outputs for this profile. Receipt by a recycler or scrap proceeds alone do not establish a co-product or justify avoided production. Assess any separately defined recovery system on its own boundary. | ghgp-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These standalone protocols define evidence for a site inventory. Formal exchange-level links require verified Tiangong flow identity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_episode | puncture_repair | accepted_repair | repair_order | original episode and anonymized bicycle identifiers; ownership and intake timestamp; affected wheel and puncture evidence; related visits, work-order lines and payment status; check conditions and results; acceptance and same-bicycle handback | Join intake, technician bench-check and handback records. The check record includes target and observed pressure with units, the retention check interval or documented shop method, bead seating, wheel fitting and rotation, and affected brake check if required. Link related attempts and classify cases as accepted, failed, excluded or open. | item | Each episode and related visit | Declared workshop cohort and closure date with dates of earlier related attempts | Same workshop locations, repair route and study stratum | per reference flow | De-duplicated job ledger, check sheet, scope evidence and signed or digital acceptance |
| cp_tube | puncture_repair | replacement_tube | part_issue | episode; SKU or equivalent, lot if available, material, dimensions and valve; source and owner; quantity issued, installed, used up in retries or returned unused; optional unpackaged net mass | Match stock issues or customer handover to installation and rework. Reconcile noninstalled issues as unused returns, wasted parts or explained discrepancies. Where a mass-based supply link is needed, weigh representative unpackaged parts of the actual specification with a checked scale. | item; kg if used for a supply link | Every part issue and disposition; by measured part spec for mass | Same episodes and linked attempts as cp_episode | Actual tube supplies and recorded stock issue points | per reference flow | Work order, stock record or customer handover, compatibility evidence and any weigh record |
| cp_inflation | puncture_repair | workshop_electricity; supplied_air | meter_and_activity_record | episode and inflation equipment ID; manual or powered route, observed activity and run time; circuit and meter interval; direct and shared use, all-user driver totals and grid region; external air supply, meter volume and reference conditions where applicable | Record inflation mode for each episode. Reconcile direct or shared electricity by meter period, including attributable bench loads. For external air use a supply or flow-meter record matched to the attributable volume. For a manual pump record the observed activity without converting strokes or time to energy. | kWh for power; m3 for supplied air; minute or stroke for manual activity | Each job or retry and each meter period | Same episode cohort with matched meter readings covering all relevant activity dates | Declared workshop, device and meter boundary | per reference flow | Meter records, instrument checks, activity logs, external supply records and allocation balance |
| cp_residual | puncture_repair | discarded_tube; discarded_carton | residual_custody | episode or matched waste batch; part and material; old or failed replacement status; piece count and net weighed mass; customer return, stock, receiver, transfer date and accepted treatment if known; opening and closing stocks | Trace the original tube and each consumed failed replacement to its evidenced fate. Weigh attributable streams net of containers or use observed counts and representative net weights for the actual stream. Match receiver documents to batch and distinguish verified return to owner from shop waste and pending destination. | kg; item for the tube count check | Each removal or discard and first transfer; each stock reconciliation period | Same service episodes with a declared residual follow-up cutoff | Workshop and its identified first custody recipient | per reference flow | Work-order disposition, customer acknowledgment, scale checks, stock evidence and receiver record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_cohort` | all inventory rows | Set J to the positive number of unique accepted original bicycle repair episodes in the declared cohort. Divide each attributable exchange total from the same cohort once by J. Keep the burdens of linked retries and eligible failed attempts in the numerator. Keep separate counts and burdens for open episodes until closure, or disclose an incomplete cohort. | cp_episode; matched exchange ledgers | Exchange quantity per accepted repair | ghgp-product-standard |
| `reconcile_tube_issue` | replacement_tube | For each part specification, subtract evidenced unused returns from actual issues and reconcile the resulting count with final installed and consumed-in-attempt counts. For a mass-based provider, multiply the reconciled count by the measured net kg per tube of that same specification. Use actual issues from both shop and customer supply. | cp_tube; cp_episode | Net replacement tube consumption by part and provenance on the shared reference basis | rei-bike-shop; rugeley-workshop; schwalbe-tube |
| `metered_resource_total` | workshop_electricity, supplied_air | Sum directly metered job energy and each residual common pool multiplied by its measured cohort driver share. Remove all directly assigned meter loads before computing a common remainder, and close each remainder across all users. Sum external compressed air by measured site reference conditions without duplicating on-site compression. Apply cohort normalization once. | cp_inflation; cp_episode | kWh and separately applicable m3 per accepted repair | ghgp-product-standard |
| `reconcile_residuals` | discarded_tube, discarded_carton | For each shop waste stream, reconcile period generation to documented net transfers plus closing stock less opening stock and any off-site inflows. For a shared stream, identify the cohort share of that reconciled generation from measured item or batch contributions. Keep customer returns separately in the custody ledger and identify unverified stock or onward destinations. Apply cohort normalization once. | cp_residual; cp_tube; cp_episode | Net kg per accepted repair by evidenced stream and fate | ghgp-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | cp_episode | Each counted case joins the same bicycle, original puncture episode, compatible replacement, recorded bench pass and customer handback. Preserve separate failed and out-of-scope cases. | Anonymized work-order join, bench sheet, acceptance and retained inclusion list |
| dq_parts | cp_tube | Match issued, used and returned parts by source and specification. For a mass conversion, record the net measured sample and its representativeness for that same part. | Part invoice or custody ledger, manufacturer fit information and any net weighing record |
| dq_energy | cp_inflation | Trace manual and powered routes separately. Document meter coverage, causal drivers for shared loads and meter closure. Unknown loads stay data gaps. | Device log, meter interval, driver observations, calculation and closure evidence |
| dq_residual | cp_residual | Distinguish original and failed replacement tubes, return and discard. Document net weighing, first transfer or stock status, and route evidence. A missing record cannot establish recycling or disposal. | Case-linked disposition, verified transfer or customer receipt and reconciled stock |
| dq_quantitative_limits | all inventory rows | Obtain actual workshop observations for part mass, power, air and residuals. Published service menus and technical fit information establish scope or compatibility. Site-specific rates and representative quantitative ranges require matching measured evidence. | Source applicability notes, measured numerator and denominator records, and uncertainty and gaps log |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_reference_case` | accepted_repair | Check the original episode, affected wheel, confirmed tube puncture, fitted part, bench pass and acceptance all match the same bicycle. Flag duplicate cases, loose-wheel-only jobs and jobs involving new builds, upgrades or excluded repair routes. | unsd-cpc3-bicycle-services; rei-bike-shop; rugeley-workshop; schwalbe-tire-fitting |
| `validate_matching_cohort` | puncture_repair | Check that J is positive and matches the covered site, period and scope of each numerator, including linked attempts. Verify every counted job has one final compatible tube installed and investigate deviations in net issues or discarded counts using the original episode and parts ledgers. | ghgp-product-standard |
| `validate_resources` | workshop_electricity, supplied_air | Verify actual inflation mode and shared loads. Inspect compatible electricity supply, common-pool closure, and supplied air boundary and conditions. Classify a known absence separately from missing evidence. | ghgp-product-standard |
| `validate_custody` | discarded_tube, discarded_carton | Verify the original tube has one evidenced fate or an explicitly unresolved custody status. Check that attributable shop waste, customer returns, and linked receiver flows are neither omitted nor counted twice. Check that downstream provider links match the actual materials and route. | ghgp-product-standard |
| `validate_profile_limits` | puncture_repair | Report performed checks, data coverage, unresolved flow identities and missing site evidence. An incomplete service count, material attribution, or material destination restricts downstream use and must be disclosed. | ghgp-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Service module for scoped bicycle maintenance inventories with separately linked parts, utilities and any included onward treatment |
| allowed_use | Comparable workshop replacement jobs for a declared conventional bicycle cohort and aligned reference and service gate |
| excluded_use | Whole-bicycle production or use; independent part sales; life extension or avoided bicycle production credits; other repair modes and unverified recovery claims |
| required_metadata | Workshop geography and period, included bicycle and wheel configuration, check criteria and custody gate, J and related attempts, actual part ownership and specifications, utility basis, residual fates and background links |
| required_quality_disclosure | Describe observed coverage and uncertainty, unresolved identities and providers, an unclosed meter or custody share, and any excluded jobs or capital boundary. No representative tube-mass, energy or waste range is transferable from the commercial source examples. |
| update_trigger | Material change in bicycle scope, tube supply and material, use of powered inflation, bench acceptance criteria, allocation basis or residual destination |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-bicycle-services | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 471 and 484](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Express inclusion of bicycle repair in 87290 and the separate bicycle manufacturing service in 88827 |
| rei-bike-shop | handbook | [REI Co-op, Bike Shop Services](https://www.rei.com/stores/bike-shop) and [service terms on the Salsa Stormchaser page](https://www.rei.com/product/199800/salsa-stormchaser-single-speed-bike) | Commercial distinction between purchasing flat repair and the tube installed as part of that service |
| rugeley-workshop | handbook | [Rugeley Bicycle Repairs, Service & Repair, Individual Jobs](https://rugeleybicyclerepairs.co.uk/service-options) | Separately offered paid puncture repair by fitting a replacement tube, distinct from other work and parts fitting |
| schwalbe-tire-fitting | handbook | [Schwalbe, Bike Tire Fitting](https://www.schwalbe.com/en/technology-faq/mounting/) | Technical evidence for tire seating and manufacturer pressure constraints for compatible wheel configurations |
| schwalbe-tube | handbook | [Schwalbe, Bike Tube](https://www.schwalbe.com/en/technology-faq/tube/) | Need to distinguish tube construction, valve and fit in the parts ledger |
| ghgp-product-standard | standard | [GHG Protocol, Product Life Cycle Accounting and Reporting Standard, Chapters 8–9](https://ghgprotocol.org/product-standard) | Primary activity records, data quality, subdivision and allocation principles applied to the workshop boundary |
