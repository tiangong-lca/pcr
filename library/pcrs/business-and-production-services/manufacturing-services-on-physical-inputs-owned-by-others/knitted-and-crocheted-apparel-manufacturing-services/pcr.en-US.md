---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.knitted-and-crocheted-apparel-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract fully fashioned knitting of merino V-neck pullovers

## 1. Scope and Applicability

This PCR covers a fee-based order at one factory to produce one declared style of nonprotective, long-sleeve V-neck pullover from customer-owned 100% merino wool yarn. The factory knits the front, back and sleeves to shape, links the panels, steam presses and conditions the garments, then checks them against the customer's approved sample and size specification. Use onsite electric steam generation for the declared pressing route. The customer retains title to the yarn and resulting garments throughout. The service ends at the first authorized factory release of accepted pieces for return to that owner. The paid transformation is the reference product. Yarn and garments crossing the factory gate are recorded as separate physical custody flows.

The Glenmuir g.WILKIE V-neck provides a documented example of the garment geometry and merino composition. Woolmark documents the fully fashioned construction and linked seams. Linknit documents fee-only processing with the customer's yarn, China Knits documents knitting shaped panels and linking, and Lin Sweater documents steam pressing on merino orders. These sources support distinct elements of the route. The order and site records establish their combination, continuous title, actual size range and acceptance conditions for each study.

