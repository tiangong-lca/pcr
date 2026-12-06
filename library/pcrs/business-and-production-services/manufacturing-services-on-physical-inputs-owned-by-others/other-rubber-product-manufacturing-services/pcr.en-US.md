---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-rubber-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll compounding of customer-owned materials into uncured non-tyre SBR sheet

## 1. Scope and Applicability

Apply this PCR to one workshop's contracted conversion of customer-owned formulation materials into one conventional styrene-butadiene rubber (SBR) compound grade, released as an unbacked, unvulcanized sheet to one specification for a declared non-tyre application. The customer retains legal title to the formulation materials, work in process and accepted compound throughout. Require a custody ledger, contract terms and a separately itemized conversion fee. A customer specification, customer shipment or fee line alone cannot establish continuous ownership. Workshop electricity, water and ancillary non-formulation materials may be procured by the workshop. [unsd-cpc3-notes-2025, rbx-mixing-s1-2002, chemindo-toll-mixing]

The route covers receipt checks, batch weighing, internal mixing, milling, cooling, sheeting and cutting to the ordered sheet form, in-scope retries, and quality and mass release before dispatch. Industrial mixing sources document SBR and non-tyre applications and distinguish an uncured intermediate from subsequent article manufacture. Use one agreed grade, specification revision and sheet form per dataset. That specification and the operator's release records set the applicable tests and acceptance limits. [rbx-mixing-s1-2002, goodyear-rubber-mixing, us-epa-rubber-processing-2008]

CPC 3.0 Division 88 and subclass 88512 cover the paid conversion considered here. Its scope is narrower than 88512, whereas the physical unvulcanized compounded sheet or strip falls under the goods subclass 36220. UNSD ISIC Rev. 4 class 2219 explicitly includes unvulcanized plates, sheets and strip. Exclude goods sales from workshop-owned formulation stock, mixed-ownership formulation orders, tyre compounds, tyre parts and retreading, upstream manufacture of SBR or other ingredients, curing, molding or other finished article production, stand-alone laboratory work, reclaimed-rubber manufacture, and outbound transport. Tyre manufacturing services are classified separately under 88511. Stand-alone testing of physical properties is classified under 83442. This boundary includes contract release checks integrated into the conversion job. [unsd-cpc3-notes-2025, unsd-isic4-2219, rbx-mixing-s1-2002]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-rubber-product-manufacturing-services |
| classification_refs | CPC 3.0 88512 Other rubber product manufacturing services, narrower. The physical goods classification 36220 describes the compound transfer, separate from this service. |
| covered_products | Fee-based workshop compounding of customer-owned physical formulation materials into one approved uncured non-tyre SBR compound grade and one declared sheet or strip form. |
| excluded_products | Own-account or mixed-ownership compound supply, tyre-sector orders, raw polymer manufacture, reclaimed rubber production, vulcanized material, finished articles, stand-alone testing and distribution. |
| representative_product | Completed toll compounding service, measured by first acceptance of the customer's net uncured sheet at the workshop gate. |
| production_route | Receipt and custody registration, batch weighing, internal mixing, milling, cooling, sheet preparation, contract tests and first accepted release. |
| market_state | Uncured compound authorized for return into customer custody before post-release packing, outbound transport, further forming or curing. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Workshop toll compounding of customer-owned formulation materials to deliver one contracted uncured non-tyre SBR grade in one declared sheet form. |
| How much | Service attributable to 1 kg of accepted net compound at the release gate. |
| How well | First quality release against the declared customer specification and revision. The release records confirm the declared uncured form, non-tyre application, agreed test results and accepted lot. |
| How long or cycle | Receipt-to-release for the same traceable order cohort, with each allowed in-scope mixing attempt attributed to its lot. |
| reference_flow_link | toll_compounding_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll compounding service for an accepted uncured non-tyre SBR compound grade |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Workshop and line, order and lot genealogy, continuous customer title and separate service fee, compound grade and specification revision, declared non-tyre application, declared sheet form and uncured condition, first accepted release event and gate, net weighing and excluded tare, cohort dates and work-in-process treatment, foreground sharing basis and customer-material burden convention |

