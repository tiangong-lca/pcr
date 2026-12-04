---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.man-made-fibre-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Melt-spinning service for customer-owned high-tenacity polypropylene multifilament yarn

## 1. Scope and Applicability

This rule covers paid factory conversion of customer-owned, already manufactured fibre-grade polypropylene (PP) pellets into one declared industrial grade of high-tenacity, fully drawn, flat continuous multifilament yarn. The customer owns the principal feed and retains title to its yarn throughout the work. The covered route makes filaments directly from polymer melt, gathers one continuous yarn bundle and delivers it untwisted, untextured, uncabled and wound on industrial spools. The service ends at the first documented acceptance and release of conforming material at the processor's factory gate under the order's agreed release authority. Later warehousing, dispatch and transport are outside this gate. If the contract first accepts the yarn off site, the order falls outside this rule.

Division 88 requires manufacturing on others' physical inputs, their ownership of output, and value based on the service fee. Man-made fibre manufacture includes direct manufacture of high-tenacity synthetic filament yarn. The specified non-retail synthetic filament yarn is the physical result. The paid conversion is the service. Exclude own-account yarn manufacture or merchant yarn, substituted mill-owned principal feed, polymer synthesis, separately supplied resin compounding, manufacture of sewing thread or multiple/cabled yarn, staple fibre manufacture, spinning of already manufactured staple fibre, separately contracted conversion of existing yarn, woven or knitted textiles, and all other finished textile articles. Adding a documented auxiliary during spinning belongs to the covered operation, provided the job produces no separately supplied resin compound. See unsd-cpc-2025, unsd-cpc-35520 and unsd-isic4-2030.

Gotawat offers contract melt processing of customers' PP to high-tenacity multifilament and also sells yarn from its own materials. MiniFIBERS independently describes making continuous melt-spun yarn with customer-supplied materials and testing yarn attributes. Lohia describes industrial spin-draw-wind equipment capable of high-tenacity PP yarn. Establish eligibility for the selected grade and each actual lot from the linked contract, fee, material-title, production and release evidence. Public offers substantiate the route and commercial service model. Site inventory and matched title, billing and acceptance evidence require records from the actual job. See gotawat-pp-jobwork, minifibers-melt-spun and lohia-pp-sdw.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.man-made-fibre-manufacturing-services |
| classification_refs | Narrower man-made fibre manufacturing service within the stated classification reference. See the manifest and the authoritative classification mapping. |
| covered_products | Paid melt conversion of customer-owned premanufactured PP pellets into one specified grade of high-tenacity flat, fully drawn, single-bundle continuous PP multifilament on non-retail spools. |
| excluded_products | Upstream polymer synthesis or separate resin compounding, monofilament, slit tape, staple fibre, staple spinning, further twisting, doubling, cabling, bulk texturing, sewing thread, retail or merchant yarn, fabric, finished textile articles and downstream transport. |
| representative_product | One kilogram of first-accepted net yarn on an eligible customer job as the basis for quantifying the melt-spinning service. |
| production_route | Factory custody receipt and lot identification → melt filtration and spinneret formation → quenching, drawing and winding → agreed grade tests, weighing and first authorised factory release. Include verified finish application and in-scope rework. |
| market_state | First accepted industrial spool of customer-owned yarn released at the processor's gate. Link the job's charged conversion service to the yarn's custody record. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete paid melt-spinning and drawing of customer-owned polypropylene to conforming continuous multifilament yarn, including first authorised factory release. |
| How much | Service for 1 kg of accepted net supplied-state yarn, excluding cores and all other packaging. |
| How well | One specified flat single-bundle high-tenacity grade, identified by resin grade, yarn linear density, filament count, tenacity, elongation and finish/conditioning state with the order's test methods and criteria. Record actual results and accepted spool identifiers. |
| How long or cycle | One matched factory lot cohort through its first scoped acceptance. Preserve custody, rework, carryover and subsequently rejected or returned spool records. |
| reference_flow_link | melt_spinning_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Melt-spinning service for customer-owned high-tenacity polypropylene multifilament yarn |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | manufacturing site and reporting period; eligible order and actual service charge evidence; linked resin lots and run and spool identifiers; continuity of title; PP grade with yarn linear density and filament count and tenacity and elongation and finish or conditioning; approved testing and release authority; release event and gate; scale and gross mass with core and packaging tares; accepted net mass and matched cohort; WIP and rejects and rework with residual fates; electricity boundary and shared-service attribution; separate owner-side upstream linkage and data coverage |

