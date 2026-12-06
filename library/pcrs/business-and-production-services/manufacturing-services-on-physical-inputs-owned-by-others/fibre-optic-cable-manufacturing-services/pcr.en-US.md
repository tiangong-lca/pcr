---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fibre-optic-cable-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract jacketing of customer-owned optical fibre cable cores

## 1. Scope and Applicability

Use this rule for a separately charged conversion service that adds the final low-density polyethylene (LDPE) outer jacket to a customer's prepared optical core of individually sheathed fibres and delivers unterminated, conventional optical communications cable of one declared grade. The conversion must yield finished cable under the order specification. Check the specified construction and the first acceptance record to confirm that the individual sheaths, final common jacket and cable function are present. Optical fibre manufacture, colouring or buffering alone, furcation tubing alone, recutting or respooling alone, standalone connector fitting, cable installation, and electronic or electrical conductor winding, insulation and cabling are outside this route.

Apply only with a signed work order or equivalent agreement specifying a distinct conversion fee, a commercial record tying the charge to the job, and terms and custody records showing the customer owns the prepared core, intermediate and finished cable at every stage. The converter may supply consumables and jacket compound, provided the agreement establishes when they become part of the customer's cable and the converter never owns the in-process or accepted cable. Disclose who owns and handles each residual and unused return. Exclude converter-owned manufacture for goods sale even when the cable is made to order. Receipt, reuse of a customer reel or a best-effort rerun alone cannot establish legal title.