The weighed physical compound is the service activity basis. Record its customer custody transfer separately from the quantitative reference. Retain the required qualifiers in the foreground package. Confidential formula details may stay in the controlled ledger if an authorized reviewer can trace each input and outcome to the same grade and revision.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_net_mass` | Quantitative reference | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use a calibrated release scale. Subtract actual tare for supports, liners and packaging and include only the quantity first accepted at the gate. Measure released compound in its actual uncured condition and keep rejected material outside the accepted mass. |
| `cohort_measurement` | All inventory rows | Exchange-specific | As recorded with traceable conversion | Match each exchange numerator to the accepted mass of the same site, grade, form, specification revision and order cohort. Preserve original meter and weighing units and record any conversion. Invoice amounts, nameplate capacity and input weight cannot establish accepted mass or actual utility use. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented transfer into workshop custody of identifiable customer-owned formulation materials. Record grade or material identity, lot, quantity, title and receiving site and date. |
| starting_condition_role | Customer technosphere materials at workshop receipt. Custody and transformation occur under the fee-only order while title remains with the customer. |
| product_classification_scope | Non-tyre SBR compound sheet conditioned and accepted in the uncured state, before post-release packing, dispatch, molding or curing. |
| recursive_input_rule | Internal retries and returned in-process compound carry their original lot identity and accumulated processing. Cross-order or cross-owner reuse is outside the route. Any externally produced qualifying input needs its own evidenced upstream origin and one explicit connection. |
| upstream_dataset_requirement | Track customer materials even when the service dataset carries only conversion burdens. When building the combined product model, attach each material's upstream supply and inbound leg once, on the customer side or through the linked workshop receipt, using a single documented convention. Link workshop utilities and external waste treatment through the actual suppliers and destinations. |
| disclosure | Declare exclusions, auxiliary coverage, upstream links or references held by the customer, gate, quality decisions, evidence for conditional exchanges, and unresolved identities or quantities. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_custody_gate` | Receipt and release | Match the job contract and separate service charge to receipt lot, work order, accepted quantity, named customer and documented availability for collection at first quality release. Include receipt, staging, batch mixing and rework, rolling, cooling, final preparation, release testing and attributable pre-release support. | unsd-cpc3-notes-2025, rbx-mixing-s1-2002, us-epa-rubber-processing-2008 |
| `customer_material_attribution` | Product integration | Keep all measured customer material quantities in the physical ledger. For a conversion-only service inventory, hold background burdens of customer materials in the customer product model. Recombine conversion and customer burdens once. Carry actual included residual treatment and process releases in the conversion inventory even when customer materials have a separate upstream accounting path. | unsd-cpc3-notes-2025, eu-ef-2021 |
| `trace_liabilities` | Residuals and controls | Follow residuals to the last applicable workshop transfer or actual environmental release. Track internal rework in the lot ledger. Keep captured and removed dust, externally transferred wastewater and air released after control separate. If an otherwise excluded operation shares meters or controls, separate its contribution or flag inventory incompleteness. | us-epa-rubber-processing-2008, us-epa-rubber-tri-2000, eu-ef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `toll_compounding` | Customer-owned SBR toll compounding | required | Qualifying fee-only order and first accepted uncured sheet release | foreground_production | per 1 kg reference flow |

### Process: Customer-owned SBR toll compounding (`toll_compounding`)

Record receipt and final release as custody events. Use internal stage IDs for weighing, each mixing pass, milling, cooling, trimming and inspection. Keep stage transfers out of the external exchange list. Use the atomic cards below when their conditions apply. Add a separate identified exchange for each additional ingredient, direct release or waste actually evidenced for the route. Materials listed here identify possible inventory quantities and do not prescribe a formulation or operating settings.

