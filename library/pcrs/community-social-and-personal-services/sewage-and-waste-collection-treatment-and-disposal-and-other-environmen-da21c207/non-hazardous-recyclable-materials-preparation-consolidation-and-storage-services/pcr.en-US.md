---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.non-hazardous-recyclable-materials-preparation-consolidation-and-storage-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fixed-facility preparation and baling of source-separated corrugated packaging waste

## 1. Scope and Applicability

This rule covers a preparation service at the first fixed facility receiving source-separated, non-hazardous dry corrugated packaging waste from non-residential sources. The receiver checks and accepts the load, sorts out unwanted material, consolidates and temporarily stores the corrugated packaging, compresses it in an electric baler, secures it with steel wire, and releases documented bales for transfer to a recycler. Facility handling is manual or electric. “Dry” describes the accepted waste stream. Ordinary moisture remains in its as-received reference mass. Identify the actual incoming specification, bale grade and release criteria.

The service is a narrower match to the sorting, consolidation, temporary storage and preparation activities within CPC 3.0 94313. The carrier's non-residential recyclable collection (94229) ends at documented receiver acceptance and delivery. Use the same gate handoff to join the models and assign the vehicle's unloading effort to collection and the facility's unloading effort to preparation. General non-hazardous waste transfer or preparation (94319), mixed-material sorting, hazardous waste, onward haul and final disposal have separate boundaries. Pulping or other actual transformation into a secondary raw material is a separate process. CPC 89420 describes qualifying non-metal recovery services on a fee or contract basis. The [canonical classification mapping](../../../../../classifications/mappings/cpc-3.0-to-pcr.yaml) records formal acceptance (`unsd-cpc3-notes-2025`).

