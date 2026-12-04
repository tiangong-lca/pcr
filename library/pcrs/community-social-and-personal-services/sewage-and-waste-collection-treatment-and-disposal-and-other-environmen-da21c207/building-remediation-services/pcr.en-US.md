---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.building-remediation-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Asbestos remediation of resilient floor tile and adhesive in schools

## 1. Scope and Applicability

Apply this PCR to a paid service whose provider is responsible for developing and implementing the approved remediation plan for already confirmed asbestos-containing resilient floor tile and its associated adhesive. The school owner defines one indoor room group in one existing school building. The assigned rooms are unoccupied during the intervention. The service closes after independent signed post-work clearance, the school owner's acceptance of the same affected floor area, and signed first authorized waste custody at the school site.

The UNSD explanatory note includes development and implementation of a plan to reduce contaminants in buildings, including asbestos. This PCR covers only the completed school-floor route. Park Hill's Renner Elementary board record links a completed tile-and-adhesive abatement to a separate approved payment within a classroom renovation. Flint separately documented procurement recommendations for floor abatement, and the New York City Comptroller's audit describes school program responsibilities and record gaps. The public cases supply evidence of the service and its commercial boundary. Each foreground dataset requires its own verified plan, authorization, area, clearance, custody and quantity records. No representative numeric resource, waste or release range is established for this service.

