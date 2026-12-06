---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-industrial-hazardous-waste-except-medical-and-other-biohazardous-waste
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fee-paid collection of used mineral lubricating oil from stationary manufacturing equipment

## 1. Scope and Applicability

Use this PCR for an itemized fee-paid collection service for one already classified hazardous stream of used mineral-based non-chlorinated lubricating oil from stationary manufacturing equipment. The industrial generator presents the documented stream at its manufacturing site. A dedicated diesel collection vehicle carries only eligible oil under this service from pickup to the first authorized receiving site with documented acceptance and independently measured net kilograms. A round may serve several eligible manufacturing sites under the same collection specification if the original pickup records and the accepted load reconcile. Use retrospective job evidence for the service and disclose the jurisdiction, local waste code and classification record. The Environment Agency listing for mineral-based non-chlorinated engine, gear and lubricating oils is broader than this PCR's restriction to stationary manufacturing lubrication. The waste code alone cannot demonstrate eligible origin or purchase of a collection service.

The covered service is a narrower case of the industrial, non-medical hazardous collection subclass in the UNSD CPC explanatory notes (`unsd-cpc3-94212`). The Environment Agency classifies this grade as hazardous, and a refinery's waste register identifies the same waste code at fixed industrial equipment (`ea-oily-waste`, `orlen-industrial-waste`). The Aughinish alumina manufacturer's annual report lists actual hazardous lubricating oil from that code, its collection contractor, its off-site recovery contractor and annual quantity. Its manual also requires competitive bids, shipment notes and weights for a wider collection and disposal service (`aughinish-aer`, `aughinish-waste`). The Slicker materials document commercial pickup as well as downstream oil sales and feedstock acquisition. A separate SEC filing reports used lubricating oil collection fees from customers that include industrial plants (`slicker-collection`, `slicker-accounts`, `safety-kleen-sec`). Confirm the service line, agreed gate and itemized fee independently for each modeled job, and distinguish that fee from oil acquisition, rebate and sale transactions.

Exclude hydraulic oil, chlorinated or PCB-bearing oil, mixed solvent streams, machining fluids, synthetic oil and any load of unknown or mixed grade. Exclude ship and bilge origins, residential and other nonindustrial pickups, automotive and mobile-equipment service, medical and biological hazardous collections and general nonhazardous collection. Upstream oil generation, maintenance, classification and presentation are outside the foreground. At first authorized acceptance, end the material handoff boundary. Separately procured linehaul, storage, recovery, re-refining, use or disposal fall outside the service, including when carried out by the same company. Carrier activity attributable to returning the assigned vehicle and resolving failed service attempts remains in the cohort. The contract governs title and any retained responsibilities independently of actual custody.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-industrial-hazardous-waste-except-medical-and-other-biohazardous-waste |
| classification_refs | CPC 3.0 94212, narrower scope |
| covered_products | Paid collection of one classified mineral-based non-chlorinated used lubricating oil stream from stationary manufacturing equipment through weighed and documented acceptance at the first authorized receiver |
| excluded_products | Used-oil purchase, other source equipment and oil grades, residential and medical collection, preparation, separate linehaul, storage, recovery and disposal |
| representative_product | Fee-paid single-stream industrial collection measured by accepted net kilograms at the first authorized receiver |
| production_route | Contracted industrial pickup, attributable carrier activity, and measured and documented first receiver acceptance |
| market_state | Delivered collection service with accepted portion and receipt documented |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contracted industrial used-lubricating-oil collection and first authorized handoff |
| How much | 1 kg net as-received eligible waste oil measured and accepted at the first authorized receiver |
| How well | Matched classified source, itemized service fee, recorded carrier custody, independent receiving weight and positive gate acceptance |
| How long or cycle | Declared dispatch period including all eligible assignments and attributable activity through receipt or terminal exception closure, including linked later attempts and vehicle return |
| reference_flow_link | `completed_collection` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-paid collection of used mineral lubricating oil from stationary manufacturing equipment |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Manufacturing origin and stationary equipment; jurisdiction and preclassified single waste stream; itemized customer fee and separate title terms; authorized carrier and first receiver; scale method and net as-received mass; acceptance and custody evidence; dispatch period and complete cohort; vehicle configuration, attributed duty and fuel coverage; exceptions, residuals and limits |

