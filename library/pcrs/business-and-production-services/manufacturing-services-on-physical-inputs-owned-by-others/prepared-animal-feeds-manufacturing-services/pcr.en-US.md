---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.prepared-animal-feeds-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll grinding and blending of customer-owned ingredients into coarse cattle mash

## 1. Scope and Applicability

Apply this PCR to a separately charged, fixed-site dry mechanical grinding and blending job making one contract-declared grade of nonmedicated, unpelleted coarse compound cattle mash from at least two distinct ordinary plant-derived feed materials. The customer owns all ingredients and the resulting feed throughout. The provider takes physical custody, segregates the job by lot, and releases the first accepted net-weighed bulk mash to the same owner or its documented agent. Require an executed work order or contract, a signed job settlement showing the separate conversion charge, lot-level evidence of continuing title and signed first acceptance. A service offer, a product label or a delivery ticket alone cannot establish these facts. Public examples independently document customer-supplied grinding and blending and fees excluding materials. Each dataset requires its own matched evidence for ownership, fee and release.

The UN notes place prepared-feed manufacture for a fee under the Division 88 test for ownership of inputs and output. The 88170 service here makes compound feed, corresponding to the goods category 23319 for this output. Standalone cereal milling that supplies a grain-mill product belongs under the grain-mill service boundary at 88161. An own-account sale of finished mash is a goods transaction even if the mill made it to order. Exclude standalone unblended feed milling, mobile or farm self-processing, prepared feed for other species, isolated premixes, additives or additive-enhanced feed, animal-derived feed materials, medicated or microbial products, wet conditioning, fermentation, pelleting, extrusion, transport services and downstream feed use. The PCR prescribes evidence for environmental inventory and custody accounting. The contract and its release record define the grade and acceptance criteria.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.prepared-animal-feeds-manufacturing-services |
| classification_refs | CPC 3.0 88170, Prepared animal feeds manufacturing services, narrower dry grinding and blending route. See the canonical classification mapping for the applicable acceptance decision. |
| covered_products | A paid fixed-site manufacturing service turning customer-owned ordinary plant-derived materials into one declared grade of dry, nonmedicated coarse compound cattle mash released in bulk to the same owner |
| excluded_products | Standalone single-material milling, own-account goods, mobile or on-farm processing, separately sold premix, other feed grades or species, additive-enhanced or medicated feed, biological or wet routes, pellets, extrudates, later logistics and feed use |
| representative_product | Toll grinding and blending service quantified by the net mass of first accepted coarse compound cattle mash |
| production_route | Segregated receipt and in-process holding, mechanical size reduction and batch blending, dry cleanout and dust control, lot release and net bulk weighing |
| market_state | Separately charged manufacturing service with a bulk customer-owned mash transfer at the mill release gate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Grind and blend eligible customer-owned feed materials into a conforming lot of the declared coarse cattle mash grade |
| How much | Service for 1 kg of net accepted bulk mash in its as-released condition |
| How well | First signed acceptance against the declared contract grade, cattle use class, coarse mash physical form and documented release criteria, including moisture with its method and basis and any grade-specific particle-size test |
| How long or cycle | One completed lot or a matched cohort of completed lots at one site and grade, from custody receipt through first accepted release, with linked stock movements, processing attempts and support loads |
| reference_flow_link | `cattle_mash_toll_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll grinding and blending service for customer-owned coarse cattle mash |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | mill site and cohort dates, owner and custody IDs, executed title and separate fee evidence, distinct material identities and lot links, declared cattle use class and grade, dry nonmedicated coarse mash and bulk release, release criteria and recorded acceptance, moisture method and basis, scale and first accepted dispatch ID, stock/rework/residual disposition |

The reference quantifies the manufacturing service. Record the underlying feed ingredients and mash as physical custody transfers. The returned mash has the same net physical mass and carries no second service reference or co-product share. Use access-controlled source records to substantiate confidential lot composition and charges, and publish traceable identifiers and enough non-confidential detail to verify coverage.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | Manufacturing service | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated net weighing or measured gross less actual tare at first accepted bulk handoff. Exclude vehicles, containers, rejected load portions, samples and duplicate dispatch entries. Record the original scale ticket, unit, lot ID and acceptance event. |
| `mass_state_basis` | Materials, stock and residuals | Mass and moisture mass fraction | kg and % by mass | Retain as-weighed mass and measured moisture with sample matrix, date, method and wet or dry basis. Use matched dry solids as a separate reconciliation when moisture differences are material. Keep the denominator on the actual as-released basis. |
| `electricity_basis` | Metered electricity | Energy | kWh or MJ | Use meter differences and documented multipliers, meter boundary and intervals. Reconcile to site totals. When using MJ, convert by 1 kWh = 3.6 MJ. A bill or machine rated power alone cannot determine job electricity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified, eligible ordinary plant-derived feed materials at accepted receipt into custody of the contracted fixed-site mill |
| starting_condition_role | Customer-owned inputs temporarily held and transformed for a separately settled charge |
| product_classification_scope | Paid dry grinding and blending into one declared coarse nonmedicated compound cattle mash grade through first accepted net-weighed bulk release to the same owner |
| recursive_input_rule | Track internal stock, transfers and authorized rework by lot within the service boundary. Rework must match the same owner and grade with documented line clearance and status. Keep this activity out of incoming toll services and fresh material receipts. |
| upstream_dataset_requirement | Link provider utility, consumable and contracted waste-management datasets once for the service inventory. For a full feed study, link each upstream ingredient and external leg once on the customer goods side and link this service at its accepted mass. Disclose the handoff convention and avoid duplicate utility or waste treatment. |
| disclosure | Declare scope and site, dated matched orders and lots, custody and title, charge and first acceptance, stock cutoffs, release grade and state, meter and emission boundaries, physical attribution, residual recipient and evidence gaps. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_custody` | Eligibility and handoff | Match the contract, signed fee settlement, custody ledger, batch and first acceptance. Demonstrate continuous customer title to all feed materials and the resulting mash. Trace collection by a third party to the owner's authorization. | `unsd-cpc3-2025`, `arb-fixed-site-feed`, `weiss-bulk-milling`, `msstate-custom-rates`, `usda-ers-formula-feed-1972`, `cdfa-toll-feed-2024` |
| `boundary_operations` | Attributable work at the mill | Include segregated receipt and holding, conveying, grinding, weighing and blending, on-site release sampling and weighing, any dedicated bulk loading, dry cleanout, dust extraction, setup and shutdown attributable to the cohort. Retain failed processing attempts for the job. Match utilities and consumables to these operations. If auxiliary handling uses fuel, record the specific carrier and its own direct emissions separately from supply. | `arb-fixed-site-feed`, `fao-ifif-feed-2020`, `epa-grain-feed-ap42` |
| `boundary_external` | Upstream and downstream links | Place crop and ingredient production, pre-gate transport, subsequent distribution, further feed manufacture and feed use outside the provider foreground. Include bulk gate loading only to the extent performed under this order. Exclude separately commissioned testing, storage or delivery. | `unsd-cpc3-2025`, `weiss-bulk-milling`, `fao-ifif-feed-2020` |
| `boundary_residuals` | Captured materials and direct environmental release | Record weighed captured dust, cleanout, rejects and recovered or returned stock with owner, lot, fate and first recipient. Record atmospheric releases by actual source, particle metric and control boundary. Keep material already captured out of direct air exchanges and reconcile consented internal rework once. | `fao-ifif-feed-2020`, `epa-grain-feed-ap42` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `toll_mash_line` | Dry toll grinding, blending and bulk release | required | One eligible fixed-site job or matched cohort for the same grade | manufacturing service | yes |

