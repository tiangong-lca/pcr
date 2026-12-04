---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.metal-waste-and-scrap-recovery-recycling-services-on-a-fee-or-contract-basis
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract dry shredding and magnetic recovery of ferrous industrial scrap

## 1. Scope and Applicability

Use this PCR for a fixed-site, fee-based or contracted service that shreds and magnetically separates customer-owned, source-segregated, oversized nonhazardous ferrous industrial scrap. Eligible feed contains magnetically recoverable steel, has no free liquid and fails a documented size or liberation requirement for direct use as industrial feedstock when received. The mechanical operation must make that scrap fit for further industrial processing. The customer retains title to the feed and accepted ferrous output. The operator has custody between receipt and handoff, and completes the service by releasing one specification-accepted ferrous scrap grade to the customer or its nominated receiver and documenting the disposition of processing residues. [unsd-cpc3-notes-2025; jrc-waste-treatment-2018; eu-iron-steel-scrap-2011]

Comparable datasets use the same intake condition, treatment sequence, acceptance specification, residue accounting and handoff point. Exclude collection, trading, storage or sorting without transformation, own-account recovery, feed already fit for direct industrial use, feed requiring recovery of nonmagnetic steel grades, mixed municipal shredder feed, vehicles, electrical equipment, hazardous input, depollution, wet shredding or washing, non-ferrous product recovery for a separate market, chemical recovery, remelting and steelmaking. [unsd-cpc3-notes-2025; jrc-waste-treatment-2018]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.metal-waste-and-scrap-recovery-recycling-services-on-a-fee-or-contract-basis |
| covered_products | Contract processing of dry, oversized ferrous scrap from an identified industrial generator into one receiver-accepted shredded ferrous scrap grade. |
| excluded_products | Own-account scrap recovery, brokerage of received scrap, size grading without shredding, vehicle or appliance shredding, wet or chemical treatment, separate non-ferrous recovery services, remelting and production of steel. |
| representative_product | Customer-custody contract service with one accepted shredded ferrous scrap grade returned to that customer or its nominated receiver. |
| production_route | Receipt inspection and net weighing, electrically driven dry shredding and magnetic separation, dedusting, quality inspection and contracted handoff. |
| market_state | Paid transformation service at the site handoff gate. The accepted steel scrap is a physical intermediate carried in the customer's material account. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Transform a customer's eligible ferrous industrial scrap into the agreed shredded steel scrap grade by dry mechanical size reduction and magnetic separation. |
| How much | Complete the contracted service for 1 kg of eligible net incoming scrap, measured as received and processed in a reconciled cohort. |
| How well | A customer or its nominated receiver accepts the traced ferrous output against a dated grade specification with explicit size, foreign-material and contamination criteria and confirms the residues' disposition through traceable records. |
| How long or cycle | One traced processing cohort from accepted receipt through quality release and handoff, including reruns and documented residue dispatch. A cohort may span shifts or reporting periods. |
| reference_flow_link | `recovery_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract dry ferrous scrap recovery service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Fee or contract basis; customer title and nominated receiver; source-segregated magnetically recoverable ferrous industrial feed; as-received net input mass; documented inlet size or liberation failure; electric dry shredding and magnetic separation; dated receiving grade and acceptance evidence; common cohort and site handoff; documented yield, residue destinations and mass-balance uncertainty. |

Declare these qualifiers in the dataset metadata or reference exchange description. The mass property measures eligible feed processed by the completed service. Report the accepted steel scrap mass as a separate physical output of the same service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_mass_basis | Service reference and all normalized exchanges | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Subtract measured vehicle or container tare from gross inlet weight using calibrated scales. Sum distinct intake-accepted loads once for each completed cohort. Exclude rejected intake and packaging. Keep the as-received net accepted mass as the denominator even when dry masses are reconstructed to check solids closure. |
| solids_mass_basis | Incoming scrap, accepted scrap, residue, dust and stock | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record gross, tare and net masses before conversions. Compare scrap-derived dry solids on a consistently documented basis. Use paired moisture evidence where material and separate introduced solids, such as equipment wear, where material. Keep internal recirculation out of external totals. |
| energy_unit_basis | Metered electricity | Energy | kWh | Use the meter's native interval and unit. Convert kWh to MJ by multiplying by 3.6 only when the background inventory requires MJ. Preserve the original readings and conversion basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned source-segregated dry nonhazardous ferrous industrial scrap presented to the recovery site with a documented size or liberation failure against the identified receiving specification. |
| starting_condition_role | Customer material supplied for contracted processing. The incoming scrap enters as a measured waste flow at the site gate. |
| product_classification_scope | Physical transformation of ineligible metal scrap into a specification-accepted ferrous intermediate by a fee-earning operator. |
| recursive_input_rule | Treat the inbound customer scrap as a measured gate transfer. Trace its physical origin for eligibility and avoid re-entering the same recovery service through the scrap input. Link the service only once in the larger system. |
| upstream_dataset_requirement | Link attributable purchased electricity, actually consumed or amortized operator inputs and any purchased residue logistics and treatment to geographically and technologically representative inventories. Disclose data gaps and avoid overlapping links. |
| disclosure | Declare the owner and custodian, acceptance and handoff points, included equipment and post-gate residue services, the original material production and prior logistics excluded by the site gate, and any limitations on source evidence. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| gate_receipt | Feed and inlet handling | Record the contract, lot and source, weight and tare, inlet condition, and the exact receiver requirement that makes the scrap unusable as received. Retain rejected-intake logs outside the service-mass denominator and distinguish rejection before processing from residue generated after acceptance. | unsd-cpc3-notes-2025, jrc-waste-treatment-2018 |
| gate_operations | Operator operations | Include attributable intake handling, dry shredding, magnetic separation, ventilation and dust capture, stock movements, output checks, rework and gate dispatch. Meter the actual line and justify physical attribution of shared gate activity to accepted cohorts. Screen equipment supply, maintenance inputs and utilities for materiality and declare any justified exclusions. | jrc-waste-treatment-2018, ec-environmental-footprint-2021 |
| gate_custody | Accepted ferrous output | End the customer's material transfer at documented gate handoff with customer or nominated-receiver acceptance of one traceable ferrous grade. Link gate quality and downstream receipt evidence if acceptance is recorded off site. Exclude the accepted scrap's outbound haul and further processing from this service gate. | unsd-cpc3-notes-2025, eu-iron-steel-scrap-2011 |
| gate_residues | Operator-generated residues | Record each residue stream's mass, classification, custody transfer, hauler and actual treatment destination. Include service-attributable transport and treatment through linked inventories once, including subcontracted work. Keep the upstream burdens of generating or bringing the customer's scrap to the gate outside this service inventory. | jrc-waste-treatment-2018, ec-environmental-footprint-2021 |
| gate_quality | Claims of output fitness | Compare the recorded inlet condition and traceable post-process sample or inspection with the signed grade, its dimensional limits, foreign-material tolerance and contamination controls. Document rejects and rework. Acceptance under a contract and any regulatory end-of-waste determination require separate evidence. | unsd-cpc3-notes-2025, eu-iron-steel-scrap-2011, eu-waste-treatment-bat-2018 |

## 6. Process Inventory Structure

Retain intake, fragmentation, magnetic separation, dedusting, quality release and dispatch as separately identifiable stages in the operating log for the one foreground unit process. Recombine their attributable meter and material records at the common gate. Track stock and recirculation internally to prevent double counting. Account for additional material site exchanges with individual records, including each material maintenance input and each applicable direct pollutant. When reporting both total dust and constituent masses, document the overlap so the same particulate mass is counted once in material closure. [jrc-waste-treatment-2018; eu-waste-treatment-bat-2018]

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contract_recovery | Contract dry shredding and magnetic recovery | required | Traceable receipt, transformation and release of an accepted grade with documented residue routing | foreground_production | per 1 kg reference flow |

### Process: Contract dry shredding and magnetic recovery (`contract_recovery`)

#### Inputs

##### Product flows

###### Purchased electricity (`line_electricity`)

Use measured electricity from intake equipment, shredder, magnetic separator, dust collection and dispatch on the traced line. Attribute shared meter readings with documented run-time and power evidence.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable electricity for the cohort divided by its accepted net feed mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-waste-treatment-2018, ec-environmental-footprint-2021

###### Replacement hammer (`hammer_steel`)

Include actual consumed share of replacement hammers when low-alloy steel is verified from the part specification. Model other confirmed hammer materials as separate exchanges and distinguish released wear solids from feed-derived solids when material.

- Selected flow: Low-alloy steel shredder hammer
- Flow property / unit: Mass / kg
- Amount rule: Attributable consumption over the matched component replacement interval divided by accepted net feed mass for that interval.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-waste-treatment-2018, ec-environmental-footprint-2021

###### Replacement filter (`dedusting_bag`)

Include if installed filter bags are polyester and their consumption is material. Track any other medium as a distinct exchange and record the masses and fates of bag substrate and captured dust separately under filter_substrate_fate.

- Selected flow: Polyester dust filter bag
- Flow property / unit: Mass / kg
- Amount rule: Attributable consumed mass over the audited filter replacement interval divided by accepted net feed mass for that interval.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-waste-treatment-2018, ec-environmental-footprint-2021

###### Bearing lubricant (`bearing_grease`)

Include when this formulation is used and material. Use net issues from the maintenance inventory and identify a different actual grease formulation as its own exchange.

- Selected flow: Lithium-soap bearing grease
- Flow property / unit: Mass / kg
- Amount rule: Attributable consumed grease mass divided by accepted net feed mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ec-environmental-footprint-2021

##### Waste flows

###### Eligible incoming scrap (`intake_scrap`)

This waste flow transfers customer material to the operator's custody. Record the net site-gate mass, intake lot, origin and failure of the documented direct-use condition.

- Selected flow: Oversized nonhazardous ferrous industrial scrap
- Flow property / unit: Mass / kg
- Amount rule: 1 kg of intake-accepted scrap per 1 kg of completed recovery service.
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: unsd-cpc3-notes-2025, jrc-waste-treatment-2018

#### Outputs

##### Product flows

###### Completed contract service (`recovery_service`)

Emit the reference service at accepted grade handoff for the complete reconciled cohort. This service quantity uses incoming mass and carries no additional physical mass in the solids balance.

- Selected flow: Contract dry ferrous scrap recovery service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: unsd-cpc3-notes-2025, ec-environmental-footprint-2021

###### Accepted returned material (`accepted_ferrous`)

Record each accepted handoff weight and the receiver's matched grade inspection. Keep the material transfer in the customer's custody chain and separate from the service output.

- Selected flow: Receiver-accepted shredded ferrous steel scrap
- Flow property / unit: Mass / kg
- Amount rule: Accepted net steel scrap mass divided by the same cohort's accepted net feed mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-waste-treatment-2018, eu-iron-steel-scrap-2011

##### Waste flows

###### Unmarketed separator reject (`nonmagnetic_residue`)

Record the unmarketed mixed residue from the magnetic separation line as one waste stream where it is physically collected together. If the line discharges segregated residue streams, record each individually. Document actual waste classification and destination.

- Selected flow: Unmarketed nonmagnetic shredder residue
- Flow property / unit: Mass / kg
- Amount rule: Net nonmagnetic residue mass divided by the same cohort's accepted net feed mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-waste-treatment-2018, ec-environmental-footprint-2021

###### Dry filter solids (`captured_dust`)

Weigh the captured dust as a separate solid waste. Assign an actual treatment inventory and keep dust captured by the filter out of the direct air exchange.

- Selected flow: Captured dry shredder filter dust
- Flow property / unit: Mass / kg
- Amount rule: Net captured dust mass divided by the same cohort's accepted net feed mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-waste-treatment-2018, eu-waste-treatment-bat-2018

###### Spent polyester dust-filter bag substrate (`spent_polyester_filter_bag`)

Include when a verified polyester bag previously served this route's dry dust collector and is actually dispatched to waste treatment. Track reinstallation after cleaning, returns, storage and reusable components separately. Verify substrate mass independently of adhering dust and supports.

- Selected flow: Spent polyester dust-filter bag substrate
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable net spent substrate dispatched, based on measured data for the matched service interval, by the cohort's accepted net feed mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `filter_substrate_fate`
- Sources: `cpe-metal-recycling-filter-media`; `epa-fabric-filter-bag-cake`; `eu-waste-treatment-bat-2018`

###### Post-process rejected scrap (`offspec_ferrous`)

Record ferrous scrap rejected after shredding that leaves for waste treatment and cannot be released under the specified grade. Keep reruns in work in progress until their final accepted or waste destination is known.

- Selected flow: Off-spec shredded ferrous scrap for treatment
- Flow property / unit: Mass / kg
- Amount rule: Net off-spec ferrous scrap dispatched for treatment divided by the same cohort's accepted net feed mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-waste-treatment-2018, eu-iron-steel-scrap-2011

##### Elementary flows

###### Direct particulate to air (`released_dust`)

Include directly emitted shredder particulate to ambient air. Use compatible, non-overlapping stack and fugitive estimates with a documented particle-size convention. Screen composition and add relevant characterized substances with non-overlapping accounting for total mass.

- Selected flow: Total suspended particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Site-supported locally released particulate mass divided by the same cohort's accepted net feed mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-waste-treatment-2018, eu-waste-treatment-bat-2018

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| one_contract_function | Service and returned scrap | Apply this method to a single purchased transformation function, evidenced by customer ownership, one accepted grade and one contracted processing fee. Attribute the operation and its residue obligations to that service. Record the return of the ferrous material separately in the same customer's material account. When linking the material downstream, carry the same service inventory once. | unsd-cpc3-notes-2025, ec-environmental-footprint-2021 |
| multioutput_limit | Shared equipment and additional functions | Subdivide independent lines or cohorts using measured inputs or physical drivers before attributing shared burdens. A second independently specified recovery service, separate marketable co-product or operator retention or sale of recovered material requires a separate multifunctionality decision. Hold an inseparable operation with any such additional output outside this PCR rather than inferring a product share from mass or fees. | ec-environmental-footprint-2021, jrc-waste-treatment-2018 |
| no_credit | Accepted scrap and waste streams | Record actual material destinations. Do not subtract avoided primary steel, avoided landfill or electricity recovery, or use undocumented substitution, price or yield to credit the service. Apply any additional recycling accounting only in a separate study that states its method and reconciles the service and material inventories. | ec-environmental-footprint-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| intake_and_title | contract_recovery | Intake and title | Contract, gate weighbridge and intake inspection records | Contract and site, fee basis, owner, generator, lot, gross, tare and net weights, time, feed specification and failure, visual inspection and evidence of magnetic response, acceptance or rejection | Calibrated gate weighbridge and recorded container tare. | kg for gross, tare and net weights | Record every incoming load. | Intake records for the matched processing cohort, with acceptance or rejection dated at receipt. | Contracted recovery site and its intake gate. | Connect accepted loads to the processing cohort. Count each accepted net load once in the completed-service denominator and exclude rejected loads. | Keep the gate weighbridge calibration and tare records, intake inspection evidence and the intake rejection register with disposition and evidence. |
| production_and_energy | contract_recovery | Production and energy | Line run, meter, maintenance and purchased-work records | Cohort and line, run and rework timestamps, start and end meters with units, idle or shared intervals, equipment powers, maintenance issues and replacement activity | Use line run logs, start and end meter readings and maintenance records. Gather supplier-specific consumption data for any purchased work. | Native meter units, including kWh for electricity, and kg for consumed maintenance materials. | Record each run and meter interval, including rework. | Matched cohort, meter and component replacement intervals. | The matched recovery line, attributable shared equipment and purchased work. | Assign electricity and operator inputs to the same cohort or use a documented physical driver. | Retain meter checks, line and maintenance logs, run-time and power evidence for shared meter attribution, and supplier data. |
| product_release_and_residue | contract_recovery | Product release and residue | Gate weighing, work-in-progress, grade acceptance and residue dispatch records | Independent gross and tare weighing, stock and rework states, receiver and consignment, actual specification and measured quality, moisture evidence, carrier, waste classification, treatment route and receipt | Weigh gross and tare for gate transfers independently. Weigh opening and closing work in progress on the same boundary. | kg for gate and stock masses. Retain the native units of moisture and grade evidence. | Record each handoff or dispatch and opening and closing work in progress. | Match handoff and dispatch to the cohort and stock records to the same accounting window. | The recovery site gate and its stock boundary, with linked customer or nominated-receiver and actual treatment evidence. | Record each handoff or dispatch against the matched cohort. Keep accepted ferrous material and each residue stream separate and reconcile stock and rework. | Obtain operator inspection and linked customer or nominated-receiver acceptance and actual treatment documentation. Retain moisture evidence and gate and stock weighing records. |
| direct_releases | contract_recovery | Direct releases | Site monitoring and site-specific emission estimates | Control equipment, run conditions, discharge points, measurement dates, exhaust flow, representative concentration and operating hours, fugitive assessment, detection bounds, receiving compartment | Use site-specific monitoring or a justified site-specific estimate. Assess episodic releases and detection limits. | Native units for exhaust flow and concentration, operating hours and kg for estimated released particulate mass. | Record monitoring or estimation events and assess episodic releases. | Monitoring dates, representative operating conditions and hours for the matched cohort. | The recovery line, its discharge points and fugitive releases, and the actual receiving compartment. | Combine nonoverlapping stack and fugitive estimates for the matched cohort. Record captured filter dust separately from what reaches the environment. | Retain dated monitoring or estimation evidence and detection bounds. Disclose material gaps without setting them to zero. |
| filter_substrate_fate | contract_recovery | Removed bag material, service interval and fate | Part specification, installation and replacement log, net-weight evidence and treatment receipt | collector and bag IDs, polyester identity, installation and removal, lines and cohorts served, disposition and dispatch status, gross and tare, dust and support mass, receiver and treatment | Confirm part specification and use. Determine net substrate mass from safe weighing or traceable composition records, verify fate and document attribution for shared collectors. | kg | Each replacement, storage change and dispatch | Verified bag service interval and associated waste transfer | Dry dust collector serving this route and corresponding waste gate | per 1 kg reference flow | Actual material and use records, substrate mass evidence, scale calibration and treatment receipt |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| completed_service_mass | Service denominator | Sum the net as-received masses of unique initially accepted loads attributable to a reconciled completed cohort. A completed cohort has a positive mass of receiver-accepted output and documented disposition for all other material. Keep open or wholly failed cohorts separate and disclose their material and burdens. If relevant to the claimed representativeness and not defensibly assignable, hold the dataset for review. | Intake, stock, release and dispatch records | Accepted kg processed per completed cohort | unsd-cpc3-notes-2025, ec-environmental-footprint-2021 |
| normalized_inventory | Cohort inventory and accepted yield | Divide the measured or reconstructed exchange total by the matched accepted net feed mass. Apply the same denominator to accepted ferrous output to report kg accepted scrap per kg service. Aggregate comparable closed cohorts by dividing sums of numerators by sums of denominators. Retain native units and report dry solids balances separately. | Cohort exchange totals and accepted net feed mass | Exchange amount per 1 kg reference flow and accepted material yield | ec-environmental-footprint-2021, jrc-waste-treatment-2018 |
| dry_solids_closure | Each matched cohort or reconciled accounting window | On a consistent scrap-derived dry basis, closing residual = inlet plus opening stock minus accepted ferrous, each dispatched residue, airborne particulate and closing stock. Track solid contributions from wear and other operator inputs outside the scrap-derived terms where material. Exclude internal rework movements and report any remaining residual explicitly. Reconcile any moisture correction, stock carryover or split before combining accounting windows. | Weighed gate streams and stocks, moisture, wear and dust estimates | Signed mass residual and uncertainty in kg, reported separately from exchange estimates | jrc-waste-treatment-2018, eu-waste-treatment-bat-2018, ec-environmental-footprint-2021 |
| net_spent_polyester_filter | spent_polyester_filter_bag | Use measured net substrate mass or verified loaded gross mass less tare, dust and support mass. Attribute documented dispatches to cohorts over the service interval using a measured physical driver for shared collectors, then divide by matched accepted net feed mass under normalized_inventory. Treat bag substrate as operator-derived. Count adhering dust once. If the split cannot be substantiated, retain the actual mixed waste transfer and its fate and leave substrate mass unresolved. | filter_substrate_fate, production_and_energy, product_release_and_residue | Attributable kg spent polyester filter substrate per 1 kg reference flow | eu-waste-treatment-bat-2018, cpe-metal-recycling-filter-media, epa-fabric-filter-bag-cake |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_custody | Each cohort | Tie intake identity, material custody, equipment logs, all dispositions and one accepted grade to the same sites, contract and time window. Quantities from open cohorts may enter the stock reconciliation only. | Signed contract or work order, dual gate tickets, run and stock ledgers, inspection and release evidence. |
| dq_closure | Mass records and calculation | Establish a fit-for-purpose closure tolerance before assessment based on scale calibration, sample representativeness, stock and moisture uncertainty, and dust estimation. Investigate exceedances. Do not use a default yield, force numerical closure, or label an unknown imbalance as dust. | Tare and calibration records, uncertainty calculation, evidence for corrections and outstanding discrepancies. |
| dq_support | Utilities, maintenance, emissions and residual treatment | Use records covering the declared facility, selected technology and cohort interval. Identify meter attribution, source and uncertainty, actual receiving compartment and residue treatment evidence. Disclose unsupported background inventories and review material missing exchanges. | Meter checks, supplier data, line logs, maintenance and monitoring records, waste carrier and treatment receipts. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | Eligibility | Reject cases missing the contract and customer title, in-scope feed evidence, documented direct-use failure or actual transformation and magnetic separation. | unsd-cpc3-notes-2025, jrc-waste-treatment-2018 |
| validate_gate | Accepted output and residue routing | Require a traced dated grade specification, evidence of inlet and finished condition, receiver acceptance and separate destinations for residues. Treat an unverified or wholly failed grade as incomplete service evidence. | unsd-cpc3-notes-2025, eu-iron-steel-scrap-2011, eu-waste-treatment-bat-2018 |
| validate_quantity | Reference and matched mass balance | Require one 1 kg service output and separately accounted physical exchanges. Verify positive matched denominator, consistent opening and closing stock, unique loads, and reconciliation within the documented tolerance based on uncertainty. Flag unexplained gaps or aggregation across mismatched meter, stock, weight or release windows. | jrc-waste-treatment-2018, ec-environmental-footprint-2021 |
| validate_burdens | Attribution and direct releases | Require metered or justified physical attribution of operator inputs and auditable air and residue routing. Check whether downstream use duplicates service burdens or includes unsubstantiated credits. | jrc-waste-treatment-2018, eu-waste-treatment-bat-2018, ec-environmental-footprint-2021 |
| validate_multifunction | Scope of return and other outputs | Require evidence of one contracted processing function, the ferrous return in the customer's material chain and no separately marketable inseparable co-product. Escalate separately specified services or commercially retained outputs for independent review. | ec-environmental-footprint-2021, unsd-cpc3-notes-2025 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Link one contracted dry shredding and magnetic recovery service at its site gate, using kg of eligible incoming scrap and the declared recovered yield. |
| allowed_use | Matched contract and feed eligibility, captured dust and residue routing, grade requirements, geographical supply and custody conditions. Where using a per-kg-accepted-output representation in a larger study, convert using the observed matching cohort yield and apply the service inventory only once. |
| excluded_use | Direct proxy for traded scrap, untreated scrap origin, finished steel, remelting, mixed shredding, own-account recovery, conversion to primary steel saved or end-of-waste approval. |
| required_metadata | Facility, contract and customer custody treatment, feed origin and eligible condition, period and cohorts, line technology, service and material reference basis, gate and receiving grade, residue destination and boundary decisions. |
| required_quality_disclosure | Accepted yield, cohort coverage including failed or open cohorts, mass residual and uncertainty, actual measured and estimated exchanges, any exclusions, background links and gaps. |
| update_trigger | Change of customer ownership terms, receiving grade, incoming stream, shredder or separation technology, reporting basis, co-product function, emission control, or waste treatment destination. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, subclass 89410](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Contract transformation requirement, secondary industrial feed and exclusions for own-account recovery and trade without transformation. |
| jrc-waste-treatment-2018 | official_guidance | [JRC, Waste Treatment BAT Reference Document, Table 2.8 and §3.1 Mechanical treatment in shredders of metal waste](https://publications.jrc.ec.europa.eu/repository/handle/JRC113018) | Receipt and controlled processing stages, material outputs, dust collection, release and characterization of shredder residues. The PCR does not transfer mixed-feed performance values. |
| eu-iron-steel-scrap-2011 | official_guidance | [Council Regulation (EU) No 333/2011, Annex I §§1–3](https://eur-lex.europa.eu/eli/reg/2011/333/oj/eng) | Receiving grade, input inspection, separation and documented completed treatment as evidence patterns. Numeric limits and legal status apply only in their own jurisdiction and scope. |
| eu-waste-treatment-bat-2018 | official_guidance | [Commission Implementing Decision (EU) 2018/1147, Annex BAT 8, 25 and 26](https://eur-lex.europa.eu/eli/dec_impl/2018/1147/oj/eng) | Waste acceptance, emissions-to-air monitoring and controlled mechanical treatment. |
| cpe-metal-recycling-filter-media | literature | [CPE Filter Systems, central dust collection for metal recycling, bag wear and As Built](https://cpef.com/multiple-ageing-collectors-replaced-by-one-central-system/) | Bag wear and alternative polyester or aramid media in mixed metal recovery. Verify actual route configuration and fate. |
| epa-fabric-filter-bag-cake | official_guidance | [US EPA, Fabric Filter Bag Leak Detection Guidance, §2.1](https://www.epa.gov/sites/default/files/2021-01/documents/bagleakddetectionguidance.pdf#page=8) | Distinguishes fabric substrate from the dust collected on it. |
| ec-environmental-footprint-2021 | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I §§3.2.1, 4.4.8 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | Functional unit, physical subdivision and separating a process inventory from separate study-level recycling accounting. No default circular-footprint factor or credit is supplied. |
