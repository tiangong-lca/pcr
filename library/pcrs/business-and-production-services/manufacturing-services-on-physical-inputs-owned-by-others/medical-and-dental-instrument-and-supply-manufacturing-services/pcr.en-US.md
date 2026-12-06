---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.medical-and-dental-instrument-and-supply-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract laboratory completion of new hybrid dentures on customer-owned bars

## 1. Scope and Applicability

Apply this PCR to retrospective environmental inventory for an independently charged laboratory service that delivers a new, completed single-arch hybrid denture on the commissioning organisation's new, physically supplied titanium support bar. The bar is a retained structural component of the accepted article. Establish from the actual job that the commissioning organisation owns the bar at intake and retains title through completion, and that the laboratory never owns the completed article. The same job's accounting records must identify the actual workshop service charge separately from any merchandise, transport or clinical fees. Document first acceptance of the finished article and its linked handback to the principal or its authorised recipient. [unsd-cpc3-2025; avadent-pricelist-2023]

The AvaDent 2023 price list separately names a completed customer-supplied-bar hybrid for either arch, distinct from try-ins, other hybrid variants and digital-file orders. The manufacturer's FAQ corroborates hybrid completion and dispatch in general. The public documents establish the commercial route and its historical listed charge. Study eligibility depends on a real job's evidence of titanium composition, custody, title, actual service charge and accepted handback. [avadent-pricelist-2023; avadent-hybrid-dispatch]

CPC 3.0 subclass 88907 refers to Division 88, where the physical input and output belong to units other than the provider and the transaction is valued by the manufacturing service fee. ISIC Rev. 4 class 3250 expressly includes dentures and dental-laboratory prosthetic articles. The completed physical denture belongs to CPC 3.0 goods subclass 48171, supported by the UNSD 48171 correspondence to artificial teeth and dental fittings and the retained 3.0 structure. The service scope is narrower than 88907 and excludes manufacture of electromedical equipment under 88747 and clinical dental services under 93123. [unsd-cpc3-2025; unsd-isic4-3250; unsd-cpc21-48171]

Exclude lab-owned bars and own-account sales, customer supply of only design files, models or packaging, unfinished or trial articles as deliverables, other prosthetic routes, work on existing dentures, later warranty work, and offsite fitting or other clinical work. Use non-identifying job keys and environmental records. Biological material, patient records, treatment, manufacturing procedures and clinical claims are outside this method.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.medical-and-dental-instrument-and-supply-manufacturing-services |
| classification_refs | CPC 3.0 Medical and dental instrument and supply manufacturing services, narrower. Consult the canonical mapping for its acceptance decision. |
| covered_products | Independently charged laboratory completion of one newly manufactured fixed hybrid denture for a single arch, on a new titanium support bar under continuous principal ownership. |
| excluded_products | Own-account physical goods, other dental goods and lab routes, design-only services, try-ins, existing-article repair, clinical services, electromedical manufacturing and separately charged offsite activities. |
| representative_product | First accepted laboratory service for one new single-arch bar-supported hybrid denture. |
| production_route | Principal-owned physical bar intake, attributable laboratory work and supports, first accepted handback of the completed prosthetic article. |
| market_state | Completed workshop service with a documented, separately identifiable charge, lab release and principal acceptance tied to handback. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver laboratory completion of a new hybrid denture on the principal's physically supplied titanium bar. |
| How much | Completion service for exactly one first-accepted single-arch article. Two eligible arches are counted separately by their individual release and acceptance records, even if their commercial order is shared. |
| How well | The complete article matches the commissioned configuration and bar identity, has workshop release clearance, and has a recorded first acceptance with no unresolved material reservation on that handback. |
| How long or cycle | One laboratory service cycle from qualifying physical receipt to first accepted handback, including attributable attempts and in-gate rework. |
| reference_flow_link | hybrid_denture_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract laboratory completion service for a new hybrid denture on a customer-owned bar |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | workshop and reporting period; route and upper or lower single-arch configuration; non-identifying order/component/output keys; physical bar receipt and material evidence; continuous title and finished-article disposition; independent service charge; lab release and physical handback and acceptance evidence; cohort and rework scope; exchange properties and control coverage and residual destinations |

