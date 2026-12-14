---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.it-design-and-development-services-for-networks-and-systems
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# IT design and development services for networks and systems

## 1. Scope and Applicability

This category covers a specified completed network or computer-system design/development engagement across all providers: intranet, extranet and VPN implementation; security software/hardware/procedure design; combined requirements, procurement advice, specification and implementation; integration of existing and new components including equipment/software purchase; and AI-system development. Declare the actually contracted functional stratum and handover configuration. One documented engagement is the service reference, not an unqualified design hour, GPU hour, monetary fee or assumed client efficiency gain. Day-to-day client-network management is outside this category. Stand-alone advice/support, software originals, ongoing hosted applications and day-to-day systems operation require explicit separate scopes.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.it-design-and-development-services-for-networks-and-systems |
| classification_refs | CPC 3.0 83142, descriptive scope only; no accepted mapping asserted |
| covered_products | Network and system requirements/design/development/implementation/integration, including security and AI-system strata |
| excluded_products | Day-to-day network management; stand-alone support/advice; software originals; ongoing hosting/system-management bundles outside this engagement |
| representative_product | One specified accepted integrated network/system design-and-development engagement |
| production_route | Requirements and architecture → development/procurement → migration/integration/installation → acceptance → finite contracted correction |
| market_state | Completed project service with configuration, quality, term and ownership disclosed |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted network/system functions at tested handover; specify topology, hardware/software/security and AI behaviour where relevant |
| How much | One accepted service item; collection cohort contains original Q functionally equivalent accepted items |
| How well | Declared capacity/latency/availability/security/interface/data-migration/AI performance acceptance criteria and observed results; no generic threshold |
| How long or cycle | Declared engagement start, actual testing/installation/handover interval and finite correction window; future client operation separately declared |
| reference_flow_link | `reference_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted network-and-system design/development deliverable |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; contract/deliverable version; client/site/topology; installed and reused configuration; purchase/ownership boundary; acceptance tests/results; capacity/security/AI qualities; start/end/handover dates; original Q; finite duties; supplier coverage; histories; waste routes and pending scope |

All required qualifiers must appear in dataset metadata, process notes, reference-flow comments or equivalent fields. Count-property support is verified identity support only; the service product UUID remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount is 1; collection output unit is Item(s); all batch inventory is divided once by finite positive original Q accepted service items. |
| electricity_energy | electricity inputs | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Native energy unit group `93a60a57-a3c8-11da-a746-0800200c9a66`; energy_MJ=3.6*energy_kWh. W*h/1000 first yields kWh, not MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual contract and existing client/author assets with verified stock/history and supplier coverage; no assumed burden-free starting state |
| starting_condition_role | collection_boundary |
| product_classification_scope | CPC3 83142 full networks/systems design/development meaning; classification is not environmental evidence |
| recursive_input_rule | Treat subcontracted same-category work as specific upstream input only after equivalent function/quantity/boundary and positive supplier S are verified; otherwise retain identity/coverage gap. Do not recursively add supplier-inclusive resources. |
| upstream_dataset_requirement | Explicit native reference, finite positive S, location/time/technology/quality, manufacture/energy/support/treatment boundaries and verified history |
| disclosure | State ownership and procurement, actual/scenario resources, asset/stock stages, original cohorts, finite duties, waste custody/completion, unresolved identities and missing routes |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | All routes | Assess the full actual contract from requirements/advice/specification through development, purchased equipment/software, integration/migration, installation, testing, accepted handover and explicitly finite correction duties. Intranets/extranets/VPNs, security hardware/software/procedures, old/new system integration and AI systems are functional strata, not vendor restrictions. | un-cpc-3-83142 |
| b_resources | Performing resources | Include attributable staff working environment, development/test devices, leased compute, storage/network, energy, cooling/power support, travel, freight, installation materials and actual waste. Supplier-inclusive inventories exclude duplicate internal expansion; reconcile every actual dimension, not GPU/CPU hours alone. Add exact separate cards/protocols for any actual missing optical fibres, racks, storage, chemicals, water, fuel, refrigerant species, emissions or treatment route before identity/coverage-complete use; this exemplar list is not a category limit. | itu-l1410-2024 |
| b_ownership | Deployment and client operations | Purchased hardware included in the integrated-system deliverable carries its declared manufacture/acquisition scope here; separately supplied goods require an explicit linked dataset and nonoverlap declaration, not silent exclusion. Existing client assets carry verified history, not new manufacture. Include actual acceptance/migration operating resources, not automatic whole future client operation. Day-to-day network management (83161), systems management (83162), stand-alone support (83132), and hosted ongoing-service bundles require their own scope. | un-cpc-3-83142 |
| b_duty | Finite follow-up | Register each finite internal obligation by event, original cohort/Q, performance window, required actual work, responsible party and actual/scenario/pending versions. Event status is not an exchange. Internal work calls its actual electricity/device/cloud/material rows; a purchased support session is not a substitute. Later actuals replace matched forecasts or post one versioned delta; no new service output or generic asset-lifetime fraction is created. | itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| engineering | Requirements, architecture and development | required | All network/system design, security and AI-system development routes | contributing resource process | original Q accepted service items; reference output 1 only at acceptance |
| deployment | Acquisition, integration and physical deployment | conditional | Actual procurement, migration or installation in contracted deliverable | contributing resource process | original Q accepted service items; reference output 1 only at acceptance |
| acceptance | Testing, handover and acceptance | required | Functional acceptance and failed/repeated testing resources | reference service process | original Q accepted service items; reference output 1 only at acceptance |
| followup | Finite internal corrective obligations | conditional | Explicit finite contractual duty tied to original cohort | contributing resource process | original Q accepted service items; reference output 1 only at acceptance |
| treatment | Actual waste treatment and pending reconciliation | conditional | Waste created or historical waste with retained generating responsibility | contributing resource process | original Q accepted service items; reference output 1 only at acceptance |

All cards are per one declared reference service after allocation. Conditional cards are used only for the stated actual route/chemistry; documented absence permits not_applicable, unknown does not. The list must be extended with one specific card/protocol per missing actual exchange. Selected flow identity is separate from supplier LCI coverage. Sources on cards support ICT-resource context only; foreground quantities, conservation, duties and treatment bookkeeping are authored candidate rules requiring actual records.

### Process: Requirements, architecture and development (`engineering`)

#### Inputs

##### Product flows

###### Alternating current (`engineering_electricity`)

Reconcile submeter interval to facility meter; integrate logged W × h / 1000 only if calibrated direct kWh is unavailable; assign every event to original cohort. Actual engineering electricity, including attributed reserve and failed work; 3.6 × attributable kWh / original Q. Exclude energy already inside purchased compute or network supplier.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual engineering electricity, including attributed reserve and failed work; 3.6 × attributable kWh / original Q. Exclude energy already inside purchased compute or network supplier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_engineering_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_engineering_electricity)
  - Upper: max(H_engineering_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for engineering_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer workstation (`engineering_workstation`)

Read asset register and reservation logs; retain original stage quantities and prior postings; check u<=C and phase conservation before allocation. Only the still-native eligible manufacture-stage draw B*u/C / original Q calls its stage-compatible supplier; carried vector posts separately. Physical movements have zero new manufacture call.

- Selected flow: Desktop computer workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Only the still-native eligible manufacture-stage draw B*u/C / original Q calls its stage-compatible supplier; carried vector posts separately. Physical movements have zero new manufacture call.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_engineering_workstation`
- Sources: `itu-l1410-2024`

###### Leased GPU server computation service (`gpu_compute`)