#### Inputs

##### Product flows

###### Styrene-butadiene rubber (`customer_sbr`)

Record net receipt by the declared SBR grade and customer lot. Reconcile inventory movements and distinguish unused returns in the custody ledger.

- Selected flow: Styrene-butadiene rubber
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: rbx-mixing-s1-2002, goodyear-rubber-mixing

###### Carbon black (`customer_carbon_black`)

Record identified customer-owned carbon black when received for the qualifying grade. Retain supplier grade and measured stock and usage records.

- Selected flow: Carbon black
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-rubber-processing-2008

###### Zinc oxide (`customer_zinc_oxide`)

Record the actual named customer-owned supply if present. Preserve the grade and delivered mass basis.

- Selected flow: Zinc oxide
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-rubber-processing-2008

###### Elemental sulfur (`customer_sulfur`)

Record the identifiable customer-owned supply if present. Record a different specific input separately if the customer supplies another substance.

- Selected flow: Elemental sulfur
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-rubber-processing-2008

###### Purchased grid electricity (`grid_electricity`)

Use submeters or reconciled shared meters for attributable handling, mixers, mills, cooling auxiliaries, extraction and pre-release operations.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-ef-2021, us-epa-rubber-processing-2008

###### Supplied cooling make-up water (`cooling_makeup_water`)

If supplied water crosses the workshop boundary to replenish an indirect cooling loop, meter its external intake. Circulating volume remains an internal activity.

- Selected flow: Supplied cooling make-up water
- Flow property / unit: Volume / m3
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-ef-2021

#### Outputs

##### Product flows

###### Toll compounding service for an accepted uncured non-tyre SBR compound grade (`toll_compounding_service`)

Record 1 kg of service activity measured by the net first-accepted uncured compound, using the unique release event for the qualified lot portion.

- Selected flow: Toll compounding service for an accepted uncured non-tyre SBR compound grade
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: unsd-cpc3-notes-2025, rbx-mixing-s1-2002

###### Customer-owned uncured SBR compound in the declared sheet form (`returned_sbr_compound`)

Record the same physical release quantity under the customer custody account, in the declared sheet form. It is the material return associated with the reference activity and carries no second independent function.

- Selected flow: Customer-owned uncured SBR compound in the declared sheet form
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: unsd-cpc3-notes-2025, rbx-mixing-s1-2002

###### Unprocessed customer-owned styrene-butadiene rubber (`returned_unused_sbr`)

Where unused raw SBR leaves workshop custody, record measured quantity and original material lot against the return ticket. Keep any other returned ingredient on its own exchange.

- Selected flow: Unprocessed customer-owned styrene-butadiene rubber
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: unsd-cpc3-notes-2025, eu-ef-2021

##### Waste flows

###### Discarded uncured SBR compound scrap (`discarded_uncured_compound`)

Weigh rejected stock and trimmed compound when sent to evidenced external waste management. Segregate documented internal rework in the lot ledger.

- Selected flow: Discarded uncured SBR compound scrap
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-ef-2021, us-epa-rubber-tri-2000

###### Discarded captured rubber mixing dust (`captured_mixing_dust`)

If a collector removes dust sent to an external waste handler, weigh the captured material and record origin, composition evidence and receiver.

- Selected flow: Discarded captured rubber mixing dust
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-rubber-processing-2008, us-epa-rubber-tri-2000

###### Cooling-loop blowdown to external treatment (`cooling_blowdown_to_treatment`)

If the cooling loop sends blowdown to external treatment, meter the transferred volume and confirm receiver, route and relevant quality measurements.

- Selected flow: Cooling-loop blowdown to external treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: eu-ef-2021, us-epa-rubber-tri-2000

##### Elementary flows

###### Filterable particulate matter to air (`released_filterable_particulate`)