The ownership and fee rule in CPC 3.0 Division 88 and the knitted apparel category in subclass 88223 support a narrower mapping for this service. Separately classified work includes fabric knitted or crocheted by the roll (88214), cutting and making a garment from existing woven fabric (88221), and commissioned textile finishing (88213). Exclude yarn spinning and dyeing, piece goods, other styles, seamless whole-garment knitting, crochet, wet garment washing and chemical finishing, own-account pullover sales, outbound transport, use and care. Pressing is included as one stage of the contracted transformation.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.knitted-and-crocheted-apparel-manufacturing-services |
| classification_refs | CPC 3.0 88223, Knitted and crocheted apparel manufacturing services, narrower service scope |
| covered_products | Fee-based fully fashioned panel knitting, linking and steam pressing of a declared long-sleeve nonprotective V-neck pullover style from customer-owned 100% merino wool yarn |
| excluded_products | Own-account pullover sale, crocheted and seamless apparel, roll fabric, cutting and making from woven fabric, separate finishing and other garment styles |
| representative_product | Contract manufacture of one accepted long-sleeve merino V-neck pullover with linked seams in a declared style and size |
| production_route | Identified yarn receipt, programmed flat knitting to panel shape, linking and trimming, steam pressing using onsite electric steam, conditioning, inspection and factory release |
| market_state | Accepted conversion service at the factory gate. The pullover remains customer property awaiting or undergoing custody handoff. |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | Convert the customer's 100% merino yarn to a fully fashioned, linked, steam-pressed long-sleeve V-neck pullover under a separately paid order. |
| How much | 1 item of completed service, counted by one qualifying pullover at its first authorized accepted release. |
| How well | Meet the approved physical sample and order's revised size specifications, stated measurement and conditioning procedure, dimensional tolerances, linking integrity and appearance and defect acceptance criteria. Use the actual authorized disposition of the pieces. |
| How long or cycle | One completed factory transformation and acceptance cycle for an eligible piece, including attributable work before its first accepted release. |
| reference_flow_link | `pullover_service` |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract fully fashioned knitting service for a long-sleeve merino V-neck pullover |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Customer and separate fee evidence, yarn and pullover title, factory and cohort period, declared style and colorway, approved sample ID and revision, accepted size or size mix and size chart revision, yarn lot and composition, actual gauge and panel and linking construction, steam-press and conditioning route, inspection method and tolerances, first acceptance and custody evidence |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | Reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count distinct eligible first authorized releases. Reconcile order, physical identity or nonoverlapping controlled lot quantities, size and status. Where a sample inspection authorizes a larger quantity, use the actual accepted and released quantity. Send unreleased, held, scrapped and sample-only pieces to their respective dispositions. |
| `fixed_cohort_basis` | All inventory rows | Number of items | item | Define the reconciled cohort before dividing its attributable totals by its positive first release count N. Use the same site, style, colorway, size population and matched period for all numerators, including the work attributable to unsuccessful pieces. |
| `net_wool_basis` | Yarn, panels, garments and wool residuals | Mass | kg | Weigh net mass excluding cones and transfer packaging at a documented common moisture basis or using a supported measured moisture correction. Keep wool constituent mass separate from total garment mass with trims. Use actual constituent data and disclose any conversion and balance uncertainty. |
| `meter_basis` | Electricity and press makeup water | Energy and volume | kWh and m3 | Reconcile meter intervals to the production cohort, disclose calibration and any supported conversion, and convert kWh to MJ using 1 kWh = 3.6 MJ where required. Keep press makeup, internal condensate return and discharged water distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt of identified customer-owned production yarn, linked to a separately priced order, owner-approved physical sample and ordered size specification. |
| starting_condition_role | Yarn enters custody at the declared factory. Background production of the customer material is held in the integrated garment model. |
| product_classification_scope | One style of paid knitted apparel manufacture on physical inputs owned by the customer, with continued customer ownership of the outputs. |
| recursive_input_rule | Keep cone issues, knitted panels, garment bundles, rework and press steam internal to this service. Preserve lot genealogy and avoid links that would feed the service's own output back into its foreground. |
| upstream_dataset_requirement | In a combined garment study attach customer-supplied wool yarn and any customer trims once at a declared material node, using reconciled consumption and losses. Include attributable operator-provided materials, utilities and managed treatment in the service inventory. |
| disclosure | Report contract and title evidence, approved geometry and size mix, plant and meter footprints, technology and period, first release and handoff, residual destination, gaps and uncertainty. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_service_gate` | Fee, title and factory gate | Require the separately identifiable processing fee and records that the customer owns both the received yarn and resulting garment through release. Follow custody from identified yarn receipt to factory authorization for return to the same owner. Reconcile later pickup or transfer separately from the release event. | `unsd-cpc-3-2025`, `linknit-customer-yarn-2026`, `langfield-merino-order` |
| `boundary_factory_steps` | Production, support and finishing | Include inspection and yarn staging, order-specific programming, test swatches and setup, knit-to-shape, panel identification, linking and trimming, onsite electrically generated steam pressing and conditioning, quality checks and release, along with attributable waiting loads, cleaning and authorized pre-release rework. Verify the steam-only route in actual job records. Document the point at which wet finishing or a separately supplied activity would fall outside this scope. | `china-knits-faq`, `woolmark-worsted-finishing`, `lin-merino-pressing`, `domus-electric-steam-press` |
| `boundary_custody_once` | Material and residual paths | Resolve incompatible lot, owner or facility records before claiming scope. Disclose purchased supplies, stock, customer returns, waste responsibilities and any measured direct releases. Preserve custody and background links so that yarn, energy and downstream treatment each enter the integrated account once. | `unsd-cpc-3-2025`, `linknit-customer-yarn-2026`, `ilcd-lca-guide-2010` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `merino_pullover_service` | Customer yarn through fully fashioned pullover release | required | Eligible fee-based work, one declared style, site, pressing route and matched release cohort | Model one foreground service with traceable receipt, knitting, linking, pressing, inspection and disposition stage ledgers | 1 item of completed service at first accepted release |

### Process: Customer yarn through fully fashioned pullover release (`merino_pullover_service`)

Use the utility and material source actually recorded. Add one atomic exchange for an additional in-scope auxiliary such as a measured needle lubricant formulation or a specific care label. Record actual coverage and fate for each added flow. Physical stock and work in process remain in the appropriate ledger until they cross the gate. The standalone evidence ledgers in section 8 support data production while each native exchange identity and unit chain is verified separately.

#### Inputs

##### Product flows

###### Customer-owned 100% merino wool knitting yarn (`customer_yarn`)

Measure net received yarn by lot, excluding cone and packaging tare. Reconcile receipt, line issues, stock and usable returns, including verified linking yarn charged to the same order.

- Selected flow: Customer-owned 100% merino wool knitting yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `linknit-customer-yarn-2026`

###### Grid electricity delivered to the factory (`grid_electricity`)

Sum attributable measured demand for knitting, linking, steam generation and pressing, inspection and shared support. Separate each actual additional supply and disclose its technology, voltage and geography.

- Selected flow: Grid electricity delivered to the factory
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ilcd-lca-guide-2010`