Match scheduler billed reservation to physical node allocation and supplier functional/reference boundary; GPU hours alone do not identify delivered systems. Actual specified GPU capacity-time for architecture simulation or AI-system training/integration, including paid occupied idle only when actual reserve evidence exists; allocate all job states then divide by original Q.

- Selected flow: Leased GPU server computation service
- Flow property / unit: Service activity / GPU*h
- Amount rule: Actual specified GPU capacity-time for architecture simulation or AI-system training/integration, including paid occupied idle only when actual reserve evidence exists; allocate all job states then divide by original Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gpu_compute`
- Sources: `itu-l1410-2024`

###### Packet-switched data transmission service (`network_transfer`)

Read traffic counters both ends and provider boundary; distinguish access capacity from traffic-dependent transport; resolve duplicate cloud egress. Attributed actual design/build/migration/test traffic with defined endpoints, capacity, route and quality / original Q; account for load-independent reserve using evidenced separate driver.

- Selected flow: Packet-switched data transmission service
- Flow property / unit: Service activity / GB
- Amount rule: Attributed actual design/build/migration/test traffic with defined endpoints, capacity, route and quality / original Q; account for load-independent reserve using evidenced separate driver.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_network_transfer`
- Sources: `itu-l1410-2024`

###### Network design software use entitlement (`software_entitlement`)

Reconcile entitlement to contract and task reservation; separate licence impact from electricity/hardware already represented. Actual licensed design-tool entitlement with version, term and function / original Q; downstream deployment software is separate when actually acquired.

- Selected flow: Network design software use entitlement
- Flow property / unit: Service activity / seat*h
- Amount rule: Actual licensed design-tool entitlement with version, term and function / original Q; downstream deployment software is separate when actually acquired.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_software_entitlement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_software_entitlement)
  - Upper: max(H_software_entitlement)
  - Unit: seat*h
  - Basis: Per reference flow, independently screened by qa_matched_records for software_entitlement
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District heat supplied as hot water (`office_heat`)

Read calibrated heat meter and building allocation records for same interval; subtract separately served zones before shared allocation. Conditional actual purchased heat assigned from measured engineering office demand / original Q; reject electric heat duplication.

- Selected flow: District heat supplied as hot water
- Flow property / unit: Energy (delivered heat) / MJ
- Amount rule: Conditional actual purchased heat assigned from measured engineering office demand / original Q; reject electric heat duplication.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office_heat`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_heat)
  - Upper: max(H_office_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated woodfree office paper (`paper`)

Weigh reams or convert sheets × area × measured grammage; reconcile stock, returning unused usable stock separately. Actual paper drawn plus irreversible unused loss / original Q; woodfree does not prove zero mechanical-pulp content.

- Selected flow: Uncoated woodfree office paper
- Flow property / unit: Mass / kg
- Amount rule: Actual paper drawn plus irreversible unused loss / original Q; woodfree does not prove zero mechanical-pulp content.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `itu-l1410-2024`

### Process: Acquisition, integration and physical deployment (`deployment`)

#### Inputs

##### Product flows

###### Alternating current (`deployment_electricity`)

Reconcile submeter interval to facility meter; integrate logged W × h / 1000 only if calibrated direct kWh is unavailable; assign every event to original cohort. Actual installation electricity, including attributed reserve and failed work; 3.6 × attributable kWh / original Q. Exclude energy already inside purchased compute or network supplier.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual installation electricity, including attributed reserve and failed work; 3.6 × attributable kWh / original Q. Exclude energy already inside purchased compute or network supplier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_deployment_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_deployment_electricity)
  - Upper: max(H_deployment_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for deployment_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ethernet network switch (`installed_switch`)

Match procurement, packing list, installation serial/length records and acceptance scope; retain separately invoiced goods boundary and carried history. Conditional actual installation/procurement within the contracted integrated-system deliverable / original Q. Identify manufacture stages as finalized, carried or native eligible; do not re-expand client-owned existing goods.

- Selected flow: Ethernet network switch
- Flow property / unit: Number of items / Item(s)
- Amount rule: Conditional actual installation/procurement within the contracted integrated-system deliverable / original Q. Identify manufacture stages as finalized, carried or native eligible; do not re-expand client-owned existing goods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_installed_switch`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_installed_switch)
  - Upper: max(H_installed_switch)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for installed_switch
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rack server computer (`installed_server`)

Match procurement, packing list, installation serial/length records and acceptance scope; retain separately invoiced goods boundary and carried history. Conditional actual installation/procurement within the contracted integrated-system deliverable / original Q. Identify manufacture stages as finalized, carried or native eligible; do not re-expand client-owned existing goods.

- Selected flow: Rack server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Conditional actual installation/procurement within the contracted integrated-system deliverable / original Q. Identify manufacture stages as finalized, carried or native eligible; do not re-expand client-owned existing goods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_installed_server`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_installed_server)
  - Upper: max(H_installed_server)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for installed_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Category 6 copper data cable (`copper_cable`)

Match procurement, packing list, installation serial/length records and acceptance scope; retain separately invoiced goods boundary and carried history. Conditional actual installation/procurement within the contracted integrated-system deliverable / original Q. Identify manufacture stages as finalized, carried or native eligible; do not re-expand client-owned existing goods.

- Selected flow: Category 6 copper data cable
- Flow property / unit: Mass / kg
- Amount rule: Conditional actual installation/procurement within the contracted integrated-system deliverable / original Q. Identify manufacture stages as finalized, carried or native eligible; do not re-expand client-owned existing goods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_copper_cable`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_copper_cable)
  - Upper: max(H_copper_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for copper_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lead-acid UPS battery (`ups_battery`)

Match procurement, packing list, installation serial/length records and acceptance scope; retain separately invoiced goods boundary and carried history. Conditional actual installation/procurement within the contracted integrated-system deliverable / original Q. Identify manufacture stages as finalized, carried or native eligible; do not re-expand client-owned existing goods.

- Selected flow: Lead-acid UPS battery
- Flow property / unit: Mass / kg
- Amount rule: Conditional actual installation/procurement within the contracted integrated-system deliverable / original Q. Identify manufacture stages as finalized, carried or native eligible; do not re-expand client-owned existing goods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ups_battery`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ups_battery)
  - Upper: max(H_ups_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ups_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Computer operating-system software use entitlement (`deployment_software`)

Match procurement, packing list, installation serial/length records and acceptance scope; retain separately invoiced goods boundary and carried history. Conditional actual installation/procurement within the contracted integrated-system deliverable / original Q. Identify manufacture stages as finalized, carried or native eligible; do not re-expand client-owned existing goods.

- Selected flow: Computer operating-system software use entitlement
- Flow property / unit: Service activity / seat*h
- Amount rule: Conditional actual installation/procurement within the contracted integrated-system deliverable / original Q. Identify manufacture stages as finalized, carried or native eligible; do not re-expand client-owned existing goods.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_deployment_software`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_deployment_software)
  - Upper: max(H_deployment_software)
  - Unit: seat*h
  - Basis: Per reference flow, independently screened by qa_matched_records for deployment_software
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger transport by electric intercity rail (`rail_travel`)

Verify travelled tickets/attendance and distances; multiply persons × km once; no cancelled booking counts as travel. Actual installation travel by this evidenced mode / original Q; other modes require their own cards.