England's Environment Agency standard rules provide an example of fixed-site mechanical operations and documentary waste acceptance. Use the actual site's permits and service terms for eligibility and operation. The example supplies no default thresholds, yields, prices, storage duration or energy intensities (`ea-sr2021-15`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.non-hazardous-recyclable-materials-preparation-consolidation-and-storage-services |
| classification_refs | CPC 3.0 94313, narrower |
| covered_products | Preparation service for source-separated non-hazardous corrugated packaging at its first fixed receiver, with manual or electric handling and electric baling using steel wire |
| excluded_products | Collection and road haul, general or hazardous waste preparation, mixed-material recovery, downstream pulping and other secondary raw-material production, and disposal |
| representative_product | Fixed-facility preparation and baling service for source-separated corrugated packaging waste |
| production_route | Receiving acceptance → sorting → temporary storage and consolidation → electric baling with steel wire → release checks → documented transfer at the outbound gate |
| market_state | Completed facility service quantified on accepted input mass, with a separate physical release of corrugated bales for recycling |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First-receiver preparation service for eligible corrugated packaging waste, through sorting and documented release of bales |
| How much | 1 kg net of eligible input as received at the acceptance gate |
| How well | Receiving and outbound acceptance criteria are documented, the released bales meet the declared grade and the destination and status of each material transfer are recorded |
| How long or cycle | An intake cohort whose lots are traced through preparation, storage, final release and separately documented rejects, including any carryover until closure |
| reference_flow_link | reference_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fixed-facility preparation and baling service for source-separated corrugated packaging waste |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | first receiving facility and gates; source separation and non-residential origin; incoming waste specification; acceptance, partial acceptance and rejection rules; intake cohort and stock closure; scale, tare and as-received net mass basis; bale grade, inspection and moisture basis; baler, handling equipment and steel binding; custody, title and legal status at each handoff; outbound recycler and reject destinations; electricity supply and shared-utility attribution |

The service denominator represents accepted gate mass including ordinary moisture and any incidental contaminants permitted and retained at acceptance. Record accepted gross material net of vehicle, container and removable transport packing. Use the separate physical output for the corrugated mass released in bales.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `incoming_accepted_mass` | reference product and accepted intake | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use a verified scale and matching loaded and tare records in the same vehicle and container configuration, or directly weigh the accepted portion. When acceptance is partial, identify and weigh the accepted fraction separately or derive it by subtracting the separately weighed refusal on the same basis. Convert metric tonnes to kg by multiplying by 1,000. Keep commercial moisture deductions and price adjustments outside the physical input mass. |
| `net_bale_transfer` | bale, packing and stock ledgers | Mass | kg | At release, subtract vehicle tare and reusable carriers from the dispatch gross. Record the steel binding and any other shipped packing separately and subtract their masses once to derive net baled corrugated stream mass. Retain the actual moisture and tolerated contaminants present. Measure or document how packing mass was derived and reconcile it to actual consumption, scrap and stock. |
| `grade_and_moisture` | inbound eligibility, bale release and physical balance | Mass | kg | Record the actual grade and specification identifier, inspected lot, evidence, moisture method and whether moisture is stated on a wet or dry basis. If comparing dry solids, for wet-basis moisture fraction w use dry mass = wet mass × (1 − w). For dry-basis ratio d use dry mass = wet mass / (1 + d). Apply changes only from comparable observations with coverage and uncertainty documented. Keep the service basis as received. |
| `metered_electricity` | site electricity records | Energy | kWh | Keep kWh from attributed meters, reconcile site totals and identify voltage at the supply boundary. Convert with 1 kWh = 3.6 MJ only when the verified native supply dataset requires MJ. Avoid counting charging or machine submeters again inside the purchased total. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Source-separated, non-hazardous corrugated packaging waste delivered to the fixed facility and checked against its documented acceptance criteria |
| starting_condition_role | Waste enters the facility's material inventory on documented acceptance and physical receipt. Attribute facility gate checks for attempted deliveries of this stream to the preparation service. |
| product_classification_scope | First-receiver site preparation, with sorting, consolidation, temporary storage and electric baling to documented release for onward recycling |
| recursive_input_rule | Preserve parent lot and bale identifiers for recirculation, split or merged lots, hold stock and rebaling. Record these internal movements in the ledger and count external receipt and release only once. Review returns across the site boundary with the original transaction and keep any new service decision traceable. |
| upstream_dataset_requirement | Link accepted waste to the declared first-receiver handoff on the same net as-received basis when chaining collection. Match electricity and steel wire supply to the actual location, period, grade or voltage and native unit. Declare any allocated site support, infrastructure and maintenance coverage. |
| disclosure | Record who physically controls unloading and loading, when custody and title pass, the legal material status at each gate, all destinations, stock treatment, the site electricity boundary and any exclusions or missing source records. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_at_gate` | inbound transfer | Check source, material description, local eligibility and evidence of the accepted fraction at the gate. Record a carrier refusal that leaves with the vehicle as a gate exception with zero accepted mass. If material is taken into custody before refusal, record it separately on entry and at its eventual outlet or stock position. Reconcile these cases without treating them as eligible input. | `unsd-cpc3-notes-2025`; `ea-sr2021-15` |
| `facility_activities` | preparation and storage | Include facility-side receipt and handling, sorting, consolidation, temporary storage, baling, applicable rework, inspection, and loading by the facility through physical release. Account for the actual attributable operating and support inputs, including idle and storage-period electricity. Record the sequence and locations from the site's operating records. | `unsd-cpc3-notes-2025`; `ea-sr2021-15` |
| `documented_release` | outbound transfer | Authorize release against the agreed grade and quality checks, then record actual departure at the facility gate with bale or lot IDs, dispatch weight, carrier, destination and custody change. Keep bales awaiting departure in stock. Restrict this profile to bales released as waste for recycling. Separate freight and downstream processing from site operations. | `unsd-cpc3-notes-2025`; `cepi-pfr-quality-2016` |
| `residual_destinations` | facility rejects and losses | Follow each sorted reject or failed bale through rework, separately documented waste transfer or hold stock. Record physical mass, waste identity, destination and intended treatment. Assign documented treatment to its own provider; verify site-specific losses or emissions independently of the unexplained balance difference. | `ea-sr2021-15`; `cepi-pfr-quality-2016` |
| `source_duties_and_capture` | facility-side equipment, extraction and actual release | Use actual manual or electric site duties from unloading through facility loading. Include dedicated or causally apportioned electricity for the equipment and any operating extraction once within the grid supply. Keep carrier arrivals, unloading by the carrier and outbound haul outside. Keep co-materials, captured fines, retained dust and independently evidenced releases separate. This rule supplies no fuel or wet recycling proxy. | `ea-sr2021-15`; `ea-nonhazardous-emissions`; `eu-ilcd-general-lca-2010` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| corrugated_preparation | First-receiver sorting, storage, baling and release | required | Identify all in-scope operations and their supporting activity for the matched intake cohort | foreground | reference_product |

This unit process covers the facility as a single boundary. Track reception, sorting, input stock, baling, finished stock, and release as separate operations in the site ledger. Treat movements between them as internal. Add facility-specific atomic exchanges for additional consumables, material classes, or measured releases when present, with an identified provider or compartment and independent quantity evidence. Record evidence for any absence or coverage gap. Derive values from site records. Representative ranges for electricity intensity, net bale yield, wire use and reject rates are unavailable for this route.

### Process: First-receiver sorting, storage, baling and release (`corrugated_preparation`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity`)