Exclude standalone survey, materials identification, plan preparation or monitoring; generic demolition; outdoor land or air remediation; removal of unrelated building materials; routine cleaning of clean areas; new flooring or other reinstatement; and standalone waste collection, transport, treatment or landfill. The school owner retains title to the existing building. The product is the delivered remediation service. Removed material is recorded through actual waste custody, with no service output area attributed to transferred waste.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.building-remediation-services |
| classification_refs | See the single narrower building-remediation classification reference in the manifest. |
| covered_products | Paid plan development and implementation for confirmed asbestos-containing resilient floor tile with its associated adhesive in a predefined unoccupied indoor school room group, with verified closeout |
| excluded_products | Survey, planning or monitoring alone; general demolition, clean-area cleaning, outdoor remediation, floor reinstatement and separate downstream waste services |
| representative_product | One square metre of the original affected floor plan area with signed independent clearance and school-owner acceptance |
| production_route | Confirmed starting stock and separately identifiable paid scope; approved plan responsibility and implementation; reconciliation of independent clearance, owner acceptance and first authorized waste custody |
| market_state | Site-delivered completed service for the declared room group, with all closeout gates evidenced |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed remediation of the original asbestos-affected resilient floor tile and associated adhesive under the approved plan |
| How much | 1 m2 of verified accepted area in the original horizontal affected floor plan |
| How well | The identical affected polygons have dated independent clearance and signed school-owner acceptance; the job's waste reached signed first authorized custody |
| How long or cycle | One contracted room-group intervention from preparation of the approved plan through the last verified closeout gate, including failed attempts and repeated work |
| reference_flow_link | `accepted_remediation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted school resilient floor tile and adhesive asbestos remediation service |
| Reference flow property | Area `93a60a56-a3c8-19da-a746-0800200c9a66` |
| Reference unit group | Units of area `93a60a57-a3c8-18da-a746-0800200c9a66` |
| Reference unit | m2 |
| Required qualifiers | Site and jurisdiction; school/building/room-group/cohort IDs; signed evidence of no occupancy during the intervention; paid plan and implementation responsibility; starting material confirmation and documented condition; approved plan and applicable authorization records; before-and-after affected-polygon schedule and accepted area; independent clearance and school-owner acceptance; first authorized waste recipient and custody gate; downstream inventory owner; reporting dates and repeated-work/evidence gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_plan_area` | reference product | Area `93a60a56-a3c8-19da-a746-0800200c9a66` | m2 | Use measured original horizontal affected polygons identified by room and segment. Match them to the same geometries in the final clearance and owner acceptance schedule, split partially accepted polygons with measured boundaries and take the union of verified accepted portions. Deduplicate overlaps, repeat visits and layers occupying the same footprint. Omit unaffected, unverified, pending and rejected portions from the denominator. |
| `native_meter_basis` | supplied electricity and water | Native metered property | kWh; m3 | Retain units, meter intervals, source, coverage and instrument or provider record. Reconcile any conversions and split unrelated meter use with independently documented activity. |
| `net_dispatch_mass` | waste custody records | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use attributable measured gross and tare with a consistent lot and mass state, or a traceable scale net reading. Identify any mass of separately measured additions and distinguish it from original removed stock. Ledger reconciliation may report an unresolved difference. Area, invoice totals and volume-only shipment entries cannot establish kg. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One existing indoor school room group, vacant during the authorized intervention, with already confirmed asbestos-containing resilient floor tile and associated adhesive and a dated measured map of the affected original floor and material condition. |
| starting_condition_role | Customer-owned existing building stock. The stock confirmation and initial independent survey are eligibility evidence. Historical stock production, use and preceding survey are assigned outside this service. |
| product_classification_scope | Distinct paid building-remediation plan and implementation, through signed clearance, acceptance and actual first authorized on-site waste transfer; excludes overlapping renovation and waste services. |
| recursive_input_rule | For subcontracted work on the same room group, assign each activity and quantity to one owner. Where a bounded purchased service covers a task, use its supported upstream dataset or the disaggregated resources for that task once. |
| upstream_dataset_requirement | Link actual supplied utility and material products to compatible upstream datasets for the same identity, unit, route and geography. Record separately purchased verification once with its actual provider boundary and reference unit. Assign each waste movement and treatment after first custody to a separately declared downstream owner. |
| disclosure | Declare plan, work and evidence dates; occupied-building interface and room vacancy; stock condition; exact accepted polygons; boundaries of other trades and provider contracts; actual waste transfer and onward record including unresolved differences; and excluded or unmeasured burdens. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_gate` | school_floor_remediation | Require the paid scope or work order to make the provider responsible for developing the approved plan and implementing it. Link confirmed starting material, school authorization, approved plan and applicable permit or notice evidence to the same scope before the intervention. Scope changes require a documented approval and mapped boundary. | unsd-cpc-30-notes; park-hill-renner-2024; flint-floor-awards-2024; nyc-school-asbestos-audit |
| `closeout_gate` | school_floor_remediation | Require dated post-work clearance for the exact affected segments from a verifier independent of the implementing contractor and a signed school-owner acceptance schedule. Also require actual signed first authorized custody for the job's waste. Count the service only once all three gates are met. | us-school-response-record; mass-independent-clearance; us-asbestos-custody-record |
| `site_activities` | school_floor_remediation | Include attributable plan preparation, authorized site intervention, job-specific closeout and resource use up to first waste custody. Include failed work, repeat verification and corrective work on the same cohort. Exclude nonaffected areas from the reference and unrelated cleaning, demolition and reinstatement activity from the numerator. | park-hill-renner-2024; flint-floor-awards-2024; nyc-school-asbestos-audit |
| `existing_stock_and_fate` | school_floor_remediation | Keep the customer stock in a starting and closing condition ledger. Record actual residuals, retained stock and signed outbound transfers, with destination and responsible downstream dataset owner. A transfer signature establishes first custody. Use subsequent records to identify actual onward fate and flag open discrepancies. Account for separately measured environmental releases at their actual receiving compartment. | us-asbestos-custody-record |
| `no_duplicate_service` | school_floor_remediation | Reconcile owner and subcontract ledgers by work-order, invoice and verification record scope. Prevent duplicate verification and duplicate burden at the custody interface. Future transport or treatment and other trades have separately declared dataset owners even if invoiced by the same contractor. | park-hill-renner-2024; flint-floor-awards-2024; us-asbestos-custody-record |
| `control_media_and_outdoor_release_boundary` | Control material and verified external release | Include confirmed filtration or capture duties assigned to the paid combined school-floor intervention, with their originally matched room group and verified closeout. Include supplied or retired materials only within their actual allocation and transfer boundaries. Record internal filtration or retained mass, the first authorized waste handoff and any independently quantified outdoor release as physically distinct events. Keep separate downstream transportation and treatment and unrelated trades outside the cohort. | us-school-response-record; us-asbestos-floor-hepa; us-asbestos-custody-record; jrc-ilcd-inventory-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| school_floor_remediation | Approved school-floor remediation and verified closeout | required | Same approved indoor school room-group cohort, with all three signed gates | Owns plan and intervention, job resources and rework, documented independent verification, site acceptance and waste custody interface | 1 m2 accepted original affected floor plan area |

### Process: Approved school-floor remediation and verified closeout (`school_floor_remediation`)

Use one foreground process with stage, provider, room and period identifiers in its ledgers. Each card denotes one potential exchange. Add separately identified exchanges for other actual purchased inputs, measured waste streams and substantiated releases. Missing evidence remains explicit. A documented absence can support non-applicability for an individual conditional exchange.

#### Inputs

##### Product flows

###### Purchased grid electricity (`site_grid_electricity`)

Include actual attributable building-supplied grid electricity for this cohort across all stages and repeat events, after removing amounts already covered by a separately counted provider dataset.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum matched recorded grid-electricity use after meter-scope reconciliation, then divide by accepted cohort area.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `jrc-ilcd-inventory-2010`

###### Purchased mains water (`supplied_mains_water`)

Include this input if the site records establish actual attributable mains-water use. Keep liquid waste in its own independently measured record.

- Selected flow: Mains water
- Flow property / unit: Volume / m3
- Amount rule: Divide net measured mains-water volume attributable to the cohort by its accepted area.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `jrc-ilcd-inventory-2010`

###### Separately purchased polyethylene film (`consumed_polyethylene_film`)

Use when purchase and issue records identify actual polyethylene film consumption in the declared cohort. Record unused returns and distinguish film consumed in the cohort from stock purchases or items for another trade.

- Selected flow: Polyethylene film
- Flow property / unit: Mass / kg
- Amount rule: Divide cohort-issued measured mass less documented unused returns by accepted cohort area.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `jrc-ilcd-inventory-2010`

###### Purchased independent post-work verification (`purchased_clearance_service`)

When separately procured as a verifiable assignment, record the provider's post-work verification for this cohort, including failed or repeated assignments. Count provider coverage once when the actual purchased service and its compatible upstream dataset cover the same scope. Where disaggregated resources are used, retain the clearance record for eligibility.

- Selected flow: Independent school-floor post-work clearance verification service
- Flow property / unit: Number of items / item
- Amount rule: Divide the reconciled count of completed provider assignments covering the cohort, including completed unsuccessful or repeated assignments, by accepted cohort area. Use this row only if a compatible assignment-based reference and separate provider burden are verified.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `mass-independent-clearance`

###### Replacement HEPA filter elements for the remediation (`replacement_hepa_filter_elements`)

Use when verified dry replacement filter elements are actually put into service for documented HEPA vacuum or compatible filtration equipment in the declared room group. Identify separately replaceable types and parts by the actual product, mass and equipment service. Count an integral disposable frame only when it is part of the matched replacement. Keep unused returns, reusable housings and elements already covered by a full-use contractor or rental supply separate. Record continued use across rooms or periods with the actual physical use allocation.

- Selected flow: Replacement HEPA filter element for school-floor remediation equipment
- Flow property / unit: Mass / kg
- Amount rule: Reconciled attributed dry replacement element kg divided by verified accepted original floor area
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_hepa_media_and_custody`
- Sources: `us-asbestos-floor-hepa`; `us-school-response-record`; `us-asbestos-custody-record`