The service count measures the delivered work. The accepted physical article and unused returns are custody exchanges. The native number-of-items property and unit group define the count basis. A compatible native service product flow remains unverified.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Use one item per unique completed single-arch article at first accepted handback. Keep upper and lower arches in separate study strata. Use the acceptance and custody records to exclude repeat release events, rejected pieces and open work from the count. |
| net_physical_mass | physical custody, material issue and residual records | Mass | kg | Record independently weighed net masses at their observed states using traceable scales and actual tare. Convert measured grams to kilograms by dividing by 1000. Use the component and accepted-article masses separately. |
| site_energy | grid_power | Energy | kWh | Preserve meter basis, time interval and any attribution records. Convert kWh to MJ only if required by the selected model unit and multiply the measured kWh by 3.6. |
| matched_cohort | all inventory rows | Declared exchange property | Declared exchange unit | Divide each attributed cohort amount by the positive first-accepted count N once. Follow the same lot and scope for both numerator and denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Workshop receipt of a new, separately identified titanium support bar physically furnished and continuously owned by the commissioning organisation under an identifiable laboratory service order. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower than medical and dental instrument and supply manufacturing services, limited to a new single-arch hybrid denture on a continuously principal-owned titanium bar and the specified service gate. |
| recursive_input_rule | Keep the bar and other supplied goods as identified goods inputs and distinguish them from the service. Internal work in process and pre-acceptance rework stay within the cohort. Using the service as an input to itself would duplicate the conversion. |
| upstream_dataset_requirement | In a linked product study, attach the actual upstream bar and inbound freight, supplier utilities and consumed materials, and evidenced offsite waste management once. Preserve paired custody exchanges and their upstream responsibility when combining the service and principal ledgers. |
| disclosure | Declare the shop, arch stratum, cohort basis, order and title evidence, gate, transfer records, utility attribution, stock and work-in-process reconciliation, and release and waste destinations. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_eligibility | actual commissioned job | Require linked records for physical delivery and titanium identity of a new principal-owned structural bar, continuous title including the completed article, and an actual separately identifiable workshop charge. With absent or conflicting ownership, fee or component evidence, withhold the service classification for the job. | unsd-cpc3-2025; avadent-pricelist-2023 |
| b_gate | hybrid_denture_service | Include attributable intake and custody, laboratory completion, supporting electricity and materials, inspection and packaging through first accepted handback. Where clearance, physical handback and first acceptance are logged separately, match all three to the same completed unit. Count an authorised carrier pickup as physical handback only when matched to subsequent documented acceptance of the same released unit. Require more than a transport label or early design approval. Exclude subsequent transport, clinical activity and post-acceptance work from the shop boundary. | avadent-pricelist-2023; avadent-hybrid-dispatch; eu-pef-2021 |
| b_stock | stock and work in process | Keep open, unaccepted and in-gate rework states tied to their job keys and carry their stock and attributable burdens until final documented disposition. Keep final rejects, unused returns and accepted articles separately reconciled. | eu-pef-2021 |
| b_residual | workshop residuals and releases | Record captured material, offsite waste transfer and direct environmental releases according to observed physical route. Put external treatment beyond the workshop gate and use its verified destination. If an exchange occurs, add an atomic row for that specific substance or commodity. | eu-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| hybrid_denture_lab | Contract laboratory completion and accepted handback | required | Qualifying title and charge at one declared site and job cohort, with matched custody, work, inspection and documented accepted handback. | foreground | hybrid_denture_service |

### Process: Contract laboratory completion and accepted handback (`hybrid_denture_lab`)

#### Inputs

##### Product flows

###### Principal-owned titanium support bar (`bar_in`)

Use net received mass matched to the physical component key. Track unused returns, accepted incorporation and other dispositions separately.

- Selected flow: Principal-owned titanium support bar
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; avadent-pricelist-2023

###### Prepolymerized polymethyl methacrylate blank (`pmma_blank`)

Include when site issue records identify this feedstock. Track issues by lot and distinguish reusable closing stock from discarded material.

- Selected flow: Prepolymerized polymethyl methacrylate blank
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: avadent-fixed-hybrids; eu-pef-2021