The kilogram of yarn quantifies the service. The conforming spool remains a physical transfer of customer material. Use the native mass property and kg unit group for the basis and verify a compatible service flow before coding the quantitative reference exchange.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_mass | Reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh the accepted spool with a calibrated scale and subtract measured core and any other packaging present at weighing. Record supplied-state finish, applicable conditioning or moisture and timing. Preserve the acceptance result, unique release event and actual tare. |
| grade_test_basis | Yarn quality and denominator | Linear density and mass | dtex; kg | Retain original linear-density test units and measured values. Use the ordered linear density and filament count as identity and quality evidence. Compute the denominator from net spool weighing. |
| electricity_basis | Metered electrical energy | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh; MJ | Preserve raw meter kWh, interval and source. Convert using 1 kWh = 3.6 MJ only for a verified native exchange that requires MJ, after resolving the meter perimeter and any shared assignment. |
| component_balance_basis | Polymer and finish accounts | Mass | kg | Reconcile PP and any added formulation on declared as-weighed and component bases. Keep measured retained finish and water with supplied-state yarn. Report component masses from measured or documented composition when required and keep the whole formulation purchase counted once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer's identified non-waste fibre-grade PP pellets already polymerised and ready for spinning, received into factory custody under a qualifying paid order. |
| starting_condition_role | Treat principal PP and released yarn as custody-linked materials, measured through the lot genealogy. Carry the principal resin's production burden once in the coupled owner model. |
| product_classification_scope | Man-made fibre manufacturing service for one specified, flat, untwisted industrial high-tenacity PP continuous multifilament grade made directly from PP melt. |
| recursive_input_rule | Record internally transferred melt, as-spun filaments and matched rework in lot and stock ledgers. Preserve customer-specific WIP and its burden genealogy. A purchased semi-finished yarn or mill-owned substitute calls for a different model. |
| upstream_dataset_requirement | Couple to the owner's identified PP supply once. In the service inventory link processor-procured auxiliary, packaging and utility supplies and the evidenced treatment routes. For a customer-supplied auxiliary also identify the owner-side linkage. |
| disclosure | Declare factory gate and acceptance authority, job and ownership correspondence, grade, period and stock reconciliation, utility perimeters, all external destinations, provider coverage and the link to the corresponding owner model. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope_custody | Eligible order and ownership | Match the service agreement, charged conversion line and receiving lot to the plant run, actual grade and first authorised release. Verify the customer's title to the principal feed and resulting yarn continuously. Split independently priced or independently metered excluded operations using actual records. Hold bundled activity for applicability review when no defensible division exists. | unsd-cpc-2025, gotawat-pp-jobwork, minifibers-melt-spun |
| plant_gate | Covered activity | Include attributable receipt and storage to the extent used for the job, feed issue, extrusion, melt filtration, spinning, quenching, drawing, winding, any applied finish, integrated inspection and packing, startup and shutdown, in-scope rework, utilities and residual handling. End the service at first authorised acceptance and release at the factory. Link off-site treatment caused by the service on its actual route once. | gotawat-pp-jobwork, minifibers-melt-spun, lohia-pp-sdw |
| electricity_perimeter | Machine and utility support | Reconcile metered line and support consumption against a meter-perimeter diagram. If a line meter already includes quench fans, pumps or compressors, count the included load there. Assign separately metered shared chilled water plant, quench air handling or compressed-air plant electricity only for the uncovered contribution. Treat in-house utility circulation as an internal transfer and meter purchased supplies and external make-up separately. | lohia-pp-sdw, ibu-pp-bcf |
| destination_evidence | Disposition and emissions | Record a separate fate for unissued pellets, accepted customer yarn, rework stock, rejected yarn, purge, any process water transfers and each characterised direct emission. Contained material and direct release have distinct destinations. Require evidence for every waste, recycling or non-waste transfer and each directly emitted species or particle and its receiving compartment. | ibu-pp-bcf |
| related_data_limit | Published comparison data | Use the IBU PP bulked continuous filament declaration to identify inventory topics such as energy, auxiliaries, waste, wastewater and packaging. Establish actual boundary, attribution, emission characterisation and all quantities independently for the owner-supplied flat yarn service. | ibu-pp-bcf |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| spin_draw_release | Toll melt-spinning, drawing and factory release | required | Eligible paid order, verified customer title, one specified grade and first factory acceptance | One connected foreground with disaggregated custody, material, utility, acceptance and disposition records | per 1 kg reference flow |