Fiber Optic Center describes custom manufacture of finished fibre-optic cables using either in-house or customer-supplied fibres, identifies LDPE as an outer jacket option, and describes contract manufacturing and no-extra-charge reruns with replacement customer fibre. Its service description establishes the existence of the route and the possibility of loss or rework. It publishes neither an executed order nor a particular conversion price or ownership clause. Its general sale terms concern goods and cannot establish that a specific order is a qualifying service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fibre-optic-cable-manufacturing-services |
| classification_refs | CPC 3.0 subclass 88753, Fibre optic cable manufacturing services. Division 88 covers manufacturing with another unit's physical inputs, with output owned outside the converter and value measured by the conversion fee. This route is narrower than the subclass. |
| covered_products | Separately paid final LDPE jacketing of a customer-owned prepared optical core of individually sheathed fibres, through first documented acceptance of one grade of unterminated communications cable under continuous customer ownership. |
| excluded_products | Separately marketed cable is a good, including 46360 for cable of individually sheathed fibres. Subclass 48311 distinguishes optical fibres and bundles and optical cables without individually sheathed fibres. Connectors are separately described in 46215. Conversion of electrical or electronic wire and cable belongs outside this route under 88754, including work on insulated winding wire (goods subclass 46310). Connector-only work, other fibre or cable constructions, design-only work, and installation are outside this route. |
| representative_product | One metre of the accepted jacketing service for the declared finished cable grade. |
| production_route | Physical issue of the customer's prepared core, final outer jacketing, take-up, inspection and measured acceptance at the conversion site. |
| market_state | Fee manufacturing service complete at the conversion site, with cable physically released to the customer or held for the customer under documented custody. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Final LDPE jacketing service on customer-owned prepared optical core, yielding accepted, unterminated optical communications cable of one declared grade. |
| How much | 1 m of finished cable measured and first accepted for that job. |
| How well | Match the ordered cable construction and documented release criteria, including measurement of net length, jacket conformity and the agreed optical acceptance result. |
| How long or cycle | One conversion cycle from issue to first authorized release, including all attributable attempts and retests. A returned coil or subsequent shipment does not create new accepted length. |
| reference_flow_link | `accepted_jacketing_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-based final jacketing service for the customer-owned optical fibre cable core |
| Reference flow property | Length `838aaa23-0117-11db-92e3-0800200c9a66` |
| Reference unit group | Units of length `838aaa22-0117-11db-92e3-0800200c9a66` |
| Reference unit | m |
| Required qualifiers | Conversion fee record and scope; owner of issued core and work in progress and finished cable; converter and site; work-order and parent and final reel identifiers; reporting period and defined cohort; finished cable grade and optical fibre type and count; individual sheath construction and LDPE jacket grade; acceptance criteria and first acceptance record; length measurement method; residual title and disposition; upstream prepared-core interface and utilities allocation |

Declare each required qualifier in the dataset metadata, reference-flow comment, product description or linked manufacturing and acceptance record. The output is the service characterized by accepted length. The customer-owned cable remains a separate physical transfer, accounted for by net mass and linked to the measured accepted intervals.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `meas_accept_length` | first accepted finished cable length | Length `838aaa23-0117-11db-92e3-0800200c9a66` | m | Measure final cable along its axis with a calibrated or verified counter. Retain reel, interval, source unit, reading and calibration records. Sum each first accepted conforming interval once. Exclude leaders, setup and test cuts, rejected or quarantined intervals, and duplicate readings after respooling or retesting. Convert recorded km at 1000 m/km and recorded ft at 0.3048 m/ft. |
| `meas_core_lengths` | separately tracked incoming core | Length `838aaa23-0117-11db-92e3-0800200c9a66` | m | Track issued, incorporated, returned, scrapped and held core by parent reel interval in its own length coordinates. Use a documented correspondence where moving from core or constituent fibre to finished cable. Never equate total strand length with axial cable length or infer conservation between the two coordinates. |
| `meas_net_solids` | issued and returned solids, accepted cable and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use traceable net weight on a consistent conditioning basis, with actual reel or container tare. Where direct weighing of an interval is impracticable, use measured kg/m from the same lot, construction and physical state, with a documented sampling method and known uncertainty. Keep mass closure independent of cable length closure. |
| `meas_electricity` | attributable purchased electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain meter readings and reported units. Convert kWh to MJ using 1 kWh = 3.6 MJ after any documented subdivision or allocation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned prepared core of specified individually sheathed fibres at documented issue to final jacketing, with separately recorded approved jacket compound and auxiliary inputs available at the conversion site. |
| starting_condition_role | Physical inputs to a gate-to-gate conversion service. Core receipt proves custody only and excludes unissued stock from production quantities. |
| product_classification_scope | Final LDPE jacketing for one qualifying cable grade under documented fee-and-title conditions. Include take-up, testing and first release at the converter site. |
| recursive_input_rule | Stop upstream expansion at issued core and acquired input interfaces. Carry original lot and delivered state into the whole cable model. Count work-in-progress loops within the converter once and retain event ancestry. |
| upstream_dataset_requirement | For a complete cable model, link the as-issued core's full upstream inventory once, including its lost share, and link actual jacket compound, energy, auxiliaries and residual treatment by grade, location, time and delivered state. Retain complementary system boundaries and disclose justified proxies and cut-offs. |
| disclosure | State service-only and full cable inventory interfaces, ownership evidence, meter and allocation basis, excluded services, actual residual destination, unknown quantities and any incomplete mass or length closure. |

### Conversion and release

The inclusion rules apply to the same converter site, route and declared cable grade. Acceptance is an independent release record signed or approved by the customer or a contract-authorized quality function. A line counter, shipment label, or an invoice by itself cannot establish acceptance.

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `bound_fee_title` | job eligibility | Match agreement and fee line to issue, work order and first release. Verify customer title for the prepared core, work in progress and finished cable plus separate disposition rights for unused inputs and residuals. Contradictory or missing title or fee evidence blocks a qualifying service dataset. | `unsd-cpc3-division88`, `foc-optical-contract-jacketing`, `foc-sale-terms` |
| `bound_gate` | foreground job | Include issue and attributable start-up, final jacketing, take-up, internal handling, dimensional and optical release checks, rework, site utilities and segregated residual handling to onsite transfer for actual treatment. Exclude preparation upstream of issue, separately purchased logistics, dispatch packaging after acceptance, downstream connector fitting, distribution, installation, use and end of life. Account for consumable carriers or packaging used and discarded by conversion separately if present. | `foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026`, `superior-essex-plenum-cable-epd` |
| `bound_transfer` | interfaces with material owner and waste handler | Report external physical input, accepted cable, rejected returns and actual waste transfers as distinct quantities without netting them. Preserve supplier and ownership provenance. Link datasets for converter inputs and actual waste treatment once. The service model exposes the customer-owned core as a physical interface without charging its upstream production again. For a complete cable model, the customer links the upstream core and connects the converter service without duplicating shared burdens. | `unsd-cpc3-division88`, `commscope-fibre-cable-epd-2026` |
| `bound_actual_exchanges` | inventory completeness | Screen actual inputs, utility use, releases to each receiving medium, and each residual disposition. Add individually identified exchanges for materials, packaging, fuels, direct emissions, treatment discharges or other flows when supported by logs or measurement. Record measured values, evidenced absence, or unknown separately. Investigate material unknowns before claiming completeness. | `foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026` |

## 6. Process Inventory Structure

The exchange quantities below are calculated per reference metre from the matched site ledgers and the normalization in Section 8. The service exchange itself is fixed at one reference metre.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `contract_final_jacketing` | Contract final optical cable jacketing | required | One documented qualifying work order or matched cohort at one site | Conversion from issued core through first release and actual residual segregation | 1 m accepted jacketing service |

### Process: Contract final optical cable jacketing (`contract_final_jacketing`)

#### Inputs

##### Product flows

###### Issued customer-owned prepared core (`issued_optical_core`)

Record the issued core of individually sheathed optical fibres before final jacketing. Link its owner, net issue quantity and parent reel to the work order.

- Selected flow: Prepared optical core of individually sheathed fibres
- Flow property / unit: Mass / kg
- Amount rule: Net mass issued to the job, with returned core separately recorded.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `foc-optical-contract-jacketing`

###### LDPE jacket compound (`issued_ldpe_compound`)

Identify the specific approved compound and lot. Record provider- and customer-issued quantities with their ownership in the underlying records.

- Selected flow: Low-density polyethylene cable jacket compound
- Flow property / unit: Mass / kg
- Amount rule: Net weight issued to the matched jobs, with unused material returned separately where applicable.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `foc-optical-contract-jacketing`

###### Issued wooden optical-cable take-up reel (`issued_wooden_takeup_reel`)

Use for an identified wooden reel actually issued for take-up or handling before independent first acceptance, or actually included by the order in the accepted gate handback. Record its own owner, construction and verified empty article mass. An incoming core reel counts here only if records show it is also used as a take-up reel within the gate. Reuse and internal movement do not create a second newly supplied article. Packaging added only for dispatch after acceptance stays outside the service.

- Selected flow: Issued wooden optical-cable take-up reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 m reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_wooden_takeup_reel`
- Sources: prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026