Attribute measured purchased electricity to the line and cohort, including electric handling, sorting, baling, storage, attributable charging, and the relevant share of support and idle demand. Match the actual voltage and supplier or geographic mix.

- Selected flow: Purchased grid electricity delivered to the preparation facility
- Flow property / unit: Energy / kWh
- Amount rule: Attributed purchased electricity in kWh / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca-2010`

###### Mineral-oil-based hydraulic fluid for the electric baler (`baler_mineral_hydraulic_oil`)

Use only where equipment and work records document separately supplied mineral-oil-based fluid for the covered baler or electric handling equipment. Verify formulation and net issue. Internal circulation is a machine state; initial fill or outsourced service already in another inventory is excluded from this exchange. Use the actual identity for a different fluid.

- Selected flow: Mineral-oil-based hydraulic fluid for the electric baler
- Flow property / unit: Mass / kg
- Amount rule: Attributed stock-adjusted hydraulic fluid supplied in kg divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_baler_hydraulic_fluid`
- Sources: `hsm-cardboard-baler-hydraulics`; `shell-mineral-hydraulic-oil`

###### New steel binding wire (`steel_binding_wire`)

Record wire actually consumed in baling, including offcuts and rebaling attributable to this cohort. Reconcile against issuance or opening stock, receipts, and closing unused stock.

- Selected flow: Steel bale-binding wire
- Flow property / unit: Mass / kg
- Amount rule: Steel binding wire consumed in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `cepi-pfr-quality-2016`

##### Waste flows

###### Accepted loose corrugated packaging (`accepted_corrugated`)

Record the physical accepted corrugated packaging stream as received at the gate. Subtract matched tare and segregated refusals, and retain incidental contamination still present within the accepted stream.

- Selected flow: Source-separated loose non-hazardous corrugated packaging waste at intake
- Flow property / unit: Mass / kg
- Amount rule: Accepted intake in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-sr2021-15`

#### Outputs

##### Product flows

###### Completed preparation service (`reference_product`)

Express the service on 1 kg of accepted input from the closed cohort. Bale and residual masses are accounted for in the physical inventories.

- Selected flow: Fixed-facility preparation and baling service for source-separated corrugated packaging waste
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `ea-sr2021-15`

##### Waste flows

###### Outbound corrugated bales (`released_corrugated`)

Record the physical corrugated waste released for recycling by grade, in net as-dispatched mass after removing steel binding and other packing mass. Retain moisture and any tolerated contamination still in the bale.

- Selected flow: Baled non-hazardous corrugated packaging waste at outbound gate
- Flow property / unit: Mass / kg
- Amount rule: Released net baled corrugated stream in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `cepi-pfr-quality-2016`

###### Steel binding transferred with bales (`released_binding_wire`)

Record this packing component on the same dispatch as the supported bale. Include it once in the physical transfer and show the split when matching a receiver reported on a gross bale basis.

- Selected flow: Used steel binding wire attached to released waste corrugated bales
- Flow property / unit: Mass / kg
- Amount rule: Steel binding wire leaving with the bales in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `cepi-pfr-quality-2016`

###### Corrugated packaging rejected after intake (`rejected_corrugated`)

Use this exchange only for the segregated nonconforming corrugated fraction transferred to a documented separate outlet. Keep refused material at receiving distinct from post-acceptance rejects, and retain any held fraction in stock.

- Selected flow: Rejected non-hazardous corrugated packaging waste at separate outlet
- Flow property / unit: Mass / kg
- Amount rule: Outbound segregated rejected corrugated material in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-sr2021-15`; `cepi-pfr-quality-2016`