- Selected flow: Passenger transport by electric intercity rail
- Flow property / unit: Transport performance / person*km
- Amount rule: Actual installation travel by this evidenced mode / original Q; other modes require their own cards.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail_travel`
- Sources: `itu-l1410-2024`

###### Road freight transport by diesel truck (`road_freight`)

Match consignment weights and carrier distance/load records; use compatible volume-based allocation when capacity limited by volume and disclose conversion. Actual delivery leg mass × distance including allocated empty return if applicable / original Q; exclude embedded supplier delivery.

- Selected flow: Road freight transport by diesel truck
- Flow property / unit: Transport performance / t*km
- Amount rule: Actual delivery leg mass × distance including allocated empty return if applicable / original Q; exclude embedded supplier delivery.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_freight`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_road_freight)
  - Upper: max(H_road_freight)
  - Unit: t*km
  - Basis: Per reference flow, independently screened by qa_matched_records for road_freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Isopropanol (`ipa_cleaner`)

Use SDS/assay and gravimetric use log; balance isopropanol by species across air, wipe, recovery and unknown compartments. Actual pure isopropanol content used or irreversibly lost in connector cleaning / original Q; other solvent species require separate cards.

- Selected flow: Isopropanol
- Flow property / unit: Mass / kg
- Amount rule: Actual pure isopropanol content used or irreversibly lost in connector cleaning / original Q; other solvent species require separate cards.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ipa_cleaner`
- Sources: `itu-l1410-2024`

###### Corrugated cardboard packaging (`cardboard`)

Weigh each packaging material separately and reconcile issue/return and supplier packaging boundary. Only independently supplied packaging not already included in hardware supplier; stock consumption and unused losses / original Q.

- Selected flow: Corrugated cardboard packaging
- Flow property / unit: Mass / kg
- Amount rule: Only independently supplied packaging not already included in hardware supplier; stock consumption and unused losses / original Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cardboard`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cardboard)
  - Upper: max(H_cardboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cardboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Low-density polyethylene packaging film (`pe_film`)

Weigh each packaging material separately and reconcile issue/return and supplier packaging boundary. Only independently supplied packaging not already included in hardware supplier; stock consumption and unused losses / original Q.

- Selected flow: Low-density polyethylene packaging film
- Flow property / unit: Mass / kg
- Amount rule: Only independently supplied packaging not already included in hardware supplier; stock consumption and unused losses / original Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_pe_film`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pe_film)
  - Upper: max(H_pe_film)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pe_film
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polyester cleaning wipe (`polyester_wipe`)

Weigh unused wipes and reconcile stock issue/returns with used wipe lot; preserve dry mass versus gross hazardous waste. Dry wipe stock consumed/lost / original Q; solvent content is the separate isopropanol card.

- Selected flow: Polyester cleaning wipe
- Flow property / unit: Mass / kg
- Amount rule: Dry wipe stock consumed/lost / original Q; solvent content is the separate isopropanol card.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_polyester_wipe`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_polyester_wipe)
  - Upper: max(H_polyester_wipe)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for polyester_wipe
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded Ethernet network switch (`electronic_waste`)

Weigh actual lot at generation and reconcile dated custody transfers and independently evidenced completion; original generating responsibility remains unchanged. Measured generated waste mass / original generating Q; no supplier call. Generation, storage, dispatch, receipt and completed treatment are distinct linked states.

