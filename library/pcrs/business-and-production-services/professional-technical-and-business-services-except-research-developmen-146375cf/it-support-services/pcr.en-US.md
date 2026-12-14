---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.it-support-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# IT support services

## 1. Scope and Applicability

This category covers cross-provider technical support for software, hardware and combined systems: troubleshooting, upgrades/patches, routine testing and cleaning, physical repair, moving client systems, operational audits/assessment/documentation without advice or other follow-up action, retrieval from damaged/unstable storage, and disaster recovery through offsite standby computer equipment plus duplicate software enabling staff relocation and continuity. A helpdesk example does not bound the category. Audit results without advice remain support; separately contracted technical advice is IT consulting, custom solution design/development is 8314, ongoing hosting/data administration is 8315 and day-to-day infrastructure management is 8316. Mixed contracts require identified separable deliverables or explicit boundary review, not automatic relabelling. [un-cpc-2025]

The reference is one fully specified, accepted support contract-period. Distinguish incident repair, routine maintenance, audit-only, active recovery and disaster standby strata before comparison. Define acceptance including unresolved/failed incidents, recoverability and test results, recovery time/objective and data-loss objective where promised, reserved hardware/software configuration, geographic separation, ready-state duration, relocation and continuity duties. Billing hours, ticket counts, money and nominal CPU-hours alone do not establish equivalent service. No universal repair recipe, failure rate, equipment mass, life, spare-part requirement, emissions intensity or standby utilization is prescribed. All formulas below are authored candidate accounting requirements informed by the cited lifecycle guidance and foreground protocols, not numerical observations from those sources.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.it-support-services |
| classification_refs | CPC 3.0 83132 |
| covered_products | All functional strata described in section1 across providers |
| excluded_products | Standalone advice; solution design/development; ongoing hosting/data/system management; software originals |
| representative_product | Specified monthly support/readiness contract, one declared configuration |
| production_route | Remote/site intervention, repair logistics or offsite recovery/standby according to actual contract |
| market_state | Accepted contracted service with documented duties and exceptions |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One specified IT support/readiness service contract-period |
| How much | 1 accepted homogeneous contract-period; batch Q measured in Item(s) |
| How well | Declared technical acceptance, incident outcomes, recoverability and readiness commitments |
| How long or cycle | Declared exact start/end and service availability; finite follow-up duration separately linked |
| reference_flow_link | support_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | IT support service contract-period |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; exact contract-period; hardware/software configuration; service area and provider boundary; acceptance and unresolved incidents; recovery objectives; reserved capacity and readiness duration; relocation scope; original Q; finite follow-up duties; actual/scenario treatment; asset histories; supplier references |

Count support does not establish a service-flow identity. Product UUID remains unresolved; this is not approval to publish or substitute a generic count flow.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount1 Item(s); inventory denominator Q Item(s); x_ref=x_allocated/Q with finite Q>0, once only. No hours-to-contract conversion without defined actual service basis. |
| m_energy | electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | Energy unit group `93a60a57-a3c8-11da-a746-0800200c9a66`: 1 kWh=3.6 MJ. Convert to supplier reference only once; UUID supplies no generation/provider factor. |
| m_freight | repair_freight | Mass-distance | t*km | Measured kg/1000 times actual km; supplier capacity/empty-return convention explicit. Never convert a service item to kg by invented machine mass. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented client-system condition, agreed duty and existing stock/asset manufacture histories at contract start |
| starting_condition_role | Foreground service starting condition, not a zero-burden asset assumption |
| product_classification_scope | CPC 3.0 83132 |
| recursive_input_rule | External purchased support, if present, needs separate specific supplier service/reference; no recursive expansion into this same unqualified service |
| upstream_dataset_requirement | Identity-, unit-, boundary- and quality-compatible suppliers with included stages and original R |
| disclosure | All strata, excluded/unknown resources, supplier overlaps, scenario/pending scope and actual completion |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all strata | Collect all actual support, repair, relocation, audit, recovery and standby activities; standby obligations retain attributable assets, duplicate software, readiness tests and energy even with no disaster. Exclude customer normal operation only after distinguishing support-induced changes, recovery copies and contracted continuity. | `un-cpc-2025`; `itu-ict-lca-2024` |
| b_complete | actual route | Cards are concrete exemplars, not a closed recipe. Before accepting a different part, cleaning agent, fuel, cooling refrigerant, transport mode, packaging or waste route, add its own chemically/physically specific card, process-owned protocol and identity gap; unknown quantities remain gaps. Actual direct combustion needs separate fuel and species-specific emissions, not a CO2 formula copied to other gases. | `itu-ict-lca-2024` |
| b_supplier | upstream | Every native eligible amount names an actual compatible finite positive supplier reference R, unit, geography/time, hardware/quality and included stages. Expand allocated native quantity/R once. Already expanded carried elementary vectors post directly once; custody/physical movements with posted manufacture cannot expand manufacture again. Reconcile hardware, software development/maintenance, power, cooling, network and treatment boundaries; never add overhead already in supplier inventory. | `itu-ict-lca-2024` |
| b_treatment | waste | Track generation, storage, dispatch, receipt, actual completed treatment and pending/scenario separately by waste chemistry and original generating cohort Q. Receipt is not completion. Operational waste does not inherit durable-asset lifetime fractions. Match actual operator route and completed/received-input supplier reference. Use c_waste replacement-only actual/pending ledgers; atomically replace each version once, never post both old forecast and new actual. Finite contractual treatment duties are original-cohort event obligations, not lifetime waste exceptions. | `itu-ict-lca-2024` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| support | Diagnosis, software support and operational audit | required | All contracts; actual functional stratum recorded | service delivery | Q Item(s) |
| repair | Physical repair, cleaning and relocation | conditional | Actual hardware repair, cleaning or relocation | physical intervention | Q Item(s) |
| recovery | Data recovery and disaster standby continuity | conditional | Actual recovery or reserved offsite hardware and duplicate software | recovery and reservation | Q Item(s) |
| facility | Shared facility and enabling infrastructure | required | Actual support facilities and supplier-boundary reconciliation | support | Q Item(s) |
| followup | Finite internal contractual follow-up | conditional | An actual finite support/test obligation exists | event settlement | Q Item(s) |
| treatment | Completed operational waste treatment | conditional | Actual waste generated or inherited custody; completion separately evidenced | generating-cohort settlement | Q Item(s) |