###### Removed stretch film (`rejected_stretch_film`)

Use this exchange where polyethylene stretch film is separated from accepted loads, weighed or reliably quantified, and sent to a documented recipient. Other identified residuals get their own exchanges.

- Selected flow: Discarded polyethylene stretch film from corrugated packaging sorting
- Flow property / unit: Mass / kg
- Amount rule: Outbound segregated polyethylene stretch film in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-sr2021-15`; `cepi-pfr-quality-2016`

###### Wire scrap separated on site (`binding_wire_scrap`)

Record steel offcuts and removed binding wire that actually leave through a scrap outlet. Retain held scrap in the wire balance until dispatch, and document its distinct destination.

- Selected flow: Scrap steel bale-binding wire
- Flow property / unit: Mass / kg
- Amount rule: Outbound scrap steel binding wire in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `cepi-pfr-quality-2016`

###### Spent mineral-oil-based hydraulic fluid from the electric baler (`spent_baler_mineral_hydraulic_oil`)

Use only for individually identified drained or captured used oil actually transferred to a documented receiver as a separate waste. Keep held oil, contaminated solids and independently identified environmental releases distinct. Where actual receiver waste is a mixture, report that transfer once.

- Selected flow: Spent mineral-oil-based hydraulic fluid from the electric baler
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable net oil waste mass actually transferred divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_baler_hydraulic_fluid`
- Sources: `hsm-cardboard-baler-hydraulics`; `ea-nonhazardous-emissions`

###### Separately transferred captured corrugated fibre fines waste (`captured_corrugated_fines_waste`)

Apply only to a separately weighed captured corrugated fibre fines stream actually transferred to a documented receiver. Record the actual net mass and composition. Keep retained fines and internal reuse in the ledger. If inseparably combined with filter media or other sorting residues, identify and account for that actual mixed waste once, using supported fibre content only for material closure.