###### Purchased electricity (`purchased_electricity`)

Include actual line, take-up, testing and attributable utility electricity. Reconcile readings and any allocations to the facility total for the same time window.

- Selected flow: Purchased alternating-current electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable purchased electricity from matched readings after any documented subdivision or allocation.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `commscope-fibre-cable-epd-2026`

###### Utility-supplied freshwater for cooling (`cooling_freshwater`)

Include metered make-up supplied to the conversion line when that supply is used. Internal recirculation is a process record and does not cross the gate.

- Selected flow: Utility-supplied freshwater
- Flow property / unit: Volume / m3
- Amount rule: Actual make-up from measured volume attributable to the matched jobs.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `superior-essex-plenum-cable-epd`

#### Outputs

##### Product flows

###### Accepted jacketing service (`accepted_jacketing_service`)

Count the service once for each conforming finished cable interval at its first authorized acceptance.

- Selected flow: Fee-based final jacketing service for the customer-owned optical fibre cable core
- Flow property / unit: Length / m
- Amount rule: 1 m
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-division88`, `foc-optical-contract-jacketing`

###### Accepted customer cable transfer (`accepted_cable_transfer`)

Record custody release of the accepted physical cable to the customer or the customer's designated stock. Link every net mass to its first accepted interval and use the service as the sole quantitative reference.

- Selected flow: Accepted customer-owned LDPE-jacketed optical communications cable
- Flow property / unit: Mass / kg
- Amount rule: Net cable weight at first acceptance, excluding reel, test cuts and dispatch packaging.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-division88`, `commscope-fibre-cable-epd-2026`