### Process: Diagnosis, software support and operational audit (`support`)

#### Inputs

##### Product flows

###### Alternating current (`support_electricity`)

Metered diagnostic, patch, test and audit work including unsuccessful attempts.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Metered diagnostic, patch, test and audit work including unsuccessful attempts; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support_electricity`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diagnostic laptop computer (`support_laptop`)

Asset manufacture share for actual diagnostic workstation; apply manufacture-history ledger.

- Selected flow: Diagnostic laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Asset manufacture share for actual diagnostic workstation; apply manufacture-history ledger; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support_laptop`
- Sources: `itu-ict-lca-2024`

###### Fixed broadband Internet access service (`support_network`)

Attributable access-period subscriptions with declared bandwidth, duration and supplier reference.

- Selected flow: Fixed broadband Internet access service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable access-period subscriptions with declared bandwidth, duration and supplier reference; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support_network`
- Sources: `itu-ict-lca-2024`

#### Outputs

##### Product flows

###### IT support service contract-period (`support_output`)

Q accepted homogeneous contract-periods, not tickets or guaranteed repairs; acceptance includes documented unresolved cases where contract permits.

- Selected flow: IT support service contract-period
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support_output`
- Sources: `un-cpc-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Physical repair, cleaning and relocation (`repair`)

#### Inputs

##### Product flows

###### Alternating current (`repair_electricity`)

Repair bench and cleaning equipment energy net of separately metered recovery and facility loads.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Repair bench and cleaning equipment energy net of separately metered recovery and facility loads; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_electricity`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_electricity)
  - Upper: max(H_repair_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Solid-state drive (`repair_ssd`)

Actual exact-model replacement drives issued, installation failure and irreversible unused loss; distinguish supplier-native and carried manufacture portions.

- Selected flow: Solid-state drive
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual exact-model replacement drives issued, installation failure and irreversible unused loss; distinguish supplier-native and carried manufacture portions; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_ssd`
- Sources: `un-cpc-2025`

###### Propan-2-ol (`repair_ipa`)

Actual neat propan-2-ol used when evidenced by safety data and issue/return balance; water dilution separate.

- Selected flow: Propan-2-ol
- Flow property / unit: Mass / kg
- Amount rule: Actual neat propan-2-ol used when evidenced by safety data and issue/return balance; water dilution separate; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_ipa`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_ipa)
  - Upper: max(H_repair_ipa)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_ipa
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`repair_water`)

Measured dilution or cleaning tap water; no water for dry-only operation.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Measured dilution or cleaning tap water; no water for dry-only operation; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_water`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_water)
  - Upper: max(H_repair_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polypropylene cleaning wipe (`repair_wipe`)

Weighed actual polypropylene wipes; other fibre chemistry requires its own specific card.

- Selected flow: Polypropylene cleaning wipe
- Flow property / unit: Mass / kg
- Amount rule: Weighed actual polypropylene wipes; other fibre chemistry requires its own specific card; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_wipe`
- Sources: `itu-ict-lca-2024`

###### Corrugated paperboard (`repair_board`)

Weighed actual relocation board consumed/lost, excluding reusable packaging with its own history.

- Selected flow: Corrugated paperboard
- Flow property / unit: Mass / kg
- Amount rule: Weighed actual relocation board consumed/lost, excluding reusable packaging with its own history; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_board`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_board)
  - Upper: max(H_repair_board)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_board
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Road freight transport service (`repair_freight`)

Actual client-system relocation and repair logistics mass-distance; documented vehicle/load boundary and empty returns.

- Selected flow: Road freight transport service
- Flow property / unit: Mass-distance / t*km
- Amount rule: Actual client-system relocation and repair logistics mass-distance; documented vehicle/load boundary and empty returns; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_freight`
- Sources: `itu-ict-lca-2024`

###### Passenger rail transport service (`repair_travel`)

Actual technician rail journeys and contract attribution; other modes need separate atomic cards.

- Selected flow: Passenger rail transport service
- Flow property / unit: Person-distance / person*km
- Amount rule: Actual technician rail journeys and contract attribution; other modes need separate atomic cards; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_travel`
- Sources: `itu-ict-lca-2024`

#### Outputs

##### Waste flows

###### Discarded solid-state drive (`repair_ssd_waste`)

Weigh removed drives by original generating cohort, reuse release versus waste decision and custody states.

- Selected flow: Discarded solid-state drive
- Flow property / unit: Mass / kg
- Amount rule: Record generated physical waste mass and custody by original generating cohort, allocate once and divide by its original Q; no manufacture-equivalent draw or supplier expansion. Link distinct actual completed treatment service inputs once under treatment event ID.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_ssd_waste`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_ssd_waste)
  - Upper: max(H_repair_ssd_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_ssd_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)
###### Propan-2-ol-contaminated polypropylene wipe (`repair_wipe_waste`)

Weigh actual contaminated wipes; measure retained solvent and classify by actual safety/operator evidence.

