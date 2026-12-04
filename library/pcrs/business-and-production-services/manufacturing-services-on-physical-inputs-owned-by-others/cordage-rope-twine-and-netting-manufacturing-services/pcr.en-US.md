---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.cordage-rope-twine-and-netting-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll twisting of untreated jute packaging twine

## 1. Scope and Applicability

Use this PCR for fee-based doubling and twisting of prepared, untreated jute yarn into one specified non-loadbearing packaging twine grade on a fixed, grid-electric line. The customer retains ownership of the yarn and resulting twine. The operator receives the prepared yarn, doubles and twists it, winds it onto paperboard reel cores, then checks and releases the conforming reels at a documented plant handoff. Verify the fee, title, untreated condition, ordered grade and acceptance basis against the contract and lot records. The UNSD Division 88 ownership and fee conditions and the twine activity in subclass 88217 support this subset. The US Tariff Commission documents jute yarn conversion by doubling and twisting and the use of jute twine for wrapping and tying. The UNSD ISIC activity description independently places twine manufacture with cordage and netting (`unsd-cpc3-twine-services-2025`, `unsd-isic4-twine-manufacture`, `ustc-jute-cordage-1970`).

Upstream jute fibre preparation and yarn spinning, separate dyeing or coating, technical rope, netting and other twine materials and grades fall outside the route. The contractor's own-account twine belongs to CPC 3.0 goods class `27310`. Separate textile finishing falls under `88213` where applicable. Packing goods for others using finished twine falls under packaging services `85400` where applicable. Winding onto the reel is part of the conversion handoff. Outbound transport, using twine to pack other goods and twine end of life are outside the plant gate (`unsd-cpc3-twine-services-2025`, `unsd-cpc3-twine-goods`, `unsd-cpc3-packaging-services`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.cordage-rope-twine-and-netting-manufacturing-services |
| classification_refs | CPC 3.0 `88217`, restricted to the fee-based customer-owned twine route in section 1 (`unsd-cpc3-twine-services-2025`) |
| covered_products | Toll doubling and twisting of prepared untreated customer-owned jute yarn into one declared non-loadbearing packaging twine grade |
| excluded_products | Yarn spinning, separate finishing or packaging of goods, technical rope and netting, own-account twine and downstream transport, use and end of life |
| representative_product | Completed conversion service for which conforming untreated jute packaging twine is accepted and released on reels |
| production_route | Matched intake and issue, doubling, twisting, winding, acceptance, same-order correction where needed, and plant handoff |
| market_state | Fee-based conversion completed at the documented release and custody handoff of the customer's conforming twine |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll twisting service for untreated non-loadbearing jute packaging twine of the declared grade |
| How much | Service delivered for 1 kg of accepted net twine at the recorded release moisture condition, with reel and protective material removed from the measured mass |
| How well | Meets the contract specification and recorded acceptance criteria for jute composition and untreated state, ply and twist direction, linear density at specified test conditioning, agreed reel presentation and visible defects |
| How long or cycle | One matched cohort from customer yarn intake to final plant acceptance and custody handoff, including attributable setup, failures and same-order correction |
| reference_flow_link | `completed_jute_twisting_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll twisting service for untreated jute packaging twine |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | fee and continuous customer ownership; site and fixed line; order and lot identifiers and dates of production and handoff; yarn composition and specification; untreated condition; twine grade and ply and twist direction; linear-density target with tolerance and conditioning and observed result; net release mass with tare method and recorded release moisture basis and result; release acceptance and handoff point; residual ownership and responsibility |

The mass measures how much service was completed. Track the physical twine in a separate customer custody ledger, preserving the same acceptance IDs. Reel count, physical length, linear density, dry mass and fee are supporting records. They provide no alternate reference quantity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `weigh_accepted_net_twine` | Service quantity and accepted custody | Mass | kg | Use a calibrated scale. Subtract actual or traceably verified lot tare for the reel core and any protective material included in gross weighing. Aggregate uniquely accepted and released reels. Record release moisture, basis, sample time and conditions. Retain the accepted net mass at that moisture as the service basis. |
| `record_linear_density` | Grade and acceptance sample | Linear density | tex | Under the documented conditioning and length-measurement method, calculate tex as 1000 times sample mass in grams divided by measured sample length in metres. Record specimen and lot, mass, length and method, including tension control where relevant, plus the contractual tolerance and observed result. Keep any declared reel length and its measurement evidence separate. Use neither nominal density nor length to infer accepted net mass (`bis-jute-twine-is1912-2023`). |
| `align_moisture_for_balance` | Reconciliation of jute streams | Mass | kg | Match representative moisture samples to material, lot and weighing time. For wet-basis water mass fraction w, dry mass is net as-weighed mass multiplied by (1 - w). For measured dry-basis moisture regain r as a fraction, use w = r / (1 + r). Preserve original readings and basis. Use dry mass for the jute reconciliation only (`bis-jute-twine-is1912-2023`). |
| `read_line_electricity` | Fixed line and attributable shared electric duties | Energy | kWh, MJ | Keep original interval kWh and meter hierarchy. Convert only where required using 1 kWh = 3.6 MJ. Count the attributed electricity once, including modeled setup, production, equipment idle, inspection, rework, housekeeping and extraction when attributable (`eu-pef-method-2021`). |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Prepared untreated customer-owned jute yarn identified and weighed net on acceptance at the operator's plant |
| starting_condition_role | Physical customer material received into custody after yarn manufacture |
| product_classification_scope | Fee-based doubling and twisting into the declared twine grade through accepted plant handoff |
| recursive_input_rule | Track rewinding, internal returns and work in process by originating order. Cancel internal transfers within the closed cohort and retain their additional resource use. |
| upstream_dataset_requirement | Attribute the operator's electricity and supplied paperboard cores and the treatment for operator-responsible residuals. In the customer model, connect yarn supply once and match the accepted service addition to the physical twine return. |
| disclosure | Report order and title records, site and meter boundary, matched time and stock cuts, acceptance and custody, moisture and tare basis, residual destinations and material gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_fee_and_title` | Contract, intake and release | Require a fee-based conversion agreement and evidence that the yarn and converted twine remain customer property. Open at accepted prepared yarn receipt and close at documented release and physical handoff. Keep the service transaction, upstream yarn manufacture and any independently sold goods or packaging service separate. | `unsd-cpc3-twine-services-2025`, `unsd-cpc3-twine-goods`, `unsd-cpc3-packaging-services` |
| `boundary_fixed_line` | Site operations | Include attributable intake, staging and internal handling, creel setup and yarn feeding, doubling, twisting, winding, inspecting, same-order correction, residual segregation and release. Include attributable electric winding, twisting, handling, extraction and housekeeping duties where present. The route covers dry mechanical conversion and excludes dyeing, coating and other wet finishing. | `ustc-jute-cordage-1970`, `eu-pef-method-2021` |
| `boundary_physical_custody` | Material transfers | Reconcile customer yarn and returned twine by lots while keeping material supply and downstream product burdens in the customer model. Retain separate custody records for unused yarn, customer-retained rejects and customer-owned inbound carriers. Specify actual operator-supplied reel material and recorded destinations for residuals. | `unsd-cpc3-twine-services-2025`, `eu-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `yarn_intake` | Prepared yarn intake and custody | required | All covered orders | Verify title and grade, reconcile issues and unused returns | 1 kg reference flow |
| `twisting_line` | Fixed-line doubling, twisting and winding | required | All covered orders | Attribute conversion electricity and reel core issue, trace internal rework | 1 kg reference flow |
| `reel_release` | Acceptance, handoff and residuals | required | All covered orders | Weigh and release conforming reels, track custody and segregated residuals | 1 kg reference flow |

Inventory cards describe the named route. Inventory any evidenced additional material or release individually and state its actual source, receiving medium or destination. Captured dust transferred to waste treatment is distinct from fibre emitted to air. Quantify any material uncaptured release from defensible site evidence. Treat undocumented material exchanges as gaps and support observed absences with site records.

### Process: Prepared yarn intake and custody (`yarn_intake`)

#### Inputs

##### Product flows

###### Prepared untreated jute yarn (`customer_jute_yarn_in`)

Capture net as-weighed mass of customer-owned yarn entering custody, the lot and carrier tare, treatment status and receipt moisture. Record actual yarn issue and return separately from stock movements.

- Selected flow: Prepared untreated jute yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ustc-jute-cordage-1970`