Declare the qualifiers in process or dataset metadata. The output measures how much collection service was delivered. The material transfer is a separate waste exchange. A trip, tonne-kilometre, booked volume, purchased oil amount or downstream recovered mass cannot replace accepted net kilograms.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_net_kg` | Reference service and accepted waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use witnessed calibrated-scale tickets for the same verified receiving portion, with a recorded net measurement or comparable gross and tare readings. Exclude vehicle, crew, containers and retained oil from measured delivery. Reconcile changed vehicle configuration or other non-oil weight changes that affect the pair. Use accepted as-received oil mass and disclose the scale resolution and original units. Convert metric tonnes to kg by multiplying by 1000. |
| `paired_mass_chain` | Pickup, acceptance and exceptions | Mass | kg | Match job, consignment, vehicle, load or portion and receipt identifiers. For a partial acceptance, use independently weighed accepted portions or a matched weigh sequence that resolves only the accepted portion. A receipt signature alone cannot establish net kilograms, and a scale value alone cannot establish acceptance. Keep the reported pickup and receiver mass separate. |
| `record_fuel_as_consumed` | Road diesel and exhaust reagent | Volume | L | Keep measured consumption of diesel and any actual exhaust reagent in separate ledgers with original units and grade. Reconcile fuel dispensed to stock change and assigned duty. Where volume conversion is required, use 0.001 m3/L. Use a grade- and temperature-appropriate density only when converting volume to mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One previously classified, documented mineral-based non-chlorinated used lubricating oil stream from stationary equipment at a manufacturing site, presented to a contracted carrier. |
| starting_condition_role | The physical waste enters at first actual pickup. The collection foreground also includes the carrier's attributable dispatch and approach before pickup. |
| product_classification_scope | A fee-paid industrial hazardous-waste collection service ending at the first weighed, authorized acceptance under the collection agreement. |
| recursive_input_rule | Trace each retry, return or held portion to its originating assignment and custody record. Preserve one entry for new waste and one terminal disposition per portion across linked attempts. |
| upstream_dataset_requirement | Link compatible actual fuel and auxiliary production datasets. Assess material carrier upkeep and vehicle capital where within study scope. Prior lubricant production and use belong to the generating activity. |
| disclosure | Identify origin eligibility, applicable classification and authorization evidence, duty and gate, separate service consideration and title, dispatch and return, rejected and retained portions, and the separation from downstream activity. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `collection_and_first_gate` | Include collector dispatch, pickup activity, loaded travel, gate waiting and carrier handoff work, plus the job's attributable return and corrective duties. Recognize delivery only after a weighed, documented acceptance at the first authorized receiver. Exclude the receiver's own facility operations and any independent transport after acceptance. A combined invoice needs separable collection scope and activity records. | `unsd-cpc3-94212`, `ea-consignment`, `slicker-collection`, `safety-kleen-sec` |
| `chain_of_custody` | Record generator presentation, transfer into carrier custody, measured handoff and receiver acceptance as separately evidenced events. Record parties, related identifiers, dates and time, measured portion and status. Read authorization and contractual custody and title terms from the job file. The physical waste and any separate property interest in it stay distinct from the service. | `ea-consignment`, `aughinish-aer`, `aughinish-waste`, `slicker-accounts` |
| `exception_closure` | Keep aborted pickups and failed or partial handoffs with the original assignment. Where eligible resubmission remains part of that assignment, count the accepted portion once on its later verified acceptance. Record a terminal return or reject transfer as a separate weighed disposition. Carry a held portion in the custody ledger until evidenced closure. Record observed residuals and losses separately and document their destination or compartment. | `ea-consignment`, `ea-rejected` |
| `collection_vehicle_and_provider_coverage` | Attribute actual documented empty and loaded travel, starts, idle, powered collection duty and return or corrective work to the covered carrier scope. Distinguish truck-engine power-take-off from an independently fueled engine if present. Accept separately purchased operation only with evidence of its attributable activity, resources and species coverage. Count only the scope not already covered by the same provider dataset. Exclude the receiver's operation after first acceptance and activities belonging to separate collection or downstream services. | `eea-road-transport`, `epa-mobile-ghg`, `epa-heavy-road-2026`, `epa-nonroad-ci-exhaust-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| industrial_oil_collection | Contracted used lubricating oil collection and first acceptance | required | Single eligible stream carried on a dedicated diesel collection duty through a first authorized receiver | foreground | completed_collection |

### Process: Contracted used lubricating oil collection and first acceptance (`industrial_oil_collection`)

#### Inputs

##### Product flows

###### Diesel supplied for collection duty (`collection_diesel`)