###### Mains water supplied as electric steam generator makeup (`press_makeup_water`)

Use the attributable metered makeup at the water supply inlet. Account separately for any additional actual water input, and track internal recirculation separately from fresh supply.

- Selected flow: Mains water supplied as electric steam generator makeup
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `domus-electric-steam-press`

###### Stolltex T46 needle-bed lubricating oil (`stolltex_t46_needle_bed_oil`)

Use only when purchase and issue records identify Stolltex T46 actually supplied to a compatible installed flat-knitting machine. Assign as-supplied mass after stock and returns. Keep distinct any other confirmed oil grade; internal lubrication circulation or reused oil adds no fresh supply.

- Selected flow: Stolltex T46 needle-bed lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported kg divided by the matched positive first accepted pullover count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `stoll-machine-lubricating`, `stoll-lubricant-product-list`

#### Outputs

##### Product flows

###### Contract fully fashioned knitting service for a long-sleeve merino V-neck pullover (`pullover_service`)

Count only authorized first accepted factory releases for return to the same owner.

- Selected flow: Contract fully fashioned knitting service for a long-sleeve merino V-neck pullover
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`

###### Accepted fully fashioned merino wool V-neck pullover returned to its owner (`accepted_pullover_transfer`)

Quantify the physical handoff by piece count and retain net mass separately for the wool balance. Reconcile timing differences between authorization and actual handoff.

- Selected flow: Accepted fully fashioned merino wool V-neck pullover returned to its owner
- Flow property / unit: Number of items / item
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `glenmuir-wilkie`

###### Usable unused 100% merino wool knitting yarn returned to its owner (`unused_yarn_return`)

Weigh net returned usable yarn by originating lot on the same measurement basis as receipt. Distinguish external return from line return to on-site stock.

- Selected flow: Usable unused 100% merino wool knitting yarn returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `linknit-customer-yarn-2026`

###### Rejected fully fashioned merino wool V-neck pullover returned for owner evaluation (`rejected_pullover_return`)

Use only for documented physical return as a garment. Count returned pieces and separately retain wool mass evidence. These transfers remain outside accepted service throughput.

- Selected flow: Rejected fully fashioned merino wool V-neck pullover returned for owner evaluation
- Flow property / unit: Number of items / item
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `langfield-merino-order`

##### Waste flows

###### Discarded merino wool yarn ends from knitting or linking (`yarn_tail_waste`)

Weigh discarded yarn ends separately from captured lint and knitted material. Use documented destination and actual handoff weight.

- Selected flow: Discarded merino wool yarn ends from knitting or linking
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `linknit-customer-yarn-2026`

###### Discarded defective shaped merino knit panel (`defective_panel_waste`)

Weigh discarded short-knit or otherwise rejected unassembled panels. Keep used replacement yarn and internal repairs in the original order account. Track separately recovered usable yarn where it crosses the gate.

- Selected flow: Discarded defective shaped merino knit panel
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `china-knits-faq`

###### Discarded assembled merino wool V-neck pullover (`finished_reject_waste`)

Use net mass for discarded assembled garments where they leave for treatment. Identify actual composition including attached trims and keep counts for disposition reconciliation.

- Selected flow: Discarded assembled merino wool V-neck pullover
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `langfield-merino-order`

###### Captured merino wool lint from panel knitting (`captured_merino_lint`)

Use only for separately collected lint weighed or determined by supported site records. Document the waste destination and prevent double counting with direct airborne release or yarn trim.

- Selected flow: Captured merino wool lint from panel knitting
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ilcd-lca-guide-2010`