### Process: Toll melt-spinning, drawing and factory release (`spin_draw_release`)

Use the cards for these named exchanges when verified. For the actual site add one atomic exchange for each additional utility, packaging component, auxiliary, waste or identified elementary emission. Record site evidence when an exchange is absent. The amount rules specify how to derive quantities. Apply the matched cohort and normalization in section 8 from actual site records. The owner's accepted yarn remains in the custody and physical mass ledgers. In a coupled owner model reconcile physical transfer once with the job service, preserving the upstream PP burden without purchasing the accepted yarn from the toll processor.

#### Inputs

##### Product flows

###### Customer-owned fibre-grade PP pellets (`customer_pp_pellets`)

Capture received, issued and returned amounts by customer lot. Measure attributable virgin or otherwise specified premanufactured PP feed and actual quality state. In the standalone service account this is the physical custody input. Keep additives already blended into purchased or customer-supplied pellets in that feed's composition record and use a supply dataset compatible with the actual compounded grade.

- Selected flow: Fibre-grade polypropylene pellets
- Flow property / unit: Mass / kg
- Amount rule: Cohort-attributed net issued polypropylene pellets, with return and WIP stock tracked
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: gotawat-pp-jobwork, minifibers-melt-spun, jrc-ilcd-inventory-scaling-2010

###### PP-carrier pigment masterbatch (`pp_pigment_masterbatch`)

Use only for a declared colour grade with documented use of the whole identified PP-carrier pigment masterbatch. Keep constituents as composition records of that input. If one issued formulation provides both colour and UV stabilization, record its whole mass once as a multifunction masterbatch using its verified identity.

- Selected flow: Polypropylene-carrier pigment masterbatch
- Flow property / unit: Mass / kg
- Amount rule: Actual issued less unused returned mass of the specified masterbatch
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: gotawat-pp-jobwork, jrc-ilcd-inventory-scaling-2010

###### PP-carrier ultraviolet stabilizer masterbatch (`pp_uv_masterbatch`)

Use this input when the job records verify a separately issued ultraviolet stabilizer masterbatch with a polypropylene carrier compatible with the declared fibre grade. Confirm the actual supplier, formulation and lot. Report the whole as-supplied formulation once, with the carrier and active ingredients retained in the composition record. Assign an additive already present at receipt to the actual compounded PP input and record multifunction masterbatch once under its verified whole-formulation identity.

- Selected flow: Polypropylene-carrier ultraviolet stabilizer masterbatch
- Flow property / unit: Mass / kg
- Amount rule: Divide documented attributable net issued whole masterbatch mass in kg by the same cohort's positive net kg of first accepted yarn.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_uv_masterbatch`
- Sources: gotawat-pp-jobwork, c1-pp-uv-masterbatch