Account for upstream road diesel supply for the assigned vehicle's attributable burn and separately evidenced unburned losses, including empty running and failed attempts. Subtract unused returns and closing stock. Keep any verified independent engine and provider coverage separately identified.

- Selected flow: Road diesel supplied to the collection vehicle
- Flow property / unit: Volume / L
- Amount rule: Attributed upstream-only diesel supplied L divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `eea-road-transport`, `slicker-accounts`

###### Diesel exhaust reagent when used (`diesel_exhaust_fluid`)

Record independently attributed actual solution supply for the equipped vehicle. Keep unused returns and stock separate from solution actually consumed in aftertreatment and from documented nonconverted losses.

- Selected flow: Aqueous urea solution for diesel exhaust treatment
- Flow property / unit: Volume / L
- Amount rule: Attributed upstream-only aqueous urea solution supplied L divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `eea-road-transport`, `ipcc-mobile-urea-2006`

##### Waste flows

###### Eligible oil first entering carrier custody (`oil_received_at_pickup`)

Record new weight once from source evidence, separately from retained or re-presented portions. If pickup weight needs reconciliation from destination data, disclose dependence and retain independent custody evidence.

- Selected flow: Mineral-based non-chlorinated used lubricating oil first taken into carrier custody
- Flow property / unit: Mass / kg
- Amount rule: Newly taken net kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-oily-waste`, `ea-consignment`, `orlen-industrial-waste`, `aughinish-aer`

#### Outputs

##### Product flows

###### Completed collection service (`completed_collection`)

Delivery is measured on accepted net oil mass. The service exchange is distinct from the physical transfer.

- Selected flow: Fee-paid collection of used mineral lubricating oil from stationary manufacturing equipment
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-94212`, `ea-consignment`, `safety-kleen-sec`

##### Waste flows

###### Eligible oil accepted by the first authorized receiver (`oil_accepted_at_receiver`)

Link the physical waste exchange once for the actually accepted cohort. Keep the receiver's gate and its subsequent operations distinct.

- Selected flow: Mineral-based non-chlorinated used lubricating oil accepted at the first receiver
- Flow property / unit: Mass / kg
- Amount rule: Accepted net kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-consignment`, `aughinish-aer`, `aughinish-waste`

###### Terminally rejected oil of the declared grade (`oil_reject_terminal`)

Use for a measured terminal reject leaving custody that still matches the modeled grade. Closure after eventual eligible acceptance belongs to the accepted exchange. Use distinct evidenced exchanges for other identified residual material crossing the gate.

- Selected flow: Rejected mineral-based non-chlorinated used lubricating oil at terminal handoff
- Flow property / unit: Mass / kg
- Amount rule: Terminal reject net kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-rejected`

##### Elementary flows

###### Fossil carbon dioxide from vehicle operation (`tailpipe_fossil_co2`)

Record measured fuel-origin fossil CO2 or apply a compatible factor to attributed actual burn with documented fossil-carbon basis. Keep fuel-carbon fractions disjoint from each other and from reagent-derived CO2 and linked provider coverage.

- Selected flow: Fossil carbon dioxide emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed emitted kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `epa-mobile-ghg`

###### Nitrogen oxides from vehicle exhaust (`tailpipe_nox`)

Use an aggregate only with compatible species coverage, actual vehicle duty, and verified NO2-equivalent mass convention. Do not infer molecular NO or NO2 from an aggregate or add separately resolved species over the same coverage.

- Selected flow: Tailpipe nitrogen oxides to air as nitrogen dioxide equivalent
- Flow property / unit: Mass / kg
- Amount rule: Attributed emitted kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `eea-road-transport`

###### Fine particulate matter from vehicle exhaust (`tailpipe_pm25`)

Use the evidenced exhaust aerodynamic fraction and applicable measurement basis, including filterable or condensable coverage where relevant. Keep brake wear, tyre wear and other non-exhaust particles separate. Do not sum the same measured mass in overlapping fractions.

- Selected flow: Tailpipe particulate matter of aerodynamic diameter up to 2.5 micrometres emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed emitted kg divided by accepted cohort kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `eea-road-transport`

The listed exchanges are a core inventory. Assess material releases for each actual operating source and report other distinct species only with evidence. When applicable, record auxiliary water, energy, upkeep, releases and treatment of carrier-originated residues as separate exchanges. Retained oil still in custody is a stock. Observed loss requires disposition evidence. Unresolved native flow links require a dataset-specific identity check before use.

###### Biogenic carbon dioxide from oil collection vehicle exhaust (`tailpipe_biogenic_co2`)