#### Outputs

##### Product flows

###### Unused untreated jute yarn (`unused_jute_yarn_return`)

Record unused input yarn physically returned to its owner. Match the return lot and weigh net of its carrier. Keep unused yarn still held on site in closing stock.

- Selected flow: Unused untreated jute yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-twine-services-2025`

### Process: Fixed-line doubling, twisting and winding (`twisting_line`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity_in`)

Use interval meter records and evidenced shares of residual common electric duties. Include the attributable load of covered motors, winders, handling and ancillary equipment.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Paperboard reel core (`paperboard_reel_core_in`)

Measure the mass issued for the covered runs, adjusted for unused returns and stock. Retain the supplier specification, individual or lot tare and the fate of issued cores, including cores embodied in released reels or discarded.

- Selected flow: Paperboard reel core
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

### Process: Acceptance, handoff and residuals (`reel_release`)

#### Outputs

##### Product flows

###### Toll twisting service for untreated jute packaging twine (`completed_jute_twisting_service`)

Record the completed service on distinct, conforming reels released into customer custody. Determine the service basis from accepted net twine mass.

- Selected flow: Toll twisting service for untreated jute packaging twine
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-twine-services-2025`

###### Accepted untreated jute packaging twine (`accepted_twine_custody_transfer`)

Record the physical customer property on the same accepted reels by net twine mass and lot. Keep core mass in the separately reconciled core ledger. Use this transfer for custody reconciliation.

- Selected flow: Accepted untreated jute packaging twine
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-twine-services-2025`