#### Outputs

##### Product flows

###### Owner-accepted remediated affected floor area (`accepted_remediation`)

The signed closeout supports service delivery on the measured original affected plan footprint. Count the area once after matching all closeout evidence. The service area does not convey title to flooring or waste.

- Selected flow: Accepted school resilient floor tile and adhesive asbestos remediation service
- Flow property / unit: Area / m2
- Amount rule: 1 m2
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `us-school-response-record`

##### Waste flows

###### Bonded removed tile waste (`tile_with_adhered_adhesive_waste`)

Use for the actual measured waste fraction of asbestos-containing resilient floor tile with adhesive still bonded to it in the same lot. Split separately identified waste fractions and record any separately identified packaging mass without assigning it to the original floor stock.

- Selected flow: Asbestos-containing resilient floor tile waste with bonded flooring adhesive
- Flow property / unit: Mass / kg
- Amount rule: Divide recorded net mass of this waste fraction at first authorized custody by accepted cohort area.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `us-asbestos-custody-record`

###### Separately identifiable removed adhesive waste (`separate_adhesive_waste`)

Use only when actual records identify and quantify a separate waste lot of asbestos-containing flooring adhesive. Waste already counted in the bonded floor-tile lot belongs to that lot alone.

- Selected flow: Asbestos-containing flooring adhesive waste
- Flow property / unit: Mass / kg
- Amount rule: Divide independently recorded net mass at first authorized custody by accepted cohort area.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `us-asbestos-custody-record`