Use for the evidenced biogenic exhaust fraction only. Require the actual fuel blend and documented biogenic carbon basis. Balance fossil and biogenic fractions to the same total CO2 using disjoint carbon amounts. Apply to the actual attributed vehicle-engine source and duty, including separately evidenced pickup power where compatible and outside included provider coverage. Keep material-custody emissions separate.

- Selected flow: Biogenic carbon dioxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust biogenic carbon dioxide kg divided by accepted cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `epa-mobile-ghg`; `uk-naei-road-emissions-2024`

###### Methane from oil collection vehicle exhaust (`tailpipe_ch4`)

Use source-specific CH4 measurement or an activity and factor matched to the actual engine, fuel and operating mode. Keep exhaust distinct from any noncombustion release. Apply to the actual attributed vehicle-engine source and duty, including separately evidenced pickup power where compatible and outside included provider coverage. Keep material-custody emissions separate.

- Selected flow: Methane from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust methane kg divided by accepted cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `epa-mobile-ghg`; `uk-naei-road-emissions-2024`

###### Nitrous oxide from oil collection vehicle exhaust (`tailpipe_n2o`)

Use a compatible road source measurement or a factor that explicitly covers this vehicle, fuel, aftertreatment and duties. An unrelated engine process or a coverage omission cannot provide an estimate. Apply to the actual attributed vehicle-engine source and duty, including separately evidenced pickup power where compatible and outside included provider coverage. Keep material-custody emissions separate.

- Selected flow: Nitrous oxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust nitrous oxide kg divided by accepted cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `epa-mobile-ghg`; `uk-naei-road-emissions-2024`

###### Carbon monoxide from oil collection vehicle exhaust (`tailpipe_co`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate. Apply to the actual attributed vehicle-engine source and duty, including separately evidenced pickup power where compatible and outside included provider coverage. Keep material-custody emissions separate.

- Selected flow: Carbon monoxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust carbon monoxide kg divided by accepted cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`

###### Sulfur dioxide from oil collection vehicle exhaust (`tailpipe_so2`)

Use a matched measurement of gaseous SO2 or an applicable method using actual fuel sulfur, actual fuel burned and the partition to emitted SO2. Distinguish particulate sulfate and other sulfur fates. A regulatory fuel sulfur limit or total measured sulfur alone does not establish SO2 mass. Apply to the actual attributed vehicle-engine source and duty, including separately evidenced pickup power where compatible and outside included provider coverage. Keep material-custody emissions separate.

- Selected flow: Sulfur dioxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust sulfur dioxide kg divided by accepted cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`; `epa-road-fuel-sulfur`

###### Ammonia from collection road vehicle exhaust (`tailpipe_nh3`)

Use for measured or matched verified emissions of ammonia from actual road engine operation and exhaust control, including slip from documented selective catalytic reduction if relevant. A purchase or use of urea solution alone does not determine ammonia released. Do not ascribe ammonia from the waste or downstream treatment to the road source.