- Selected flow: Discarded Ethernet network switch
- Flow property / unit: Mass / kg
- Amount rule: Measured generated waste mass / original generating Q; no supplier call. Generation, storage, dispatch, receipt and completed treatment are distinct linked states.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electronic_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electronic_waste)
  - Upper: max(H_electronic_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for electronic_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded lead-acid UPS battery (`battery_waste`)

Weigh actual lot at generation and reconcile dated custody transfers and independently evidenced completion; original generating responsibility remains unchanged. Measured generated waste mass / original generating Q; no supplier call. Generation, storage, dispatch, receipt and completed treatment are distinct linked states.

- Selected flow: Discarded lead-acid UPS battery
- Flow property / unit: Mass / kg
- Amount rule: Measured generated waste mass / original generating Q; no supplier call. Generation, storage, dispatch, receipt and completed treatment are distinct linked states.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_battery_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_battery_waste)
  - Upper: max(H_battery_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for battery_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste corrugated cardboard (`cardboard_waste`)

Weigh actual lot at generation and reconcile dated custody transfers and independently evidenced completion; original generating responsibility remains unchanged. Measured generated waste mass / original generating Q; no supplier call. Generation, storage, dispatch, receipt and completed treatment are distinct linked states.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Measured generated waste mass / original generating Q; no supplier call. Generation, storage, dispatch, receipt and completed treatment are distinct linked states.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cardboard_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cardboard_waste)
  - Upper: max(H_cardboard_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cardboard_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste low-density polyethylene packaging film (`film_waste`)

Weigh actual lot at generation and reconcile dated custody transfers and independently evidenced completion; original generating responsibility remains unchanged. Measured generated waste mass / original generating Q; no supplier call. Generation, storage, dispatch, receipt and completed treatment are distinct linked states.

- Selected flow: Waste low-density polyethylene packaging film
- Flow property / unit: Mass / kg
- Amount rule: Measured generated waste mass / original generating Q; no supplier call. Generation, storage, dispatch, receipt and completed treatment are distinct linked states.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_film_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_film_waste)
  - Upper: max(H_film_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for film_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Isopropanol-contaminated polyester cleaning wipe (`wipe_waste`)

Weigh actual lot at generation and reconcile dated custody transfers and independently evidenced completion; original generating responsibility remains unchanged. Measured generated waste mass / original generating Q; no supplier call. Generation, storage, dispatch, receipt and completed treatment are distinct linked states.

- Selected flow: Isopropanol-contaminated polyester cleaning wipe
- Flow property / unit: Mass / kg
- Amount rule: Measured generated waste mass / original generating Q; no supplier call. Generation, storage, dispatch, receipt and completed treatment are distinct linked states.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wipe_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wipe_waste)
  - Upper: max(H_wipe_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wipe_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Isopropanol to air (`ipa_air`)

Close species balance with direct sampling or validated solvent-use evaporation model; retain unknown fate as a gap, not assigned emission. Measured or species-specific modelled isopropanol evaporation / original Q; never infer all residual as air; no supplier call or CO2 formula.

- Selected flow: Isopropanol to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or species-specific modelled isopropanol evaporation / original Q; never infer all residual as air; no supplier call or CO2 formula.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ipa_air`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ipa_air)
  - Upper: max(H_ipa_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ipa_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Testing, handover and acceptance (`acceptance`)

#### Inputs

##### Product flows

###### Alternating current (`acceptance_electricity`)

Reconcile submeter interval to facility meter; integrate logged W × h / 1000 only if calibrated direct kWh is unavailable; assign every event to original cohort. Actual acceptance testing electricity, including attributed reserve and failed work; 3.6 × attributable kWh / original Q. Exclude energy already inside purchased compute or network supplier.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual acceptance testing electricity, including attributed reserve and failed work; 3.6 × attributable kWh / original Q. Exclude energy already inside purchased compute or network supplier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_acceptance_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_acceptance_electricity)
  - Upper: max(H_acceptance_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for acceptance_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rack server computer (`test_server`)

Read asset register and reservation logs; retain original stage quantities and prior postings; check u<=C and phase conservation before allocation. Only the still-native eligible manufacture-stage draw B*u/C / original Q calls its stage-compatible supplier; carried vector posts separately. Physical movements have zero new manufacture call.

- Selected flow: Rack server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Only the still-native eligible manufacture-stage draw B*u/C / original Q calls its stage-compatible supplier; carried vector posts separately. Physical movements have zero new manufacture call.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_test_server`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Accepted network-and-system design/development deliverable (`reference_service`)

Match signed acceptance and tested configuration to functional specification; count failed or partial work only as resources assigned to responsible final cohorts. Q/Q = 1 Item(s); count only completed accepted functionally equivalent declared deliverables; no supplier call.

- Selected flow: Accepted network-and-system design/development deliverable
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reference_service`
- Sources: `itu-l1410-2024`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite internal corrective obligations (`followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Reconcile submeter interval to facility meter; integrate logged W × h / 1000 only if calibrated direct kWh is unavailable; assign every event to original cohort. Actual finite internal corrective work electricity, including attributed reserve and failed work; 3.6 × attributable kWh / original Q. Exclude energy already inside purchased compute or network supplier.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual finite internal corrective work electricity, including attributed reserve and failed work; 3.6 × attributable kWh / original Q. Exclude energy already inside purchased compute or network supplier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_followup_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer workstation (`corrective_workstation`)

Read asset register and reservation logs; retain original stage quantities and prior postings; check u<=C and phase conservation before allocation. Only the still-native eligible manufacture-stage draw B*u/C / original Q calls its stage-compatible supplier; carried vector posts separately. Physical movements have zero new manufacture call.

- Selected flow: Desktop computer workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Only the still-native eligible manufacture-stage draw B*u/C / original Q calls its stage-compatible supplier; carried vector posts separately. Physical movements have zero new manufacture call.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_corrective_workstation`
- Sources: `itu-l1410-2024`

### Process: Actual waste treatment and pending reconciliation (`treatment`)

#### Inputs

##### Product flows

###### Manual dismantling treatment of discarded Ethernet switch (`switch_dismantling`)

Inspect operator-specific completion evidence and reference basis; custody receipt alone is insufficient; reconcile pending mass and replace matching scenario only once. Conditional on actual manual dismantling with separately tracked downstream fractions; completed input kg for linked electronic_waste / original generating Q. Received-input supplier allowed only with matching downstream completion/pending boundary; no automatic recycling credit.

- Selected flow: Manual dismantling treatment of discarded Ethernet switch
- Flow property / unit: Mass / kg
- Amount rule: Conditional on actual manual dismantling with separately tracked downstream fractions; completed input kg for linked electronic_waste / original generating Q. Received-input supplier allowed only with matching downstream completion/pending boundary; no automatic recycling credit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_switch_dismantling`
- Sources: `itu-l1410-2024`

###### Integrated rotary-furnace smelting and refining of spent lead-acid UPS battery (`battery_recycling`)

This authored conditional card applies only where operator records establish mechanical breaking of whole spent lead-acid UPS batteries, segregation of acid and polypropylene, rotary-furnace secondary smelting of lead-bearing paste/grids/metal, and subsequent crude-lead refining. Its integrated supplier boundary includes those stages, their energy/reagent supplies, off-gas capture/cleaning, and evidenced on-site acid neutralization and resulting effluent handling. It ends at refined lead and segregated plastic/slag/dust/acid-treatment residues at documented transfer points. External plastic reprocessing, external final treatment of slag/dust/neutralization residues or effluent, and battery remanufacture are excluded from this specific supplier boundary unless explicitly verified inside that supplier inventory; any excluded actual downstream obligation remains a separately evidenced route-specific input or an explicit pending coverage gap. Separation or smelting alone is not completion of this integrated card. Other recovery technologies require separate cards and protocols. No recovery yield, recycled-content substitution or avoided-production credit is assumed.

- Selected flow: Integrated rotary-furnace smelting and refining of spent lead-acid UPS battery
- Flow property / unit: Mass / kg
- Amount rule: Actual whole spent-battery input kg that has completed the stated integrated route / original generating Q. Use only a finite positive supplier reference S in completed whole-battery-input kg with the same chemistry, technology, integrated stages and downstream endpoint; reject lead-output kg, paste-only input, receipt-only or incomplete-stage references. Received mass and pending downstream lots retain distinct statuses; replace only the matched completed scenario portion once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_battery_recycling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_battery_recycling)
  - Upper: max(H_battery_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for battery_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Repulping treatment of waste corrugated cardboard (`board_recycling`)

Inspect operator-specific completion evidence and reference basis; custody receipt alone is insufficient; reconcile pending mass and replace matching scenario only once. Conditional on actual repulping of accepted uncontaminated corrugated board; completed input kg for linked cardboard_waste / original generating Q. Received-input supplier allowed only with matching downstream completion/pending boundary; no automatic recycling credit.

- Selected flow: Repulping treatment of waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Conditional on actual repulping of accepted uncontaminated corrugated board; completed input kg for linked cardboard_waste / original generating Q. Received-input supplier allowed only with matching downstream completion/pending boundary; no automatic recycling credit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_board_recycling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_board_recycling)
  - Upper: max(H_board_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for board_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical recycling treatment of waste LDPE film (`film_recycling`)

Inspect operator-specific completion evidence and reference basis; custody receipt alone is insufficient; reconcile pending mass and replace matching scenario only once. Conditional on actual actual sorting/washing and mechanical regranulation of compatible LDPE film; completed input kg for linked film_waste / original generating Q. Received-input supplier allowed only with matching downstream completion/pending boundary; no automatic recycling credit.

- Selected flow: Mechanical recycling treatment of waste LDPE film
- Flow property / unit: Mass / kg
- Amount rule: Conditional on actual actual sorting/washing and mechanical regranulation of compatible LDPE film; completed input kg for linked film_waste / original generating Q. Received-input supplier allowed only with matching downstream completion/pending boundary; no automatic recycling credit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_film_recycling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_film_recycling)
  - Upper: max(H_film_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for film_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hazardous-waste incineration treatment of isopropanol-contaminated polyester wipe (`wipe_incineration`)

Inspect operator-specific completion evidence and reference basis; custody receipt alone is insufficient; reconcile pending mass and replace matching scenario only once. Conditional on actual hazardous-waste incineration accepting this documented solvent-contaminated wipe; completed input kg for linked wipe_waste / original generating Q. Received-input supplier allowed only with matching downstream completion/pending boundary; no automatic recycling credit.

- Selected flow: Hazardous-waste incineration treatment of isopropanol-contaminated polyester wipe
- Flow property / unit: Mass / kg
- Amount rule: Conditional on actual hazardous-waste incineration accepting this documented solvent-contaminated wipe; completed input kg for linked wipe_waste / original generating Q. Received-input supplier allowed only with matching downstream completion/pending boundary; no automatic recycling credit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wipe_incineration`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wipe_incineration)
  - Upper: max(H_wipe_incineration)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wipe_incineration
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | Shared processes | Subdivide and directly assign first; otherwise use justified causal physical drivers for each pool (device reserve/time, building occupied/reserved area-time, network load-independent access time and traffic-dependent bytes). Follow an evidenced hierarchy and sensitivity-test nonphysical fallback; never use a single unexamined driver for all dimensions. For a positive pool P: finite nonnegative d_i, D=sum(all beneficiaries d_i)>0, P_i=P*d_i/D. Include failures, rework, reserve and idle in final responsible output cohorts; zero-output intermediary is not a final sink. Known zero P bypasses division; unknown is not zero. | itu-l1410-2024 |
| a_history | Reusable assets and stock | Separate immutable physical N0/configuration and original capacity from each typed manufacturing-stage ledger. Record original eligible native quantity N_initial, posted native history H_N and remaining unexpanded N in one compatible native unit: each is finite nonnegative, 0<=N<=N_initial and N_initial=H_N+N. Separately record original expanded vector V0, posted coordinate history H_V and remaining carried V: every component is finite and may be signed, with V0=H_V+V componentwise. A stage/portion is exclusively finalized, native-eligible or expanded-carried; physical transfers of finalized/carried assets are nonexpandable. Validate all original/history/remainder operands, finite C>=0 and finite 0<=u<=C before any zero shortcut; unknown, nonfinite or unreconciled history blocks. Only N=0 and every V component=0 permit a zero-burden bypass. Any remaining native or nonzero vector component requires C>0 before division. For an eligible phase f=u/C in [0,1], native_draw=N*f and vector_draw=V*f; subtract each draw in its own units and C_next=C-u. Only native_draw invokes one compatible supplier; vector_draw posts separately by coordinate/original Q and is never expanded again. Preserve each original=history+draw+remainder; no scalar ordering or physical nonnegative constraint is imposed on V. Allocate actual, reserved, failed and idle use across all responsible beneficiaries; no default lifetime, device mass or intensity. Prospective evidenced capacity revisions change only future remaining C and preserve all posted history and N/V; retirement settles each residual once to evidenced original responsible cohorts and their finite positive original Q. Unknown final responsibility remains a gap. Original B0/B are aliases for the corresponding explicitly typed stage original/remainder, never vector-valued item amounts. Consumed stock and irreversible unused loss retain their original stage state. | itu-l1410-2024 |
| a_expand | Normalization and suppliers | Allocate original batch responsibility before expansion; normalize once by finite positive original accepted Q. Only eligible upstream product/service INPUT native quantity q may call compatible supplier q/S, where finite S>0 has the same property/unit, function, quality, technology, geography, interval and coverage. S is not remaining burden B or carried vector V. Post carried vector directly once; do not also expand its physical transfer. Reference output is 1; waste generation and direct elementary outputs make zero supplier calls. Actual treatment is a separate route-specific input. No automatic avoided manufacture, future business benefit or recycling credit. | itu-l1410-2024 |
| a_waste | Treatment responsibility | Preserve original waste-generating cohort/Q for historic stored waste. Separately reconcile generation G, storage, dispatch, receipt, completed treatment and pending/scenario mass; a receipt is not completion. Completed-input treatment supplier S requires completed input evidence. Current operational treatment uses original generating responsibility without automatic durable asset lifetime allocation. Actual completed lots replace matching scenario once or post one traceable delta; pending routes remain disclosed and never presumed landfill/recycling. Any reuse/recycling allocation rule needs separately justified explicit study choice and sensitivity; ITU recycling conventions are not silently adopted here. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_engineering_electricity | engineering | engineering_electricity | foreground_record | meter ID/start/end kWh; P_W/t_h if modelled; task IDs; reserve/failure owner; supplier overlap; original cohort/Q; native unit; supplier reference S only if eligible input | Reconcile submeter interval to facility meter; integrate logged W × h / 1000 only if calibrated direct kWh is unavailable; assign every event to original cohort. | MJ | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_deployment_electricity | deployment | deployment_electricity | foreground_record | meter ID/start/end kWh; P_W/t_h if modelled; task IDs; reserve/failure owner; supplier overlap; original cohort/Q; native unit; supplier reference S only if eligible input | Reconcile submeter interval to facility meter; integrate logged W × h / 1000 only if calibrated direct kWh is unavailable; assign every event to original cohort. | MJ | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_acceptance_electricity | acceptance | acceptance_electricity | foreground_record | meter ID/start/end kWh; P_W/t_h if modelled; task IDs; reserve/failure owner; supplier overlap; original cohort/Q; native unit; supplier reference S only if eligible input | Reconcile submeter interval to facility meter; integrate logged W × h / 1000 only if calibrated direct kWh is unavailable; assign every event to original cohort. | MJ | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_followup_electricity | followup | followup_electricity | foreground_record | meter ID/start/end kWh; P_W/t_h if modelled; task IDs; reserve/failure owner; supplier overlap; original cohort/Q; native unit; supplier reference S only if eligible input | Reconcile submeter interval to facility meter; integrate logged W × h / 1000 only if calibrated direct kWh is unavailable; assign every event to original cohort. | MJ | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_engineering_workstation | engineering | engineering_workstation | foreground_record | asset serial/configuration; N0/R0; stage native or vector B0; finalized stage IDs; previous draws; remaining C/B; reservation u; revised capacity evidence; retirement owner; original cohort/Q; native unit; supplier reference S only if eligible input | Read asset register and reservation logs; retain original stage quantities and prior postings; check u<=C and phase conservation before allocation. | Item(s) | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_test_server | acceptance | test_server | foreground_record | asset serial/configuration; N0/R0; stage native or vector B0; finalized stage IDs; previous draws; remaining C/B; reservation u; revised capacity evidence; retirement owner; original cohort/Q; native unit; supplier reference S only if eligible input | Read asset register and reservation logs; retain original stage quantities and prior postings; check u<=C and phase conservation before allocation. | Item(s) | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_corrective_workstation | followup | corrective_workstation | foreground_record | asset serial/configuration; N0/R0; stage native or vector B0; finalized stage IDs; previous draws; remaining C/B; reservation u; revised capacity evidence; retirement owner; original cohort/Q; native unit; supplier reference S only if eligible input | Read asset register and reservation logs; retain original stage quantities and prior postings; check u<=C and phase conservation before allocation. | Item(s) | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_gpu_compute | engineering | gpu_compute | foreground_record | GPU model/count; memory; node hours; job/failed/retry IDs; reserved interval; provider region; energy/hardware/cooling included; supplier S; original cohort/Q; native unit; supplier reference S only if eligible input | Match scheduler billed reservation to physical node allocation and supplier functional/reference boundary; GPU hours alone do not identify delivered systems. | GPU*h | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_network_transfer | engineering | network_transfer | foreground_record | endpoint/route; bytes; decimal GB conversion; interval; active access time; reserved bandwidth; idle share; supplier included devices/energy S; original cohort/Q; native unit; supplier reference S only if eligible input | Read traffic counters both ends and provider boundary; distinguish access capacity from traffic-dependent transport; resolve duplicate cloud egress. | GB | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_software_entitlement | engineering | software_entitlement | foreground_record | tool/version; seat count; term hours; actual contract; native licence versus carried development vector; included hosting; supplier S; original cohort/Q; native unit; supplier reference S only if eligible input | Reconcile entitlement to contract and task reservation; separate licence impact from electricity/hardware already represented. | seat*h | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_office_heat | engineering | office_heat | foreground_record | heat meter MJ; heated zone; occupied/reserved time; interval; common area; supplier generation boundary; original cohort/Q; native unit; supplier reference S only if eligible input | Read calibrated heat meter and building allocation records for same interval; subtract separately served zones before shared allocation. | MJ | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_paper | engineering | paper | foreground_record | grade/supplier; opening/new/closing stock kg; sheets/gsm/area conversion; lost stock; manufacture posted/carry/native portions; original cohort/Q; native unit; supplier reference S only if eligible input | Weigh reams or convert sheets × area × measured grammage; reconcile stock, returning unused usable stock separately. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_installed_switch | deployment | installed_switch | foreground_record | serial/ports/throughput; included power supply; delivered count; ownership; receipt/acceptance; original Q; supplier S; stage coverage; original cohort/Q; native unit; supplier reference S only if eligible input | Match procurement, packing list, installation serial/length records and acceptance scope; retain separately invoiced goods boundary and carried history. | Item(s) | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_installed_server | deployment | installed_server | foreground_record | serial/CPU/GPU/RAM/storage configuration; delivered count; ownership; manufacture boundary; original Q; supplier S; stage coverage; original cohort/Q; native unit; supplier reference S only if eligible input | Match procurement, packing list, installation serial/length records and acceptance scope; retain separately invoiced goods boundary and carried history. | Item(s) | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_copper_cable | deployment | copper_cable | foreground_record | grade/jacket/fire rating; installed length and measured kg/m; unused/cutoff kg; original Q; supplier S; stage coverage; original cohort/Q; native unit; supplier reference S only if eligible input | Match procurement, packing list, installation serial/length records and acceptance scope; retain separately invoiced goods boundary and carried history. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_ups_battery | deployment | ups_battery | foreground_record | chemistry/model; new battery mass; original stock burden; replacement event; removed mass; original Q; supplier S; stage coverage; original cohort/Q; native unit; supplier reference S only if eligible input | Match procurement, packing list, installation serial/length records and acceptance scope; retain separately invoiced goods boundary and carried history. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_deployment_software | deployment | deployment_software | foreground_record | OS/version; entitlements; specified term; ownership; acquired licences; included development/hosting; original Q; supplier S; stage coverage; original cohort/Q; native unit; supplier reference S only if eligible input | Match procurement, packing list, installation serial/length records and acceptance scope; retain separately invoiced goods boundary and carried history. | seat*h | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_rail_travel | deployment | rail_travel | foreground_record | trip/date/route; travellers; actual distance; class; cancelled versus travelled; original cohort; supplier S; original cohort/Q; native unit; supplier reference S only if eligible input | Verify travelled tickets/attendance and distances; multiply persons × km once; no cancelled booking counts as travel. | person*km | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_road_freight | deployment | road_freight | foreground_record | load tonnes; route km; truck type; capacity-limiting mass/volume; empty leg; supplier delivery inclusion; S; original cohort/Q; native unit; supplier reference S only if eligible input | Match consignment weights and carrier distance/load records; use compatible volume-based allocation when capacity limited by volume and disclose conversion. | t*km | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_ipa_cleaner | deployment | ipa_cleaner | foreground_record | product assay; opening/new/closing kg; solution mass; pure fraction; evaporation; retained wipe; captured liquid; unknown fate; original cohort/Q; native unit; supplier reference S only if eligible input | Use SDS/assay and gravimetric use log; balance isopropanol by species across air, wipe, recovery and unknown compartments. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_cardboard | deployment | cardboard | foreground_record | material/grade; tare mass; opening/new/closing stock; packed goods; loss; upstream included manufacture; original cohort/Q; native unit; supplier reference S only if eligible input | Weigh each packaging material separately and reconcile issue/return and supplier packaging boundary. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_pe_film | deployment | pe_film | foreground_record | material/grade; tare mass; opening/new/closing stock; packed goods; loss; upstream included manufacture; original cohort/Q; native unit; supplier reference S only if eligible input | Weigh each packaging material separately and reconcile issue/return and supplier packaging boundary. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_reference_service | acceptance | reference_service | foreground_record | contract/version; topology/integrated components; acceptance tests; security/latency/capacity; dates; finite follow-up; Q; original cohort/Q; native unit; supplier reference S only if eligible input | Match signed acceptance and tested configuration to functional specification; count failed or partial work only as resources assigned to responsible final cohorts. | Item(s) | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_electronic_waste | deployment | electronic_waste | foreground_record | serial; removed components/battery status; waste mass; historical manufacture; original generator Q; stored/dispatched/in-transit/received/completed kg; operator; fate uncertainty; original cohort/Q; native unit; supplier reference S only if eligible input; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh actual lot at generation and reconcile dated custody transfers and independently evidenced completion; original generating responsibility remains unchanged. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_battery_waste | deployment | battery_waste | foreground_record | confirmed lead-acid chemistry; battery serial; removal mass; historical waste ID and Q; stored/dispatched/in-transit/received/completed kg; operator; fate uncertainty; original cohort/Q; native unit; supplier reference S only if eligible input; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh actual lot at generation and reconcile dated custody transfers and independently evidenced completion; original generating responsibility remains unchanged. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_cardboard_waste | deployment | cardboard_waste | foreground_record | dry/wet mass; contamination; packaging ID; generating cohort; stored/dispatched/in-transit/received/completed kg; operator; fate uncertainty; original cohort/Q; native unit; supplier reference S only if eligible input; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh actual lot at generation and reconcile dated custody transfers and independently evidenced completion; original generating responsibility remains unchanged. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_film_waste | deployment | film_waste | foreground_record | polymer identity; contamination; waste mass; generating cohort; stored/dispatched/in-transit/received/completed kg; operator; fate uncertainty; original cohort/Q; native unit; supplier reference S only if eligible input; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh actual lot at generation and reconcile dated custody transfers and independently evidenced completion; original generating responsibility remains unchanged. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_wipe_waste | deployment | wipe_waste | foreground_record | dry wipe tare; residual isopropanol mass; gross waste mass; chemical hazard and custody; stored/dispatched/in-transit/received/completed kg; operator; fate uncertainty; original cohort/Q; native unit; supplier reference S only if eligible input; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh actual lot at generation and reconcile dated custody transfers and independently evidenced completion; original generating responsibility remains unchanged. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_polyester_wipe | deployment | polyester_wipe | foreground_record | polyester identity; dry tare; opening/new/closing dry kg; used count; stock manufacture state; original cohort/Q; native unit; supplier reference S only if eligible input | Weigh unused wipes and reconcile stock issue/returns with used wipe lot; preserve dry mass versus gross hazardous waste. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_ipa_air | deployment | ipa_air | foreground_record | pure input; wipe residual; captured liquid; air measurement/model; factor source/uncertainty; unknown remainder; original cohort/Q; native unit; supplier reference S only if eligible input | Close species balance with direct sampling or validated solvent-use evaporation model; retain unknown fate as a gap, not assigned emission. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_switch_dismantling | treatment | switch_dismantling | foreground_record | waste lot/Q; chemistry/contamination; actual operator/route; received/completed input kg; residues/products; dated completion certificate; supplier S and included downstream; scenario/version; original cohort/Q; native unit; supplier reference S only if eligible input; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Inspect operator-specific completion evidence and reference basis; custody receipt alone is insufficient; reconcile pending mass and replace matching scenario only once. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_battery_recycling | treatment | battery_recycling | foreground_record | original waste lot/Q; confirmed whole lead-acid UPS battery input kg; mechanical-breaker record; acid/polypropylene separation; rotary-furnace batch and lead-refining completion IDs; energy/reagent and gas-cleaning coverage; on-site acid-neutralization/effluent records; refined lead output; segregated plastic/slag/dust/neutralization-residue/effluent masses, custody and final/pending fates; supplier completed-whole-battery-input S and stage/endpoint inclusions/exclusions; scenario/version; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Inspect operator-specific mechanical breaking, rotary-furnace smelting and refining batch records and integrated completion certificate linked to the original whole-battery input; reconcile acid treatment and every transferred fraction against supplier boundary; custody receipt or partial stages do not prove completion; retain external pending routes and replace matching scenario only once For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event and interval close | actual engagement dates; historical waste generation/custody and later integrated treatment completion | actual performing sites, integrated operator and explicitly included/excluded downstream endpoints | per declared reference flow | Retain actual technology/stage evidence, completed-input S compatibility, original Q, dated mass/custody balances, emissions/residue boundary, final/pending route evidence and unresolved fields; no assumed yield or credit |
| cp_board_recycling | treatment | board_recycling | foreground_record | waste lot/Q; chemistry/contamination; actual operator/route; received/completed input kg; residues/products; dated completion certificate; supplier S and included downstream; scenario/version; original cohort/Q; native unit; supplier reference S only if eligible input; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Inspect operator-specific completion evidence and reference basis; custody receipt alone is insufficient; reconcile pending mass and replace matching scenario only once. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_film_recycling | treatment | film_recycling | foreground_record | waste lot/Q; chemistry/contamination; actual operator/route; received/completed input kg; residues/products; dated completion certificate; supplier S and included downstream; scenario/version; original cohort/Q; native unit; supplier reference S only if eligible input; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Inspect operator-specific completion evidence and reference basis; custody receipt alone is insufficient; reconcile pending mass and replace matching scenario only once. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |
| cp_wipe_incineration | treatment | wipe_incineration | foreground_record | waste lot/Q; chemistry/contamination; actual operator/route; received/completed input kg; residues/products; dated completion certificate; supplier S and included downstream; scenario/version; original cohort/Q; native unit; supplier reference S only if eligible input; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Inspect operator-specific completion evidence and reference basis; custody receipt alone is insufficient; reconcile pending mass and replace matching scenario only once. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | each event and interval close | actual engagement dates; historical stock/asset intervals; later finite duty/treatment completion dates | performing site and actual supplier boundary | per declared reference flow | Retain dated raw records, calibration/contract/completion evidence, unit conversions, exclusions, nonoverlap reconciliation and unresolved fields |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_native | eligible input stages | q_ref=q_attributed/Q; supplier units=q_attributed/S/Q only when finite S>0 and compatible; carried V_ref=V_attributed/Q once, with no q/S call | q; S; V; Q | native / vector per Item(s) | itu-l1410-2024 |
| c_energy | electricity | E_kWh=integral(P_W*dt_h)/1000 or calibrated metered kWh; E_MJ=3.6*E_kWh. Attribute before dividing once by Q. No extra cooling/PUE when supplier-inclusive. | W; h; kWh; Q; boundary | MJ per Item(s) | itu-l1410-2024 |
| c_capacity | assets and stock | First apply all type, finite-domain, history and zero-capacity guards in a_history. For valid C>0 and 0<=u<=C, f=u/C; native_draw=N*f and vector_draw=V*f, with remainders in their original units and C_next=C-u. N_initial=prior native+native_draw+native remainder; V0=prior vector+vector_draw+vector remainder componentwise. Only native draw invokes a compatible supplier; vector draw posts directly by coordinate/original Q. Prospective revisions and retirement preserve original responsibility under a_history. | N0; original capacity R0; N_initial; H_N; N; V0; H_V; V; C; u; original Q; stage state | conserved manufacture stages | itu-l1410-2024 |
| c_waste | waste lots | For each original waste lot keep its generating cohort and original finite positive Q, one common interval [t0,t1) and a declared compatible material/moisture/input basis. G_store, T_transit and O_pending are mutually exclusive generator, transit and operator-pending states. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Every direct transfer, rejection, return and pre-completion loss has dated event IDs and an explicit direction: an operator return via transit is O other_out/T other_in, then T return_received_G/G return_received_G. A direct operator-to-generator return uses O other_out/G other_in instead; direct generator-to-operator delivery uses G other_out/O other_in. A dedicated dispatch, receipt or return_received_G event is never repeated in other_in/other_out. Split other_out into paired internal transfers, actual boundary exits and independently evidenced pre-completion losses with specific fate and continuing responsibility. Cancel paired internal legs only once before summing: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Gross repeated dispatch/receipt is not new generation or completion. Stocks and actual flows are finite nonnegative; retain signed unexplained residuals as blocking gaps, not inferred air, completed input or balancing quantities. completed_input is actual original input whose specifically named operation completed, not receipt, pretreatment loss or recovered-product yield. If partial processing changes physical composition, keep O_pending in evidenced original-input status equivalents including unfinished process portions, separately from measured physical stocks; an unresolved conversion blocks reconciliation. Separately reconcile the actual treatment process: physical opening stock+actual feed+auxiliary water+each other material input=physical closing stock+products+residues+species-specific releases/losses, on matched mass/constituent/moisture bases; energy retains its own units. Process feed can differ from completed input during the interval. Treatment products, residues and releases are not additional pre-completion losses or second deductions from pending status, and supplier-covered releases are not posted twice. Omitting openings requires an evidenced zero-opening lot origin over the whole cumulative interval; simple forward-only equations additionally require no reverse/other flows. Retain original Q through custody, scenario replacement and any transferred follow-on duties; successive downstream stages cannot multiply completion of the same named operation. Keep actual and pending/scenario states separate; actual evidence replaces its matched forecast or posts one delta, never adds both. Only evidenced completion calls a compatible treatment supplier using its own positive compatible reference quantity, then normalizes once by original Q. | G; custody dates/masses; route; Q; S; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | actual and pending/scenario scope | itu-l1410-2024 |
| c_duty | finite internal duties | For event e keep original Q_e and actual performing row IDs; actual replaces matching scenario once or delta=actual-prior_scenario once. Pending performance is explicit and creates no new service output. | event; original Q; actual resources; version | settled / pending scope | itu-l1410-2024 |
| c_solvent | isopropanol | pure consumed input=measured air+wipe residue+captured liquid+other evidenced fate+unknown. Unknown does not become air by subtraction; direct elementary output has no supplier call. | assay; kg; air/model evidence; uncertainty | species balance and gap | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | all functional strata | UN provides classification meaning only; ITU provides bounded ICT lifecycle and allocation context. This candidate does not claim full ITU conformity, annual network-operation FU, mandatory recycling allocation or external approval of authored bookkeeping. | Source role matrix, actual contract and study methodology choices |
| dq_gap | inventory identities and routes | Missing actual quantities, chemical/technology identity, supplier boundaries, treatment completion, final failure responsibility and service UUID remain gaps; evidence of absence is required for zero/not_applicable. | Actual row coverage, unresolved list and dated records |
| dq_history | existing goods and duties | Preserve original stage/reference/unit/Q and previous posts. Supplier LCI vectors must remain in their environmental dimensions and must not become native manufacture quantities or direct emissions. | Stage ledger and versioned settlement chain |

### Synthetic non-unit accounting example

All numbers below are synthetic arithmetic tests, never defaults or measurements. Original cohort A has Q_A=3 accepted engagements of equivalent function, quality and duration; B has Q_B=2. Over one closed interval, engineering/deployment/testing electricity totals 100 kWh: direct A=30 and B=20; shared pool 50 has evidenced finite nonnegative drivers A=3, B=2, denominator 5>0, giving A=30 and B=20 shared. Final A=60, B=40; 60+40=100. A includes 8 kWh failed tests and 4 kWh occupied idle; B includes 6 kWh rework, all assigned to final responsible cohorts, with no zero-output final account. A is 20 kWh=72 MJ per item; B is 20 kWh=72 MJ. Compatible electricity supplier reference S_e=7.2 MJ has environmental vector v_e per S_e: A batch calls 216/7.2=30 and B 144/7.2=20; divide only once by 3 and 2 respectively, both 10v_e/item. Do not also add a supplier carbon score. A standalone conversion test (not added to those totals) uses 250 W for 3 h: 0.75 kWh=2.7 MJ; Q=3 gives 0.9 MJ/item.

A test server has original physical N0=2 Item(s), original R0=100 reserved-capacity units. Its mutually exclusive manufacture stages are finalized 10 U, already-expanded carried vector 20 U, and a distinct still-native eligible stage 0.8 Item(s); U is one environmental-vector component, not machine mass or direct emission. Earlier use 25 drew carried 5 U and native 0.2 Item(s), retained in history; current C=75, B_V=15 U, B_N=0.6 Item(s). Phase 1 u=15 draws 3 U and 0.12 Item(s), leaving C=60, 12 U and 0.48 Item(s); A:B=2:1 assigns A=2 U+0.08 Item(s), B=1 U+0.04 Item(s). An evidenced prospective revision changes future C from 60 to 40, without altering original N0/R0, history or remaining B. Phase 2 u=10 draws 3 U and 0.12 Item(s), leaving C=30, 9 U and 0.36 Item(s); A:B=1:1 gives each 1.5 U+0.06 Item(s). Retirement settles 9 U and 0.36 Item(s) to evidenced final A:B responsibility 2:1: A=6 U+0.24 Item(s), B=3 U+0.12 Item(s). Current totals A=9.5 U+0.38 Item(s), B=5.5 U+0.22 Item(s). History 5+9.5+5.5=20 U and 0.2+0.38+0.22=0.8 Item(s) close; finalized 10 U stays finalized. Only current native 0.6 Item(s) calls its distinct manufacture-stage supplier S_m=2 Item(s): A=0.19 and B=0.11 batch supplier units, then divide by each original Q. Physical N0 does not call whole-device manufacture again. Zero C with positive B blocks drawing, never rewrites history.

Separately, deployment cardboard stock is 5 kg: manufacture for 3 kg was previously finalized, while 2 kg carries expanded vector 4 U, with no native-eligible portion. A uses 3 kg (finalized 2+carried 1), irreversibly loses another unused 1 kg (finalized 0.5+carried 0.5), leaving usable 1 kg (finalized 0.5+carried 0.5). Physical 3+1+1=5 kg; carried vector used 2 U+lost 1 U+remaining 1 U=4 U. Current A posts only 3 U/3=1 U/item; none of the 4 kg consumed/lost calls cardboard manufacture again. Previously finalized manufacture remains in original history without a repeat charge. Actual generated waste is separately recorded by generator.

A's contract explicitly has one internal security correction due within 14 days; this event is not an exchange or new service output. Handover scenario is 12 kWh and 0.06 Item(s) native device stage, pending performance. Actual offline correction uses 9 kWh under followup_electricity/cp_followup_electricity; compatible S_e=7.2 MJ gives batch 32.4/7.2=4.5 calls, divided only by original Q_A=3, or 1.5v_e/item. The actual performing device is a separate corrective workstation: N0=1, original native stage B0=0.3 Item(s), R0=20 h, no earlier draw; actual reserved u=2 h draws 0.03 Item(s), leaving C=18 h and B=0.27 Item(s), 0.03+0.27=0.3. corrective_workstation/cp_corrective_workstation records it; stage-compatible S_d=2 Item(s) gives 0.015 batch calls/3=0.005 supplier units/item. Actual 9 kWh and 0.03 Item(s) replace scenarios 12 and 0.06 once, or post single versioned deltas -3 kWh and -0.03 Item(s), never add atop them. Records confirm no additional cloud/network/cooling/material exchange for this offline task; actual positive resources require corresponding cards. Accepted correction closes pending performance to zero; future device residual belongs to later actual beneficiaries, not an unperformed duty.

A historical switch-waste lot has G=12 kg, stored 3 and dispatched 9; received 8 and in transit 1; received splits completed 5 and operator-pending 3. Thus 3+9=12, 8+1=9 and 5+3=8. electronic_waste posts only 12/3=4 kg/item with zero supplier calls. Actual completed manual-dismantling input is 5 kg; switch_dismantling supplier S_t=2 completed-input kg is called 5/2=2.5 batch times, then divided by original Q_A=3; pending 7 kg=stored 3+transit 1+operator 3. If a prior scenario covered 12 kg or 6 calls, partial completion replaces only the 5 kg scenario part of 2.5 calls; remaining 7 kg or 3.5 calls stays explicitly scenario/pending, without adding actual atop full scenario 6. Later actual completion evidence for the remaining 7 kg yields final actual 12/2=6 calls and zero pending dismantling, replacing the remaining scenario once. Downstream metal/plastic fractions still need actual route evidence: this example closes only manual dismantling, not final fates or recycling credits; downstream gaps remain explicit. Current treatment takes no server-lifetime share.

A separate chemistry test consumes 1 kg pure isopropanol for A: measured air 0.5, wipe residue 0.3, captured liquid 0.1 and unknown 0.1; 0.5+0.3+0.1+0.1=1. Only 0.5/3 kg posts to ipa_air; unknown 0.1 kg is not air. Captured liquid 0.1 kg lacks a separate spent-liquid/treatment card in this exemplar set and route evidence; add the exact card/protocol or retain the coverage gap. Incomplete treatment cannot call a completed-input supplier; this chemistry example does not claim complete lifecycle closure.

### Transfer and return arithmetic illustrations

These are synthetic bookkeeping cases, not measured defaults. For a waste period with operator opening2 kg, no generation/receipt/completion, and an operator return2 kg still in transit: O 2=0+other_out2; T other_in2=closing2. If received back by the generator, T other_in2=return_received_G2 and G return_received_G2=closing2. A direct return instead pairs O other_out2 with G other_in2 and leaves transit zero.

A separate zero-opening waste lot generates10 kg, is dispatched/received10, returns2 through transit to its generator, and is dispatched/received2 again before the same operation completes10. Gross dispatch and receipt are12, but G: 10+return2=dispatch12; T: dispatch12+return-leg-in2=receipt12+return-leg-out2; O: receipt12=completed10+return-leg-out2. Overall10=completed10, not12. An independent lot with generation10, evidenced pre-completion loss1 and completion9, all closing stocks0, closes10=9+1. A historical opening2 completed this period closes2=2 with its original Q and no new generation.

## 9. Validation Rules

| rule_id | Rule |
| --- | --- |
| v_service | Check full cross-provider function, scope, configuration, performance/security acceptance, duration and finite duties; original Q must be finite positive and accepted. Count support does not establish service flow identity. |
| v_rows | Require actual row/protocol process ownership, nonempty native unit and source role, specific chemistry/material and compatible supplier S only for eligible input stages. Reconcile original history, asset/stock remaining balances, failures/idle responsibility and every positive pool. Unknown quantities, missing fate and unsupported identities remain explicit gaps. |
| v_completion | Require duty actual resources and original Q, waste custody/completion chain, matching completed-input supplier, pending versions and once-only replacement/delta. Check normalization exactly once, direct elementary species/compartment basis, no supplier call from outputs or carried transfers, no whole client operation attributed by default. |
| v_limits | No source here establishes actual intensities, device lives, supplier datasets, chemical fate or treatment routes. Validate actual study coverage and identify unresolved identities, omitted strata and uncertainty; parser/check success is not scientific approval. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | qualified foreground network/system design/development service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only after equivalent function/acceptance/duration/configuration and actual resource/supplier coverage are established |
| excluded_use | Bare design hours, price or GPU time as service equivalence; automatic future client operation or avoided-impact credit; unsupported identity-complete use |
| required_metadata | Original Q; functional stratum; contract/configuration/version; quality and dates; goods ownership; supplier S/coverage; native/finalized/carried stages; finite duties; waste lots; unresolved IDs |
| required_quality_disclosure | Actual versus scenario; source limits; gap list; pending routes/duties; uncertainty; no scientific or translation approval |
| update_trigger | Changed contract/configuration/acceptance; new actual resource/duty/treatment evidence; revised prospective capacity; supplier or identity resolution |

## 11. Data Sources

The following sources establish only the stated roles. Native/carried-stage conservation, stock losses, finite obligations and treatment-completion accounting are authored candidate collection requirements, not quoted source-prescribed methods. No quantitative intensity, device lifetime, emission factor, chemical recipe, treatment default or illustrative source value is adopted.

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-3-83142 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, complete PDF pages 416–419; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 8314 parent and complete 83142 leaf, adjacent consulting/support/hosting/management boundaries; classification only |
| itu-l1410-2024 | official_guidance | ITU-T L.1410 (11/2024), complete PDF pages 34–35, 44–47, 55–60 (printed 22–23, 32–35, 43–48); https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Function-specific ICT services, lifecycle boundary checklist, supporting hardware/software/energy/site/travel/transport, allocation hierarchy and load-independent versus traffic-dependent network caution. Project-service reference and detailed ledger rules here are authored adaptations, not annual operation or full-conformity claims. |