###### Customer-retained off-specification untreated jute twine (`held_title_off_spec_twine_return`)

Use when the customer takes back nonconforming twine as retained material. Record net mass, acceptance failure, title and signed disposition. Keep it outside the accepted service amount. Apply the waste route if the holder discards the material.

- Selected flow: Customer-retained off-specification untreated jute twine
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-twine-services-2025`

##### Waste flows

###### Discarded untreated jute twine reject (`discarded_jute_twine_reject`)

Record rejected twine designated for waste transfer by net mass, reason and actual receiver or onsite treatment. Segregate from reusable material and from paperboard cores. A waste consignment returned to the customer remains a waste transfer.

- Selected flow: Discarded untreated jute twine reject
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Discarded untreated jute yarn end trimmings (`discarded_jute_end_trimmings`)

Weigh discarded thread-up ends and trimming collected from the same cohort. Keep separate from rejected finished twine and captured dust, and document the destination.

- Selected flow: Discarded untreated jute yarn end trimmings
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Captured jute fibre dust (`captured_jute_fibre_dust`)

Where collection occurs, record separately weighed jute fibre dust recovered in the line's collection system and sent to the documented waste destination. Record any mixed dust separately according to measured composition and actual fate.

- Selected flow: Captured jute fibre dust
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Discarded paperboard reel core (`discarded_paperboard_reel_core`)

Record damaged or spent paperboard cores leaving as waste, excluding twine and separately segregated material. Match the issue, reuse and waste records.

- Selected flow: Discarded paperboard reel core
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_then_residual` | Fixed line and shared utilities | Assign direct line measurements to the observed order or distinct grade run. Subtract covered child-meter kWh from parent totals before assigning relevant common residual loads. Use validated time by duty weighted by measured load when only shared electricity remains, with drivers covering all served lines or orders. Reject overlapping meters and unsupported shares. | `eu-pef-method-2021` |
| `rework_and_failed_output` | Failed, held and reworked reels | Assign attributable setup, failures, unwinding, rewinding, retesting and cleanup to the originating cohort. Cancel internal returns without erasing their resource use. Count a successfully reworked reel only at first accepted release; never use held or rejected output to dilute the denominator. Close unmatched work using reconciled opening and closing stocks or leave the cohort incomplete. | `eu-pef-method-2021` |
| `residual_responsibility` | Returned customer material and waste | The service and accepted twine custody transfer are different records for one physical delivery. Assign no co-product share to the custody transfer. A returned reject, trim or dust has no automatic credit. Use the documented classification, title, actual receiving party and treatment. If a segregated stream is demonstrably sold as a distinct co-product, assess and document multifunctionality separately before applying this model. | `unsd-cpc3-twine-services-2025`, `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these standalone site ledgers to document the matched cohort. Establish a formal exchange link only after verifying the native flow identity, unit conversion and flow property compatibility.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ledger_intake_release` | `reel_release` | Receipt, grade qualification and accepted physical handoff | Contract, work order, weighing, inspection and handoff records | Contract and order, yarn and reel IDs, line, gross scale reading and matched tare of core or carrier and any protective material, sampling and actual moisture basis, release status and recipient, ply and twist direction, sample mass and length, conditioning, tolerance and inspection result | Tie the receipt to the work order and the release to its unique reel. Use calibrated weighing and traceable tare for each represented lot. Record the grade and moisture evidence and identify any sample removed before final weighing. | kg; g; m; tex; moisture fraction | Each receipt, sample, inspection and release | Matched order from accepted yarn receipt to accepted reel release and physical handoff | Plant receiving area, fixed line, inspection station and handoff point | Correct duplicate or reversed releases and sum only conforming reels handed off, using net kg at the recorded release moisture. | Calibration, traceable tare, sampled grade and moisture results and documented acceptance and handoff |
| `ledger_line_electricity` | `twisting_line` | Metered and allocated electric duties | Interval meter and operating duty records | Meter IDs and hierarchy, interval timestamps and kWh, served lines, active and idle periods, setup and correction logs, measured operating-mode loads and extraction duty | Reconcile meter intervals to the same work orders, using measured operating loads and duty times for shared residual electricity. | kWh | Each metered interval and recorded operating state change | All applicable intervals for the matched orders, including attributable setup, idle periods and correction | Fixed line and the actual boundary of the shared meters and served duties | Sum directly assigned and supported shares of residual parent kWh after deducting the already counted submeter kWh. | Meter IDs and interval coverage, operating records, measured load evidence and reconciliation retaining parent and distinct submeter totals |
| `ledger_jute_residuals` | `reel_release` | Customer material, retained stock, rejected reels and residues | Lot-tagged weighing, stock, rework and disposition records | Yarn receipt and return scale tickets, opening and closing unused stock and work in process, rework and additional duties, released material, samples, each rejected or discarded stream, tare, moisture and signed return or treatment document | Trace each movement to the originating lot, measure net mass on a documented moisture basis and distinguish customer returns from waste by actual disposition. | kg; moisture fraction or regain | Each material movement, sampling or disposition event and each stock cut | Matched cohort with its opening and closing stocks and associated return or treatment records | Receiving, fixed line, on-site stock and residual segregation through documented handoff | Reconcile on the common dry basis, cancel internal movements and record unreconciled mass as a difference. | Lot-linked scale tickets and moisture records, stock and rework records, signed custody or treatment documents and identified waste receiver |
| `ledger_reel_cores` | `twisting_line` | Operator-supplied reel cores and customer inbound carriers | Supplier, stock, reel tare and carrier custody records | Supplier grade and net material mass, opening and closing stocks, issue, reuse, unused returns, tared released reels, recovered or discarded cores and signed custody for customer-owned carriers | Match supplier, stock and tare records to the covered runs. Retain separate signed custody records for customer carriers. | kg; count | Each issue, reuse, return, reel release or core disposition and each stock cut | Matched runs with opening and closing stock and the recorded fate of their cores | Core stock and fixed line through reel handoff or recorded core disposition, and receiving for inbound carriers | Reconcile core mass and counts, including cores leaving with accepted or rejected twine. Keep customer carrier custody separate from operator-supplied manufacturing materials. | Supplier specifications, stock and issue records, traceable reel tare, disposition and signed carrier custody |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_accepted_twine` | Finished service and matched foreground inventory | Sum the as-released net kilograms only for deduplicated conforming reels transferred at the handoff. Require a positive sum. Divide each matched attributable cohort exchange total by that sum, including attributable setup, failures and rework in the corresponding totals. Do not combine grades or use dry kilograms or metres in the denominator. | Accepted net release mass and matched exchange totals | Site inventory per 1 kg reference flow | `eu-pef-method-2021` |
| `close_jute_mass` | Yarn, twine and jute residues | On the common dry basis, subtract closing unused yarn and WIP, unused returns, accepted twine, customer-retained rejects, discarded reject twine, trimmings, samples and evidenced dust or other jute exits from opening unused yarn and WIP plus receipts. Trace each portion to one fate. Aggregate internal rework movements out of the balance. Report the signed difference and compare it to documented weighing, sampling and moisture uncertainty. | Opening and closing stock cuts, weights, moisture, customer release and actual residual destinations | Signed dry-jute balance difference | `bis-jute-twine-is1912-2023`, `eu-pef-method-2021` |
| `close_electricity` | Direct and common loads | For matched intervals sum directly assigned kWh and evidenced shares of the relevant residual parent kWh after subtracting counted child meters. Check that driver coverage and sibling reconciliation support the shares. | Interval kWh, meter topology, order and duty records | Attributable cohort electricity and allocation coverage | `eu-pef-method-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_traceable_cohort` | Site and period representativeness | Keep a single qualified grade and recorded moisture condition per matched cohort. Verify stock cuts, unique releases, grade checks and matching meter time. State limits from seasonal moisture or changes to line configuration. | Scale and meter calibration, tests, work orders, receipts and handoff |
| `quality_measured_values` | Site values, uncertainties and gaps | Publish observed electricity, material and reject amounts with scope and uncertainty. Document material omissions and proven absence separately. The cited industry summary and standard brief support the activity and grade controls without transferable values for line energy, yield, waste or release moisture. | Primary site evidence, measurement methods, allocation records and coverage |
| `quality_native_links` | Supplier, custody and residual exchanges | Before linking a formal exchange, verify identity, unit conversion and property compatibility and document actual supply or treatment, geography, technology, period and responsibility. Retain material gaps as unresolved coverage. | Native flow support, provider documentation, signed transfer and model crosswalk |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_release` | Applicability and service basis | Verify the fee-based conversion agreement, continuous customer title, the covered untreated grade and fixed-line route, plant release and custody point. Require positive unique accepted net mass, calibrated weighing and traceable tare, recorded release moisture, ply, twist and linear-density acceptance evidence for that grade. Check that rejects and open work are outside the denominator. | `unsd-cpc3-twine-services-2025`, `bis-jute-twine-is1912-2023` |
| `validate_material_fates` | Yarn, twine, reel cores and residues | Reconcile dry jute and the separate core ledger against site uncertainty. Trace successful rework to one accepted handoff. Confirm destinations and responsibility for all material returns and waste. Mark material unexplained differences, unidentified moisture basis or unverified significant losses as incomplete. | `bis-jute-twine-is1912-2023`, `eu-pef-method-2021` |
| `validate_energy_cohort` | Electricity reference and coverage | Reconcile order clocks and stock cuts to direct and shared electricity intervals. Verify supported duty shares, exclusion of unrelated operations, no overlapping meters, and the kWh-to-MJ conversion where used. Mark significant missing loads or allocation evidence as incomplete. | `eu-pef-method-2021` |
| `validate_customer_model` | Dataset links and scope | Check the explicit service reference and separate accepted twine custody transfer. Attach the service once to a matching customer product model. Verify material upstream supply and treatment links once each, and leave unresolved flow identities explicit. | `unsd-cpc3-twine-services-2025`, `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific gate-to-gate unit process for customer-owned untreated jute packaging twine toll twisting |
| downstream_use | Add this service once to the matching customer twine product model, linking upstream yarn manufacture and downstream transport or use separately where in scope |
| allowed_use | Fixed-line doubling, twisting, winding and accepted reel handoff for the declared untreated jute grade, custody and observation period |
| excluded_use | Complete twine product footprint, separately contracted finishing, technical rope or netting, packaging with finished twine, product performance rating or conformity claims |
| required_metadata | Section 3 qualifiers, matched order and release ledgers, electricity boundary and allocation driver, tare and moisture basis, and responsibilities and destinations |
| required_quality_disclosure | Site representativeness, ranges supported by site evidence, measurement and moisture uncertainty, balance and allocation coverage, and unresolved formal links |
| update_trigger | Change to fee or custody, line and power supply, grade or treatment state, reel configuration, acceptance basis, waste destination, or observation period affecting representativeness |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-twine-services-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 476](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) and [subclass 88217](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88217) | Division 88 fee and ownership distinction, twine manufacturing service, and separation from textile finishing |
| unsd-cpc3-twine-goods | official_guidance | [UNSD CPC 3.0 class 2731 and subclass 27310](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/2731) | Twine goods distinct from the toll service |
| unsd-cpc3-packaging-services | official_guidance | [UNSD CPC 3.0 subclass 85400](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/85400) | Distinguishes packaging other goods from manufacture of the twine used for packaging |
| unsd-isic4-twine-manufacture | official_guidance | [UNSD ISIC Rev. 4 class 1394](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1394) | Independent activity definition for twine, rope and netting manufacture |
| ustc-jute-cordage-1970 | literature | [US Tariff Commission, Summaries of Trade and Tariff Information, Volume 3:1, December 1970, Jute Yarns, Roving, and Cordage, printed pp. 159–160, PDF pp. 167–168](https://www.usitc.gov/publications/other/pub366.pdf) | Historical process evidence distinguishes yarn manufacture from doubling and twisting prepared yarn into twine for wrapping and tying |
| bis-jute-twine-is1912-2023 | official_guidance | [Bureau of Indian Standards product manual PM/1912/3, December 2023, Country Jute Twine under IS 1912:2023, Annexes B and C](https://bis.gov.in/wp-content/uploads/2023/12/PM-1912-CMD2-Dec-2023.pdf) | Supports recording linear density, twist and moisture regain as grade controls. Contract requirements and site evidence specify the tested grade and methods. |
| eu-pef-method-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I §§ 3.2.1, 4.4.2, 4.5–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Reference basis, electricity attribution, multifunctionality hierarchy and primary-data quality |