###### Unused core returned to customer stock (`returned_optical_core`)

Record a return where the issued, unjacketed core is released back into the customer's usable stock. In-process handling of the same reel stays within the lot ledger.

- Selected flow: Unused prepared optical core of individually sheathed fibres
- Flow property / unit: Mass / kg
- Amount rule: Net weight of issued core released back to verified usable customer stock.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `foc-optical-contract-jacketing`

###### Unused compound returned to stock (`returned_ldpe_compound`)

Record approved compound returned into its owner's usable stock. Keep this stock movement separate from discarded jacket material.

- Selected flow: Unused low-density polyethylene cable jacket compound
- Flow property / unit: Mass / kg
- Amount rule: Net weight of issued compound released back to verified usable stock.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `foc-optical-contract-jacketing`

###### Wooden reel transferred with accepted cable at the gate (`accepted_wooden_reel_transfer`)

Use only when the actual first accepted gate custody documents identify the wooden reel handed over with the cable. Record its empty-equivalent article mass, title and recipient as an independent custody transfer. Keep its mass out of cable mass and its count out of accepted axial metres. A loaded reel added only after acceptance for dispatch remains outside the service.

- Selected flow: Wooden reel transferred with accepted cable at the gate
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 m reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_wooden_takeup_reel`
- Sources: prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026

###### Usable wooden take-up reel separately returned (`returned_empty_wooden_takeup_reel`)

Use for an empty in-scope reel actually returned to its owner or authorized recipient as usable stock. Document its distinct ID, condition, verified mass and receipt. A reel available for reuse inside the same factory remains on its stock ledger. A reel already transferred with accepted cable on the same gate record has one custody event.

- Selected flow: Usable wooden take-up reel separately returned
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 m reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_wooden_takeup_reel`
- Sources: prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026

###### Rejected cable released to the customer for retained material use (`returned_rejected_cable`)

When agreed, retain proof that the customer receives an unaccepted cable interval as material for documented inspection or further processing. If transferred under a waste designation, use the relevant waste exchange and record that custody separately.

- Selected flow: Rejected LDPE-jacketed optical cable retained as customer material
- Flow property / unit: Mass / kg
- Amount rule: Net mass of unaccepted jacketed cable released as material, with documented status and receipt.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-division88`, `foc-optical-contract-jacketing`

##### Waste flows

###### Discarded optical core (`optical_core_scrap`)

Report identifiable discarded unjacketed core with source lot and actual destination. Record the associated original core intervals.

- Selected flow: Discarded individually sheathed optical core
- Flow property / unit: Mass / kg
- Amount rule: Net measured discarded core weight by disposition.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026`

###### Discarded jacket compound (`ldpe_jacket_scrap`)

Record segregated, core-free LDPE jacket compound residues from start-up, stop or purge. Keep residues containing the optical core in the cable waste exchange.

- Selected flow: Discarded core-free LDPE jacket compound
- Flow property / unit: Mass / kg
- Amount rule: Net measured discarded core-free compound weight by disposition.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `commscope-fibre-cable-epd-2026`

###### Discarded LDPE-jacketed optical cable (`jacketed_cable_scrap`)

Record identifiable rejected jacketed cable discarded as a composite stream. Include discarded test pieces and trims of the same composition in this flow while retaining separate event records.

- Selected flow: Discarded LDPE-jacketed optical cable
- Flow property / unit: Mass / kg
- Amount rule: Net measured weight of discarded jacketed cable by disposition.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026`

###### Discarded wooden take-up reel (`discarded_wooden_takeup_reel`)

Use for an identified in-scope wooden take-up reel actually taken out of usable stock and separately dispatched as waste. Verify reel-only weighed mass, state, any held waste, receiving party and treatment or recovery route. An intact mixed scrap stream or continued reuse follows its actual documented fate.

- Selected flow: Discarded wooden take-up reel
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 m reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_wooden_takeup_reel`
- Sources: prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026