### Process: Dry toll grinding, blending and bulk release (`toll_mash_line`)

The inventory covers a single job boundary. Keep receipt, grinding, blending, support and release activities distinguishable in the records. Add an atomic exchange for each actual material and utility with its own identity and records. The ingredient cards below show individually identified records when present. Determine the input set and quantities from the job's actual material ledger.

#### Inputs

##### Product flows

###### Corn grain in customer custody (`corn_grain`)

When whole corn is received, record the weighed corn lot as a physical feed-material transfer under retained title and associate its actual draws with the matched batch. Account for unprocessed returns and stock separately.

- Selected flow: Corn grain
- Flow property / unit: Mass / kg
- Amount rule: Use actual lot receipts and matched stock movements from the material ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-ifif-feed-2020`

###### Soybean meal in customer custody (`soybean_meal`)

When soybean meal is received, record the weighed meal lot as a distinct physical transfer. Reconcile the exact received material and its quantity drawn from stock. The mill's separate service inventory does not produce soybean meal.

- Selected flow: Soybean meal
- Flow property / unit: Mass / kg
- Amount rule: Use actual lot receipts and matched stock movements from the material ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-ifif-feed-2020`

###### Electricity for the processing and support equipment (`line_electricity`)

Record electricity consumed by the grinder, mixer, conveyors, aspiration and attributable holding, release and cleanout equipment. Use this identity for a verified low-voltage electricity exchange. Where the site's supply differs, record the actual voltage and supply as its own exchange at the chosen boundary, avoiding overlapping meter totals.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use metered consumption and the documented job share of shared consumption.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `arb-fixed-site-feed`, `jrc-ilcd-lca-2010`