- Selected flow: Ammonia from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust ammonia kg divided by accepted cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`

###### Carbon dioxide from actual diesel exhaust reagent use (`urea_reagent_co2`)

Use only for reagent-derived CO2 from an actual operated urea-based aftertreatment system. Record the mass of solution consumed in that system and the documented urea mass fraction, or use independently evidenced reagent-specific release. Keep fuel-carbon combustion and upstream solution manufacture disjoint. A combined measured tailpipe value cannot be added to its own estimated reagent share. Record verified reagent carbon origin for native binding and preserve an unresolved identity when it is unknown.

- Selected flow: Carbon dioxide to air from urea-based exhaust aftertreatment
- Flow property / unit: Mass / kg
- Amount rule: Attributed reagent-derived carbon dioxide kg divided by accepted cohort kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_vehicle_resources`
- Sources: `ipcc-mobile-urea-2006`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `one_service_no_recovery_credit` | Assign the matched dedicated duty to the collection service. Treat the handed-off oil as physical waste and exclude re-refining, oil sale, fuel substitution and disposal credits. Identify a separately paid acquisition or rebate in the contract. For bundled pricing, qualify the job only when a collection fee and attributable operations are separately documented. | `unsd-cpc3-94212`, `slicker-accounts`, `safety-kleen-sec` |
| `subdivide_and_pool` | Subdivide measured duty and fuel between eligible and unrelated work before normalizing. Assign empty and corrective work to the collection assignments it served. Pool same-service jobs at the smallest reconciled cohort level where job shares are unavailable. Where shared depot or fleet overhead falls within scope, subdivide with documented use, or document a causal activity driver and test its sensitivity. An unresolved split that changes the result materially precludes a separately labeled complete result. | `slicker-accounts`, `eea-road-transport`, `ea-consignment` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_scope_and_dispatch` | industrial_oil_collection | scope and carrier activity | procurement, classification, dispatch and custody register | order, fee line, oil transaction terms, job ID, origin class, equipment type, waste code, carrier and receiver authorizations, vehicle, consignment, load and portion IDs, event and status, timestamp, actual loaded and empty activity, retry links | Match service and classification records to every dispatched assignment. Cross-check vehicle duty with contemporaneous logs and use non-identifying site keys in shared records. | count, km, min | each order, attempt and custody event | original dispatch window through linked closures and attributable vehicle return | eligible manufacturing sites, carrier and authorized first receiver | Deduplicate assignments and visits separately. Keep cancelled and zero-acceptance attempts and link later closures to originating jobs. | contract or invoice line, authorization and classification record, dispatch and custody chain |
| `cp_receiver_mass` | industrial_oil_collection | accepted net mass and physical transfer | witnessed weigh record and receiver decision | job and consignment, vehicle, load and portion IDs, timestamp, weight units, gross and tare or verified net reading, scale ID, calibration, witness, qualifying grade and portion, receiver disposition and revision | Match independently measured receiver tickets to the acceptance decision and the pickup record. Confirm comparable weight pairs or isolate accepted portions. Reconcile duplicated or corrected entries. | kg | each handoff and corrected or partial decision | same cohort, including first eligible acceptance after reattempt | carrier handoff and authorized receiving gate | Sum only unique, positively accepted net as-received eligible kg once over a closed cohort. Track reject and retained portions separately. | signed or authenticated acceptance, witnessed ticket, calibration and weighing-pair evidence |
| `cp_exception_balance` | industrial_oil_collection | material closure and exceptions | carrier mass and exception ledger | source mass and uncertainty, initial and final retention, portion ID, terminal reject or return weight, corrections, measured additions, documented loss and destination, incident record | Match independent pickup and receiver evidence where available. Trace closed, transferred and outstanding portions to actual custody records and preserve evidence for a reconstructed pickup weight. | kg, count | each exception and cohort boundary | same dispatch cohort through exception closure | generator, carrier custody and terminal recipient | Count newly picked up material once and reconcile with accepted and separate terminal outputs and any evidenced stock change. | source weights or documented reconstruction, incident and signed rejected-load records, independent custody checks |
| `cp_vehicle_resources` | industrial_oil_collection | attributable consumption and emission factors | telemetry, fuel and reagent records, verified measurement or model record | vehicle category and engine, emission tier or model year, fuel grade and blend and actual sulfur, issued and unused returned L, opening/closing stocks and independently evidenced loss fate, verified burn by activity, coarse loaded and empty km and start or idle events, attributable powered pickup, reagent concentration and density and actual consumed quantity with stock and losses, active controls, covered modes and pollutant factor/measurement basis, exact provider scope and uncovered activity | Reconcile supply and actual consumption separately for each resource and engine. Match the dispatch cohort. Verify real vehicle and pump duty classifications, relevant controls, tested periods, compatible measurement or factors and included provider coverage before attribution. | L, km, min, kg | each duty and issue, stock boundary and model stratum | same dispatch cohort and all linked duties | carrier vehicle and depot | per 1 kg reference flow | meter checks, vehicle logs, stock reconciliation, factor documentation and coverage |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_accepted_mass` | completed_collection, oil_accepted_at_receiver | Let A be the sum of corrected, unique net kg of eligible accepted portions of the same closed dispatch cohort, including later eligible closure on the original service. Require finite A greater than zero. Withhold normalized totals while material assignments, linked burdens or their disposition remain unresolved. | accepted portion evidence, paired net mass records, dispatch and exception ledger | accepted cohort kg | `ea-consignment`, `ea-rejected` |
| `custody_mass_balance` | physical waste exchanges and retained material | Reconcile attributable opening stock plus new pickup and evidenced additions with accepted mass, terminal returns and rejects, documented losses and closing stock. Count no internal repeat as a fresh pickup or terminal transfer. Explain differences against scale and reconciliation uncertainty and label dependent reconstruction. | pickup records, receiving evidence, exception and stock ledger, incident records | net mass balance, uncertainty and unresolved difference | `ea-consignment`, `ea-rejected`, `aughinish-waste` |
| `normalize_matched_inventory` | all included exchanges | Sum each attributable quantity over the assignments and closed exception work that determine A, including zero-acceptance activity in the same cohort, then divide by A. Use A divided by A for accepted physical waste and one separate reference service product. Use the ratio of totals and disclose job-group coverage. | attributable consumption and duty, physical exchanges, direct emission records, accepted cohort kg | exchange amount per reference flow | `ea-consignment`, `eea-road-transport` |
| `collection_diesel_supply_and_burn` | Road diesel and documented separate fuels | For each verified grade and source pool reconcile opening usable stock plus receipts and transfers in with closing stock, unused returns and transfers out, actual burn and evidenced noncombustion losses. A recorded issue is valid as fuel burn only after unused internal returns, drainage, bypass and recirculation and other noncombustion uses have been accounted for. Net attributable upstream supply for direct modeling equals actual burn plus separately documented attributable unburned loss once. Keep verified containment, managed waste or environmental fate of losses independent; an unexplained stock gap does not establish fuel burn or release. Handle actual fuel grade differences as separate supplier exchanges and source groups before combining compatible units. For vehicle-engine pickup power use the original engine inventory and disjoint duty intervals. Do not add the same fuel or source window for an assumed independent pump. Use an inclusive purchased operation only for its verified matching component. Keep all other service amounts and closure-related returns identified on the original cohort. | Actual grade, measured fuel and duty records, net stock, unused returns, loss and fate, scope and ownership attribution | Unnormalized attributable upstream supply L, net fuel burned or other relevant mode activity, and distinct fuel-loss fates | `eea-road-transport`, `epa-mobile-ghg`, `epa-heavy-road-2026`, `epa-nonroad-ci-exhaust-2021` |
| `urea_solution_carbon_dioxide` | Direct CO2 from urea aftertreatment use | Use measured reagent-specific release or estimate from attributable solution actually consumed in the verified aftertreatment equipment. With compatible measured solution mass, multiply the consumed solution kg by its verified urea mass fraction and by 44/60 kg CO2 per kg urea on the IPCC stoichiometric basis. Convert recorded litres only using actual compatible solution density. Reconcile records to stock, consumed quantity, unused or returned solution, overflow and documented unburned or unreacted losses. Exclude any documented unused or unreacted portions. Do not infer urea concentration or usage from diesel litres, fleet class or purchase invoices alone. If a measured or modeled tailpipe CO2 mass already includes the reagent contribution, do not add the separate estimate to it. Use a verified disjoint partition for fuel and reagent origin and keep unsupported separation as a gap. Keep the upstream solution supply separate. | Verified actual solution mass or litres and density, actual delivered grade and urea fraction, evidenced operating aftertreatment consumption or compatible specific measurement, source and provider coverage | Unnormalized attributable reagent-derived CO2 kg, separate from fuel carbon and compatible covered scope | `ipcc-mobile-urea-2006`, `eea-road-transport` |
| `distinct_species_totals` | direct emissions | Use measured source mass or sum compatible activity multiplied by corresponding species factors across disjoint loaded, empty, start, idling, pickup power and return duty. Match actual vehicle or independent engine class, fuel and controls, local geography and source window. Use actual burn for fuel-based rates and actual applicable mode-specific distance, start count, work or time for other rates. Verify powered pickup coverage separately. A generic ordinary idle rate applies only when compatible with the observed powered pickup source. For gaseous SO2 use matched measured mass or apply the verified actual sulfur fraction and compatible sulfur-to-SO2 partition to actual burned fuel mass. Distinguish particulate sulfate and document the sulfur conversion basis. Keep only one aggregate or disjoint constituent representation for the corresponding NOx source coverage. Separate fuel-origin fossil and biogenic CO2 on one carbon basis and distinguish evidenced reagent CO2 from fuel carbon. A provider total can replace only covered compatible activities and substances, and an estimate cannot overlap measured or provider mass. Keep outstanding actual material-custody release, stock, receiver fate and unquantified species distinct. | emitted mass or compatible factor and activity, source fuel and engine specification, dataset boundary | species kg before normalization and disclosure of missing mode coverage | `eea-road-transport`, `epa-mobile-ghg` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_qualifying_job` | Service boundary and classification | Demonstrate eligible origin and waste code plus grade, fee distinct from any oil transaction, scope of carrier contract and named authorized first receiver. A generic waste code or supplier brochure cannot substantiate a job result. | matched order or invoice, generator and classification records, regulatory authorization and custody chain |
| `dq_mass_and_custody` | Accepted, retained and rejected portions | Report acceptance and weight independently, scale resolution and uncertainty, any reconstructed inputs, material balances and closure of exceptions. Track the count and measured extent of unmatched or rejected records separately. | weigh tickets, signed decisions, exception and correction trace, inventory reconciliation |
| `dq_duty_and_pollutants` | Operating inputs and impacts | Disclose duty, fuel, auxiliary, maintenance, asset and emission coverage. Distinguish measured, allocated, estimated and missing quantities. Assess material unresolved burdens and how partial coverage affects intended use, without converting missing quantities to zero. | cohort and resource coverage reconciliation, native compatibility evidence, allocation sensitivity and factor applicability |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_service_purchase_and_gate` | Confirm the independent collection fee, eligible existing classification at stationary manufacturing origin, first authorized receiver and distinct source and receiver custody events. Reject bundled results where acquisition, storage, other grades, transport after acceptance or treatment cannot be isolated. | `unsd-cpc3-94212`, `ea-oily-waste`, `ea-consignment`, `safety-kleen-sec` |
| `validate_closed_accepted_mass` | Require finite positive accepted net kg for unique eligible portions in a closed reconciled cohort. Check units, portion and configuration match, scale evidence, recorded acceptance, corrections, and complete handling of returns, rejects and repeat trips in the accounting. Exclude rejected, held, gross-only and estimation-only receiving weights from the reference quantity. Investigate unreconciled material differences before use. | `ea-consignment`, `ea-rejected` |
| `validate_coverage_and_linkage` | Compare all dispatched assignments and attributable fuel against the accepted-mass cohort. Report checks performed, gaps, unit uncertainty, unsupported impacts and any allocation sensitivity. Preserve service and waste links as distinct, verify actual native flow compatibility before export, and withhold a complete claim when missing data prevents it. | `ea-consignment`, `eea-road-transport`, `epa-mobile-ghg` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Foreground or secondary input for a comparable purchased industrial collection service ending at first authorized acceptance |
| allowed_use | Normalize evidenced, equivalent collection activity for the documented origin, waste grade, purchased service and gate |
| excluded_use | Transport-only, procurement price benchmark, mixed-grade waste, permit or safety assessment, recovered product, treatment or disposal |
| required_metadata | Reference qualifiers, service and title terms, jurisdiction and authorizations, scope and duty, matched accepted net mass and release evidence, disposition and closure, native identity and inventory basis |
| required_quality_disclosure | Data coverage and missing modes, mass and factor uncertainty, unsupported egress and residue assumptions, allocation sensitivity and limitations. No representative numeric range for fee, fuel, emissions or recovery is supported by the public sources and no value is prescribed. |
| update_trigger | Material change in eligible origin or classification, contract or custody boundary, first receiver, vehicle or duty, scale and reconciliation method or factor coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-94212 | official_guidance | [UNSD, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, p. 513, retrieved 2026-11-30](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=513) | Scope of industrial hazardous collection and exclusions for medical, biological and nonindustrial locations |
| ea-oily-waste | official_guidance | [Environment Agency, Vehicle and oily wastes: how to classify, oil and fuel table, retrieved 2026-11-30](https://www.gov.uk/guidance/vehicle-and-oily-wastes-how-to-classify) | Hazardous status and distinct mineral-based non-chlorinated engine, gear and lubricating oil entry in England |
| ea-consignment | official_guidance | [Environment Agency, Hazardous waste consignment note guidance, Part E, retrieved 2026-11-30](https://www.gov.uk/guidance/hazardous-waste-consignment-note-supplementary-guidance) | Per-code received kilograms, independent receiver entry and separate acceptance or rejection |
| ea-rejected | official_guidance | [Environment Agency, Hazardous waste rejected loads guidance, retrieved 2026-11-30](https://www.gov.uk/guidance/hazardous-waste-rejected-loads-supplementary-guidance) | Rejection evidence and linked documentation for later disposition |
| slicker-collection | extension_guidance | [Slicker Recycling, Waste oil collection and recycling services, retrieved 2026-11-30](https://www.slickerrecycling.com/services/waste-oil-collection/) | Commercial pickup offering and distinct downstream re-refining |
| slicker-accounts | literature | [Slicker Recycling Limited, 2023 statutory accounts and strategic report, pp. 1–3, retrieved 2026-11-30](https://find-and-update.company-information.service.gov.uk/company/08652156/filing-history/MzQzNzU1MTQ2OWFkaXF6a2N4/document) | Evidence of active specialist collection operations, waste oil sales and separately priced feedstock acquisition |
| safety-kleen-sec | literature | [Safety-Kleen HoldCo, SEC Form S-1/A, 2008, Management’s Discussion and Analysis, retrieved 2026-11-30](https://www.sec.gov/Archives/edgar/data/1373516/000104746908007483/a2186272zs-1a.htm) | Historic fee-based used lubricating oil collection including industrial plants, distinguished from sales of oil products |
| orlen-industrial-waste | handbook | [ORLEN Lietuva, Rules on Waste Management, 10 November 2023, Annex 2, PDF p. 24, retrieved 2026-11-30](https://www.orlenlietuva.lt/EN/ForBusiness/DocumentsForContractors/Documents/Atlieku%20tvarkymo%20taisykles_EN.pdf#page=24) | Primary industrial origin evidence for the classified lubricating oil stream at fixed refinery equipment |
| aughinish-aer | literature | [Aughinish Alumina, 2018 Annual Environmental Report, March 2019, Table 22, p. 34, retrieved 2026-11-30](https://leap.epa.ie/docs/e47f129a-ea97-4448-bdc0-ea3a6072543b.pdf#page=34) | Actual hazardous lubricating oil inventory with a separately named collection contractor, recovery contractor and annual quantity, without job-level acceptance records or itemized fees |
| aughinish-waste | handbook | [Aughinish Alumina, Waste Management Manual, rev. 09, section 6.33, 2019, as submitted to the Irish EPA, retrieved 2026-11-30](https://leap.epa.ie/docs/af28f2f5-6218-4233-8fd4-8e52a12fbd19.pdf#page=56) | Industrial buyer example requiring competitive contracted off-site waste oil service, shipment note and contractor weight, for a broader input and disposal scope |
| eea-road-transport | method_factor | [EEA, EMEP/EEA Air Pollutant Emission Inventory Guidebook 2023, road transport chapter and appendices, retrieved 2026-11-30](https://www.eea.europa.eu/en/analysis/publications/emep-eea-guidebook-2023) | Vehicle-specific road exhaust factor scope, species and activity basis |
| epa-mobile-ghg | method_factor | [US EPA, Emission Factors for Greenhouse Gas Inventories, 2025, Tables 2 and 4, retrieved 2026-11-30](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | Examples of fuel-based and vehicle-activity-based greenhouse gas factors, subject to geography, grade and duty fit |
| uk-naei-road-emissions-2024 | official_guidance | [UK National Atmospheric Emissions Inventory, Road Transport Emission Factors for the 2024 NAEI, process methods](https://naei.energysecurity.gov.uk/sites/default/files/2026-04/2024_Road_Transport_Emission_Factor_Note.html) | Explains vehicle-specific activity matching, distinctions between hot and cold-start exhaust and abrasion, and conditional diesel catalyst and sulfur effects. National fleet-weighted factors do not establish the actual service route rates. |
| epa-heavy-road-2026 | method_factor | [US EPA, MOVES6 Heavy-Duty Onroad Exhaust Emission Rates, Table 1-1, §§2–5](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf) | Describes applicable engine, control and mode distinctions for heavy-duty vehicle evidence. A US dataset or averaged factor is not assumed to transfer to an England route. |
| epa-road-fuel-sulfur | method_factor | [US EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §9.7](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf) | Documents gaseous sulfur dioxide measurement-factor activity basis and a separate sulfur partition. Verify grade and actual road duty before use. |
| epa-road-nox-basis | official_guidance | [US EPA, What pollutants are included in oxides of nitrogen in MOVES?](https://www.epa.gov/moves/what-pollutants-are-included-oxides-nitrogen-moves) | Clarifies aggregate NOx coverage and relationship to individually reported nitrogen compounds. Verify the actual conversion and coverage of the chosen model. |
| ipcc-mobile-urea-2006 | method_factor | [IPCC 2006 Guidelines, Volume 2, Chapter 3, §§3.2.1.1 and 3.3.1.1, Eqs. 3.2.2 and 3.3.4](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Separates noncombustive CO2 from consumed urea additive by documented mass purity. No default additive consumption or blend is transferred. |
| epa-nonroad-ci-exhaust-2021 | method_factor | [US EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, §§2, 4–6](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Supports checking the actual independent nonroad engine, duty, controls and fuel sulfur; its factors do not automatically apply to truck power-take-off operation. |