###### Electric steam generator blowdown wastewater (`press_blowdown`)

Account for separately discharged blowdown where observed. Record the measured amount and route to treatment, keeping internal condensate return separate.

- Selected flow: Electric steam generator blowdown wastewater
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort quantity divided by first accepted releases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `domus-electric-steam-press`

###### Separately collected used Stolltex T46 needle-bed oil (`used_stolltex_t46_oil`)

Use only when separately collected used oil from the verified equipment has a recorded receiver, actual transferred mass and compatible waste identity. If co-collected with other oils or cleaning residues, keep it in the one characterized combined waste transfer.

- Selected flow: Separately collected used Stolltex T46 needle-bed oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported kg divided by the matched positive first accepted pullover count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `stoll-machine-lubricating`, `stoll-lubricant-product-list`

##### Elementary flows

###### Electric pressing steam released as water vapour to air (`press_water_vapour_air`)

Use only for separately substantiated water vapour reaching the actual in-scope outdoor-air interface when the relevant inventory convention represents it. Distinguish water carried in conditioned knitwear, internal condensate, captured or treated discharge, and unrelated ambient humidity. An unreconciled generator water balance alone does not establish airborne mass.

- Selected flow: Electric pressing steam released as water vapour to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported kg divided by the matched positive first accepted pullover count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `domus-electric-steam-press`, `us-doe-steam-sourcebook`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_stage_utilities` | Shared lines, electric steam and site loads | Subdivide directly metered workloads and attribute order-specific setup, swatching, operating, waiting and rework events. Allocate shared heterogeneous machine loads by measured duty and observed event duration, with a stated calibration, reconciliation and uncertainty. Use elapsed time alone only when supported by comparable measured loads or the documented source of a fixed load. Add parent-meter residual and downstream meters without overlap. | `ilcd-lca-guide-2010`, `domus-electric-steam-press` |
| `allocate_release_and_rework` | Matched service workload | Assign qualifying corrective reknitting, relinking, repressing and subsequent inspection to the original cohort when documented before first acceptance. Retain the burdens of failed pieces and samples charged to that cohort in its measured numerator. Count one accepted service per eligible distinct release. Model a separately commissioned post-release correction as separate work. | `langfield-merino-order`, `ilcd-lca-guide-2010` |
| `allocate_owner_material` | Custody, coproduct and fate | Keep accepted garments and usable owner returns as custody transfers without allocating a coproduct share merely because material crosses the gate. Apply documented recovery or waste routing and link treatment under the declared responsibility once. If actual independently supplied co-products are observed, document and justify any allocation or boundary extension under the study method before applying the result. | `unsd-cpc-3-2025`, `linknit-customer-yarn-2026`, `ilcd-lca-guide-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `knit_order_acceptance` | `merino_pullover_service` | Fee, title and eligible acceptance | Signed order and release ledger | Order, fee and invoice references, owner at incoming and release, approved sample ID and revision, style and colorway, separate size-chart revision and ordered sizes, actual measurement position and threshold, sample or piece IDs, signed disposition, release and handoff dates | Verify the actual approved physical sample and the size chart. Read the finished chest width, body and sleeve lengths, neckline dimensions and seam and appearance checks at the agreed condition. Document the actual sampling plan or individual checks and tie the decision to unique eligible pieces or nonoverlapping lot quantities. | item and specified garment dimension units | At each order approval, inspection, status change or release event | From linked receipt and order approval to first release, with later handoff reconciliation | Declared factory and its inspection and custody points | Reconcile first accepted release by actual size and physical count. Keep first release and handoff as separate records. | Order and fee evidence, sample approval, dated measurement records, release authorization and custody receipt |
| `merino_stock_and_panels` | `merino_pullover_service` | Yarn, components, work in process and wool balance | Stock, yarn issue and panel genealogy ledger | Owner, composition and yarn lot, net receipts and tare, color, yarn count, programmed gauge, panel roles, qualified sets, initial and closing stock, issued and returned weights, weight state, samples, trim identity and supplier | Use calibrated net weighing, order-tagged issue and return, and panel bundle counts by front, back, sleeve and any separately linked pieces. Reconcile knit, linking and finish progress against the approval and size. Weigh or obtain supported lot-specific wool constituent mass when trims attach. | kg, item, panel and bundle counts | Each receipt, lot and stage change, issue, return, shift close or job close | Matched opening and closing stock, including all attributable pre-release movements | Factory store, stock points, flat knitting and linking stations and output staging | Reconcile lot-tagged stock and dispositions, with net issue kept distinct from incoming and outgoing gate movements. | Yarn specifications, source lot labels, calibration, tare and conditioning evidence, bundle records and weigh tickets |
| `knit_stage_resources` | `merino_pullover_service` | Staged electricity and press inputs | Meter, machine and finishing duty ledger | Site and supply identity, parent and submeter circuit IDs, readings and timestamps, load state and runtime, setup, linking mode, standby, actual steam press and conditioning activity, water inlet and internal condensate, rework and support logs Record the electric generator and press IDs, fresh supply, opening/closing feed and return stock, measured condensate recovery/use, recipient and measured blowdown, evidenced garment moisture influence and actual outdoor-air assessment for matched intervals. | Meter attributable electricity by production and support stages and press water by meter, as available. Validate shared loads using observed duty and measured load evidence. Confirm the actual onsite electric steam and vacuum/press configuration where applicable. Reconcile time-matched meter hierarchies and document uncovered loads. | kWh, m3 and operating hours | Each meter interval, setup, production stage, press run and status change | All periods feeding the same release cohort, from earliest setup and swatching through acceptance | Factory machine circuits, press and steam generator, water inlet and attributable shared equipment | Sum nonoverlapping contributions by supply and measured stage. Reconcile to parent totals and retain unresolved coverage separately. | Reading exports, calibration, resource invoices, circuit map, actual equipment identification and timed work records |
| `knit_lubrication` | `merino_pullover_service` | Flat-knitting lubricant and maintenance fates | Equipment, stock, issue and disposal records | Machine and benefited work IDs, source oil grade or part number, recorded issues/returns, reservoirs and stock at both cutoffs, central or manual supply evidence, actual use and recovery, service timing, waste quantities and destinations | Join grade and exact machine compatibility to actual site records. Reconcile assigned net issue with device service and disjoint measured residuals, stock and returns. | kg as supplied and kg as transferred, retain original units | Each issue, service or transfer and inventory closure | Actual work cohort and matching machine-service window | Declared knitting equipment and verified collected oil receiver | Use dedicated evidence first. Allocate shared consumption over verified duty; do not duplicate a measured waste receiver in stock and use. | Supplier grade and machine documents, verified measurements and waste receipt |
| `knit_defects_and_fate` | `merino_pullover_service` | Defect, rework and residual disposition | Disposition, rework and transfer ledger | Original owner, lot and piece or bundle identity, fault and stage, hold or repair authorization, replacement wool and energy, new inspection, release status, net residual weight, condition, discharge collection point and transfers | Follow each defect through actual reknit, relink, repress, return, retained sample or discard. Record rejected panels, yarn ends, captured lint and assembled rejects separately. Verify actual wastewater discharge, treatment or other observed releases and preserve the receiver record. | item, kg and m3 by fate | Each defect, correction, transfer, discharge or later disposition | Same production cohort and documented hold and disposition closure | Factory production and press boundary, owner handoff and documented waste receiving point | Reconcile unit count and wool mass independently. Record a single disposition per physical quantity and protect already counted releases from re-counts. | Job tickets, first and repeated inspection records, calibrated weighings, return authorizations and waste or treatment receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `first_accepted_release` | Service throughput | Sum disjoint quantities of the actual first authorized accepted releases to obtain N. Reconcile lots split across events, reversals and rework. Count qualifying units admitted by a sampling disposition only when released. Reconcile with the separate physical custody tally. | Style and size, approved criteria, unique piece or controlled lot quantities, authorization, transfer and revision history | N, eligible first released service items | `unsd-cpc-3-2025`, `langfield-merino-order` |
| `wool_balance` | Customer wool mass | Compare opening raw wool stock and wool in work in process plus net receipts with closing wool stock and wool in work in process plus usable returns, wool in each external garment disposition and weighed residuals. Keep samples in stock until actual disposition and avoid adding internal panel movements a second time. Record the signed mass difference at a common conditioning or supported moisture-corrected basis. | Comparable opening and closing weights, lot receipts and returns, measured or supported wool constituents, residues, tare and conditioning evidence | Net cohort wool allocation by physical destination and unexplained balance difference | `linknit-customer-yarn-2026`, `ilcd-lca-guide-2010` |
| `stage_utility_reconciliation` | Electricity and press water | Attribute each measured interval first where dedicated. For a shared variable load, use the applicable measured active or idle load multiplied by actual attributed duration and reconcile the fractions to the parent reading. Retain one supply total per actual source and document water makeup, any discharge and internal water loops. | Stage meter reads or calibrated load observations, event duty log, parent meter, actual onsite steam and water records | Reconciled observed or estimated electricity and makeup water by stage and source, with coverage gaps | `domus-electric-steam-press`, `ilcd-lca-guide-2010` |
| `reconcile_knitting_lubricant` | New needle-bed oil and verified waste handover | Use verified separate oil grade and measured receipt or reconciled actual issue. Subtract unused supplier returns and net increases in usable stock when reconciling purchased supply; keep internal charge and transfers in the control ledger. Check new additions and opening machine charge against closing charge, observed retained use, recovery and actual collected waste. Allocate shared demand by evidenced duty across the relevant served work. Use separate net transfer for separately collected used oil, and keep other identified fates and unresolved losses explicit. Normalize the matched raw quantities once. | knit_lubrication, knit_stage_resources and knit_defects_and_fate | Attributable fresh product kg and independently verified separate used-oil transfer kg before normalization | `stoll-machine-lubricating`, `stoll-lubricant-product-list` |
| `reconcile_electric_press_water` | Electric press water and independent air release | Close the measured fresh feed and opening to closing generator and return-loop inventory in consistent mass units using documented density where needed. Track steam and recovered condensate as internal flows, supported uptake or moisture changes in goods separately and verified blowdown by actual receiver. If accounted for, identify outdoor water vapour with a compatible outlet measurement or source model, such as integrating timed inlet and outlet water concentrations against the respective compatible measured air volumes and tracing the increment to the actual press. Keep unrelated humidity and whole-source overlap out of the attributed result. Disclose unexplained differences before applying the original normalization rule once. | knit_stage_resources and knit_defects_and_fate, recorded water and outlet evidence | Attributable fresh water, actual transferred water and independently supported atmospheric water in stated units | `domus-electric-steam-press`, `us-doe-steam-sourcebook` |
| `normalize_to_service` | All inventory rows | Divide each appropriate cohort total by positive N while preserving the original numerator unit and declared boundary. Include site-supported setup, defects and pre-release rework. Report uncertainty and do not substitute a size mix or incomplete time period for the matched cohort. | N, measured or supported exchange totals, site coverage, allocation and disposition records | Exchange quantity per reference flow | `unsd-cpc-3-2025`, `ilcd-lca-guide-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_release_geometry` | Acceptance and comparability | Confirm that approved sample, size chart and conditioned geometry are the records used by the factory and that the cohort has the same route, style and colorway. Report actual size-specific counts and observed size mix. Document how measured samples substantiate the disposition of the released quantity. | Controlled sample, order version, size observations and checks, actual release and custody records |
| `quality_complete_coverage` | Materials, unit checks, utilities and fates | Require physically consistent wool and item balances and source-level meter reconciliation. Investigate unexplained differences beyond documented measurement uncertainty. Distinguish a documented absent exchange and an unmeasured or unresolved one. State actual methods, missing coverage and temporal and technical representativeness. | Calibrations, uncertainty of weights or estimates, matched meter data, counted releases, reconciliations and destination evidence |
| `quality_no_transfer_defaults` | Evidence transfer | Require the site's measured or defensibly estimated inputs and agreed acceptance criteria. No transferable gauge, yield, size-weight factor, power, water, defect rate or acceptance tolerance is established by this PCR. | Approved technical pack, site readings, weighing and sample or test evidence, source scope and limitations |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_and_style` | Applicability | Require documented separate fees, unchanged yarn and garment title, yarn composition, specified construction and plant route, and a verified onsite steam-only press log. Check declared style, accepted sizes and actual order quality evidence against the factory release. | `unsd-cpc-3-2025`, `glenmuir-wilkie`, `china-knits-faq`, `lin-merino-pressing` |
| `validate_release_count` | Reference flow and disposition | Require one distinct service reference and positive N supported by first accepted release records. Reconcile split quantities, re-inspections, accepted rework, kept samples, holds and outright rejects with distinct physical dispositions and ensure repeat transfers do not inflate N. | `unsd-cpc-3-2025`, `langfield-merino-order` |
| `validate_matched_balances` | Stage and cohort completeness | Check actual yarn receipt, issues, returns, panel genealogy, matched operating periods, stage meter boundaries, stock changes and residual or water fates. Require evidence for any observed discharge and disclosed support allocation. Refer unresolved excess over documented uncertainty and any missing or mismatched work to review. | `linknit-customer-yarn-2026`, `domus-electric-steam-press`, `ilcd-lca-guide-2010` |
| `validate_press_water_and_lubricant` | Electric steam water and attributable flat-knitting lubricant | Verify the actual electrically heated press configuration and water fates. Separate return, waste treatment and independently supported actual air release. Verify each lubricant grade, compatible equipment, net issue and confirmed separate or combined waste fate. Record unclosed balances as unresolved. | `stoll-machine-lubricating`, `stoll-lubricant-product-list`, `domus-electric-steam-press`, `us-doe-steam-sourcebook` |
| `validate_native_and_use` | Native evidence and downstream linkage | Verify a dedicated service flow supporting the item count independently of the physical garment and confirm each exchange identity and unit. Identify incomplete checks and documented exclusions, including where the customer material and treatment burdens enter the wider garment model. Restrict claims to this service configuration and its verified evidence. | `unsd-cpc-3-2025`, `unsd-cpc-pullover-goods-2025`, `ilcd-lca-guide-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for the declared factory conversion service after applicable review and qualification |
| downstream_use | Link once as the conversion activity in a matching garment product study, with verified customer material burdens at a separate declared node and conserved stock and losses. |
| allowed_use | Documented comparable contract, facility, fully fashioned construction, actual size mix, steam pressing, metering coverage and acceptance gate. |
| excluded_use | Own-account goods supply, other knitwear routes, full product footprint as a standalone service, use and care, and claims about protective performance or durability. |
| required_metadata | Fee and both ownership states, style and approved sample and size revision, site period and matched lots, manufacturing stages and power sources, first acceptance and handoff, stock and fate. |
| required_quality_disclosure | Acceptance completeness and denominator, size stratification, balances, coverage, representativeness, actual shared-load allocation and uncertainty, native exchange and unit compatibility, and site-specific gaps. |
| update_trigger | Change in owner or fee structure, site, style, yarn or size mix, panel or linking process, finishing and steam supply, quality criteria, data period or fate. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | PDF pp. 473 and 476 establish the fee and ownership rule and distinguish knitted and crocheted apparel manufacture from fabric manufacture, other apparel manufacture and textile finishing. |
| unsd-cpc-pullover-goods-2025 | official_guidance | [UNSD CPC Version 3.0, class 2822](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/2822) | Subclass 28226 locates pullovers among goods and supports separate accounting for garments and the paid service. |
| linknit-customer-yarn-2026 | literature | [Linknit, Guide to Customer-Supplied Yarn Knitwear Processing](https://linknit.com/blog/customer-supplied-yarn-processing-guide.html) | Supplier account of customer-supplied yarn, separate fees, yarn issue and documentation of quality and losses. |
| china-knits-faq | literature | [China Knits, Production and Technical FAQs](https://www.chinaknits.com/faqs/) | Technical account of client-supplied yarn, commercial fully fashioned panels and stitch-by-stitch linking, separate from seamless manufacture. |
| langfield-merino-order | literature | [Langfield, Merino Knitwear Terms](https://langfieldknit.com/en/merino-knitwear-manufacturer) | Commercial example of customer-provided merino yarn, production-representative sample, inspection and rework before shipment. |
| glenmuir-wilkie | literature | [Glenmuir, g.WILKIE merino V-neck pullover](https://www.glenmuir.com/catalogue/glenmuir-wilkie-lightweight-merino-wool-v-neck-golf-sweater) | First-party example of a conventional V-neck, long-sleeve 100% merino pullover with linked seams and offered sizes. |
| woolmark-glenmuir-2022 | literature | [The Woolmark Company, Beyond the Bale, March 2022, p. 11](https://www.woolmark.com/globalassets/_06-new-woolmark/_about/06-our-story/media/beyond-the-bale-pdfs/beyond-the-bale-march-2022.pdf) | Woolmark account of Glenmuir's fully fashioned, manually linked merino pullover construction. |
| woolmark-worsted-finishing | handbook | [The Woolmark Company, Finishing Worsted-Spun Products](https://www.woolmark.com/gb/industry/product-development/wool-processing/worsted-finishing/) | Technical distinction between steam-only finishing of knit garments and separate washing, additives and drying. |
| lin-merino-pressing | literature | [Lin Sweater, Merino Wool Sweater Manufacturing](https://en.linsweater.com/pages/merino-wool-sweater.html) | Manufacturer documentation of final steam pressing on merino knitwear orders before packing. |
| domus-electric-steam-press | literature | [Domus, Vacuum Ironing Table with Boiler](https://www.domuslaundry.com/en/machinery/vacuum-ironing-board-with-boiler/) | Equipment example with onsite electric steam boiler, water feed, steam iron and vacuum table. |
| ilcd-lca-guide-2010 | official_guidance | [European Commission JRC, ILCD Handbook General Guide for LCA](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | Sections 7.9.2–7.9.3 support subdivision and physical attribution of shared burdens. |
| stoll-machine-lubricating | literature | [STOLL M1plus, Import or Export Machine Settings, Maintenance, Lubricating](https://software.stoll.com/m1plus/m1plusknowledgebase/en-US/10099743883.html) | Distinguishes actual manual or central lubrication modes and use-based records. |
| stoll-lubricant-product-list | literature | [STOLL, Supplements: Cleaning and Lubricating the Knitting Machine, §1.3 p. 8](https://nfc.stoll.com/faq/rwp-supplements_en.pdf#page=8) | Documents Stolltex T46 and its equipment-dependent applicability. Supplier specification provides no representative quantity. |
| us-doe-steam-sourcebook | official_guidance | [US DOE, Improving Steam System Performance, 2nd ed., Appendix B glossary](https://www.energy.gov/sites/prod/files/2014/05/f15/steamsourcebook.pdf#page=59) | Defines makeup relative to return, blowdown and evaporation. Actual electric-press water fates come from facility evidence. |