#### Outputs

##### Product flows

###### Toll service output at first accepted release (`cattle_mash_toll_service`)

The contract conversion service is quantified once for the accepted physical amount. Use the matched site, order, settlement and first accepted bulk net ticket.

- Selected flow: Toll grinding and blending service for customer-owned coarse cattle mash
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-2025`, `cdfa-toll-feed-2024`

###### Physical return of customer-owned accepted mash (`returned_cattle_mash`)

Record first accepted bulk handoff of the mash as a physical transfer. Use the same net amount as the service metric and link both entries to the same release event. Additional grade, hold and reject records stay separate.

- Selected flow: Nonmedicated coarse compound cattle mash
- Flow property / unit: Mass / kg
- Amount rule: Use the first accepted net mass for the physical customer return.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cdfa-toll-feed-2024`, `fao-ifif-feed-2020`

##### Waste flows

###### Dust discharged to waste management (`captured_feed_dust`)

Use this row for weighed mill dust recovered by the capture or dry cleanout system and actually sent out as waste. Record destination, receipt and treatment. Keep dust held or returned for documented reuse in its actual stock or transfer category.

- Selected flow: Discarded captured cattle feed dust
- Flow property / unit: Mass / kg
- Amount rule: Use net measured transferred mass allocated back to the source batch or documented campaign.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-grain-feed-ap42`, `fao-ifif-feed-2020`

###### Reject ultimately sent to waste management (`discarded_offgrade_mash`)

Use this row when off-grade feed is handed over as waste after final disposition. Trace the reject ID and receipt. Keep held, returned, reworked or separately accepted useful material in its own ledger or exchange with the evidenced recipient.

- Selected flow: Discarded off-grade cattle mash
- Flow property / unit: Mass / kg
- Amount rule: Use weigh records for the waste transferred and link the same lot to the treatment receipt.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-ifif-feed-2020`

##### Elementary flows

###### Particulate matter released to outdoor air (`emitted_pm10`)

Use this row for a measured or justified site-specific estimate of emitted PM10 from distinct outdoor discharge paths after applicable controls. Retain each source and its method in the ledger. Separate or reconcile overlapping particulate size metrics. The difference in the feed balance cannot identify PM10.