###### Whole supplied spin finish (`applied_spin_finish`)

Where used, identify one actual compatible formulation by name, batch and documented composition. Record retained finish or losses by their evidenced fates and separately meter any externally sourced dilution water.

- Selected flow: Polypropylene-filament spin-finish formulation
- Flow property / unit: Mass / kg
- Amount rule: Net cohort-issued formulation mass on its supplied basis
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: minifibers-melt-spun, jrc-ilcd-inventory-scaling-2010

###### Paperboard winding core (`paperboard_core`)

Use where a paperboard core is supplied for the eligible winding. Record its material and verified net issue separately from packaging or cores of another material. Reconcile any reusable core pool with recorded use and replacements.

- Selected flow: Paperboard yarn winding core
- Flow property / unit: Mass / kg
- Amount rule: Attributable net mass supplied from core consumption or controlled reuse records
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-ilcd-inventory-scaling-2010

###### Supplied grid electricity (`grid_electricity`)

Where applicable, identify actual grid supply and sum mutually exclusive measured or attributed line and support loads by provider. Enter electricity of another origin as a separate supported exchange.

The property and unit below describe the metered quantity. Before coding the exchange, verify that the native flow matches the site's supply geography and voltage and check its actual property and unit. If the native flow exposes only Net calorific value, retain that native property and require a verified mapping from the metered Energy quantity before using the flow.

- Selected flow: Grid electricity at the factory supply connection
- Flow property / unit: Energy / kWh
- Amount rule: Net attributable grid electricity from disjoint meter periods and shared-support assignments
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ibu-pp-bcf, jrc-ilcd-inventory-scaling-2010

###### Mains cooling make-up water (`mains_cooling_water`)

Apply where mains water is used for the cooling loop. Meter actual external make-up and keep circulating flows and any separately supplied dilution water in their own accounts.

- Selected flow: Mains water for cooling make-up
- Flow property / unit: Volume / m3
- Amount rule: Metered net mains volume assigned to the cohort's cooling make-up
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-ilcd-inventory-scaling-2010

#### Outputs

##### Product flows

###### Accepted melt-spinning service (`melt_spinning_service`)

Quantify from conforming yarn on uniquely first-released industrial spools with linked customer title and charge evidence. Keep physical yarn mass as custody evidence.

- Selected flow: Melt-spinning service for customer-owned high-tenacity polypropylene multifilament yarn
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: unsd-cpc-2025, gotawat-pp-jobwork, jrc-ilcd-inventory-scaling-2010

##### Waste flows

###### Discarded PP melt purge (`discarded_pp_purge`)

Weigh segregated PP purge actually declared waste. Record material state, batch, verified destination, receiving operator and actual treatment. Start-up or changeover purge follows this card only when actually discarded. Clean material retained as rework remains in the stock ledger.

- Selected flow: Waste polypropylene melt purge
- Flow property / unit: Mass / kg
- Amount rule: Net discarded melt purge attributable to the cohort
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ibu-pp-bcf, jrc-ilcd-inventory-scaling-2010

###### Discarded PP multifilament yarn (`discarded_pp_yarn`)

Weigh failed or cut yarn actually declared waste, excluding spool and packaging. Keep authorised non-waste return and traceable internal rework or retained inventory under their actual statuses.

- Selected flow: Waste polypropylene multifilament yarn
- Flow property / unit: Mass / kg
- Amount rule: Net discarded yarn attributable to the cohort
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ibu-pp-bcf, jrc-ilcd-inventory-scaling-2010

###### Cooling-loop blowdown sent to treatment (`cooling_blowdown`)

Apply only where identified blowdown goes to a technical wastewater treatment receiver. Reconcile metered volume and discharge record. Direct emissions require separate receiving-compartment and substance evidence.

- Selected flow: Cooling-loop blowdown wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Discharged blowdown volume sent to the evidenced treatment route
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ibu-pp-bcf, jrc-ilcd-inventory-scaling-2010