###### Separately transferred asbestos-contaminated process water (`contaminated_water_waste`)

Use only if actual records identify a distinct asbestos-contaminated process-water waste lot accepted by the receiving party. Distinguish it from purchased water and separate solid wastes.

- Selected flow: Asbestos-contaminated process water waste
- Flow property / unit: Mass / kg
- Amount rule: Divide actual net custody mass of this liquid waste fraction by accepted cohort area.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `us-asbestos-custody-record`

###### Separately transferred asbestos-contaminated HEPA filter elements (`asbestos_contaminated_spent_hepa_element`)

Record only where actual removed HEPA elements from the in-scope work are documented as asbestos-contaminated and weighed as a separate lot or measured fraction of a lot accepted at first authorized school-site custody. Use verified net as-handed-over mass after independent exterior container tare. Keep dust retained on the element in that material transfer. An element still installed, held under the foreground custodian or retained in reusable equipment belongs in stock. Do not allocate an unmeasured part of a combined package solely from its gross weight or nominal replacement mass.

- Selected flow: Asbestos-contaminated spent HEPA filter elements
- Flow property / unit: Mass / kg
- Amount rule: Attributed verified net spent element kg at first custody divided by verified accepted original floor area
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_hepa_media_and_custody`
- Sources: `us-asbestos-floor-hepa`; `us-school-response-record`; `us-asbestos-custody-record`

###### Separately transferred asbestos-contaminated HEPA vacuum debris (`separate_asbestos_hepa_captured_debris`)

Use when asbestos-contaminated cleanup debris captured by actual HEPA vacuum equipment is separately identified, weighed and received at first authorized school-site custody. Report its documented as-transferred mass and composition including the disposable collector only if inseparable under the actual waste identity. Exclude the independently tared outer packaging and any independently represented spent filter element, bonded floor tile, residual adhesive or contaminated water. If a common container's quantities cannot be split, use one verified whole-waste identity and do not estimate a second waste from the same net mass.

- Selected flow: Separately collected asbestos-contaminated HEPA vacuum debris
- Flow property / unit: Mass / kg
- Amount rule: Attributed verified net captured debris kg at first custody divided by verified accepted original floor area
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_hepa_media_and_custody`
- Sources: `us-asbestos-floor-hepa`; `us-school-response-record`; `us-asbestos-custody-record`

##### Elementary flows

###### Substantiated asbestos fibre release to ambient air (`asbestos_fibres_ambient_air`)

Use only for an actual verified external release of asbestos fibres attributed to the declared work and quantified on a valid mass basis. Confirm the outdoor pathway and actual receiving compartment. Optical or electron microscopy clearance and occupational counts stay on the recorded analytical basis. Captured material follows its actual waste or stock record. Keep any unresolved mass or attribution as an explicit gap.