- Selected flow: Particulate matter with aerodynamic diameter at most 10 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Use the documented emitted PM10 mass from covered stages, with the measurement or estimate method, controls and operating intervals.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-grain-feed-ap42`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_job_loads` | Dedicated and shared operations | Subdivide by measured load and linked lot first. For a remaining shared load, use a measured causal driver covering all jobs on the same meter and interval. Examples are grinder or mixer duty at measured comparable draw and air-handling runtime with documented equipment draw. Reconcile assigned energy and idle consumption to the metered total and disclose the driver and uncertainty. Hold unassignable loads open for review. | `jrc-ilcd-lca-2010`, `fao-ifif-feed-2020` |
| `allocate_custody` | Custody outputs and rejects | Charge job work and attributable rejects or repeat passes to the service. Treat the returned customer mash as a custody output with no separate allocation. Exclude hold and scrap mass from the accepted denominator. | `unsd-cpc3-2025`, `fao-ifif-feed-2020`, `jrc-ilcd-lca-2010` |
| `allocate_residuals` | Returned stock, waste and actual co-functions | Keep residual fate and custody explicit and link actual waste treatment once. Mere return of customer material creates no credit. If a genuinely distinct useful output is produced, require accepted use, quantity, title, recipient and transaction evidence. Subdivide its distinct work first and report any remaining multifunctionality decision under the study method before reusing the dataset. Never assume a market or substitute-product credit for dust or rejects. | `jrc-ilcd-lca-2010`, `fao-ifif-feed-2020` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_toll_order` | `toll_mash_line` | Eligibility and service fee | Executed order, custody and settlement register | Owner, provider, order, title clauses, ingredient and accepted mash ownership, agreed service, separate agreed and settled charge, grade, acceptance authority and signatures | Match signed contract and settlement to owner, job and release record. Review any separate materials or delivery invoice lines. | order and settlement record | Each job | Executed order through final settlement | Contracted mill and owner's receiving agent | One verified charge and title chain per job, linked to all included lots | Signed terms, fee record and consistent release recipient |
| `cp_lot_material` | `toll_mash_line` | Custody receipts, stock and process activity | Scale tickets and material/stock/draw ledgers | Material, owner, lot, timestamp, net, gross, actual tare, unit, scale, bin, batch, equipment/activity, opening and closing stock, weighed returns, moisture and basis | Link receipt, stock movement and actual batch draw by owner and lot. Retain matching records across cutoff dates. Avoid counting measured internal transfers as fresh inputs. | kg and % by mass | Each movement, batch and stock cutoff | From receipt through closure of the same booked cohort | Segregated receiving, process and holding areas | Sum matched custody records and reconcile lots and stock on comparable bases | Original tickets, scale calibration, inventory reconciliation and traceable moisture results |
| `cp_bulk_release` | `toll_mash_line` | Accepted service output and physical handoff | Signed release and net weighing record | Order, batch, release and owner IDs, result grade and physical form, acceptance criteria ID, observed result and release status, recipient authority, gross, tare, net, scale, timestamp, moisture method and basis | Weigh the accepted bulk transfer on a calibrated scale or deduct actual tare from matched gross. Verify acceptance by the owner or authorized recipient. | kg and % by mass | Each release or partial release | First accepted releases for included lots only | Site bulk transfer gate | Sum unique positive net accepted portions, excluding rejected, held or repeat quantities | Matched tickets, calibration, signed acceptance and cross-check of fee settlement |
| `cp_line_energy` | `toll_mash_line` | Electricity consumed by covered work | Submeter logs, equipment duty and site energy reconciliation | Meter and supply IDs, original units, multiplier, reading interval, grinder/mixer/conveyor/aspiration draw and duty, cleanout/setup/idle activity, scope of competing jobs | Use metered job use first. Where shared, measure the physical driver for all covered jobs and reconcile the full period meter reading and site total without counting subtree meters twice. | kWh and logged runtime | At each job or matched meter interval | Intervals serving the same jobs and documented support periods | Grinding, blend, release, aspiration and cleanup circuits | Sum dedicated and causal shares over the cohort, preserving separately explained idle load | Meter calibration and hierarchy, actual duty logs, reconciliation and driver justification |
| `cp_site_auxiliaries` | `toll_mash_line` | Other consumables, ancillary power and associated direct emissions | Equipment/use log, stock issues and supporting meter or fuel records | Actual material/carrier identity and unit, job, task, equipment, metered or weighed issue and return, timing, share, source of any direct emission and result | Read the actual exchange at the site boundary. Match job data and verify unit and carrier. Add one atomic exchange per material, carrier and pollutant where present. | Native unit for each physical exchange | At each use, issue or matched measurement interval | Same processing and support periods as the cohort | Equipment and spaces serving the included job | Sum attributable exchange amounts in each unit and reconcile overlap with line meters or stock records | Meter/stock tickets, equipment scope, causal driver and source-specific release evidence |
| `cp_fate_air` | `toll_mash_line` | Stock, rework, residues and direct emissions | Disposition register, stack and fugitive release evidence | Batch, original and new lot, hold/rework/reject status, owner rework authorization and line-clearance record, recipient and title, measured mass and moisture basis, final fate, air source, metric, measured or estimated mass, control state, uncertainty and runtime | Trace physical lots to actual transfer or authorized same-owner, same-grade rework with net weights and a line-clearance record. Document air points and confirm the operating and control match for measurements or estimation. | kg by material or particulate metric | Each movement, with air records per applicable operating interval | Entire cohort including rework, hold at cutoffs and residual disposition | Processing area and identified release points, with off-site recipient receipts | Sum mutually exclusive exits, keep stock and transfers distinct and reconcile particle metrics without overlap | Signed recipient receipt, mass and lot records, measurement or estimation report and coverage limitations |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_net` | `cattle_mash_toll_service`, `returned_cattle_mash` | Sum calibrated net accepted portions from distinct first release IDs. Use gross less actual tare when the scale record contains both underlying weights. Investigate zero, negative or duplicate entries before normalizing. | `cp_toll_order`, `cp_bulk_release`, acceptance and weighing records | Accepted bulk mass in kg as released | `unsd-cpc3-2025`, `fao-ifif-feed-2020` |
| `normalize_cohort` | all inventory rows | Divide each job-attributed cohort total by the same strictly positive accepted bulk mass in kg. Use the jobs and associated unsuccessful attempts and stock movements that actually support those releases. Aggregate totals before dividing and preserve each exchange's numerator unit. | `accepted_net`, matched cohort totals | Exchange amount per 1 kg reference flow | `fao-ifif-feed-2020`, `jrc-ilcd-lca-2010` |
| `dry_custody_balance` | Batch and period mass closure | Compare opening stock plus external receipts with closing stock plus accepted transfer and every other exclusive exit. Preserve the as-weighed balance. If moisture changes materially, multiply matched measured wet mass by one minus wet-basis moisture fraction for each stream using traceable sampling. Report the residual and scale/sampling uncertainty. Identify any measured release that contributes to material outflow and its actual metric coverage. Carry unmeasured discrepancy explicitly without forcing closure, filling it with an inferred emission, or treating PM10 as total released dust. | `cp_lot_material`, `cp_bulk_release`, `cp_fate_air`, uncertainty records | Lot balance, as-weighed and dry-solids discrepancy where supported | `fao-ifif-feed-2020`, `epa-grain-feed-ap42` |
| `shared_load_share` | `line_electricity` | For each remaining shared metered load, multiply measured interval consumption by the covered job's measured driver share of all receiving jobs in that same interval. Add separate nonoverlapping dedicated consumption and reconcile the load assignment with the meter total. | `cp_line_energy`, verified driver shares and equipment scope | Cohort electricity by supply and disclosed attribution | `jrc-ilcd-lca-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_title_fee` | Eligibility | Require continuing title, independently settled processing charge and owner acceptance, reconciled at order and lot level. Protect commercial details with auditable references. | `cp_toll_order`, signed release and custodian records |
| `dq_mass_scope` | Denominator and matched activity | Require a positive accepted total from a single declared grade and one site, traceable across cutoff stocks and release lots. Resolve material discrepancies using documented scale uncertainty, moisture basis and matched transfers before claiming complete coverage. | Calibration, lot and cutoffs ledger, mass balance and signed net release |
| `dq_source_completeness` | Metering, releases and residues | Document the scale and meter boundaries, allocation evidence, actual dust control, residue destinations and pollutant coverage. Distinguish measured zero or verified absence, below reporting limit and missing evidence. Escalate unresolved material gaps. | Submeter and equipment logs, supplier/recipient records, emission method and uncertainty |
| `dq_flow_bindings` | Native exchange model | Verify exact type, property, unit and identity for each exchange against the selected native flow dataset before claiming binding completeness. An unverified row may guide site data collection. | Native flow direct read, property/group links and reviewer record |