###### Grid electricity supplied to the workshop (`grid_power`)

Use measured grid electricity for included work and evidenced causal shares of electrical support. Document the purchased supply and meter boundary.

- Selected flow: Grid electricity supplied to the workshop
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-pef-2021

###### Polyethylene dispatch bag (`polyethylene_bag`)

When present, count the measured net mass issued with completed units or attributable pre-gate work. Preserve job linkage and exclude returned reusable stocks from consumption.

- Selected flow: Polyethylene dispatch bag
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-pef-2021

#### Outputs

##### Product flows

###### Contract laboratory completion service for a new hybrid denture on a customer-owned bar (`hybrid_denture_service`)

Count the first accepted handback of the finished single-arch unit. The separately weighed article is recorded in the custody exchange.

- Selected flow: Contract laboratory completion service for a new hybrid denture on a customer-owned bar
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; avadent-pricelist-2023
- Range: Fixed reference quantity by definition
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: avadent-pricelist-2023; eu-pef-2021

###### Accepted bar-supported hybrid denture returned to its owner (`accepted_article_return`)

Use measured net article mass including the retained bar. Exclude dispatch packaging and count no additional laboratory product sale.

- Selected flow: Accepted bar-supported hybrid denture returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; avadent-hybrid-dispatch

###### Unused titanium support bar returned to its owner (`unused_bar_return`)

Track only documented net mass and intact identity of the unused bar returned for reuse. Keep the custody outlet distinct from waste and completed production.

- Selected flow: Unused titanium support bar returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; eu-pef-2021

###### Unaccepted bar-supported hybrid denture returned to its owner (`rejected_article_return`)

Use only for a documented non-waste return of the unaccepted article to its owner. The transfer has no service output count. Document final destination when known.

- Selected flow: Unaccepted bar-supported hybrid denture returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; eu-pef-2021

##### Waste flows

###### Discarded polymethyl methacrylate offcut (`pmma_offcut`)

Include the net mass of separately observed and weighed PMMA-only offcuts consigned as waste. Reconcile the outlet with stock and the destination receipt or equivalent record.

- Selected flow: Discarded polymethyl methacrylate offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-pef-2021

###### Discarded bar-supported hybrid denture (`rejected_article_waste`)

Include documented final disposal of a rejected composite article only with evidence of its waste disposition. Use whole net mass and avoid double-counting its constituents as other waste rows.

- Selected flow: Discarded bar-supported hybrid denture
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-pef-2021

###### Separately discarded polymethyl methacrylate machining dust (`pmma_machining_dust_waste`)

Use when an in-scope dry finishing activity produces separately captured PMMA dust that crosses the gate as waste. Confirm material, net dust mass and actual receiver. Keep coarse offcuts separate. For inseparable filter media and dust sent together, describe and weigh that combined material once at the waste gate. Identify the PMMA fraction separately for physical balance only when independently supported.