###### Spent cooling water to treatment (`spent_cooling_water`)

Use this exchange when spent cooling water is transferred as wastewater for treatment. Identify actual destination and any direct discharges separately.

- Selected flow: Spent jacketing cooling water sent to wastewater treatment
- Flow property / unit: Volume / m3
- Amount rule: Measured volume transferred to wastewater treatment attributable to the matched jobs.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `superior-essex-plenum-cable-epd`

## 7. Allocation and Co-product Handling

### Assigning burdens for the service output

Account for all attempts attributable to the matched jobs, including start-up, rework, failed runs and buyer-supplied replacement core. The service has one quantitative reference. Physical return and residual ownership are separately recorded attributes.

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `alloc_job_first` | direct and shared consumption | Use direct job observations or subdivided metering first. For genuinely shared consumption, justify and record a physical driver tied to the specific resource, such as logged active equipment time for shared line electricity when load is representative. Include all jobs sharing the driver in the denominator and reconcile allocated shares to the meter. Do not use the fee, nominal ordered length, cable value, or output alone as an assumed driver. Report unresolved pools as incomplete. | `unsd-cpc3-division88`, `superior-essex-plenum-cable-epd` |
| `alloc_rework` | retries, splits and rejected lengths | Assign all documented attributable attempts and rework to their originating job. Follow parent and child intervals through retest and respooling. Count their surviving accepted portions once. Transfer opening work with evidenced carried burdens and carry closing work forward only once. Keep fully failed jobs visible. With zero first accepted length, disclose job totals without normalizing to a different job or grade. | `foc-optical-contract-jacketing` |
| `alloc_custody_and_residual` | customer material and waste | Record accepted cable and unused or rejected material returns as physical transfers with no division of the service burden among them. Preserve residual title and actual destination. Waste sales or authorized recovery do not justify a generic credit. Where evidence establishes an independently produced co-product, separate it before applying this single-output route or hold the dataset for specific allocation review. | `unsd-cpc3-division88`, `commscope-fibre-cable-epd-2026` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These site ledgers capture the evidence behind the inventory. Exchanging custody, recording a first acceptance and identifying one material outlet require distinct events, even when recorded on the same form.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_fee_title` | `contract_final_jacketing` | eligibility and custody | contract, charge, issue and disposition records | customer, site, order, approved grade, fee line, title for core, work-in-progress and finished cable, compound transfer terms, residual owner, receiving party, event time | Cross-check the signed order and distinct conversion fee line against job records and the transfer or custody log. Retain the source links. | records | Per order and custody or ownership event | Issue through accepted release and residual closeout | Converter, customer and documented receivers | Join records by work order and lot without summing duplicate documents. | Matched signed order and fee line, issue and release signatures and disposition records. |
| `cp_length_events` | `contract_final_jacketing` | length genealogy and acceptance | length counter and independent release records | order, parent and child reel, grade, interval start and end, separate core and cable coordinates, source unit, counter and check, hold status, test and release ID/time | Measure gross jacketed axial intervals and separated pieces with a verified counter. Record split, rerun and final status, retaining the ordered release criteria and result. Record original core lengths separately. | m | Every issue, run, split, trim, return and first release or reject event | Linked attempts from issue through job closeout | Conversion line and authorized release point | Deduplicate intervals by ancestry and sum first accepted length. Reconcile cable and core states within their own coordinates. | Counter calibration and readings, reel genealogy, and measured release linked to the quality decision. |
| `cp_solids` | `contract_final_jacketing` | material issue, retention and disposition | scale and stock records | order, material and grade, lot, event, owner, gross, tare, net, conditioning, signed receiver, disposition and kg/m sampling when used | Weigh issued, accepted, returned, held and discarded material, excluding carriers. Link every transfer to the chronological work-order ledger and weigh or sample each material state separately. | kg | Every issue, transfer, inventory checkpoint and residual lot | Matched cohort, with opening and closing stocks recorded | Stores, line, acceptance and residual handoff | Sum distinct net masses by state, material and disposition. Calculate balances before normalizing. | Verified scale and tare, lot-linked sampling and any uncertainty, receiver or treatment record. |
| `cp_resources` | `contract_final_jacketing` | electricity and water | utility meter and activity records | order and meter, source unit and readings, timestamps, line run and test time, allocated driver, supplier and waste-water receiver | Read line submeter and water meters. Where supported, reconcile shared meters and separate treatment transfer using matched intervals and documented physical drivers. | MJ, m3 | Each run or matched meter interval and wastewater transfer | Same site and complete job cohort including rework | Conversion line, release tests and directly supporting utilities | per 1 m reference flow | Meter reconciliation, source readings, driver totals, documented flow destination and allocation check. |
| cp_wooden_takeup_reel | contract_final_jacketing | Wooden take-up article uses, inventory and gate fates | Reel ID and issue log, scale or tare basis, first acceptance and custody and waste records | Order and cable intervals, reel ID, wood and actual construction, condition, empty article mass and evidence, supply owner, dates of issue and use, first independent acceptance and handback, opening and closing stock, return, actual reuse, discarded mass and receiver | Inspect the actual article and match chronology to eligible take-up or accepted handback. Use an empty reel weighing or a verified tare from the same article. Review supplier and ownership documents and distinguish after-acceptance dispatch materials, internal reuse and external custody. | kg, item, timestamp | Each issue, in-scope use, stock and actual transfer event | Same first-accepted closed cohort and documented terminal dispositions | Converter take-up and acceptance area, separate reel stock and documented recipients | per 1 m reference flow | Identity, calibrated weights or verified tare, use and gate records, stock balance and receiver evidence |
| `cp_completeness` | `contract_final_jacketing` | applicability and inventory screening | composition, operation and environmental records | material list, actual activities, residual category, release medium, measurement, absent or unknown status, evidence ID, exclusion and proxy | Compare actual job and site records to the route, screen auxiliary, waste and emission exchanges and substantiate claims of absence by documented controls or observations. | records | Per job and reporting window | Matched cohort and actual handling of its residuals | Converter and documented treatment interfaces | Screen each distinct exchange and record source and disposition for each result. | Signed review, inventory reconciliation, measurements or documented evidence of absence and record of unknowns. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_axial_length` | reference and cohort matching | Accepted length equals the sum of non-overlapping, first accepted axial intervals in the matched cohort, in metres. Link any child length to its original reel interval, count only its surviving accepted section, and require positive accepted length for normalization. | `cp_length_events`, `cp_fee_title` | Accepted axial length in m | `foc-optical-contract-jacketing`, `superior-essex-plenum-cable-epd` |
| `calc_reconcile_length` | cable and core length closure | Partition unique measured jacketed cable length including opening work by accepted, returned rejected, discarded or sampled, and closing held intervals in one cable coordinate per parent and child lineage. Track issued and opening core independently against incorporated, returned, discarded or sampled, and closing held core length in core coordinates. Compare sums with measurement uncertainty and any explicitly measured loss, and investigate gaps, overlaps or unlinked intervals. | `cp_length_events` | Cable and core length balances, with stated residuals | `foc-optical-contract-jacketing`, `superior-essex-plenum-cable-epd` |
| `calc_reconcile_solids` | net solids mass closure | Opening solid work and new external solids issued equal accepted cable, unused returns, rejected returns, all measured solid waste and samples, closing held solids, and any separately quantified material loss, within justified uncertainty. Track attributable mass of core and jacket materials separately when possible and reconcile to the net total without adding constituent mass twice. Investigate a residual instead of assigning it to an invented flow. Keep utility-water balance separate. | `cp_solids`, `cp_length_events`, `cp_completeness` | Net mass balance in kg and unresolved differences | `foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026` |
| calc_wooden_reel_closure | Wooden reel input, gate transfer, return and separate waste | Reconcile identified reel articles and their empty mass from opening stock plus actual receipts to closing stock, actual gate transfers, usable external returns and separate documented waste or other evidenced fate. Record internal reissue once in the use ledger. Where reusable workshop reels serve several cohorts, apportion any modeled reel supply by documented service use and expected or realized service life with a supported basis, retaining the physical custody weights separately. Unresolved life or unclear custody stays open. Divide attributable exchanges by the same positive first accepted axial length. | cp_wooden_takeup_reel, cp_length_events, cp_solids, calc_accepted_axial_length | kg reel article by actual interface per accepted metre | prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026 |
| `calc_normalize_metered` | job inventory | Sum each attributable exchange across the matched cohort and divide by the same positive first accepted axial length in m. Calculate MJ from kWh times 3.6. Do not divide waste or consumption by gross line length, reel count, input fibre length or billed quantity. | `cp_length_events`, `cp_solids`, `cp_resources`, `cp_completeness` | Exchange quantity per 1 m reference flow | `unsd-cpc3-division88`, `commscope-fibre-cable-epd-2026` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `qa_transaction_and_grade` | route applicability | Require evidence of fee-only conversion, continuous customer title, one declared grade and a finished cable meeting its agreed acceptance criteria. Explain the role of converter-owned consumables when applicable. | Matched contract and charge, lot and release records, and grade-specific specification and release results. |
| `qa_cohort_and_closure` | denominator and balances | Match all numerators and first accepted intervals to the same site, grade and event cohort. Disclose calibrated instruments, separate mass and length uncertainty budgets, any sampling, losses, open work and residual differences. Unexplained residuals above documented uncertainty block a complete dataset. | Matched raw and calculated ledgers, physical driver reconciliation, and a reviewable uncertainty and disposition record. |
| `qa_unknown_and_ranges` | site representativeness | Evidence absence for inactive exchanges and keep unknowns explicit. The public examples give no defensible transferable ranges for this specific service or grade. Collect site quantities and uncertainty, including losses and reruns. | Site readings, exclusions and unsatisfied data needs. Disclose age and context of any secondary data or proxy. |