- Selected flow: Separately transferred captured corrugated fibre fines waste
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable net transferred fibre fines mass divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_corrugated_dust`
- Sources: `ea-nonhazardous-emissions`; `ea-sr2021-15`

##### Elementary flows

###### PM10 from corrugated preparation to ambient air (`corrugated_process_pm10_air`)

Apply only for attributable PM10 at a documented actual air release from in-scope unloading, handling, sorting, storage or baling. Use the compatible aerodynamic cutoff and filterable or other measured basis and account for controls in use. Keep estimates of point and fugitive paths disjoint. Indoor exposure, capture mass, room concentration alone, road-vehicle emissions and unmapped size fractions cannot populate this exchange.

- Selected flow: Particulate matter with aerodynamic diameter no larger than 10 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified process PM10 mass actually released to air divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_corrugated_dust`
- Sources: `ea-nonhazardous-emissions`; `epa-method-201a-pm`; `barkhordari-cardboard-sorting-pm`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_site` | meters and shared equipment | Subdivide dedicated line activities and use meter or job records for direct assignment. Allocate shared demand by a driver that represents the activity, such as timed equipment use with validated power demand, or occupied storage area and time for storage support. Reconcile attributed, other-use and unassigned amounts to the meter totals and disclose the basis and sensitivity. | `eu-ilcd-general-lca-2010` |
| `service_and_physical_transfer` | service output and bales | Confirm from the service agreement and transfer records what function is commissioned, who retains or receives title, the material's waste status and whether a sale represents an independent material function. In the covered service attribute the preparation burdens to the service and keep the bale and its packing as physical handoffs. If the actual operation jointly supplies an independently marketed material function, substantiate subdivision or multifunctionality outside this service-only profile before applying either dataset. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca-2010` |
| `no_downstream_credit` | transfer and residuals | Attribute rework and on-site reject handling to the originating cohort. Carry outlet quantities into the applicable separate recycling or treatment model when the study includes it. Keep avoided virgin fibre, avoided disposal and future recycling credits outside this service inventory. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these site ledgers to establish the cohort and quantities before identifying and linking individual native exchanges.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_intake` | corrugated_preparation | gate and cohort ledger | weigh tickets and acceptance register | load ID, source, carrier, delivery time, material description, scale ID and checks, gross, tare, refused weight, approved net, acceptance status, custody | Check source and shipping documents, inspect the load, record acceptance or refusal and retain matched scale tickets. Link any reversal to the original receipt. | kg | each arrival and correction | intake cohort and later corrections | first receiver's intake gate | Sum uniquely accepted portion masses for Q and preserve attempted or temporary custody refusals separately | Calibrated or verified scale records, unique ticket pairs, signed acceptance and transfer record |
| `cp_release` | corrugated_preparation | inspection and dispatch ledger | bale and dispatch records | input lots, bale IDs, grade, inspection, moisture reading and basis, dispatch gross, tare, packing and binding mass, release time, carrier, destination, status and title | Match bale IDs to source lots, check contract grade and applicable moisture method, verify scale records and identify actual departing bales. | kg and moisture fraction | each lot, bale build and dispatch | follow intake cohort to closure | bale store and outbound gate | Total net stream and binding separately for documented in-scope departures | Unique bale and dispatch links, test records, authorization and outbound transfer receipts |
| `cp_stock_residuals` | corrugated_preparation | material and wire ledger | stocktakes, rework logs and outlet receipts | lot or bale ID, opening and closing unbaled and baled stocks, reject stock, stock basis, rework splits and merges, wires issued and returned, wire in bale and scrap, loss evidence, waste outlet mass and destination | Reconcile opening and closing stock on declared cut-offs and follow internal movement by IDs. Weigh separately routed rejects and check against destination receipts and packing use. | kg | each movement and outlet, stocktake at each cut-off | each accounting window and traced cohort carryover | site handling, storage, baling and exits | Reconcile physical and wire balances before normalizing cohort totals | Physical stocktake, issue or purchase ledger, dated destination records and documented loss or measurement uncertainty |
| `cp_power` | corrugated_preparation | site activity and energy ledger | meter, production and equipment records | meter ID, date, voltage, reading and multiplier, supplier, operating and idle intervals, equipment, batch, allocation drivers, other site use | Use submeter readings and the site supply record where available. Time-match attributable energy to activity and stock handling from intake to closure, and document any physical driver for shared demand. | kWh | each recorded meter interval and operating shift | intake through closure, including carryover operation | equipment, charging, storage and applicable shared site loads | Aggregate attributed kWh without overlap and divide by Q for the inventory | Meter checks, energy invoices, line logs and reconciliation to site totals |
| `cp_corrugated_dust` | corrugated_preparation | Captured fines and actual PM outlets | Dust collection, weighing, operation and source monitoring | intake cohort and activity, location and source, local capture and recirculation, measured fines mass and contamination, container tare, retained and shipped mass and recipient, boundary path, point or fugitive, particle cut and analytical basis, control state, interval and operating mode, concentration and discharged gas flow or source-specific fugitive method, detection limit | Pair dust stock and custody records to process episodes. For a verified air exit use a method representative of the actual source and control conditions, with paired amount and time. Quantify independently documented point and fugitive sources without overlap. | kg by captured stream or PM fraction, mass concentration and compatible gas volume when applicable | each removal or reported monitoring interval | original intake cohort, including allocated catchment operation and rework | process sources, equipment and outlet interface, separate environmental paths and waste receiver | per 1 kg reference flow | same-lot physical records, size and method provenance, measured or supported source activity, controls and allocation reconciliation |
| `cp_baler_hydraulic_fluid` | corrugated_preparation | Actual baler oil and managed residuals | Equipment service and issue ledger, weigh records and receipts | equipment and supplier grade, fluid chemistry, starting and ending usable stores and machine stock, additions and replenishment, actual drain or captured loss, issue and usable return, measured mass or volume and verified density, service boundary and actual receiver | Identify the covered equipment and documented oil product. Keep the operating stock, internal return, used oil and actual other fates separate, and allocate only observed attributable coverage. | kg or actual measured L and density | each verified issue, service or waste transfer | same attributable equipment service interval for the matched cohort | in-scope electrically powered equipment and actual recipient | per 1 kg reference flow | receipts, service scope and attribution evidence, metered or weighed amounts and actual waste interface |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_accepted_mass` | reference_product | Q = sum of net kg finally accepted into the declared service from unique receipts in the intake cohort. Include incidental impurities accepted with the stream. Exclude refused portions and voided acceptances. Trace the fate of all accepted mass through documented release and any separate reject outlet before closing the cohort. Require at least one qualifying bale release in the cohort. Include in-scope response effort for attempted receipts and releases. | Receiving weigh tickets, acceptance and reversal evidence, stock and lot-fate reconciliation | Positive Q in net as-received kg | `ea-sr2021-15`; `cepi-pfr-quality-2016` |
| `material_balance` | accepted_corrugated, released_corrugated, rejected_corrugated, rejected_stretch_film | For each site window, opening stock + external intake = net bale material released + separately transferred reject material + closing stock + documented net material loss. Use the same as-weighed material scope, with independently supported moisture change and signed gain or loss where observed. Include only independently quantified corrugated-derived mass from distinct fines or direct losses in this balance. Keep other captured dust components, hydraulic oil and filter media outside the corrugated stock balance. Reconcile external intake taken into custody before refusal separately from the eligible stream. Match stocks by material state and trace cross-window moves back to each original cohort. Record internal reuse and rework once in the ledger. Keep any difference as a discrepancy with a site-specific tolerance grounded in measurement uncertainty and stock error. | Matched weigh tickets, stocktakes, dispatch and waste receipts, packing records and independent observations of moisture change or loss | Reconciled physical kg and any unexplained difference | `ea-sr2021-15`; `cepi-pfr-quality-2016` |
| `wire_balance` | steel_binding_wire, released_binding_wire, binding_wire_scrap | Opening site wire stock + new wire receipts = wire dispatched on bales + dispatched wire scrap + closing site wire stock + verified loss. Include unused wire, wire in work in progress and stored bales, and held scrap in site stock, separately identified. Charge the cohort for wire actually consumed, including new wire consumed in repeated baling. Correct any gross dispatch discrepancy before recording net bale content. | Wire purchase and issues, stocktake, bale and packing measurements, scrap dispatch | Wire input, attached and scrap output, and wire carried over in kg | `cepi-pfr-quality-2016` |
| `calc_corrugated_dust_fates` | Separately handled fines and PM10 | Record captured fines by verified net measured handoff, or keep in stock or reuse as evidenced. For an actual point outlet use measured PM10 mass or a representative mass concentration multiplied by discharged gas volume on the same moisture and reference conditions and matched interval. Use a supported site-specific emission estimate for an independently verified fugitive path with representative source activity and controls, identifying any measured background and coverage. Include a common physical source share only by documented activity and reconciled measurement. Keep finer bins, dust recirculation, capture and unrelated process emissions distinct; do not infer any emitted quantity from unknown stock difference or worker exposure. Pass disjoint raw attributed quantities to inventory_normalization. | cp_corrugated_dust, material_balance, subdivide_site | Attributed net captured waste and actual ambient PM10 in kg, before inventory normalization | `ea-nonhazardous-emissions`; `epa-method-201a-pm`; `barkhordari-cardboard-sorting-pm` |
| `calc_baler_oil_fates` | Separately supplied and captured mineral hydraulic oil | Reconcile opening stores and new issues against usable returns and stocks for each fluid. Link separately evidenced attributable equipment replenishment to actual withdrawals or losses and stock changes. Identify waste by measured handoff, or its retained stock, independently of issue. Keep initial fill in machine supply if already covered. If service and waste data are purchased as a full service, represent the same activities and fates once. Pass unnormalized disjoint amounts to inventory_normalization. | cp_baler_hydraulic_fluid, cp_power | Attributed supply and managed waste mass and separately recorded gaps | `hsm-cardboard-baler-hydraulics`; `eu-ilcd-general-lca-2010` |
| `inventory_normalization` | all foreground inventory rows | Divide each attributed non-reference exchange total by Q once. Attribute consumption by operating or storage event to the originating intake cohort. Exclude other cohorts' stock withdrawals from the selected cohort's release totals and follow the selected cohort's closing stock into later windows. If individual lot tracing is impractical for merged lots, use a documented mass-conserving lot share and verify it against stocktakes. Hold the dataset for review while substantial stock, outlet fate or energy remain unresolved. | Positive Q, reconciled cohort material, wire and electricity totals, calc_corrugated_dust_fates, calc_baler_oil_fates | Exchange per 1 kg reference flow | `ea-sr2021-15`; `eu-ilcd-general-lca-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_gate` | intake, release and rejects | Trace each accepted portion to measured intake, grade and moisture evidence at release where specified, and recorded disposition. Document measurement units, uncertainty, contractual deductions, physical transfer and any coverage gap. | Scale records, acceptance decision, sampling reports, lot tags and dispatch or residual destination receipts |
| `dq_cohort` | material, packing and power | Cover representative origins, throughput, storage residence times and seasonal conditions for the declared service. Track all start and end stock, rework, rejects, downtime and shared energy associated with the intake cohort. Report observations and disclosures in the dataset. | Stocktake and operating ledgers, run schedules, energy records and attribution calculations |
| `dq_native_links` | all foreground inventory rows | Verify the actual service flow, physical waste and packing identities, supply and residual providers, quantity property and unit before an interoperable dataset is released. Add site-specific exchanges for observed facility inputs and releases supported by evidence. Record any remaining missing inventory explicitly. | Native flow and provider records, test and meter records and traceable source coverage |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_route` | dataset scope | Require the section 3 qualifiers and trace documentary and operational evidence for both site gates. Check that the source-separated corrugated stream, electric site route, service and local waste status satisfy this PCR's scope. Verify custody and title at both handoffs and the separation of carrier work, general waste handling and downstream transformation. | `unsd-cpc3-notes-2025`; `ea-sr2021-15` |
| `validate_mass_and_grade` | reference and material outputs | Require positive finite Q, verified tare, unique accepted lot IDs, release evidence at actual departure, and matched units and moisture bases. Trace all accepted mass, balance stocks and rejects, and review discrepancies outside documented uncertainty. Check that a gross bale total includes packing only once and that the reference service quantity corresponds to net accepted inlet mass. | `ea-sr2021-15`; `cepi-pfr-quality-2016` |
| `validate_power_and_attribution` | inventory and completeness | Check energy and material reconciliation, positive allocation drivers and shares, repeat processing, storage coverage and independence of measured losses. Verify distinct destinations for bales and rejects, actual electricity provider compatibility, and recorded gaps where a claim or estimate lacks evidence. Keep unresolved quantities outside complete dataset claims. | `ea-sr2021-15`; `cepi-pfr-quality-2016`; `eu-ilcd-general-lca-2010` |
| `validate_credits` | modelling of waste and service | Check that no physical transfer doubles as the service quantitative reference, that each physical flow is counted once at the handoff, and that no recycling yield, material substitution or disposal avoidance enters this preparation inventory. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit-process inventory for the declared preparation service, on net as-received eligible intake kg |
| downstream_use | Link the distinct physical release to a compatible recycling receiver with matching grade, legal status and mass basis. Connect collection through the documented incoming handoff. |
| allowed_use | Model the first-receiver service with declared site, qualifying intake stream, equipment, stock, and release practice |
| excluded_use | Upstream collection, off-site haul, mixed-waste recovery, paper recycling or secondary pulp production, downstream treatment, material product declarations and avoided-burden claims |
| required_metadata | Section 3 qualifiers, matched cohort and inventory windows, actual balance and packing records, release and residual destinations, energy supply, attribution and native references |
| required_quality_disclosure | Geographic and temporal coverage, stock and carryover treatment, grade and moisture measurement coverage, uncertainty, rejected load outcomes, completeness and site-specific exclusions |
| update_trigger | Change in incoming eligibility, ownership or legal status, representative grade, storage or release conditions, handling or baler technology, electricity arrangement, or material scope |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 488–489 and 514–515](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Preparation service and neighbouring boundaries for collection, non-hazardous waste preparation and recovery into secondary raw materials |
| ea-sr2021-15 | official_guidance | [Environment Agency, SR2021 No 15, storage and mechanical treatment of waste paper, cardboard and plastic for recovery, §§2.1–2.3](https://www.gov.uk/government/publications/sr2021-no-15-storage-and-mechanical-treatment-of-waste-paper-cardboard-and-plastic-for-recovery/sr2021-no-15-storage-and-mechanical-treatment-of-waste-paper-cardboard-and-plastic-for-recovery) | Example of fixed-site operations, permitted material descriptions and evidence for receiving acceptance in England |
| cepi-pfr-quality-2016 | handbook | [Confederation of European Paper Industries, Paper for Recycling Quality Control Guidelines, §6.4](https://www.cepi.org/wp-content/uploads/2022/02/PaperforRecyclingQuality-Control-GuidelinesWITHANNEX.pdf) | Grade, bale identification and condition, wire, moisture and unwanted material checks at mill intake. Used as evidence for checks against the facility's actual release specification. |
| eu-ilcd-general-lca-2010 | official_guidance | [European Commission Joint Research Centre, ILCD Handbook, General Guide for Life Cycle Assessment, Detailed Guidance, §§7.9.2–7.9.3](https://publications.jrc.ec.europa.eu/repository/bitstream/JRC48157/ilcd_handbook-general_guide_for_lca-detailed_guidance_12march2010_isbn_fin.pdf) | Subdivision and attribution by demonstrated physical relationships |
| ea-nonhazardous-emissions | official_guidance | [Environment Agency, Non-hazardous and inert waste appropriate measures, §§6.2–6.3](https://www.gov.uk/guidance/non-hazardous-and-inert-waste-appropriate-measures-for-permitted-facilities/6-emissions-control) | Identifies channelled and fugitive emission pathways and extraction and abatement. Establish actual site and method applicability independently. |
| epa-method-201a-pm | official_guidance | [U.S. EPA Method 201A, §§1–3, filterable PM10 and PM2.5 in a channelled outlet](https://www.epa.gov/emc/method-201a-pm10-and-pm25-constant-sampling-rate-procedure) | Supports the aerodynamic cut and filterable basis for compatible stack sampling. No transfer to indoor concentration, a fugitive release or condensable mass. |
| barkhordari-cardboard-sorting-pm | literature | [Barkhordari et al., Characteristics and health effects of particulate matter emitted from a waste sorting plant, 2022, paper/cardboard sampling by operation](https://uknowledge.uky.edu/chemistry_facpub/200/) | Primary paper and cardboard field observations support screening for suspended particulate. Neither their occupational nor outdoor receptor measurements establishes an outlet mass for an inventory. |
| hsm-cardboard-baler-hydraulics | handbook | [HSM VK 7215 cardboard baler manufacturer case study, PDF p. 3](https://eu.hsm.eu/media/pdf/93/3c/85/EN_HSM_Case-Study_VK-7215_2015-07.pdf#page=3) | Documents hydraulics in a cardboard baler and equipment-specific formulation variation. This adjacent plant provides no fluid rate or formulation assumption for a first receiver. |
| shell-mineral-hydraulic-oil | handbook | [Shell Tellus S2 MX 46 safety data sheet, §§1–2](https://www.epc.shell.com/DocumentRetrieve?documentId=130081697#page=1) | Identifies one mineral-oil-based hydraulic product class. Verify actual supplied product and equipment records rather than assuming this example is used. |