No route-wide defensible quantitative ranges for material shares, yield, power, waste or emitted dust were established by these sources. Use the actual amounts and uncertainty, and disclose unmeasured quantities and any site-specific estimation.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligibility` | Service order | Reject unsupported title, fee or handoff, off-route production, own-account input or output sales, and a pooled grade without separately evidenced lots. Verify both grinding and blending happened for the declared compound grade. | `unsd-cpc3-2025`, `arb-fixed-site-feed`, `cdfa-toll-feed-2024` |
| `validate_reference` | Quantitative reference | Verify one service reference, positive net mass at first accepted release, the kg basis, unique route and release IDs and consistent support in the signed acceptance and ticket. Permit a separate physical return carrying the same mass with no second reference. | `unsd-cpc3-2025`, `fao-ifif-feed-2020` |
| `validate_closure` | Custody, allocation and waste | Flag unexplained opening or closing stock, duplicate rework, overlapping meters or dust metrics, unsupported credits, unreconciled activity cutoffs, or losses beyond the documented uncertainty. Unresolved material gaps prevent a complete result. | `fao-ifif-feed-2020`, `epa-grain-feed-ap42`, `jrc-ilcd-lca-2010` |
| `validate_coverage` | Report and native identities | Report checked, skipped and failed evidence with reasons and coverage. Mark a required missing measurement or unresolved native exchange as a gap rather than recording zero or a claim of complete native binding. | `fao-ifif-feed-2020`, `jrc-ilcd-lca-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attach the gate-to-gate manufacturing service once to a full customer goods inventory at the accepted net mass. Maintain separate ingredient and external transport links. |
| allowed_use | Fixed-site dry toll grinding and blending with documented matching grade, route, charge, title, site and first bulk handoff. Compare only records with compatible boundaries and accepted mass bases. |
| excluded_use | Whole-feed or cattle production footprint by itself, capability claim for other feed forms or routes, nutrition/feeding guidance, safety or regulatory approval, generic material composition or emissions default |
| required_metadata | Title and fee evidence reference, declared grade and nonmedicated dry route, owner, site, date, material and batch IDs, first acceptance and net mass, meter boundary, custody convention and residual fate |
| required_quality_disclosure | Source coverage and uncertainty, checks and gaps, stock and material/energy reconciliation, particle metric and control boundaries, attribution choices, verified identity status and external dataset links |
| update_trigger | Material change to title or charging, declared grade or release basis, processing or site equipment, metering, dust control, disposition, or applicable external links |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), Division 88 pp. 473–475 and goods subclass 23319 p. 104 | Title and fee test, subclass 88170, grain mill products service 88161 and corresponding prepared-feed goods |
| unsd-isic4-1080 | official_guidance | [UNSD ISIC Revision 4, class 1080](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1080) | Manufacture of prepared farm-animal feed as an activity, independently of the ownership test |
| arb-fixed-site-feed | extension_guidance | [ARB Grain Services, Feed Manufacturing Service](https://www.arbgrainservices.co.uk/services-2) | First-party fixed-site service offer identifies customer-supplied feed materials, grinding and blending, traceable weighing and bulk availability |
| weiss-bulk-milling | extension_guidance | [Weiss Milling, Grinding/Mixing](https://weissmilling.com/feed) | First-party offer identifies a bulk grinding and mixing charge and separate delivery charge |
| msstate-custom-rates | dataset | [Mississippi State University Extension, Custom Rates for Farm and Ranch Services in Mississippi, P2776](https://accessibility.extension.msstate.edu/publications/custom-rates-for-farm-and-ranch-services-mississippi), 2013 survey, Miscellaneous Operations | Independent survey of rates actually paid for in-mill feed grinding and mixing excluding materials. No figures were transferred to this method. |
| usda-ers-formula-feed-1972 | dataset | [USDA Economic Research Service, The Formula Feed Industry, 1969, Statistical Bulletin 485, 1972](https://ageconsearch.umn.edu/record/154002/files/sb485.pdf), Definitions items 4 and 10 | Primary industry survey differentiates processing customer-owned ingredients, including toll milling, from milling for sale or own use. |
| cdfa-toll-feed-2024 | official_guidance | [California Department of Food and Agriculture, Commercial Feed License Application Guide, 2024](https://www.cdfa.ca.gov/is/ffldrs/docs/commercial_feed_license_application_guide.pdf), p. 8 | Example distinction between the product owner/guarantor and the physical toll manufacturer |
| fao-ifif-feed-2020 | handbook | [FAO and IFIF, Good practices for the feed sector, 2020](https://doi.org/10.4060/cb1761en), Table 4 | Batch, receipt, weight, stock, reject and dispatch traceability |
| epa-grain-feed-ap42 | official_guidance | [US EPA AP-42, Section 9.9.1, Grain Elevators and Processes](https://www.epa.gov/sites/default/files/2020-10/documents/c9s0909-1.pdf), animal feed mills | Feed mill operation and particulate release points. No generic emission factor is prescribed. |
| jrc-ilcd-lca-2010 | handbook | [European Commission JRC, ILCD Handbook, General Guide for LCA, Detailed Guidance, 2010](https://publications.jrc.ec.europa.eu/repository/bitstream/JRC48157/ilcd_handbook-general_guide_for_lca-detailed_guidance_12march2010_isbn_fin.pdf), section 6.5.3 | Subdivision, causal physical attribution and treatment of multifunctionality |