- Selected flow: Separately discarded polymethyl methacrylate machining dust
- Flow property / unit: Mass / kg
- Amount rule: Attributed net dust mass actually transferred for treatment / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pmma_particles`
- Sources: avadent-fixed-hybrids; dental-particle-study-2025; eu-pef-2021

##### Elementary flows

###### Polymethyl methacrylate particulate released to ambient air (`pmma_particulate_air`)

Use only for independently identified PMMA particulate at an actual outdoor outlet, after any controls in use. Separate that emitted fraction from capture, storage, internal air recirculation and waste disposal. Record the measured particle-size coverage. Indoor sample results and generic particulate mass cannot establish this flow or its amount.

- Selected flow: Polymethyl methacrylate particulate to air
- Flow property / unit: Mass / kg
- Amount rule: Independently identified, measured PMMA particulate mass attributed to the cohort / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pmma_particles`
- Sources: dental-particle-study-2025; eu-pef-2021

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | dedicated and shared laboratory burdens | Assign job-tagged material issue, residuals and interval submetered electricity directly. For a genuinely shared electrical pool, first separate measured circuits or intervals. If direct separation is infeasible, attribute the residual shared pool using documented metered energy per recorded equipment-hour by operating state, with the pool and measured driver covering all activities served over the same intervals. | eu-pef-2021 |
| a_residual | shared electricity and recorded unexplained residual | Reconcile direct, shared and other-use kWh to the parent meter in the same intervals. Exclude dedicated out-of-scope loads from the shared pool. Where measured drivers cannot support a representative causal share, report the residual and withhold a complete foreground result. | eu-pef-2021 |
| a_custody | ownership, rejects and waste | Use the separate conversion charge to identify the economic activity. Attribute the laboratory inventory to the service and preserve the principal-owned article as a custody exchange. Preserve custody inputs and outputs without assigning an extra sale, co-product share, fee-based fraction or recovery credit to ordinary returns, rework or waste. Include attributable burdens of closed failed attempts that belong to the eligible cohort. If an independent valuable output is documented, isolate it and justify its separate treatment before applying this single-service method. | unsd-cpc3-2025; eu-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use a declared, closed cohort of otherwise eligible ordered arch units at one site for one arch configuration. Specify the reporting period and cohort entry rule independently of job success. Keep a line for each received bar, its destination, and each work attempt. Close the work and authorize disposition before admitting a cohort's burdens to normalization. Where meter periods straddle accounting periods, retain records across boundaries and allocate energy from the relevant periods to the closed cohort using documented job attribution. Avoid dividing an entire invoice period by an unrelated release count.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_release | hybrid_denture_lab | contract eligibility and delivered output | joined job and release ledger | non-identifying order, bar and arch keys; bar material and received state; title clauses and disposition; invoiced charge and paid or posted settlement record; lab release, physical handback and first acceptance evidence; dates and reservation state | Match contract, receiving receipt, charge record and custody/acceptance events for the same job and arch unit. Count each positively accepted final release once. | item | every job and gate event | from opening custody through closed disposition | declared shop and its authorised handback record | sum unique eligible first-accepted arch items as N | job-level join, dated records, no duplicates and justified exclusions |
| cp_material | hybrid_denture_lab | custody and physical materials | calibrated weighing and stock ledger | material and component keys; gross, actual tare and net mass; issue, return and carryover dates; incorporated mass evidence; accepted article mass; reusable or scrap disposition; scale resolution | Weigh actual items and issued material or use traceable calibrated weighing records. Maintain separate physical ledgers by material and stock state, and separately record the accepted article's net mass from gross mass less actual tare. | kg | each transfer, disposition and stock close | opening to closing count across attributed work periods | declared shop and stock locations | reconcile by material, then report cohort quantity per reference flow | calibrated scale, uncertainty and lot-to-job trace, stock and mass closure |
| cp_power | hybrid_denture_lab | purchased electricity | meter and equipment-time ledger | meter and circuit IDs; timestamp and interval kWh; direct reads; relevant operating state and hours; charged shop areas; parent meter totals | Read calibrated interval meters and verify which circuits serve the measured work. Join equipment-time logs and contemporaneous energy intensity measurements where a shared pool must be attributed. | kWh | at metered interval resolution, reviewed at each reporting close | periods containing all attributable work and reconciled meter totals | identified workshop circuits and supported shared loads | sum attributed cohort kWh per reference flow | meter coverage and calibration, all served activity drivers and utility reconciliation |
| cp_outlet | hybrid_denture_lab | workshop waste and direct releases | destination, scale and site monitoring records | material or specific substance; amount and unit; outlet or receiving medium; waste transfer and destination IDs; open stocks; measurement or factor basis and coverage | Pair each site record with the material, period and route. Separate internal capture, offsite transfer and verified environmental release. Retain the paperwork for stocks awaiting transfer. | kg | by exchange event or recorded monitoring interval | work periods and documented closing disposition or waste stock | declared shop and physical boundary | aggregate each physical outlet quantity per reference flow | transfer receipt or documented monitoring basis, custody records and reconciled closing stock |
| cp_pmma_particles | hybrid_denture_lab | PMMA dust destinations and verified outdoor releases | Matched production, filter, scale and outlet records | Non-identifying job and machine keys, PMMA grade and operation, capture and recirculation state, dust net mass and destination, exhaust identity, exact analyte and size basis, measured mass or concentration and compatible gas volume, sampling intervals and detection limit | Join lot and operation logs to dust stock, consignment and actual outlet records. Do not transfer an indoor measurement to an environmental outlet. | kg or mg/m3 and m3 | Each waste movement and compatible outlet interval | Matched eligible production and documented removal periods | Actual collector and environmental outlet | per reference flow | Material-specific identification, calibration, controls, receiver record and sampling coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | hybrid_denture_service | N is the number of distinct arch-unit keys with an eligible actual order, workshop release, completed handback and first accepted event. Require N greater than zero. Report 1 item for one service reference. | cp_job_release | N, reference amount | unsd-cpc3-2025; avadent-pricelist-2023 |
| c_mass | bar_in, pmma_blank, accepted_article_return, unused_bar_return, rejected_article_return, pmma_offcut, rejected_article_waste, pmma_machining_dust_waste, pmma_particulate_air | Net mass is measured gross mass less the measured tare. Reconcile each material before normalization. Opening stock plus external receipts equals closing stock plus material in the accepted articles, unused material returned, material in non-waste rejected returns, material transferred as waste and measured direct losses. Count each physical quantity once. Use documented constituent amounts for a material-specific balance on a composite stream. If constituent amounts are unavailable, retain the measured composite total and disclose the unresolved material-specific balance. Disclose residuals against measurement uncertainty. Use the whole article mass as a separate cross-check, without adding it to the component mass balance. | cp_material; cp_outlet | reconciled attributable exchange quantities in kg | eu-pef-2021 |
| c_electricity | grid_power | Attributed kWh equals the sum of directly assigned kWh and shared-pool kWh multiplied by the cohort's fraction of the measured physical driver. Scope the denominator of each fraction to all activities served by that pool in the period. Reconcile the pools with the parent meter without overlap. | cp_power | cohort electricity in kWh | eu-pef-2021 |
| c_pmma_particles | pmma_machining_dust_waste, pmma_particulate_air | Use verified net PMMA dust mass actually handed over as waste. For an outdoor outlet, use validated measured mass or PMMA-specific concentration multiplied by discharged air volume for the matched interval and consistent reference conditions. Convert mg to kg. Allocate shared measurements only with a representative physical basis. Reconcile PMMA constituents with offcuts, stock and other documented exits without using the balance difference as an emission. Treat particulate size aggregates and nested fractions on a disjoint basis. | cp_pmma_particles; cp_material | Separate attributed PMMA waste and emitted mass in kg before normalization | dental-particle-study-2025; eu-pef-2021 |
| c_normalize | all inventory rows | Divide each separately reconciled attributed cohort exchange amount by N once, preserving its measured physical unit. Keep unverified exchanges unresolved. | cp_job_release; cp_material; cp_power; cp_outlet; N | amount per reference flow | eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_gate | eligibility and output | Require primary job evidence of the same bar and arch through intake, charge, release, custody and first acceptance. Remove identifying information before exporting study evidence. | redacted contract, invoice or equivalent settled charge record, material record and signed or system-verified events |
| q_closure | matched cohort | Reconcile component keys, material balances, opening and closing stock, and utility boundaries. Retain pre-acceptance failure burdens and record the disposition of each failed or ongoing job. | cohort close record, scale and meter checks, dated rework records, physical stock and final disposition |
| q_plausibility | numerical foreground | Disclose evidence coverage, resolution and uncertainty for quantities. Keep missing and unknown values distinct from observed zero. A representative range for service energy, material, loss or emissions requires measurements on eligible cases with the stated boundary. | measurement coverage report, evidence of observed absence, and gap and uncertainty register |
| q_identity | exchange identity | Before a database-bound export, verify each atomic product, waste and elementary flow, its actual unit/property links, and the compatibility of the service flow with the native count basis. | native direct-read links, separately validated data packages, and identity resolution records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_commercial | job eligibility | Reject the case if it lacks a documented physically supplied structural titanium bar, continuous principal title to input and completed article, an actual separate workshop fee, or matching completion, handback and acceptance. | unsd-cpc3-2025; avadent-pricelist-2023 |
| v_count | hybrid_denture_service | Require one item per uniquely identified first-accepted completed arch and one positive cohort count. If an event records rejection, an intermediate try-in, rework within the original gate or a duplicate of acceptance, retain its job and disposition and exclude that event from the count. | avadent-pricelist-2023; avadent-hybrid-dispatch |
| v_reconcile | material, status and electricity ledgers | Require traceable receipts and releases, stock and residual reconciliation, and measured energy attribution on the same cohort. If unmeasured quantities or unjustified residuals prevent material or energy closure, report incompleteness and withhold the foreground result. | eu-pef-2021 |
| v_pmma_particles | PMMA particulate quantity and fate | Confirm cohort, material identity, documented capture and actual destination. Require a compatible measured exhaust basis for a release and distinguish verified absence, non-detect and missing measurements. Do not duplicate a single physical mass in offcuts, collected dust, composite waste and outdoor release. | dental-particle-study-2025; eu-pef-2021 |
| v_export | identified study package | Require compatible flow identity, count support, unit links and source coverage. Omit any patient or clinical data. Apply to the environmental service inventory only. | eu-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset for comparable documented workshop services after study verification |
| downstream_use | Link the completed workshop service to the principal's product study with its separately traced material and transport responsibilities. |
| allowed_use | Retrospective inventory of a documented, comparable single-arch laboratory conversion service at its declared workshop gate. |
| excluded_use | Whole denture product footprints based on the service alone, own-stock output, product certification, clinical performance, patient care, and generalisation to other dental goods or gates. |
| required_metadata | Required reference qualifiers, arch- and cohort-level acceptance basis, attribution and exclusions, custody and ownership links, primary evidence coverage and verified exchange identities. |
| required_quality_disclosure | Missing identities or exchanges, meter and material closure, quantified uncertainty, justified omissions and downstream treatment links. |
| update_trigger | A change to title or supply route, delivered article or arch stratum, first accepted handback, workshop or attribution conditions, or material and waste routing. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF pp. 265, 473, 481, 485, 507 and classification structure. | Finished physical goods class context, Division 88 ownership and fee, 88907, and exclusion of 88747 and 93123. |
| unsd-isic4-3250 | official_guidance | [UNSD ISIC Rev. 4 class 3250 explanatory note](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3250). | Direct manufacturing activity scope for dentures and dental-lab articles, excluding electromedical apparatus. |
| unsd-cpc21-48171 | official_guidance | [UNSD CPC 2.1 subclass 48171 and its HS correspondence](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/en/1074/48171), HS 902121 and 902129. | Dental goods evidence that corroborates the identically labelled CPC 3.0 physical goods subclass. It does not define the service code. |
| avadent-pricelist-2023 | extension_guidance | [AvaDent 2023 Digital Prosthetics price list, 1-1-23_V9](https://7157e75ac0509b6a8f5c-5b19c577d01b9ccfe75d2f9e4b17ab55.ssl.cf1.rackcdn.com/QNFNCXYY-PDF-2-636483-4515683348.pdf), p. 1, AvaDent Hybrids, AHDC2000 and AHDC2500. | Direct historical offer and distinct listed charge for the completed customer-supplied-bar route, with distinct arch codes and a general note about dispatch. |
| avadent-hybrid-dispatch | extension_guidance | [AvaDent FAQ, Turnaround & delivery](https://www.avadent.com/faq/). | Distinguishes approval of design, hybrid completion and dispatch in the manufacturer's general service. It does not evidence a particular bar, paid job or accepted handback. |
| avadent-fixed-hybrids | extension_guidance | [AvaDent Fixed Hybrids, Solid Bar and Material](https://www.avadent.com/products/fixed-hybrids/). | Corroborates the structural bar and PMMA in adjacent hybrid configurations. Require actual material and site records for the specific commissioned case. |
| eu-pef-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 3.2.1, 4.3, 4.4.2, 4.5 and 4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng). | General unit, inventory, site data and multifunctionality principles. No category-specific amounts are adopted. |
| dental-particle-study-2025 | literature | [Airborne Dental Material Particulates and Occupational Exposure: Computational and Field Insights into Airflow Dynamics and Control Strategies, 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12656123/), material scope and indoor experiment. | Supports the mechanical particle generation and capture screening. Occupational measurements and simulated indoor concentrations provide no outdoor mass, quantitative range or process default. |