- Selected flow: Asbestos fibres to ambient air
- Flow property / unit: Mass / kg
- Amount rule: Divide independently substantiated released mass in the stated receiving compartment by accepted cohort area. Disclose unavailable mass as a gap.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_releases`
- Sources: `jrc-ilcd-inventory-2010`; `us-school-response-record`; `us-asbestos-custody-record`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_causation` | foreground_burden_allocation | Assign measured resource use and job-specific provider records directly to the scope first. Subdivide by job, site, activity and period before attributing a genuinely shared remainder. | |
| `shared_burden` | foreground_burden_allocation | Where direct subdivision leaves a shared residual, use a measured driver with a documented causal relationship to the resource, the same time window and all beneficiaries. Show raw totals, weighting, residual and sensitivity. Leave a material unresolved share open. Floor area or payment is insufficient on its own to allocate shared burdens. | |
| `one_service_output` | waste_and_service | Assign all in-scope interventions including failed and repeated work to the same cohort. The sole product output is the verified service area. Maintain custody of retained floor stock and actual outgoing wastes without co-product value, avoided virgin-material credit or duplicate credit for separately treated wastes. | us-asbestos-custody-record |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_scope` | `school_floor_remediation` | Paid eligibility and starting stock | Contract, authorization and condition register | job ID; facility and rooms; fee and scope; implementing provider and plan author; plan and approval IDs and dates; required authorizations; confirmation report ID and material location and condition; vacancy record; scope changes; other trades | Link the signed paid scope and approved plan to school authorization, applicable notices or permits and the existing third-party confirmation record. Retain dated scope changes and separate trade obligations. | project record | Before implementation and at each approved change | First plan work through last verified closeout event | Same school building and predefined room group | Retain one versioned record per paid cohort with superseded versions and separate trade scopes visible. | Signed scope and approvals, evidence of material already confirmed, room-vacancy record and dated plan chronology |
| `cp_area` | `school_floor_remediation` | Matched area and closeout | Measured plans, clearance record and signed acceptance | building and room IDs; polygon and plan revision IDs; pre-work and post-work geometries and units; verifier identity and independence evidence; clearance reference, date and result; owner signature and date; custody record ID; failed and partial areas | Read measured geometries for the affected original floor before and after work. Match only identical signed accepted segments to independent clearance and the cohort custody record. Retain dates and links to rejected and repeated events. | m2 | Each measured scope revision, clearance result and handover | Before intervention through final closeout | Original affected plan polygons within the declared room group | Union only verified accepted parts of the matched original plan polygons. Count shared footprints and repeat acceptances once. | Traceable geometry records with common spatial reference, dated independent clearance, owner sign-off and audit trail |
| `cp_resources` | `school_floor_remediation` | Utility, work and purchased-product ledger | Meter, stock, supplier and activity records | meter ID and readings; units and timestamp; measured site duty and resource use; material or provider identity; purchases, issues and unused returns; invoice and provider boundary; job and event IDs; nonuse and missing evidence; shared driver and totals | Collect job meters and traceable provider measurements for actual utility use, and stock-issue and provider records for other site-specific purchases. Record quantities in native units and reconcile shared resources, scope overlaps and all repeat events. | Native unit per individual exchange | Each meter interval, invoice, inventory movement and failed or repeat event | From first attributable plan work until last gate | Declared service cohort, with separately identified shared site activities | Attribute each measured quantity to one cohort, physical exchange and stage. Divide compatible totals by the matched accepted area after reconciliation. | Meter scope and calibration or provider certification, invoice and scope trace, inventory issue/return receipts and allocation evidence |
| `cp_verification` | `school_floor_remediation` | Independent verification service coverage | Provider records and closeout ledger | commissioning party and provider; independent status; assignment ID and covered segments; dates and signed result; repeats and failed events; invoices; provider resource coverage; whether disaggregated elsewhere | Match each actual verification assignment to the covered room group, date, independent result and distinct purchased or disaggregated scope. Keep each failed/repeat assignment in the inventory ledger once. | Assignment record in verified provider unit | Each clearance assignment including repeated events | First verification event through final clearance | Covered areas of the exact room group | Reconcile unique event IDs and burdens between implementing provider, school and independent verifier. | Independent identity and signed records, provider coverage and traceability of allocation |
| `cp_fate` | `school_floor_remediation` | Stock change and actual outgoing material | Condition, stock, scale and custody ledger | lot and room IDs; starting and retained condition; residual identity; native units and mass state; measured gross/tare/net, extras and uncertainty; transfer date and signature; first custodian and authorization evidence; intended destination, actual documented receipt, fate and downstream owner; exceptions | Match stock change to each actual and separately identified outgoing lot or retained fraction, with weighed quantity evidence and signed first authorized on-site transfer. Trace onward receipts and unresolved discrepancies without assigning their transport or treatment burden inside the foreground. | kg and custody records | Each stock revision and actual waste transfer | Confirmed starting stock through first transfer; later records for fate evidence | Same cohort and actual first authorized custodian at the school site | Sum once by lot and waste identity. Keep original stock, identifiable additions, retained stock, releases and unexplained differences visible on compatible measurement bases. | Scale trace and tare, authorized signed acceptance, chain of custody and onward evidence or stated gap |
| `cp_releases` | `school_floor_remediation` | Direct environmental release evidence | Incident and substantiated emissions evidence | event, substance and actual external receiving compartment; source and pathway, controls and period; measured mass or matched concentration and carrier flow or net field flux; method, count or fibre basis, background and overlap; documented absence, detection limits, missingness and uncertainty | Match diagnostic indoor observations to clearance evidence only. Establish physical environmental exits and representatively timed measurements or validated source attribution for actual attributable outdoor mass. Preserve count and mass bases and record missing or inconclusive coverage and actual assessed controls. | kg per specified substance and compartment | Each evidenced release or discrepancy review | Full work and correction period of the cohort | Covered service and receiving environmental compartments at its boundary | per reference flow | Traceable mass evidence and associated uncertainty, independent of closeout sign-off |
| `cp_hepa_media_and_custody` | `school_floor_remediation` | Verified HEPA element supply, captured debris and controlled waste fates | Equipment usage, supplier/stock records and independently signed movement/receipt data | device, room and cohort, actual HEPA element and integral components, new issue and weighed or verified dry supplier mass, spare stock and unused returns, actual installation and retirement, use or provider coverage, spent capture property and waste identity, source and lot, gross and measured tare, independent fraction weight, actual custodian and first handoff, stock or managed fate, uncertainty | Trace distinct replacement identities and equipment duty to the room-group records. Reconcile used and retained stock, match measured net spent quantities to each independently identified waste lot, and cancel repeated transport or empty-package entries. Link later disposal or treatment evidence without including it in the purchased work gate. | kg and item on documented supplier or custody basis | each stock, installation and removal or handoff event | actual work including repetitions through the existing independent closeout and first custody gate | declared room group and documented school site first custody | per reference flow | matched part and installation evidence, dry product evidence, custody and tare and shared-use reconciliation and provider scope |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `area_denominator` | accepted_remediation | A = area of the union of matched original affected polygons with independent clearance and signed owner acceptance after first authorized waste custody is verified. Require finite A > 0 in m2. An open gate or unavailable A prevents normalization. | cp_scope; cp_area; cp_fate | Verified accepted area A and its gate evidence | unsd-cpc-30-notes; us-school-response-record; mass-independent-clearance; us-asbestos-custody-record |
| `reconcile_hepa_supplies_and_captured_fates` | school_floor_remediation | HEPA element supply, held capture and managed wastes | Track dry replacement supplies by verified compatible product and use. Attribute net use from documented installations, parts, returns and stock, using matched supplier mass for counted identical elements only where verified. For genuinely common installed elements, use a documented activity share over the represented use interval and exclude already included provider scope. Retain spent elements or other capture in stock until actually handed over. For an independently weighed transfer use gross minus external packaging or container tare verified for the same consignment and material state, and keep incorporated captured material within that net waste. Where contents are co-managed and fractions are unmeasured, preserve one verified combined measured waste identity only. Separate reused gear, intact remaining stock, managed wastes and actual environmental quantities. Pass unnormalized dry input kg and actual net waste kg to area normalization once. | Supply and installation/retirement ledger, compatible part measurements, stock, actual shared duty and provider coverage, tare and first custody evidence | Unnormalized attributable dry supply and separate or single combined net managed waste masses with unresolved fates | us-school-response-record; us-asbestos-floor-hepa; us-asbestos-custody-record; jrc-ilcd-inventory-2010 |
| `quantify_supported_ambient_asbestos_mass` | school_floor_remediation | Actual attributable outdoor asbestos release | Confirm an actual outdoor receptor compartment and physically attributable release pathway. For channelled release, use an attributable net mass measured after actual controls or a representative asbestos mass concentration measured at that final discharge, multiplied by the compatible actual discharged air volume over the same period. For mg/m3 times m3, divide by 1,000,000 for kg and document compatible reference conditions. For a diffuse pathway, use source-attributed net release mass or an independently validated site-specific flux or other mass estimation method integrated over the covered source and period, with unrelated sources and background resolved. Measurements of clearance filter loading, PCM fibre count, TEM structure count, sampled air volume, and a no-visible-emission assessment retain their reported bases; none supplies a direct outdoor mass. A count-based result obtained for the verified external pathway may support a mass estimate only when an independently verified method establishes the mineral identification, relevant size and shape distribution, material density basis, method detection and coverage, and physically attributable actual carrier flux or release amount. Exclude captured fibres, indoor recirculation and managed waste. Unknown or below-detection status remains explicit. Use the confirmed actual nonoverlapping outdoor quantity only once and pass the mass without dividing by area here. | Actual release source map, outdoor mass or compatible representative concentration/flow or validated flux, matched periods and controls, documented count-mass validation if used, background, custody and quality records | Unnormalized actual attributable asbestos fibre kg by outdoor pathway or explicit missing mass and compartment coverage | us-school-response-record; us-asbestos-floor-hepa; us-asbestos-custody-record; jrc-ilcd-inventory-2010 |
| `normalize_area_totals` | school_floor_remediation | For each individual exchange, I = Q / A. Q is the reconciled attributable quantity in its native unit across that same paid cohort and period including failed or repeated attempts. Retain raw quantities and units. Aggregate like quantities over distinct compatible cohorts by summing numerators and accepted areas before division. | Q; A; cp_resources; cp_verification; cp_fate; cp_releases; cp_hepa_media_and_custody and unnormalized release and control-media quantities | Individual exchange I per 1 m2 of verified accepted original affected floor | jrc-ilcd-inventory-2010 |
| `net_custody` | school_floor_remediation | Net mass = measured gross mass minus separately measured tare for the same lot and state. Reject negative results and custody records that cannot identify the measured fraction. Track identifiable cohort additions and remaining stock separately. Confirm actual first custody and report differences between recorded outputs, stock and later receiving records; unsupported residuals stay open. | cp_scope; cp_fate; cp_releases | Nonduplicated measured waste quantities and custody reconciliation | us-asbestos-custody-record |
| `shared_residual` | school_floor_remediation | Attributable quantity = dedicated measured use plus verified shared residual multiplied by the cohort's measured share of total causal driver activity. Require a positive total for the driver, complete beneficiary coverage and reconciliation to the shared meter or provider total. | cp_resources; cp_verification | Single-owner attributable quantities before normalization | jrc-ilcd-inventory-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_eligibility` | Paid approved scope | Trace paid plan responsibility, authorization, already confirmed floor stock, work dates and vacancy to the exact room group. Separately identify concurrent construction contracts and later reinstatement. | Signed distinct work scope, approval and permission records, stock confirmation, room schedule and other-trade breakdown |
| `dq_acceptance` | Area denominator | Use a measured, common plan basis with independently signed clearance and school-owner acceptance. Count accepted segments once. Keep pending and failed areas and distinct repeat events visible. | Dated mapped before/after polygon schedule, measurement and conversion evidence, verifier independence, clearance, owner signature and custody gate |
| `dq_attribution` | Exchange numerators | Record native meter and stock units, scope, period, quality and any conversions. Verify compatible upstream products and unit references. Every provider and repeat-event burden is covered once. A material missing input blocks a complete dataset. | Meter and stock ledgers, verification/event records, supplier boundaries, causal-driver records and reconciliation |
| `dq_material_fate` | Stock, waste and releases | Require actual first handoff authorization, signed custody and disjoint physical quantities. Test onward route against receiving records. Report any unresolved amount or fate explicitly and distinguish substantiated environmental release from outgoing waste. | Matched waste-lot records with separate net measures, receipt and destination trail, and attributable release evidence |
| `dq_representativeness` | Dataset limits | Report site, dates, floor condition, work scope, denominator, repetition, provider boundaries, uncertainties and missing records. Public contract and audit sources supply no representative exchange quantities or acceptance, meter or waste balances for this cohort. | Foreground evidence package and exchange-level provenance; transparent limits on aggregation and comparison |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_paid_scope` | applicability | Reject scope eligibility when the paid plan-plus-implementation responsibility, approved plan and authorization, confirmed affected material, or declared unoccupied indoor room group are missing or fail to match. Do not merge unrelated building trades. | unsd-cpc-30-notes; park-hill-renner-2024; flint-floor-awards-2024; nyc-school-asbestos-audit |
| `validate_reference_area` | reference flow | Require a single 1 m2 service output and a finite, positive denominator from the matched original affected plan area with independent clearance, school-owner acceptance and authorized first waste custody. Reject duplicate footprint and mismatched segment, reporting-period or cohort joins. | us-school-response-record; mass-independent-clearance; us-asbestos-custody-record |
| `validate_measured_inventory` | inventory | Reconcile native units, observed resources and all rework to the same cohort. Verify source-specific identities and preserved property/unit compatibility before using database rows. Flag unsupported quantities and avoid reporting an absent amount as zero without supporting records. | |
| `validate_custody_and_overlap` | waste and upstream links | Reconcile every actual waste lot to signed first authorized custody, and retain actual onward destination evidence or an explicit gap. Reject duplicated materials, double-counted clearance, and double-counted custody or upstream and subcontractor resources. Incomplete material evidence bars a complete foreground dataset. | us-asbestos-custody-record |
| `validate_document_limits` | validation report | Report performed checks, skipped checks, findings and completeness, with retained evidence identifiers. Candidate data, site permission, safety decisions and technical clearance belong to their responsible authorities and providers. LCA checks establish inventory consistency only. | nyc-school-asbestos-audit; us-school-response-record; mass-independent-clearance |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific foreground service process with one area-based reference product |
| downstream_use | Existing-school refurbishment or lifecycle models linking building stock and distinct downstream waste services at the declared first custody interface |
| allowed_use | Cohort-specific environmental accounting for the matching floor material, contract route, room-group and signed closeout gates; aggregation only on compatible documented scope and measured area |
| excluded_use | Standalone survey, monitoring or waste service; general demolition or outdoor remediation; other material and occupancy conditions; clean-area or new-floor trade; health, occupational or technical clearance assessment |
| required_metadata | Cohort IDs and site and jurisdiction; dates and room vacancy; paid scope and approval/authorization and stock confirmation IDs; measured matched area; independent clearance and owner acceptance; resource records; initial custodian and actual onward fate evidence or stated gaps; downstream role owners |
| required_quality_disclosure | Measurement and unit evidence; shared burdens and repeat events; known unknowns and incomplete evidence; material-fate discrepancies; conditional exchange coverage and limits on comparison |
| update_trigger | Change in approved scope, confirmed material or condition, room perimeter or occupancy, acceptance gate, provider or source dataset coverage, measurement, custody or onward responsibility |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-30-notes | standard | [UNSD, CPC Version 3.0 Explanatory Notes, p. 517](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=517) | Classification basis for combined building-remediation plan development and implementation and this scope's narrower product boundary |
| park-hill-renner-2024 | dataset | [Park Hill Board of Education, 22 August 2024, item 6.8 and vote](https://boepublic.parkhill.k12.mo.us/com/print_agenda_item.aspx?eId=3YLbFsgq5P0%3D&itemId=25340) | Actual separately identifiable completed Renner Elementary tile-and-adhesive abatement and board approval of payment within a classroom renovation |
| flint-floor-awards-2024 | dataset | [Flint Board of Education, 5 June 2024, Volume 154, item 11.36](https://core-docs.s3.us-east-1.amazonaws.com/documents/asset/uploaded_file/4307/FCS/4677063/6-5-24_Agenda_for_Board_Committee_of_the_Whole_Meeting_-_Volume_154.pdf#page=3) | Evidence of distinct school floor abatement procurement and the separate intent to install replacement flooring |
| nyc-school-asbestos-audit | dataset | [New York City Comptroller, audit of the school asbestos management program](https://comptroller.nyc.gov/reports/audit-report-on-the-new-york-city-department-of-education-school-construction-authoritys-asbestos-management-program/) | Distinct school program responsibilities and evidence of weaknesses in records and oversight |
| us-school-response-record | standard | [U.S. Environmental Protection Agency, 40 CFR 763.90(i), 763.91, 763.94 and Appendix A to Subpart E](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol34/xhtml/CFR-2025-title40-vol34-part763.html) | Distinguishes school closeout count bases, documented cleaning residues and operator records. Check the applicable requirement and measurements for the actual site |
| mass-independent-clearance | standard | [Massachusetts Department of Labor Standards, 454 CMR 28.00, contractor and project monitor roles](https://www.mass.gov/doc/454-cmr-28-the-removal-containment-maintenance-or-encapsulation-of-asbestos/download) | Jurisdiction-specific evidence for independent closeout roles, used to frame documentation of independence in this PCR |
| us-asbestos-custody-record | standard | [U.S. Environmental Protection Agency, 40 CFR 61.150(a) and (d), Figure 4 waste shipment record](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol10/pdf/CFR-2025-title40-vol10-sec61-150.pdf) | Documents distinct waste controls, signed transporter custody and downstream receiver records for covered work. A regulatory observation of no visible emissions does not establish outdoor release mass |
| jrc-ilcd-inventory-2010 | handbook | [European Commission Joint Research Centre, ILCD Handbook general LCA guide, §§6.9.3 and 7.3](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | Primary process measurements, background consistency and bounded accounting of products, wastes and releases. The guide supplies no school-job amounts. |
| us-asbestos-floor-hepa | standard | [OSHA 29 CFR 1926.1101 (g)(1)(i), (g)(8)(i)(B), and (l)(2), asbestos floor-work and housekeeping controls](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1101) | Describes floor-work HEPA vacuum and discrete capture media, and separately managed waste in covered US examples. It establishes no adopted control configuration, waste amount or environmental emission for the modeled room group. |