## 9. Validation Rules

### Job and material evidence

Apply these rules to a candidate dataset using the declared service boundary. A conforming result requires linked evidence for applicability and each measured balance.

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `val_applicability` | classification and route | Block selection if contract, distinct fee, continuous title, issued prepared-core condition or finished cable grade is absent or contradictory. Confirm final jacket and individually sheathed fibres against the release specification. Distinguish the service from goods sale, standalone optical fibre or connectors and electrical conductor work. | `unsd-cpc3-division88`, `unsd-cpc3-service-88753`, `unsd-cpc3-optical-goods`, `foc-optical-contract-jacketing` |
| `val_denominator` | first acceptance and normalization | Require a positive measured axial length, independent release and unique intervals. Reject double counting and the use of reel counts, goods value, incoming core length, fibre-strand length or gross line length as the denominator. Check that all normalized figures share the exact same matched cohort. | `foc-optical-contract-jacketing`, `superior-essex-plenum-cable-epd` |
| `val_balance` | core, cable and solids ledgers | Check all distinct parent and child intervals and check net mass independently. Trace returns, held work, known loss, residual status and treatment. Block completeness if a residual is materially unexplained, any tolerance lacks evidence, or unknown has been converted to zero. | `foc-optical-contract-jacketing`, `commscope-fibre-cable-epd-2026` |
| val_wooden_reel_gate | Wooden reel take-up and actual gate custody | Check the actual reel material, empty mass, title and issue or transfer event against independent acceptance. Reconcile reuse, stock and separate actual fates across the same job cohort. Exclude reels added only for dispatch after acceptance. Keep reel articles out of cable net mass and calculate service length only from accepted axial intervals. Require order-specific identity and measured or evidenced data for any additional marking material or release. | prysmian-optical-sheath-qcp, commscope-fibre-cable-epd-2026, foc-optical-contract-jacketing |
| `val_interfaces` | inventory and downstream assembly | Check that service is the only reference, physical transfers and waste are distinct, and customer-owned core and waste treatment are linked once in a combined study. Verify the scope, utility allocation and declared exclusions against the evidence and retain any incomplete or unverified items explicitly. | `unsd-cpc3-division88`, `commscope-fibre-cable-epd-2026` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset after separate review of the applicable dataset |
| downstream_use | Link 1 m of the verified conversion service to the same grade and output state in a customer cable model. Add the upstream core and complementary stages at their declared interfaces once. |
| allowed_use | One-site, one-grade comparison of equivalent conversion services using matched system boundaries, first accepted cable length and complete title, fee and physical evidence. |
| excluded_use | Full cable footprint by itself, provider-owned sales, or comparison across different fibre counts, constructions, acceptance states, inventory boundaries or deployment stages without adjustment and documented review. |
| required_metadata | Site, date and data period, work order and matched lot, input and finished grade, fee and title verification, reference length and first acceptance, transfer and waste records, metering, allocation and background dataset identities. |
| required_quality_disclosure | Uncertainty in measured length and mass, outstanding differences, missing or absent exchanges, unverified identities, allocation, excluded stages and treatment and rework coverage. |
| update_trigger | Reassess when contract title or fee terms, delivered grade or construction, route, site, gate, acceptance rule, measured cohort, allocation basis or residual destinations materially change. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-division88` | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 473. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473 | Manufacturing on another unit's inputs, output ownership and service-fee convention. |
| `unsd-cpc3-service-88753` | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, PDF p. 482. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=482 | Official service name, Division 88 link, and neighboring electronic and electric wire and cable service. |
| `unsd-cpc3-optical-goods` | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, PDF pp. 251–252 and 268. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=251 | Separate goods coordinates for connectors, winding wire, individually sheathed fibre cables, optical fibres and bundles, and other optical cable. |
| `foc-optical-contract-jacketing` | literature | Fiber Optic Center, Fiber Optic Extrusion and Upjacketing Services. https://focenter.com/fiber-optic-extrusion-upjacketing-services | Offered contract manufacturing of cable from customer-supplied fibre, outer jacket options, start-up losses, rerun and replacement-fibre conditions. |
| `foc-sale-terms` | literature | Fiber Optic Center, Terms and Conditions of Sale. https://focenter.com/tc | Scope of general goods-sale terms and distinction from qualifying transaction evidence. |
| `prysmian-optical-sheath-qcp` | literature | [Prysmian, Optical Cable Quality Control Plan example, p. 9, Sheath Extrusion, item 9.3](https://ro.prysmian.com/sites/ro.prysmian.com/files/media/documents/Quality%20control%20plan%20TC09376%20-%2060114658.pdf#page=9) | Primary manufacturer example of wooden take-up drums checked at optical sheath extrusion. It establishes the carrier type and stage. Verify the actual eligible job material and gate. |
| `commscope-fibre-cable-epd-2026` | literature | CommScope Technologies, Environmental Product Declaration, Fiber Optic Cable (L-LN), ASTM EPD 1197, p. 9. https://www.astm.org/v3/assets/blt5eb0a2cb04534832/blt07609c5e5ea0e771/6a072530b79a65f10f281f6e/EPD_1197_CommScope_Fiber_optic_cable_L-LN.pdf#page=9 | Illustrative cable manufacturing, marking and testing context. In the described example wooden reels are packaging applied after testing. Verify actual in-boundary take-up or accepted gate handoff from job evidence. |
| `superior-essex-plenum-cable-epd` | literature | Superior Essex Communications, Environmental Product Declaration, Premises Fiber Optic Plenum Cable, Manufacturing Process and Allocation. https://sustainability.superioressexcommunications.com/wp-content/uploads/2019/08/Superior-Essex-EPD-Plenum-Optical-Fiber.pdf | Independent evidence of finished cable length, take-up, cooling and the need to document the allocation basis. Its product data and allocation factors are specific to that declaration. |