##### Elementary flows

###### Polypropylene particulate released to air (`pp_particulate_air`)

Use only if direct airborne PP particulate is independently characterised at a documented emission point and quantified by a site-specific method. Weigh captured solids separately. For other identified emitted substances add their own elementary exchange.

- Selected flow: Polypropylene particulate to air
- Flow property / unit: Mass / kg
- Amount rule: Verified net mass of directly released polypropylene particulate in matched conditions
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-ilcd-inventory-scaling-2010

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| prefer_subdivision | Jobs and shared services | Assign directly metered loads, material, retained WIP and residuals to the causal job and stage. Use matched metered demand or justified load-weighted operating time for shared utilities. Include eligible startups, tests, stoppages and support time in the recorded perimeter. Reconcile assignment to measured totals across all jobs, with exclusions itemised. Escalate unsupported shared burdens for review. |  |
| failures_and_rework | Cohort attribution | Retain the burdens of eligible failed attempts and rework that produce the accepted cohort, including zero-output intervals. Carry unfinished work and corresponding burdens forward by lot. Track stand-alone failed jobs with documented charge and disposition in a separate job account if no causal accepted cohort exists. Disclose their quantities and treatment in the reporting reconciliation, with neither an invented reference output nor omitted residuals. |  |
| custody_no_allocation | Customer materials and fee | Trace all customer-owned transfers on the custody record. Attribute principal resin's prior supply burden once to the owner chain. Use the fee to demonstrate the service transaction. Use operational causation for attribution among jobs. An accepted yarn handoff creates no additional co-product competing with the service reference. | unsd-cpc-2025 |
| recovered_stream_review | Residuals and actual co-products | Use actual material state and receiving evidence to distinguish retained rework, non-waste owner return, waste transfer and genuine marketable co-product. Link actual waste treatment once. If eligible activity produces a separate co-product, subdivide shared stages where measured. Document remaining causality and any allocation under a reviewed, explicitly declared method before use. Any separately modelled recycling scenario requires a stated system boundary and consistent treatment by both parties. | ibu-pp-bcf |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_title | spin_draw_release | Eligibility and material title | Contract, billing and custody ledger | Order, charge line, title, customer PP receipt and issue lots, conversion job and runs, spool IDs, acceptance authority and event | Join executed agreements and actual billing records to batch, custody and release identifiers. Verify continued title through release and separate sale or bundled service lines. | Document and lot identifiers | Each order and custody transition | Receipt through first acceptance, with carryover trace | Processor factory and corresponding owner records | Establish one eligible genealogy for each accepted spool and reconcile the charge to qualifying jobs | Signed order and fee record, material ledger, owner and release authorisation |
| cp_first_release | spin_draw_release | Acceptance and net yarn mass | Quality release, weighing and quarantine ledger | Order, grade, lot and spool IDs, timestamp, first/previous acceptance, status and authority, test methods and results, gross mass, separately measured core and pack tares, finish and conditioning, scale ID | Use a calibrated scale, measured tare and timestamped first quality release. Link rejected, reworked and later returned spools to original IDs. Keep sign-offs for the actual gate and grade. | kg and release identifiers | Every spool disposition and first acceptance | All runs and first releases for the matched cohort; opening and closing statuses | In-scope factory lines, testing and release area | Sum each first accepted, positive net yarn mass once for the eligible grade | Scale calibration, tare audit, unique acceptance event and lot test report |
| cp_material_stock | spin_draw_release | Principal PP, auxiliaries, cores and WIP | Receipts, issues, weighbacks and stock ledger | Customer/resin lots, formulation and component identity, supplier and origin, opening and closing amounts, issues, returns, accepted yarn, WIP states and carry-in burdens, packing consumption or reuse | Reconcile weighed receipts, batch draws and returns. Use lot and time stamps to carry material and burden genealogy across reporting periods. Retain documented composition and measure applicable retained amounts. | kg, with component basis and original recorded units retained | Each lot and movement, with interval close | Matched cohort plus opening and closing stock windows | Site storage, issuing, workstations and owner transfers | Reconcile physical mass by stock and state, and assign net draws and closing burdens by cohort | Calibrated scales, stock reconciliation, formulation and inspection records |
| cp_uv_masterbatch | spin_draw_release | Separately issued PP-carrier ultraviolet stabilizer masterbatch | Supplier specification and weighed batch issue or feeder ledger | formulation and carrier, compatible fibre grade, UV and colour functions, supplier and lot, owner, order and run IDs, feeder or scale readings, opening and closing stock, unused returns and transfers, linked PP feed lot and premix status | Verify the actual lot and formulation against the fibre order. Reconcile net issues and weighbacks or feeder readings to attributable consumption, stock and returns. Keep physical issue keys unique across the pigment and UV ledgers and link the actual upstream supplier once for the whole formulation. | kg as supplied | Each issue, feeder interval, weighback and stock close | Matched first accepted yarn cohort and related stock windows | Workshop stock and spinning-line feed point | per 1 kg reference flow | Actual supplier specification or safety data sheet, calibrated records, lot and custody trace, and reconciled stock ledger |
| cp_meter_support | spin_draw_release | Line and separate utility load | Meter and operations ledger | Supply and meter IDs, circuit perimeter, register start/end and multiplier, timestamps, line/job state, demand or weighted operating-time driver, support shares and excluded loads | Read interval meters; map nesting and support connections. Subdivide first; assign remaining shared burdens from measured demand or verified load-weighted time. Cross-check site totals and separately metered water make-up. | kWh; m3 | Meter interval and production state change | Same job/stock window, including eligible idle and startup | Line, support plant and source meter perimeters | Sum available assigned intervals per 1 kg reference flow, with support shares reconciled to site totals | Meter map and calibration, billing reconciliation, attribution log and source identification |
| cp_fate_release | spin_draw_release | Waste, non-waste transfers and emissions | Weighing, waste transfer, treatment and monitoring ledger | Batch and stream identity, mass or volume, status, time stamp, receiver, actual route, emission species or particle and medium, method, duration, control state and uncertainty | Weigh individual streams, meter wastewater, verify transfer receipts and evidence of final fate. Use representative measurements or a justified site-bound model with verified activity for distinct direct emissions. | kg; m3; source monitoring units | Each transfer; each representative control or release condition | Entire matched cohort, with documented monitoring gaps | Generating stations, control equipment, measured outlets and receivers | Keep residual dispositions separate, assign to the causing cohort and normalise by its first acceptance mass | Receivers' records, weigh tickets, control logs, monitoring and uncertainty evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| net_first_release | melt_spinning_service | For each unique first accepted spool in the eligible cohort subtract measured core and other packaging tare from gross mass. Sum positive net yarn masses of the declared grade as Q. Rework accepted for the first time counts once. Later reacceptance or dispatch adds nothing. If release is voided for original nonconformity, correct the original Q and related burdens; preserve the event history and count only a subsequent first valid acceptance. | cp_job_title; cp_first_release | Q in kg | gotawat-pp-jobwork, minifibers-melt-spun |
| reconcile_material | Principal PP, formulations and spool or residual records | In each material/component account reconcile opening stock plus external receipts with closing stock plus accepted yarn component mass, unused return, non-waste handoff, external waste and physically evidenced losses, as applicable. Cancel internal transfers and record measured differences against documented weighing uncertainty. Use a separate mass account for packaging. | cp_material_stock; cp_first_release; cp_fate_release | Component and custody balances, signed discrepancy and carryover records |  |
| calc_uv_masterbatch | Net attributable mass of separately issued masterbatch | For the matched cohort total the measured issues of the whole formulation. Deduct unused returns and exclude the share held in stock or assigned to other cohorts. Bring in any traceable previously issued share only once when its yarn is accepted. Retain documented losses with their original causal job. Record a combined pigment and UV product once at its measured whole mass. Keep additives in incoming compounded pellets in the feed's composition evidence. Divide the attributable mass by the same positive net kg of first accepted yarn once, using normalize_cohort. | cp_uv_masterbatch; cp_material_stock; cp_first_release | Whole masterbatch mass per 1 kg reference flow or unresolved evidence | gotawat-pp-jobwork, c1-pp-uv-masterbatch |
| disjoint_utility_assignment | grid_electricity, mains_cooling_water | Calculate interval increments with documented meter factors. Add exclusive loads to the eligible cohort's verified share of separately measured support. Reconcile assigned, other-job and excluded load back to the same parent-meter total; resolve overlaps before any unit conversion. | cp_meter_support; cp_material_stock | Quantity by utility, source and assigned cohort |  |
| normalize_cohort | All non-reference exchanges | For the accepted cohort take each exchange quantity on its declared unit and attributed matched boundary, including opening carry-in and excluding the burden assigned to closing unfinished stock, where applicable. Divide each attributed total A by the same positive Q once. For a zero-Q closed account retain raw quantities and their disposition. | cp_first_release; cp_material_stock; cp_meter_support; cp_fate_release; Q | A / Q per 1 kg reference flow or documented zero-Q hold | jrc-ilcd-inventory-scaling-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| eligibility_trace | Order and reference | Verify title, real service charge, grade and authorised first-release event by common lot and spool identifiers. | Contract, actual fee record, custody and testing and release ledgers |
| comparable_period | Quantity and numerator | Use the same job, site, grade, process route and accountable cohort for Q and each numerator. Document any justified disaggregation, stock burden transfer and time difference. | Signed cohort reconciliation, production chronology and stock ledger |
| utility_trace | Measurement and attribution | Validate quantified meter perimeters and shares across products and time, with on-site line and support coverage documented and actual supply matched. | Meter tree and totals, operating records, sourcing and allocation rationale |
| residual_trace | Environmental flows | Require documented applicability, independently identified stream and receiving fate, and known provenance or an explicit data gap for each expected residual and direct release. | Transfer certificates, wastewater receipt, measurement methods, control logs and uncertainty |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_applicability | Dataset and order | Fail the eligibility check for missing title continuity or actual fee evidence, substituted ownership, incompatible feed or yarn, or first acceptance beyond the declared factory gate. If service charges, PP title or the gate cannot be isolated, disposition remains under review. | unsd-cpc-2025, unsd-cpc-35520, unsd-isic4-2030 |
| validate_denominator | Reference and first acceptance | Reject a nonpositive or duplicate-containing Q, gross or nominal mass as Q, subtraction of unmatched tare, or any exchange normalized against invoice mass, metres, spool count, dispatch or another grade. The service reference and its property, unit group, unit and named output must agree. |  |
| validate_mass_and_fates | Cohort inventory | Reconcile raw, WIP, accepted, rejected and transferred masses through the actual release and stock records. Hold unresolved differences beyond the stated uncertainty for review. Disallow inferred waste or emissions from closure differences, and require evidence to mark an expected exchange absent. |  |
| validate_shared_load | Energy and support | Check parent-meter reconciliation, repeat counting and driver coverage. Hold material unmeasured or unjustified shared load attribution. Check that cooling make-up and any actual blowdown have separate evidence and relevant treatment is linked. |  |
| validate_masterbatch | PP-carrier pigment and UV inputs | Check carrier compatibility, actual lot and separate issue, and investigate any double entry across feed pellets, pigment and UV input. Match the actual supplier of the whole formulation and retain separately documented owner and provider responsibilities. Unknown composition or quantity requires evidence review. | gotawat-pp-jobwork, c1-pp-uv-masterbatch |
| validate_identity | Native exchange and completeness | Verify the native service product flow and its mass property link, and verify identity, compatible unit and destination for each coded exchange before encoding or reuse. Missing native identity or unresolved material quantity, fate or coverage requires explicit review. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset after the actual site dataset meets the applicable evidence and review requirements |
| downstream_use | Couple the paid factory conversion inventory to the owner's compatible polypropylene supply and single counted material chain, using the same grade, custody and acceptance basis. |
| allowed_use | Represent first-accepted, non-retail high-tenacity flat continuous PP multifilament toll conversion with a compatible measured factory gate. |
| excluded_use | Merchant yarn purchase, upstream PP manufacture, fibre or fabric manufacture by another route, delivery beyond this gate, service-life inference and substitution using a bulked-yarn declaration. |
| required_metadata | Include the reference qualifiers, actual title and fee trail, traceable grade and release evidence, method boundary, owner coupling, residual routes, accounting period and supplier coverage. |
| required_quality_disclosure | Report measurement and metering coverage, actual exclusions, stock and rejects, allocation and uncertainty, native identity status, any unresolved flows and limitations on representativeness. Public sources establish no transferable site quantities or range. |
| update_trigger | Review before using another route, grade or finish, changed contract/title or acceptance point, material change in utilities and control, or changed residual or owner linkage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473, 475–476, 478; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Division 88 title and fee boundary, man-made fibre service, and separation from chemical and textile operations |
| unsd-cpc-35520 | official_guidance | UNSD, Central Product Classification Version 3.0, subclass 35520; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/35520 | Physical non-retail synthetic filament class, excluding sewing thread and multiple or cabled yarn |
| unsd-isic4-2030 | official_guidance | UNSD, ISIC Rev. 4, class 2030; https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2030 | Man-made fibre manufacture including high-tenacity filament and distinction from staple spinning |
| gotawat-pp-jobwork | handbook | Gotawat Industries, Industrial Yarn Division, Available Customisation, Weather Resistance and Raw Materials & Job-Work Options; https://www.gotawat.com/yarn-division.html | Customer PP job-work and optional colour and UV masterbatch for PP multifilament yarn. Portfolio information supplies no transferable dosage or lot-specific inventory data. |
| c1-pp-uv-masterbatch | handbook | Payesh C-One Polymer, Anti-UV Polypropylene Masterbatch C1PP-UV2 technical datasheet, Product Description; https://www.c1polymer.com/wp-content/uploads/2022/12/TDS-C1PP-UV2.pdf | Example of a whole ultraviolet stabilizer masterbatch with a polypropylene carrier. The actual fibre order and supplier evidence determine compatibility, dosage and identity. |
| minifibers-melt-spun | handbook | MiniFIBERS, Specialty Melt-Spun Yarns; https://www.minifibers.com/product-groups/specialty-melt-spun-yarns | Corroborates customer supply of raw materials or finishes, olefin multifilament spinning and site laboratory tests. |
| lohia-pp-sdw | handbook | Lohia Corp, Spin–Draw–Wind Lines for PP Multifilament Yarn; https://www.lohiagroup.com/products/multifilament | Industrial line and high-tenacity continuous PP formation capability. Equipment catalogue values are excluded from inventory. |
| ibu-pp-bcf | dataset | Ideal Fibres & Fabrics Wielsbeke NV, IBU.data, BCF-yarn made of PP; https://ibudata.lca-data.com/datasetdetail/process.xhtml?uuid=6b1c1b92-b0f5-4fbf-81ab-fad6d11b124e&version=00.02.000 | Illustrates environmental inventory topics for PP filament products. The bulked carpet yarn and its cradle-to-gate declaration have a different product, scope and attribution. |
| jrc-ilcd-inventory-scaling-2010 | official_guidance | European Commission Joint Research Centre, ILCD Handbook, Detailed guidance, 2010, section 7.4.2.9; https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf | Scale documented raw inventory data to the matched reference flow, preserving unit conversions. The service-specific denominator and all measured quantities are established at the actual site. |