Where a measured filterable particulate fraction reaches air, use actual discharge conditions after any controls. Keep outlet and any evidenced fugitive releases separately traceable and use the corresponding fraction and compartment for each release. A constituent result such as measured particulate-bound zinc is a nested observation for the same sampled fraction. Document the link and avoid duplicated modeled mass under separate bulk and constituent entries.

- Selected flow: Filterable particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount divided by accepted net compound mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: us-epa-rubber-processing-2008, us-epa-rubber-tri-2000

###### Particulate-bound zinc, as Zn, to air (`released_particulate_zinc_as_zn`)

Use only for a chemically measured mass of zinc in the particulate fraction of an attributable mixing or milling release at the actual air boundary. Report the mass of the zinc element within the measured particles. This analytical basis does not identify metallic zinc, zinc oxide or another zinc compound. Keep any unresolved compound identity open. Use a distinct compound flow only when the actual outlet compound is independently identified and quantified on its own basis.

- Selected flow: Particulate-bound zinc, as Zn, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_particulate_zinc`
- Sources: us-epa-rubber-processing-2008, us-epa-method-29

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_batch_assignment` | Ingredients, line energy and service operations | Subdivide at the order, lot and stage where the records allow it. Assign material by weighed issues and removals. Assign metered loads to the actual occupied intervals for all related mixing passes, milling, cooling, attributable start-up, changeovers, local extraction and quality control. Include failed attempts and repasses on the same customer order. | eu-ef-2021, rbx-mixing-s1-2002, us-epa-rubber-processing-2008 |
| `shared_process_assignment` | Indivisible utilities and shared controls | Split a shared meter or control load using a driver evidenced for that resource. Use measured load integrated over occupied time for an electrical mixer share or load-dependent extraction. Use measured branch-flow volume or a measured heat removal basis, as appropriate, for common cooling services. Use operating time alone only where measured demand is comparable across the relevant equipment states. Include all users of the pool, reconcile total shares and compare a supported alternative when uncertainty is material. An unknown material share leaves the result incomplete. | eu-ef-2021, us-epa-rubber-processing-2008 |
| `accepted_gate_and_transfer` | Service and physical customer outputs | Use the net accepted mass to scale the service. Use the separate compound row to track the customer's material transfer. Both refer to the same release event and represent one conversion function. Assign returns of unused customer stock and documented waste to their own physical fates and prohibit automatic coproduct partition or credits for those transfers. An independently usable output outside the declared service needs separately reviewed functional and allocation treatment. | unsd-cpc3-notes-2025, rbx-mixing-s1-2002, eu-ef-2021 |
| `unsuccessful_orders` | Failed and held work | Retain failed attempts and their attributable operations even when nothing passes on a first run. Carry unresolved held material and its cumulative burdens to the final disposition. Record terminally failed orders and associated burdens. If a declared representative service cohort pools failures, use evidence of comparable grade, form, specification and routing, retain the zero accepted mass of each failed order and disclose the pooling. An isolated zero-output order cannot produce a per-kg service dataset. | eu-ef-2021, rbx-mixing-s1-2002 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_title_release | toll_compounding | Custody, fee and first release | Contract, fee schedule or invoice, stock ledger, scale and signed or agreed quality release | Customer, title terms for feed and output, fee line, order, incoming lot, grade and specification revision, uncured form and intended use, portion ID, gross, tare, net, tests and results, release state, event ID and time | Join contract and fee to custody records, and release tickets to calibrated weighings and test decisions. Keep revisions, reversals and superseding release events traceable. | kg, timestamp and test-specific units | Each receipt, released portion and correction | Defined cohort from receipt through first effective release | Declared workshop, line and gate | Sum the distinct first effective accepted portions for the matching orders | Ownership terms, stock ledger, calibration, tare observations and approval trail |
| cp_batch_mass | toll_compounding | Material receipts, stock and retries | Customer stock record, batch card, issue ticket, rework or rejection record | Owner, order, grade, actual ingredient, receipt and weigh ticket, opening and closing stock, run ID, input and output lot IDs, stage, splits or merges, rework mass and reason, final destination | Reconcile material movements at actual stages and stock boundaries. Identify fresh material once. Trace repeated runs and carry held mass and accrued operations to closure or disposal. | kg and timestamp | Each batch, pass, inventory boundary and disposition | Same order lineage including predecessor runs and carried work | Receipt storage, mixer and mill, finishing, holds and segregated storage | Keep internal passes separate from external flow totals and close external material mass with stock movement once | Batch register, calibrated scale records, lot lineage and signed inventory count |
| cp_resource | toll_compounding | Actual electricity, cooling and common services | Run record, submeter data, shared meter records and capacity-independent allocation evidence | Meter and line IDs, unit, interval, readings or interval load, run and equipment state, cooling branch flow or heat removal where relevant, extraction coverage, cleaning and changeover, all pool occupants | Align readings to equipment activity intervals, match actual use to orders, and reconcile supplier or parent meter totals. Document outages, permitted substitutions and causal allocation drivers. | kWh, m3, kW, h and cooling-load units as measured | Each run or metered interval and reporting reconciliation | Same lineage, with synchronized windows for all users of a pool | Service line, meter and joint auxiliaries | Sum subdivided quantities with shares of reconciled applicable pools, preserving installed meter units | Calibration, matched run windows, allocation evidence, reconciliation and uncertainty |
| cp_destination | toll_compounding | Unused stock, waste, captured dust and wastewater | Return and transfer ticket, waste receipt and external treatment records | Material and lot, holder, mass or volume, composition or waste profile, collector or wastewater system, destination class and receiver, date and tracking ID | Join removals and stock changes to actual custody handoff and receiver records. Identify internal recovery separately. Capture disposal, recycling and treatment as distinct recorded routes where evidenced. | kg, m3 and timestamp | Each transfer with related stock reconciliation | Same cohort and documented outstanding stock carried to transfer | Workshop collection, outgoing custody and receiving interfaces | Aggregate actual quantities by identified stream and evidenced destination, resolving delayed removal through stocks | Weighings, meter records, recipient evidence and residual classification |
| cp_air_release | toll_compounding | Emitted particulate and other measured releases | Outlet and fugitive monitoring, fan and control records | Source, fraction or substance, receiving compartment, concentration, gas volume or flow, synchronized duration, measurement basis, controls and detection limit | Find the actual discharge after controls or measured fugitive path. Align test and operating conditions and document representativeness for every extrapolation. Identify non-detections separately. | kg, concentration, gas volume and time | Each test or suitable measured interval | Same cohort with documented representative operating states | Sources and discharge points serving the eligible work | Sum attributed releases by constituent, fraction and compartment | Monitoring protocol, instrument calibration, detection limit and operating and control log |
| cp_particulate_zinc | toll_compounding | Particulate zinc in actual mixer or mill releases | Batch, extraction and control logs, source measurement and analytical report | Recipe and lot, mixer or mill ID and its relationship to the mixer, pass and run times, outlet, external or internal flow, control and bypass state, sampled fraction, analytical zinc basis, concentration, matched gas flow and duration, blanks, detection limit and uncertainty | Match actual zinc-containing batches and active stages to the applicable ventilation and control history. At the actual external boundary use a suitable source method, such as a validated Method 29 particulate fraction on a stack where appropriate. Keep front-half particulate and back-half gas-train data traceable separately. A measured fugitive source requires its own suitable method. A whole-train total alone does not identify the particulate fraction. | kg as Zn, mg/m3, m3/h, h | Each applicable source and representative operating state over matched intervals | Verified first-release cohort, including attributable in-boundary failed and repeat activity | Integrated mix and drop mill or separately evidenced mill, relevant controls and actual air boundary | per 1 kg reference flow | Analytical fraction and as-Zn identity, suitable operating and control match, blank and sensitivity checks, measured flow basis and documented coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_release_mass | toll_compounding_service, returned_sbr_compound | For each distinct accepted portion use the verified net reading or gross mass less measured tare. Sum the first effective accepted releases to obtain positive mass A. Replace corrected records with their supported successors. Exclude revoked or duplicate entries, holds and rejects from A. | cp_title_release, cp_batch_mass | Accepted net mass A in kg and an auditable unique release set | rbx-mixing-s1-2002, eu-ef-2021 |
| matched_exchange | all inventory rows | Divide each measured or reconciled attributable cohort exchange total by A to report quantity per 1 kg reference flow. Include attributable failed attempts from the same lineage or a documented compatible pool. Carry the quantities and burdens of incomplete lots through stock and include them once on final disposition. A cohort with no effective accepted mass has no normalized service result. | A, cp_batch_mass, cp_resource, cp_destination, cp_air_release | Exchange quantities per 1 kg reference flow | eu-ef-2021 |
| rubber_material_closure | Formulation material and compound ledger | Add external receipts and opening raw and work-in-process stock. Reconcile against physical accepted return, unused returns, evidenced nonaccepted removals, formulation-derived captured or released material and closing stock. Use masses on compatible as-weighed bases and identify measured changes in moisture or other documented losses. Exclude internal rework from both sides and keep the service activity outside this physical balance. Use only formulation-derived shares of mixed dust and exclude cooling-loop water from the compound balance. | cp_title_release, cp_batch_mass, cp_destination, cp_air_release | kg by material route and unexplained residual with propagated measurement uncertainty | eu-ef-2021, us-epa-rubber-tri-2000 |
| shared_pool_split | Shared meters or controls | Multiply the measured indivisible pool quantity by the eligible cohort's evidenced physical driver divided by the same driver summed across all included pool users and matched periods. Deduct any directly metered components already assigned before splitting the residual pool. Check reconciliation with the complete meter balance and investigate missing users or a non-positive driver total. | cp_resource with raw driver values for each pool user | Allocated exchange quantity and documented coverage of the pool | eu-ef-2021 |
| measured_air_load | released_filterable_particulate | Integrate measured concentration and actual compatible flow over matched outlet intervals on the same gas basis. Convert to kg before summing and keep sampled fractions and locations separate. Where a representative test is extrapolated, retain the test basis, equivalent operation interval and uncertainty. Captured dust quantities remain in the waste ledger. | cp_air_release, cp_resource | kg by measured pollutant fraction and actual receiving compartment | us-epa-rubber-processing-2008, us-epa-rubber-tri-2000 |
| particulate_zinc_load | released_particulate_zinc_as_zn | Use the attributable measured particulate zinc mass as Zn, or sum each interval's blank-corrected concentration in mg/m3 multiplied by its actual discharged gas volume in m3 on the same gas basis, with 10^-6 kg per mg. Match integrated mixer and associated drop mill once per outlet and interval. Include a physically separate mill only for measured nonoverlapping coverage. Any estimate using published mixing factors for another supported exchange must preserve their documented equipment and pass basis. Divide the matched as-Zn mass by positive A. Preserve non-detects, incompatible controls and unexplained shares as explicit coverage information. | cp_particulate_zinc, cp_air_release, first_release_mass | kg particulate zinc as Zn per 1 kg reference flow | us-epa-rubber-processing-2008, us-epa-method-29 |
| particulate_scope_reconciliation | released_filterable_particulate, released_particulate_zinc_as_zn | Retain both observed original test results with the same source, time and fraction identifiers. For additive mass accounts, use a nonoverlapping documented representation of the bulk PM and any identified constituents. A separately modeled constituent and a remaining bulk fraction can be combined only where the remaining fraction has a supported mass and compatible characterization. Keep the observed overlapping bulk or constituent value as supporting evidence if their separate modeled treatment cannot be justified. Never derive ZnO by converting the measured total zinc mass without independent compound-specific evidence. | cp_air_release, cp_particulate_zinc | Documented bulk and constituent relationship and nonduplicated inventory mass | us-epa-method-29, us-epa-rubber-processing-2008 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_and_release | Eligibility and reference mass | Verify continuous customer title at each inventory state, fee separation, declared use, specification revision and approved release. Prevent duplicate claims for lot splits, reworked stock or repeated release messages. | Customer contract, service fee record, lot genealogy, calibrated scale and test decision records |
| dq_closed_cohort | Completeness and cutoff | Reconcile material stock and cumulative activity for the same accepted cohort. Carry unfinished activity, retain failed work and compare remaining material imbalance to a documented site criterion grounded in scale, inventory and measurement uncertainty. | Opening and closing stock, matched run and transfer records, balance and investigation |
| dq_resource_representativeness | Utility and shared burdens | Verify synchronized interval coverage, attributable support operations and metered consumption or reconciled physical driver. Disclose residual uncertainty, missing periods and exclusions. State the impact of an unresolved material share on completeness. | Calibrated meters, site process map, parent meter, operating intervals, allocation sensitivity and exception log |
| dq_route_and_identity | Waste, direct emissions and native exchange compatibility | Confirm actual quantities and recipient or receiving compartment. Separate captured, internally retained and released amounts. Describe substantiated absence, measurements below detection and data gaps separately. Verify native flow property, unit, state or compartment before dataset use. | Waste classification and receipt, receiving route, emission and detection records, and direct native identity evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `check_applicability` | Order and boundary | Fail applicability if customer title, separate fee, non-tyre use, single approved grade/form, uncured status or in-scope gate cannot be evidenced. Flag mixed ownership, sold goods, finished article production and unqualified scope extensions. | unsd-cpc3-notes-2025, unsd-isic4-2219, rbx-mixing-s1-2002 |
| `check_reference_and_genealogy` | Reference mass and lot records | Check the link to the single service flow, the kg property basis, first effective release uniqueness and calibrated net mass. Reconcile the physical return to the same release and trace all counted input lots, rework, holds and terminal failures. A duplicate released portion or non-positive A fails the reference check. | rbx-mixing-s1-2002, eu-ef-2021 |
| `check_cohort_and_meters` | Amounts, material closure and allocation | Match denominators and material and utility numerators to the declared cohort. Report evidence, allocation coverage and deviations from the site-justified closure criterion. Flag missing or incompatible meter windows, duplicated allocations or unsupported conversions. Keep results requiring unresolved measurement evidence incomplete. | eu-ef-2021, us-epa-rubber-processing-2008 |
| `check_waste_and_air` | Residuals, treatment and direct releases | Verify named residuals against actual measurements and fates, association to the cohort and receiving routes. Check the distinction between captured dust, residual treatment and emitted particulate. Reject assigning both an external treatment transfer and the receiver's emissions to the workshop. | us-epa-rubber-processing-2008, us-epa-rubber-tri-2000 |
| check_particulate_zinc | Zinc-bearing particulate and actual mix and mill coverage | Require identified measured zinc as Zn in the declared particulate fraction, at the actual outer boundary under matched controls, covering only verified cohort operations. Verify shared and separate outlet coverage, method and detection limits, preserve the compound-identity gap and check reconciliation with bulk particulate observations. An input material, total metals result or whole-train concentration does not by itself establish an applicable particulate zinc exchange or a ZnO emission. | us-epa-rubber-processing-2008, us-epa-method-29 |
| `check_model_use` | Candidate data package and linked goods model | Validate unique reference identity, route-compatible links and the once-only integration of processing burdens and customer material supply. Report input evidence, checks performed, skipped checks and completeness. Flag unresolved UUID, measurement or applicability evidence before production use. | unsd-cpc3-notes-2025, eu-ef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset after verification of exchanges and suitability for the receiving study |
| downstream_use | Model the toll compounding step in a customer-owned, non-tyre SBR compound chain. |
| allowed_use | Apply workshop conversion burdens to the same contract, grade, form, route and release boundary when compatible with period, meter coverage and external treatment. Link upstream customer material supply and subsequent processing by the declared integration convention. |
| excluded_use | Own-account compound, tyre and retreading orders, curing or manufacture of finished goods, and full compound product footprint without background links and subsequent stages as relevant. |
| required_metadata | Workshop, line, geography, cohort period, title and fee evidence, grade and release ID, lot records, acceptance criteria, state and form, net weight basis, meters, sharing drivers, residual fate and downstream boundary. |
| required_quality_disclosure | Unverified exchanges, qualified and omitted operations, metered and estimated quantities, support for any missing values, unexplained differences, allocation sensitivity, treatment routes and dataset compatibility. No generic quantitative range for the selected route is established. |
| update_trigger | Change in title or fee model, specification or compound form, routes or gate, weighing method, shared utilities or residual destinations, or discovery of material errors and previously incomplete evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025. [Division 88](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473), [88511 and 88512](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=479), [36220](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=176), [83442](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=427). | Ownership and service fee basis, separation of tyre manufacturing, other rubber manufacturing and stand-alone physical-property testing services, and unvulcanized compounded rubber as goods. |
| unsd-isic4-2219 | official_guidance | [UNSD, ISIC Rev. 4 class 2219, Manufacture of other rubber products](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2219) | Explicit inclusion of unvulcanized sheet and strip, and earlier CPC service and physical-product correspondence. |
| rbx-mixing-s1-2002 | literature | [RBX Corporation, Form S-1, 12 February 2002, The Mixing Group, pp. 29–30](https://www.sec.gov/Archives/edgar/data/1010141/000095013002000803/ds1.txt) | Primary disclosure of actual customer-supply fee arrangements, distinction from operator-supplied material pricing, weighing through release of uncured sheet or strip, and non-tyre end uses. |
| chemindo-toll-mixing | literature | [PT Chemindo Interbuana, Rubber Compounds and Toll Mixing, FAQ 03–04](https://chemindo.com/manufacturing/rubber-compounding/) | Current provision of toll mixing and project-specific material supply arrangements. |
| goodyear-rubber-mixing | literature | [Goodyear Rubber, Custom Rubber Mixing Services](https://www.goodyearrubber.com/core-solutions/mixing-services/) | Industrial SBR mixing, internal and open mill options, stand-alone sheets or strips and non-tyre applications. |
| us-epa-rubber-processing-2008 | official_guidance | [US EPA, Emission Factor Documentation for AP-42 Section 4.12, §§1.3, 3.1.1, 4.1.1 and 4.1.2](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100RGEV.TXT) | The source tests identify zinc among metal analytes and distinguish an integrated mixer/drop-mill train from a physically separate mill. Neither the exact outlet compound nor a transferable factor for this grade is established. |
| us-epa-method-29 | official_guidance | [US EPA, Method 29, §§ 1–2, 11.1 and 12.6](https://www.epa.gov/sites/default/files/2017-08/documents/method_29.pdf) | Stationary-source zinc analysis with separate sampling-train fractions and blank correction. Elemental zinc mass reporting does not establish a zinc compound. |
| us-epa-rubber-tri-2000 | official_guidance | [US EPA, EPCRA Section 313 Reporting Guidance for Rubber and Plastics Manufacturing, 2000, Ch. 4](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1001V6L.TXT) | Capture and routing of dust and actual released particulate and waste management quantities. No factors or regulatory thresholds are adopted. |
| eu-ef-2021 | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I, § 4.5](https://environment.ec.europa.eu/document/download/680503dc-5a19-4f6a-bb92-84d9bfc8f312_en?filename=Annexes+1+to+2.pdf) | Subdivision, allocation using evidenced physical relationships and consistent inventory documentation. |