- Selected flow: Propan-2-ol-contaminated polypropylene wipe
- Flow property / unit: Mass / kg
- Amount rule: Record generated physical waste mass and custody by original generating cohort, allocate once and divide by its original Q; no manufacture-equivalent draw or supplier expansion. Link distinct actual completed treatment service inputs once under treatment event ID.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_wipe_waste`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_wipe_waste)
  - Upper: max(H_repair_wipe_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_wipe_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows
###### Propan-2-ol to air (`repair_ipa_air`)

Measured/modelled evaporation after paired retained/recovered/waste solvent balance; not all issued solvent.

- Selected flow: Propan-2-ol to air
- Flow property / unit: Mass / kg
- Amount rule: Allocate the measured species-specific propan-2-ol mass to original responsible cohorts and divide by original Q once; post directly to air as an elementary emission. No manufacturing allocation and no supplier call.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_repair_ipa_air`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_ipa_air)
  - Upper: max(H_repair_ipa_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_ipa_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Data recovery and disaster standby continuity (`recovery`)

#### Inputs

##### Product flows

###### Alternating current (`recovery_electricity`)

Active recovery, standby, test and failover server/storage electricity including zero-activation reserve periods.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Active recovery, standby, test and failover server/storage electricity including zero-activation reserve periods; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery_electricity`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovery_electricity)
  - Upper: max(H_recovery_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for recovery_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rack-mounted server computer (`recovery_server`)

Actual recovery/standby server manufacture share with original capacity, all reserved beneficiaries and asset histories.

- Selected flow: Rack-mounted server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual recovery/standby server manufacture share with original capacity, all reserved beneficiaries and asset histories; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery_server`
- Sources: `itu-ict-lca-2024`

###### Solid-state drive (`recovery_storage`)

Actual recovery storage asset share; separate retained reusable recovery media from replacement drives.

- Selected flow: Solid-state drive
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual recovery storage asset share; separate retained reusable recovery media from replacement drives; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery_storage`
- Sources: `itu-ict-lca-2024`

###### Disaster-recovery software licence service (`recovery_software`)

Duplicate software entitlement-period actually maintained offsite; supplier reference, development/maintenance boundary and actual attributable capacity required.

- Selected flow: Disaster-recovery software licence service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Duplicate software entitlement-period actually maintained offsite; supplier reference, development/maintenance boundary and actual attributable capacity required; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_recovery_software`
- Sources: `un-cpc-2025`

#### Outputs


### Process: Shared facility and enabling infrastructure (`facility`)

#### Inputs

##### Product flows

###### Alternating current (`facility_electricity`)

Measured support-office and offsite cooling/power-overhead electricity; add only loads outside supplier-inclusive boundaries.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Measured support-office and offsite cooling/power-overhead electricity; add only loads outside supplier-inclusive boundaries; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility_electricity`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_facility_electricity)
  - Upper: max(H_facility_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for facility_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District heat (`facility_heat`)

Actual purchased facility heat when present with delivery boundary; do not replace with electricity factor.

- Selected flow: District heat
- Flow property / unit: Energy / MJ
- Amount rule: Actual purchased facility heat when present with delivery boundary; do not replace with electricity factor; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility_heat`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_facility_heat)
  - Upper: max(H_facility_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for facility_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs


### Process: Finite internal contractual follow-up (`followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Actual internal contractual follow-up test/support electricity tied to original duty event and Q.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Actual internal contractual follow-up test/support electricity tied to original duty event and Q; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_followup_electricity`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diagnostic laptop computer (`followup_laptop`)

Actual follow-up workstation asset draw through its manufacture-history ledger; never purchased support sessions for internal work.

- Selected flow: Diagnostic laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual follow-up workstation asset draw through its manufacture-history ledger; never purchased support sessions for internal work; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_followup_laptop`
- Sources: `itu-ict-lca-2024`

#### Outputs


### Process: Completed operational waste treatment (`treatment`)

#### Inputs

##### Product flows

###### Dismantling and material separation service for discarded solid-state drive (`treatment_ssd`)

Actual completed input mass for this evidenced operator route; match completed-input supplier reference, not custody receipt.

- Selected flow: Dismantling and material separation service for discarded solid-state drive
- Flow property / unit: Mass / kg
- Amount rule: Actual completed input mass for this evidenced operator route; match completed-input supplier reference, not custody receipt; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment_ssd`
- Sources: `itu-ict-lca-2024`

###### Hazardous-waste incineration service for propan-2-ol-contaminated polypropylene wipe (`treatment_wipe`)

Only actual permitted incineration of this exact waste with completion evidence and compatible completed-input reference; no default route.

- Selected flow: Hazardous-waste incineration service for propan-2-ol-contaminated polypropylene wipe
- Flow property / unit: Mass / kg
- Amount rule: Only actual permitted incineration of this exact waste with completion evidence and compatible completed-input reference; no default route; allocated native quantity/Q in this unit; supplier expansion or direct vector posting obeys b_supplier and a_history
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment_wipe`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_wipe)
  - Upper: max(H_treatment_wipe)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_wipe
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs


## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pool | shared pools | First subdivide measured activities; otherwise choose causal physical drivers by stratum: repair bench time, reserved capacity-time, measured energy, traffic or actual staff/facility use. Finite pool x>=0, all drivers d>=0, denominator D=sum all responsible beneficiaries finite positive for x>0; share=x*d/D. Include failed/rework/idle/reserved responsibility. Known x=0 bypasses division; unknown is not zero. D=0 with x>0 is unresolved, not an unallocated final sink. Document justified alternatives and sensitivity. | `itu-ict-lca-2024` |
| a_history | reusable assets/software | Keep original physical N0, supplier R and nonoverlapping manufacture-stage/portion states: finalized, unexpanded native eligible quantity N, or already-expanded carried vector V. Retain original capacity C0, prior postings, remaining C/N/V, all beneficiary use and versioned prospective revisions. Validate known finite nonnegative physical N0/N/C0/C/u and finite 0<=u<=C; validate original native portion/history, and original carried V0=historical postings+remaining V componentwise. V0/V/history components may be signed and must be finite with original species/directions/units; they are not Item(s) quantities. Known u=0 or a known zero stage burden gives zero contribution without division, after validating operands/history. A nonzero-burden draw requires finite C>0; f=u/C in [0,1], native_draw=N*f, vector_draw=V*f; N_next=(1-f)*N, V_next=(1-f)*V and C_next=C-u. Only native_draw in manufacture-equivalent items calls matching R; V/Q is a separate direct posting, never an Item(s) exchange or manufacturer call. C=0 with N>0 or V nonzero requires evidenced prospective revision or retirement settlement first. Revisions preserve all history and remaining N/V. Retirement assigns all residual once to actual responsible final cohorts with historic positive Q and publishes corrections rather than rewriting history; unresolved responsibility stays a gap. No universal life or mass. | `itu-ict-lca-2024` |
| a_stock | parts/chemicals | Every stock term must be finite nonnegative. Opening+received=issued+closing+irreversible loss, with returns paired and portions identified. Issued consumed and unused lost stock each retains original manufacture history: native unposted amount may expand a compatible supplier; already posted manufacture has nonexpandable physical movement; carried vector posts only its unsettled portion once. Loss responsibility reaches actual contracts or remains an explicit gap. Recoveries do not create new manufacture, and no avoided-production credit is assumed. | `itu-ict-lca-2024` |
| a_duty | finite obligations | Maintain nonexchange event register: original contract cohort/Q, finite duty start/end, acceptance trigger, actual resource-process links, previous scenario/actual posting and settlement version. Internal follow-up uses actual performing electricity, equipment, network, travel and parts rows, not purchased support-session placeholders. Pending duties disclose scope and scenario separately; cp_followup_duty_register binds original Q and performing rows; c_waste replaces separately keyed actual/pending balances once per version, even when activity occurs later. | `itu-ict-lca-2024` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_support_electricity | support | support_electricity | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; meter_id:string; interval_start/end:datetime; opening/closing:finite kWh; measured_or_modelled:enum; power_W:finite_nonnegative; duration_h:finite_nonnegative; meter_multiplier:finite_positive; overlap_exclusions:string[]; beneficiary_drivers:finite_nonnegative map; D:finite_positive for positive pool; active/idle/reserved_state:enum; supply_boundary:string | Read interval meters or verified power-time model and calibration; distinguish active/idle/reserved/failed work, reconcile whole-meter subtotal and excluded supplier-inclusive loads, collect all beneficiary drivers before allocation. For follow-up attach original duty_event_id and resource_posting_key. | kWh | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_support_laptop | support | support_laptop | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; asset_id:string; manufacture_portion_id:string; representation:finalized/native_eligible/carried_vector; N0,R:finite_positive Item(s); supplier_stages:string[]; C0:finite_nonnegative asset*h; prior_use:finite_nonnegative asset*h; prior_postings:typed native item-equivalent or species vector; remaining_C:finite_nonnegative asset*h; remaining_B:typed alias of native N or carried V, never both; remaining_N:finite_nonnegative native item-equivalent; original_N_initial and native_draw_history:conserved native units; original_V0/prior_vector_postings/remaining_V:finite signed components with original species/direction/units; componentwise V0=prior_vector_postings+V; u:finite_nonnegative asset*h; beneficiary_cohort_Q:map; revision_id/evidence:string; retirement_date; residual_responsibility:map; posting_keys:string[] | Read asset register and original supplier/portion ledger; reconcile capacity and prior/remaining burden before each draw, pair physical movements separately, record prospective revision evidence and retirement corrections to each original cohort/Q; reject overdraw or mixed manufacture representations. | Item(s) | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_support_network | support | support_network | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; subscription_id:string; access_start/end; bandwidth:finite_positive specified unit; actual_active/idle/reserved_hours:finite_nonnegative h; traffic:finite_nonnegative declared byte unit; beneficiary_drivers:map; supplier_reference_R:finite_positive subscription-periods; access/router/energy_boundary:string | Read actual access contract, interval/session/traffic logs and supplier coverage; choose justified service-use/capacity driver and include all idle/reserved beneficiaries. | Item(s) | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_support_output | support | support_output | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; contract_id:string; cohort_id:string; Q:finite_positive Item(s); stratum:enum; exact_start/end:datetime; configuration:string; acceptance_id/date; accepted/rejected/cancelled/failed/reworked_ticket_ids:string[]; unresolved_case_disposition:string; reserved_hardware/software_capacity:typed quantities; ready_hours:finite_nonnegative h; activation_log:string[]; RTO/RPO_promises_and_test_results:typed records; original_responsible_cohort_links:map | Inspect signed contract acceptance, incident/rework and readiness-test logs; reconcile all attempts and outcomes to actual responsible accepted contracts, verify Q and homogeneous service scope. Count ready-state output even with zero activation only when contracted/accepted. | Item(s) | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_electricity | repair | repair_electricity | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; meter_id:string; interval_start/end:datetime; opening/closing:finite kWh; measured_or_modelled:enum; power_W:finite_nonnegative; duration_h:finite_nonnegative; meter_multiplier:finite_positive; overlap_exclusions:string[]; beneficiary_drivers:finite_nonnegative map; D:finite_positive for positive pool; active/idle/reserved_state:enum; supply_boundary:string | Read interval meters or verified power-time model and calibration; distinguish active/idle/reserved/failed work, reconcile whole-meter subtotal and excluded supplier-inclusive loads, collect all beneficiary drivers before allocation. For follow-up attach original duty_event_id and resource_posting_key. | kWh | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_ssd | repair | repair_ssd | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; lot/model_id:string; opening/receipts/issues/returns/closing/irreversible_unused_loss:finite_nonnegative Item(s); transaction_ids:string[]; each_portion_manufacture_state:finalized/native_eligible/carried_vector; original_supplier_R:finite_positive Item(s); carried_vector_and_prior_postings:typed ledger; installation/failure/return/loss_dates; responsible_cohort_Q:map; actual_mass_if_waste:measured kg or unresolved; physical_fate:enum/unknown | Inspect original stock issue/return records, serial numbers and supplier manufacture postings; reconcile physical item balance separately from eligible native/carried burdens. Obtain measured waste mass and fate for lost spare before claiming material closure; unknown stays explicit. | Item(s) | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_ipa | repair | repair_ipa | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; chemical_id/CAS/SDS_revision:string; lot_id:string; solution_mass:finite_nonnegative kg; propan2ol_mass_fraction:finite [0,1]; opening/issue/closing/recovered/retained_in_waste/emitted/other_fate:finite_nonnegative kg neat propan2ol; paired_transfer_ids:string[]; species:string; compartment:air; evaporation_measurement_or_model_method:string; measurement/model_parameters:typed records; uncertainty; fate_evidence_ids:string[] | Weigh solution issue/return, verify SDS concentration, measure solvent retained/recovered and species-specific evaporation or document validated model parameters. Pair transfers, reconcile neat chemical mass; never treat residual as air. | kg | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_water | repair | repair_water | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; meter/weighing_id:string; opening/received/used/returned/retained/evaporated/discharged:finite_nonnegative kg or unknown; use_purpose:string; paired_fate_record_ids:string[]; wastewater_chemistry_and_treatment_route:record or unresolved | Meter/weigh actual dilution/cleaning water and measure each retained, recovered, evaporated or wastewater fate separately; do not infer fate from water input. Unknown fate blocks physical closure and requires specific output/treatment extensions. | kg | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_wipe | repair | repair_wipe | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; lot/fibre_identity:string; dry_issued/returned/closing:finite_nonnegative kg; retained_solvent:finite_nonnegative kg; contaminated_waste_id:string; recovered_or_reused_mass:finite_nonnegative kg; original_supplier_R:finite_positive kg | Confirm polypropylene fibre identity and weigh dry wipes before use; pair solvent retention to contaminated-wipe waste weight without double counting dry material. | kg | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_board | repair | repair_board | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; board_lot/grade:string; opening/received/issued/returned/closing/lost:finite_nonnegative kg; packaging_reuse_id:string or absent; retained_at_client/recovered/waste_fate:typed kg or unknown; dispatch/receipt/completion_links:string[] | Weigh actual paperboard issue/return and client packaging disposition; distinguish retained packaging, reusable stock and discarded board. Weigh each actual fate, add specific waste/treatment cards before claiming complete balance. | kg | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_freight | repair | repair_freight | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; journey_id:string; vehicle/mode:string; actual_cargo_mass:finite_nonnegative kg; loaded_distance:finite_nonnegative km; empty_return_distance:finite_nonnegative km; load/capacity_limiting_mass_or_volume:typed; allocation_driver:finite_nonnegative; supplier_R:finite_positive t*km; included_stages:string[] | Read consignment weights and route/vehicle records; calculate measured kg/1000 times loaded km, reconcile shared loads and supplier treatment of empty returns. | t*km | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_travel | repair | repair_travel | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; journey_id/date:string; passenger_count:finite_nonnegative persons; rail_distance:finite_nonnegative km; class/route:string; outward/return_legs:records; responsible_contract_links:map; supplier_R:finite_positive person*km | Check technician travel records and route distance for each rail leg; sum persons times km, assign actual business purpose and original contract; split other modes into separate cards. | person*km | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_ssd_waste | repair | repair_ssd_waste | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; waste_id:string; chemistry/model/composition:string; generating_event_id/cohort_id:string; original_Q:finite_positive Item(s); generated/opening/stored/dispatched/received/completed/pending:finite_nonnegative kg with state_not_additive; dispatch/receipt/completion_ids_and_dates:distinct records; transfer_pair_ids:string[]; operator/permit/route:string or unresolved; completed_input_supplier_R:finite_positive kg; actual_key/scenario_key/version:strings; physical_reuse_release:typed record | Weigh each waste by original generating event; reconcile custody with paired transfer IDs without adding states; read operator permit, exact route and independent completion ID/date. Link service only to completed-input quantity, keep actual/scenario keys separate and do not expand waste output. | kg | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_wipe_waste | repair | repair_wipe_waste | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; waste_id:string; chemistry/model/composition:string; generating_event_id/cohort_id:string; original_Q:finite_positive Item(s); generated/opening/stored/dispatched/received/completed/pending:finite_nonnegative kg with state_not_additive; dispatch/receipt/completion_ids_and_dates:distinct records; transfer_pair_ids:string[]; operator/permit/route:string or unresolved; completed_input_supplier_R:finite_positive kg; actual_key/scenario_key/version:strings; physical_reuse_release:typed record | Weigh each waste by original generating event; reconcile custody with paired transfer IDs without adding states; read operator permit, exact route and independent completion ID/date. Link service only to completed-input quantity, keep actual/scenario keys separate and do not expand waste output. | kg | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_repair_ipa_air | repair | repair_ipa_air | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; chemical_id/CAS/SDS_revision:string; lot_id:string; solution_mass:finite_nonnegative kg; propan2ol_mass_fraction:finite [0,1]; opening/issue/closing/recovered/retained_in_waste/emitted/other_fate:finite_nonnegative kg neat propan2ol; paired_transfer_ids:string[]; species:string; compartment:air; evaporation_measurement_or_model_method:string; measurement/model_parameters:typed records; uncertainty; fate_evidence_ids:string[] | Weigh solution issue/return, verify SDS concentration, measure solvent retained/recovered and species-specific evaporation or document validated model parameters. Pair transfers, reconcile neat chemical mass; never treat residual as air. | kg | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_recovery_electricity | recovery | recovery_electricity | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; meter_id:string; interval_start/end:datetime; opening/closing:finite kWh; measured_or_modelled:enum; power_W:finite_nonnegative; duration_h:finite_nonnegative; meter_multiplier:finite_positive; overlap_exclusions:string[]; beneficiary_drivers:finite_nonnegative map; D:finite_positive for positive pool; active/idle/reserved_state:enum; supply_boundary:string | Read interval meters or verified power-time model and calibration; distinguish active/idle/reserved/failed work, reconcile whole-meter subtotal and excluded supplier-inclusive loads, collect all beneficiary drivers before allocation. For follow-up attach original duty_event_id and resource_posting_key. | kWh | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_recovery_server | recovery | recovery_server | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; asset_id:string; manufacture_portion_id:string; representation:finalized/native_eligible/carried_vector; N0,R:finite_positive Item(s); supplier_stages:string[]; C0:finite_nonnegative asset*h; prior_use:finite_nonnegative asset*h; prior_postings:typed native item-equivalent or species vector; remaining_C:finite_nonnegative asset*h; remaining_B:typed alias of native N or carried V, never both; remaining_N:finite_nonnegative native item-equivalent; original_N_initial and native_draw_history:conserved native units; original_V0/prior_vector_postings/remaining_V:finite signed components with original species/direction/units; componentwise V0=prior_vector_postings+V; u:finite_nonnegative asset*h; beneficiary_cohort_Q:map; revision_id/evidence:string; retirement_date; residual_responsibility:map; posting_keys:string[] | Read asset register and original supplier/portion ledger; reconcile capacity and prior/remaining burden before each draw, pair physical movements separately, record prospective revision evidence and retirement corrections to each original cohort/Q; reject overdraw or mixed manufacture representations. | Item(s) | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_recovery_storage | recovery | recovery_storage | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; asset_id:string; manufacture_portion_id:string; representation:finalized/native_eligible/carried_vector; N0,R:finite_positive Item(s); supplier_stages:string[]; C0:finite_nonnegative asset*h; prior_use:finite_nonnegative asset*h; prior_postings:typed native item-equivalent or species vector; remaining_C:finite_nonnegative asset*h; remaining_B:typed alias of native N or carried V, never both; remaining_N:finite_nonnegative native item-equivalent; original_N_initial and native_draw_history:conserved native units; original_V0/prior_vector_postings/remaining_V:finite signed components with original species/direction/units; componentwise V0=prior_vector_postings+V; u:finite_nonnegative asset*h; beneficiary_cohort_Q:map; revision_id/evidence:string; retirement_date; residual_responsibility:map; posting_keys:string[] | Read asset register and original supplier/portion ledger; reconcile capacity and prior/remaining burden before each draw, pair physical movements separately, record prospective revision evidence and retirement corrections to each original cohort/Q; reject overdraw or mixed manufacture representations. | Item(s) | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_recovery_software | recovery | recovery_software | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; licence_entitlement_id:string; software/version/configuration:string; duplicate_offsite_location:string; period_start/end; reserved_capacity_and_ready_hours:typed; active/idle/test_use:typed; supplier_reference_R:finite_positive entitlement-periods; development/maintenance/hosting_stages_included:string[]; all_beneficiaries:map | Verify offsite duplicate entitlement, readiness and actual contract reservation against software supplier reference; identify included development/maintenance and hosting resources so direct hardware/energy is not repeated. | Item(s) | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_facility_electricity | facility | facility_electricity | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; meter_id:string; interval_start/end:datetime; opening/closing:finite kWh; measured_or_modelled:enum; power_W:finite_nonnegative; duration_h:finite_nonnegative; meter_multiplier:finite_positive; overlap_exclusions:string[]; beneficiary_drivers:finite_nonnegative map; D:finite_positive for positive pool; active/idle/reserved_state:enum; supply_boundary:string | Read interval meters or verified power-time model and calibration; distinguish active/idle/reserved/failed work, reconcile whole-meter subtotal and excluded supplier-inclusive loads, collect all beneficiary drivers before allocation. For follow-up attach original duty_event_id and resource_posting_key. | kWh | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_facility_heat | facility | facility_heat | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; heat_meter_id:string; interval_start/end; delivered_heat:finite_nonnegative MJ; source/delivery_boundary:string; area_time_or_other_physical_driver:finite_nonnegative map; supplier_included_loads:string[]; calibration_id:string | Read calibrated heat meter and invoices for exact delivery boundary; reconcile facility scope and allocation drivers before adding only heat not already inside service suppliers. | MJ | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_followup_electricity | followup | followup_electricity | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; meter_id:string; interval_start/end:datetime; opening/closing:finite kWh; measured_or_modelled:enum; power_W:finite_nonnegative; duration_h:finite_nonnegative; meter_multiplier:finite_positive; overlap_exclusions:string[]; beneficiary_drivers:finite_nonnegative map; D:finite_positive for positive pool; active/idle/reserved_state:enum; supply_boundary:string | Read interval meters or verified power-time model and calibration; distinguish active/idle/reserved/failed work, reconcile whole-meter subtotal and excluded supplier-inclusive loads, collect all beneficiary drivers before allocation. For follow-up attach original duty_event_id and resource_posting_key. | kWh | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_followup_laptop | followup | followup_laptop | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; asset_id:string; manufacture_portion_id:string; representation:finalized/native_eligible/carried_vector; N0,R:finite_positive Item(s); supplier_stages:string[]; C0:finite_nonnegative asset*h; prior_use:finite_nonnegative asset*h; prior_postings:typed native item-equivalent or species vector; remaining_C:finite_nonnegative asset*h; remaining_B:typed alias of native N or carried V, never both; remaining_N:finite_nonnegative native item-equivalent; original_N_initial and native_draw_history:conserved native units; original_V0/prior_vector_postings/remaining_V:finite signed components with original species/direction/units; componentwise V0=prior_vector_postings+V; u:finite_nonnegative asset*h; beneficiary_cohort_Q:map; revision_id/evidence:string; retirement_date; residual_responsibility:map; posting_keys:string[]; original_duty_event_id:string; resource_posting_key:string | Read asset register and original supplier/portion ledger; reconcile capacity and prior/remaining burden before each draw, pair physical movements separately, record prospective revision evidence and retirement corrections to each original cohort/Q; reject overdraw or mixed manufacture representations. | Item(s) | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_treatment_ssd | treatment | treatment_ssd | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; waste_id:string; chemistry/model/composition:string; generating_event_id/cohort_id:string; original_Q:finite_positive Item(s); generated/opening/stored/dispatched/received/completed/pending:finite_nonnegative kg with state_not_additive; dispatch/receipt/completion_ids_and_dates:distinct records; transfer_pair_ids:string[]; operator/permit/route:string or unresolved; completed_input_supplier_R:finite_positive kg; actual_key/scenario_key/version:strings; physical_reuse_release:typed record | Weigh each waste by original generating event; reconcile custody with paired transfer IDs without adding states; read operator permit, exact route and independent completion ID/date. Link service only to completed-input quantity, keep actual/scenario keys separate and do not expand waste output. | kg | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_treatment_wipe | treatment | treatment_wipe | primary records + calculated ledger | contract_id/cohort_id:string; original_Q:finite_positive Item(s); process_id:string; event_time:datetime; unit:string; uncertainty:typed; waste_id:string; chemistry/model/composition:string; generating_event_id/cohort_id:string; original_Q:finite_positive Item(s); generated/opening/stored/dispatched/received/completed/pending:finite_nonnegative kg with state_not_additive; dispatch/receipt/completion_ids_and_dates:distinct records; transfer_pair_ids:string[]; operator/permit/route:string or unresolved; completed_input_supplier_R:finite_positive kg; actual_key/scenario_key/version:strings; physical_reuse_release:typed record | Weigh each waste by original generating event; reconcile custody with paired transfer IDs without adding states; read operator permit, exact route and independent completion ID/date. Link service only to completed-input quantity, keep actual/scenario keys separate and do not expand waste output. | kg | each event and interval close | whole original contract-period plus finite duties/retirement corrections | performing process sites, client site and offsite reserve identified | per reference flow | Original signed/calibrated records for the typed operands; reconciliation and missing-field report; species/supplier/route evidence where applicable. |
| cp_followup_duty_register | followup | nonexchange_duty_event | nonexchange event register | duty_event_id:string; original_contract/cohort_id:string; original_Q:finite_positive Item(s); duty_start/end:datetime; trigger/acceptance_id:string; finite_scope:string; performing_process_ids:string[]; resource_row/protocol/posting_links:string[]; actual_key/scenario_key/version:string; prior_actual/scenario_values:typed; completion_evidence_id:string; status:pending/partial/completed | Read original contract/trigger and finite dates; link every actually performing resource row/protocol to the original Q. On a new evidence version replace actual and pending-scenario records under distinct keys atomically; repeating a version is a no-op. No support-session exchange substitutes for internal work. | event; resource units retained | at trigger, each resource event and completion | original finite duty interval | followup performing process sites | per reference flow | Signed obligation, event/resource links, completion and version replacement audit |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | typed inputs and outputs | Only eligible upstream product/service INPUTS may use compatible supplier expansion x_alloc/R then divide by Q once. Manufacture histories apply only to relevant asset/stock input burden portions; carried input vectors post directly once in their original species/units. Elementary OUTPUTS post species/compartment mass/Q directly, zero supplier calls. Waste OUTPUTS post generated physical mass/Q and custody once; only separately linked actual treatment-service INPUTS may expand their matching R. Reference product OUTPUT is fixed1 Item(s). | Q; x; d; D; R | normalized native exchanges or separate environmental vector | `itu-ict-lca-2024` |
| c_chemical | IPA balance | Issue+opening=retained+recovered+emitted+closing+other evidenced fate; pair transfers and quantify actual species. Unknown remains gap. | chemical masses; measured/species model | specific mass fate | `itu-ict-lca-2024` |
| c_waste | waste and duties | By original waste/duty ID and original Q, use distinct actual_key and pending_scenario_key with version and evidence IDs. At every new version atomically REPLACE both balances; repeating same version is no-op. Actual and forecast are separately labelled, never summed as two actuals. Completion removes replaced pending burden before actual enters. Pending-scenario quantities and calls are labelled forecasts and do not consume actual stock/asset capacity or count as actual supplier calls. No scalar delta alternative is permitted here. Custody states do not add to generated mass. | original Q; custody states; completion; scenario version | actual and pending separately | `itu-ict-lca-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_trace | every card | Actual process-owned protocol, unit, source and full original histories; identities and missing support fields explicit | original records, supplier reference and manifest gaps |
| dq_stratum | comparability | No aggregation across dissimilar service commitments without separate outputs or evidenced equivalence; disclose data quality/uncertainty and incomplete routes | contracts, test acceptance, readiness logs and route evidence |

### Synthetic non-unit accounting example

All following numbers are synthetic arithmetic checks, not empirical defaults. Four homogeneous accepted one-month contract-periods Q=4 reserve an evidenced offsite hardware/software configuration for 720 h each. Two activate; two never activate. Reserved-capacity shares are 720/2880=1/4 each; zero activation does not remove reserve burden. Five tickets include one unsuccessful attempt; its resources belong to these four accepted contracts under the defined diagnostic/readiness obligation, not a zero-output failure account. Support, repair, recovery/standby and facility electricity are respectively 12, 8, 40 and 20 kWh; 80 kWh total gives 20 kWh/reference. Follow-up below adds 6 kWh actual, yielding 86/4=21.5 kWh or 77.4 MJ/reference. Do not apply PUE again to the already metered 20 kWh overhead.

A reusable two-unit server cohort has original N0=2 items, compatible manufacture supplier R=2 items, original capacity100 asset-hours and total eligible manufacture2 item-equivalents. Past20 h posted0.4, remaining80 h/1.6. Current30 h draws0.6, remaining50 h/1.0. Evidence revises only future50 h to40 h; later10 h draws0.25, leaving30 h/0.75 at retirement. Assign retirement0.75 to actual past/current/later beneficiary use20:30:10, giving corrections0.25/0.375/0.125. Final manufacture assignments0.65+0.975+0.375=2 items and supplier calls0.325+0.4875+0.1875=1 full R. Current final share0.975/4=0.24375 item-equivalent/reference, not two physical servers per contract. Alternative carried representation: original fully expanded vector V=(10 kg CO2,0.02 kg SO2) has final fractions0.325V/0.4875V/0.1875V, summing V; current0.4875V/4=(1.21875 kg CO2,0.0024375 kg SO2)/reference posts directly, with zero further manufacture supplier calls. These are mutually exclusive representations of the same manufacture. Actual species in V come from the supplier, not a copied CO2 formula. A known zero pool skips division; a positive pool with zero/unknown driver fails. A draw41 after revision to40 fails.

Part stock: opening3 SSD items already manufacture-posted + receipt2 unexpanded native items = issue3 (2 old+1 new) + closing1 old + irreversible unused loss1 new. The two new items together call a compatible R=2 supplier exactly once, including the lost item; three old physical movements have no new manufacture call. Current responsibility includes the new installed and lost items, 2/4=0.5 native item-equivalent/reference; original postings remain in their original ledger, with explicit attribution corrections only if justified. IPA issue0.10 kg=air0.06+retained in contaminated wipe0.03+recovered0.01, no unexplained air residual. Wipe dry mass0.02 gives contaminated waste0.05 kg. Freight0.2 t over50 km=10 t*km; technician rail40 person*km; normalize to2.5 t*km and10 person*km/reference. Tap-water0.2 kg and consumed board0.4 kg give0.05 and0.1 kg/reference.


The illustrative route is INCOMPLETE for three precise physical fates: (i) the0.2 kg tap-water input has no measured retained/returned/recovered/evaporated/wastewater split or wastewater chemistry/route; (ii) the0.4 kg board input has no measured retained-at-client/reused/recovered/discarded split; (iii) the unused lost1 SSD item has no measured item mass or established reuse/waste/destruction fate. These are explicit blocking foreground gaps, not zero outputs. The0.6 kg removed-drive waste excludes that spare loss; never invent an item-to-kg conversion or add it to0.6 kg without measurement. cp_repair_water, cp_repair_board and cp_repair_ssd require fate measurements; add the resulting exact conditional output/treatment cards and their protocols before claiming physical completeness. The stated stock counts and IPA fates close only their own bounded arithmetic.

For a direct-output non-unit check, IPA air0.06/4=0.015 kg/reference posts directly to air with ZERO supplier calls. Removed-drive generated waste0.6/4=0.15 kg/reference is a physical output, also ZERO supplier calls; it is not a second purchased treatment. Only actual completed treatment inputs below call the matched treatment supplier.

Actual finite follow-up event F belongs to original Q=4, ends after a stated30-day duty and is not an exchange. Use event F keys F.actual and F.pending with original Q=4: versionF1 actual0/pending8 kWh; completed versionF2 REPLACES them with actual6/pending0 kWh. RepeatingF2 is no-op. Actual supplier/energy records never retain the old8 kWh forecast; no8+6 or scalar delta path exists. Performing followup_electricity records6 kWh; followup_laptop uses a separate diagnostic-laptop original native manufacture1 item/R=1 item, remaining eligible1 item and remaining capacity20 h. Actual follow-up4 h draws0.2 item, with0.8 item/16 h retained. Compatible supplier expansion0.2 calls plus electricity6 kWh, normalized once to0.05 item and1.5 kWh/reference. Other actual resources are evidenced absent in this synthetic event. Pending status before completion discloses duty and scenario; it never claims actual6 prematurely.

Repair generates0.6 kg discarded SSD in current Q=4; storage/dispatch/receipt0.6 does not prove completion. Completed0.5 plus pending0.1=0.6. Historical stored0.4 kg belongs to historical Q=5 and completes now; it remains0.4/5=0.08 kg per historical reference. Current completion0.5/4=0.125 kg/reference, pending0.025 kg/reference separately. If compatible completed-input treatment supplier R=2 kg, current call0.25 and historic call0.20 total0.45 for0.9 kg actual completed. Use current waste event W keys W.actual/W.pending and original Q=4, with compatible R=2 kg. VersionW1: actual0 kg/call0, pending-scenario0.6 kg/call0.30. VersionW2 atomically REPLACES both records: actual0.5 kg/call0.25, pending-scenario0.1 kg/call0.05. VersionW3 final completion REPLACES them: actual0.6 kg/call0.30, pending0 kg/call0. Repeating a version is no-op; old scenario calls are removed, never accumulated. Forecast-inclusive totals are separately labelled0.30 calls in W1/W2/W3, whereas actual-only calls are0/0.25/0.30. Final actual0.6/4=0.15 kg/reference and pending0; no pending0.05 call survives to duplicate final actual. Historical plus current eventual total1.0 kg; completion never includes the same waste twice. The wipe0.05 kg has a separate evidenced incineration completion0.05, normalized0.0125 kg/reference; no generic waste treatment is substituted.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | reference | Require finite positive Q of homogeneous accepted contract-periods with full qualifiers. Reconcile accepted, failed, reworked and cancelled events, and assign their consumed resources to responsible accepted cohorts; Q=0 remains unresolved. Reserve with zero activation still has positive service output only if readiness obligation and acceptance are evidenced. | `un-cpc-2025` |
| v_balance | all inventory | Check row/process/protocol ownership, atomic identities and actual supplier dimensional compatibility; normalize once after allocation. Enforce finite guards, all beneficiaries, asset/stock histories and retirement settlement. Unknown routes, input identities, boundary overlap and output comparability block complete use. No unsupported default zero or passing claim. | `itu-ict-lca-2024` |
| v_completion | events/waste | Reconcile every original-cohort duty and waste balance to actual completed or explicit pending/scenario scope. No custody receipt promoted to treatment completion; no current Q substituted for historic generating Q. Demonstrate separately keyed actual/pending replacement idempotence and residual closure before completion claim. | `itu-ict-lca-2024` |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Comparable specified support contract-periods with matched functional stratum |
| allowed_use | Only disclosed geography/time/configuration and acceptance scope after resolving identities and methodology review |
| excluded_use | Generic ticket/CPU-hour factors, universal repair recipes, avoided-outage benefit credits or all service types without equivalence |
| required_metadata | Reference qualifiers; Q; all native suppliers/R; manufacture histories; actual/pending obligations and treatment |
| required_quality_disclosure | Unresolved UUIDs; route gaps; source limits; all scenario assumptions and completeness |
| update_trigger | Changed duty/configuration, supplier boundary, capacity/history, treatment completion or actual data |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC3.0 explanatory notes, 30 June2025, PDF pp416–419. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category and neighbor boundaries only; no environmental intensity or empirical recipe |
| itu-ict-lca-2024 | standard | ITU-T L.1410 (11/2024), clauses7.2.2.4,7.2.3.5,7.3.2–7.3.3, PDF pp35,44–47,55–60. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT lifecycle/service boundary and allocation rationale; specific ledger/event formulas are authored candidate implementations. No universal hardware life, quantities, supplier factors, repair chemistry or treatment route; no wholesale adoption of recycling allocation alternatives. |
