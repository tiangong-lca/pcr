---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.application-service-provisioning
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Application service provisioning

## 1. Scope and Applicability

This method covers the full cross-provider category in actual functional strata: managed leased applications with optional customization/integration; streaming sending, storage, production encoding and support; social/sharing/blog/wiki platforms; FaaS and SaaS. Office software is one example. Online content itself is outside platform service. Functional packages are not universally interchangeable: different functions, quality, resource configuration and duration require separate modeling. UN classification supports category boundaries only. SCI1.1 provides limited GHG methodology context for software resources and reserved infrastructure. Conserved histories, event settlement and collection protocols here are explicit authored method designs; SCI does not supply an all-impact inventory, default life or universal treatment route.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.application-service-provisioning |
| classification_refs | CPC 3.0 83152 |
| covered_products | Managed hosted leased applications; bundled customization/integration; streaming technical services; social and content-sharing platforms; blog/wiki; FaaS; SaaS |
| excluded_products | Social-media online content itself843; standalone software originals/development; standalone website hosting; standalone generic infrastructure supply; daily client network management |
| representative_product | One managed application-provisioning package accepted for declared function, configuration, SLA and interval |
| production_route | Owned or explicitly outsourced customization/deployment, hosted execution, streaming production encoding and delivery, support and actual waste treatment |
| market_state | Contract-delivered and verified service; no universal hardware, geography or default duration |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the declared hosted application, streaming technical, platform or function-execution function |
| How much | One accepted functional service package; declare user/task/stream/function workload and resource configuration; Q is accepted count of identically defined equivalent packages |
| How well | Contract acceptance, availability/latency/error rate, security/redundancy, encoding quality and storage retention; justify inapplicable fields |
| How long or cycle | Contract start/end, actual provisioning interval and finite support term; function/encoding jobs also declare execution duration and concurrency |
| reference_flow_link | application_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted application-provisioning service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | service function/workload; provider and ownership; configuration and resource dimensions; SLA and acceptance; interval and Q; customization/integration; encoding/retention; network/endpoint boundaries; idle/failure responsibility; native/carried histories; finite support and waste duties |

A data package must declare these qualifiers. Count property/unit support establishes counting only, not application-service flow identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is fixed1 Item(s); Q is finite positive accepted package count of the same configuration/function/interval definition; requests or GB cannot mix inequivalent packages. |
| `energy_conversion` | integration_power; operation_power; support_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measured kWh*3.6 gives MJ; power-time W*h/1000 gives kWh; no repeated PUE or conversion. |
| `single_normalization` | all inventory rows | row-native property or already-expanded vector | row unit/reference flow | Attribute complete resources and historical responsibility first, then divide by original Q once; supplier S stays in compatible native units and carried vectors are not expanded again. |

## 5. System Boundary

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_function` | whole category | Cover managed leased hosted applications with or without customization/integration; streaming technical infrastructure including sending, storage, production encoding and support; social/content-sharing/blog/wiki platforms; FaaS and SaaS across providers. Online social-media content belongs to 843 and is excluded as the product. Unbundled application development, website hosting, generic IaaS/PaaS/data storage and client-network management are adjacent services; include their resources only where actually supplying this package. | `un-cpc3-2025` |
| `boundary_resources` | all processes | Start from actual contracts and provisioned configuration. Inventory integration/development/testing/migration, live execution, event cold starts/retries, encoding, storage/retention, network/CDN, security/logging, backup/failover, staff endpoints, cooling, buildings and equipment manufacture/retirement plus finite support. Trace outsourced parts with explicit upstream coverage. Include idle/standby and failed activity through responsible cohorts. Meter resource dimensions separately; activity counters are not functional equivalence. | `sci-1-1` |
| `boundary_routes` | conditional cards | This inventory is an explicit starting configuration, not a technology limit. Screen every installation for UPS/battery, additional storage/network assets, fuels/generators, other refrigerants, wastewater/chemicals, facilities, travel and end-user device/network duty. Add one exact card/protocol per actual uncovered exchange and keep missing chemistry, identity, supplier coverage and fate as unresolved gaps; mark not_applicable only with absence evidence. Do not substitute R134a or a server for another chemical/device. |  |
| `boundary_no_overlap` | supplier and direct routes | Declare ownership and a component-by-interval coverage matrix before combining direct operation and purchased bundles. Link compatible supplier datasets recursively without reproducing covered power, cooling, hardware or network rows. Missing upstream content is a disclosed completeness gap, not zero. End-user operation outside the contracted package is disclosed separately with study-boundary justification; it cannot disappear when the package actually requires controlled end-user provision. |  |

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared contracted function, actual hosted/endpoint configuration, original asset/stock history and supplier coverage |
| starting_condition_role | Starting facts for foreground attribution and upstream connection |
| product_classification_scope | Application service provisioning; CPC3.0 83152 is mapping context only |
| recursive_input_rule | Same-category purchased execution remains one exact service input with compatible upstream dataset; stop reproducing covered resources and disclose unresolved scope |
| upstream_dataset_requirement | Native quantity/positive reference S must match function, configuration, interval, geography and boundary; carried vectors require original history |
| disclosure | Function/interval coverage matrix, ownership, asset/stock histories, failure/idle, pending duties, missing identity/fate/technology and study exclusions |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `integration` | Bundled integration and commissioning | conditional | When included in managed provisioning contract | foreground | per reference flow |
| `operation` | Managed application and platform operation | required | All actual application strata and supplier routes | foreground | per reference flow |
| `delivery` | Streaming and application delivery | conditional | Actual network segments for service delivery | foreground | per reference flow |
| `followup` | Finite support fulfilment | conditional | Actual finite contractual follow-up duties | foreground | per reference flow |
| `treatment` | Actual completed waste treatment | conditional | Actual generated waste with evidenced treatment route | foreground | per reference flow |

### Process: Bundled integration and commissioning (`integration`)

#### Inputs

##### Product flows

###### Integration, customization and migration computing (`integration_power`)

Include accepted and failed builds, test environments, deployment, data migration and attributable reserved capacity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_integration_power`
- Sources: `sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_integration_power)
  - Upper: max(H_integration_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for integration_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reusable integration workstation manufacture (`integration_workstation`)

Record only the unposted manufacture share drawn by asset_phase, or post its carried environmental vector separately; physical asset custody is nonexpandable.

- Selected flow: Workstation computer, configured for application integration
- Flow property / unit: Number of items / Item(s)
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_integration_workstation`
- Sources: `sci-1-1`

### Process: Managed application and platform operation (`operation`)

#### Inputs

##### Product flows

###### Hosted operation and technical streaming electricity (`operation_power`)

Include execution, encoding/transcoding production, storage, memory, logging, moderation-platform tooling, backup, failover, cooling and allocated idle power; exclude separately covered supplier parts.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation_power`
- Sources: `sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_operation_power)
  - Upper: max(H_operation_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for operation_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reusable hosted server manufacture (`operation_server`)

Include complete actual CPU/GPU, memory, storage, chassis and power configuration; separate additional owned devices into atomic cards when outside this supplier configuration. Apply asset_phase.

- Selected flow: Rack server, configured for hosted application operation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation_server`
- Sources: `sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_operation_server)
  - Upper: max(H_operation_server)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for operation_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased application execution bundle (`operation_cloud`)

Conditional outsourcing route, one exact configured supplier bundle. Supplier unit must describe execution, duration, memory/storage/network/encoding and energy/hardware/cooling coverage. Do not add covered direct rows.

- Selected flow: Hosted application execution service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation_cloud`
- Sources: `sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_operation_cloud)
  - Upper: max(H_operation_cloud)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for operation_cloud
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Municipal potable tap-water supply for cooling (`cooling_water`)

Conditional only where municipal potable tap water is actually delivered to the facility inlet and used as evaporative-cooling make-up. Match the upstream supply to that municipal water product, actual supplier/local source mix and the delivery meter: abstraction, potable-water treatment and distribution to this inlet are its required upstream coverage. Confirm the supplied potable grade from supplier declaration, applicable service quality specification and dated quality records; record conductivity, hardness and residual disinfectant where relevant to actual cooling suitability without assuming universal limits. This card excludes reclaimed, deionized, distilled and other supplied water grades; each actual alternative and any subsequent on-site water-treatment input needs its own exact atomic card and boundary, not substitution under this identity. Preserve measured m3-to-kg density conversion. Capture blowdown separately as a chemically specific wastewater card when discharged; missing composition/route remains a gap.

- Selected flow: Municipal potable tap water, at facility inlet
- Flow property / unit: Mass / kg
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cooling_water`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Virgin R134a supply (`r134a_supply`)

Only actual R134a circuits; other refrigerants require their exact separate cards. Apply stock_history to virgin supply only; recovered recharge has no new manufacture.

- Selected flow: R134a refrigerant, virgin
- Flow property / unit: Mass / kg
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_r134a_supply`
- Sources:

#### Outputs

##### Product flows

###### Accepted application-provisioning service package (`application_output`)

Reconcile contract, service telemetry and acceptance for identical functional package definitions; Q is finite positive and excludes failed deliveries.

- Selected flow: Accepted application-provisioning service package
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_application_output`
- Sources: `un-cpc3-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Discarded rack server for electronic-waste treatment (`server_waste`)

Weigh retired server assembly after separating external components; preserve custody chain and actual responsible service cohorts; generation has zero supplier calls.

- Selected flow: Discarded rack server for electronic-waste treatment
- Flow property / unit: Mass / kg
- Amount rule: generated server waste assigned to original responsible cohorts / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_server_waste`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_server_waste)
  - Upper: max(H_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a for off-site reclamation (`r134a_waste`)

Weigh recovered cylinder dispatch separately from internal recovered recharge; reconcile destination receipt and completion with treatment register.

- Selected flow: Recovered R134a for off-site reclamation
- Flow property / unit: Mass / kg
- Amount rule: measured recovered R134a dispatched outside foreground / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_r134a_waste`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_waste)
  - Upper: max(H_r134a_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### 1,1,1,2-tetrafluoroethane, emission to air (`r134a_air`)

Use validated R134a leak measurements or a complete compartment balance supported by nonair fate evidence; a residual is unknown until its fate is evidenced, never automatically air.

- Selected flow: 1,1,1,2-tetrafluoroethane, emission to air
- Flow property / unit: Mass / kg
- Amount rule: evidenced R134a release to air / Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_r134a_air`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Streaming and application delivery (`delivery`)

#### Inputs

##### Product flows

###### Application delivery data transit (`delivery_transit`)

Only purchased network segment not covered by application/cloud supplier; keep transport/network equipment and energy scope of the matched supplier.

- Selected flow: Internet protocol transit service
- Flow property / unit: Decimal data volume / GB
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_transit`
- Sources: `sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_transit)
  - Upper: max(H_delivery_transit)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_transit
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite support fulfilment (`followup`)

#### Inputs

##### Product flows

###### Finite internal support execution electricity (`support_power`)

Link actual performing resources to dated contractual duty events for the original service cohort, not to future asset-lifetime fractions or a purchased support session.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_support_power`
- Sources: `sci-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_power)
  - Upper: max(H_support_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reusable internal-support workstation manufacture (`support_workstation`)

Apply asset_phase to actual internal support hardware not already supplier-covered; preserve original manufacture and duty/cohort links.

- Selected flow: Workstation computer, configured for application integration
- Flow property / unit: Number of items / Item(s)
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_support_workstation`
- Sources:

### Process: Actual completed waste treatment (`treatment`)

#### Inputs

##### Product flows

###### Completed manual server depollution, dismantling and sorting (`server_recycling`)

Conditional only on evidenced manual depollution, dismantling and sorting of an identified discarded rack-server assembly. The included route runs from on-site incoming-lot weighing through safe manual removal of evidenced hazardous components, hand/tool disassembly, physical sorting and on-site segregated storage of the resulting fractions at the sorted-fraction gate; include that route's actual internal handling, energy and consumables in its supplier inventory. It excludes external collection/transport, shredding, thermal or chemical processing, metal smelting/refining, plastics recycling, incineration and landfill. Other actual treatment technologies require distinct atomic service cards. Supplier reference S is finite positive kg of the same incoming assembly/configuration on its documented weighing basis that has completed every included stage to this gate, not merely kg received. Receiving/custody mass alone is not completed treatment. Circuit boards, ferrous metal, aluminium, plastics, batteries and other hazardous components or residuals are separated physical outputs, not assumed recovered products: record only actual identified fractions, each with its own measured mass, chemistry/grade and custody/fate record. Their off-site transport, further recovery and final disposal are outside this card and remain unresolved until separately evidenced with exact cards/datasets; unknown output masses/fates prevent full-study completeness. No default recovery yields, disposal choices or credits.

- Selected flow: Manual depollution, dismantling and sorting of discarded rack server, at sorted-fraction gate
- Flow property / unit: Mass / kg
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_server_recycling`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_server_recycling)
  - Upper: max(H_server_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for server_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Completed R134a reclamation service (`r134a_reclamation`)

Only where actual chemistry, operator and completed reclamation basis are verified. Do not assume destruction, venting or recycling from a dispatch manifest.

- Selected flow: Reclamation treatment of recovered R134a
- Flow property / unit: Mass / kg
- Amount rule: Complete attributed eligible native quantity / Q; carried history posts separately once under applicable rule
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_r134a_reclamation`
- Sources:

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_pools` | shared current resources | Subdivide metered direct resources first. For each remaining disjoint pool P use finite nonnegative causally justified drivers d_j and finite positive sum D; allocate P*d_j/D across all beneficiaries. A positive pool with zero/unknown D is unresolved; known zero pool bypasses division. Include failed work, standby and idle in actual responsible service cohorts, or report an unresolved responsibility gap. A zero-output intermediate account is never a final sink; do not hide losses by dividing only by successful requests. |  |
| `asset_phase` | reusable assets | Separate immutable physical N0/configuration and original capacity from each typed manufacturing-stage ledger. Record original eligible native quantity N_initial, posted native history H_N and remaining unexpanded N in one compatible native unit: each is finite nonnegative, 0<=N<=N_initial and N_initial=H_N+N. Separately record original expanded vector V0, posted coordinate history H_V and remaining carried V: every component is finite and may be signed, with V0=H_V+V componentwise. A stage/portion is exclusively finalized, native-eligible or expanded-carried; physical transfers of finalized/carried assets are nonexpandable. Validate all original/history/remainder operands, finite C>=0 and finite 0<=u<=C before any zero shortcut; unknown, nonfinite or unreconciled history blocks. Only N=0 and every V component=0 permit a zero-burden bypass. Any remaining native or nonzero vector component requires C>0 before division. For an eligible phase f=u/C in [0,1], native_draw=N*f and vector_draw=V*f; subtract each draw in its own units and C_next=C-u. Only native_draw invokes one compatible supplier; vector_draw posts separately by coordinate/original Q and is never expanded again. Preserve each original=history+draw+remainder; no scalar ordering or physical nonnegative constraint is imposed on V. Allocate actual, reserved, failed and idle use across all responsible beneficiaries; no default lifetime, device mass or intensity. Prospective evidenced capacity revisions change only future remaining C and preserve all posted history and N/V; retirement settles each residual once to evidenced original responsible cohorts and their finite positive original Q. Unknown final responsibility remains a gap. Original R0/R native-manufacture and B0 vector fields remain historical aliases for these explicitly typed ledgers; retain allocate_pools allocation to all responsible cohorts. | `sci-1-1` |
| `stock_history` | consumables and refrigerant | Distinguish new virgin acquisition, previously posted manufacture, unexpanded native stock and carried vector stock. Post only the eligible originally unposted consumed or irreversibly lost share once to its original responsible cohorts; already posted physical consumption/loss is nonexpandable, carried burden posts directly once. Preserve opening+inflow=closing+use+loss with paired unused/circuit/recovered transfers. Recovered recharge never acquires virgin manufacture. Reconcile species-specific air, nonair, recovery, storage and unknown fates; unknown circuit residual is not automatically air. |  |
| `native_supplier` | eligible upstream product/service inputs | After attribution and before expansion, native eligible quantity q_native calls compatible supplier by q_native/S, with finite positive S in exactly the same product/configuration, property, unit and delivery/temporal boundary. S is a supplier reference quantity, never a carried vector. For each cohort divide the complete attributed native/vector inventory by original finite positive Q exactly once; reference output is fixed 1 Item(s). Already-expanded carried vectors post directly and never call suppliers. Direct elementary emissions and waste generation outputs make zero supplier calls; completed treatment is a separate input. Do not expand lifecycle shares twice. |  |
| `finite_duties` | support and actual treatment | Finite contractual support duties are nonexchange event registers with original cohort/Q, expiry, scope and executing resource cards/protocols. Current support energy is actual resource input, never an asset-lifetime share or purchased session substitute. Record generation, storage, dispatch, receipt and completed treatment separately with original generating responsibility/Q; preserve historical Q for prior stored waste. Treatment needs chemistry/operator/technology evidence and supplier completed-input or received-input basis explicitly matched; custody alone is not completion. No generic lifetime waste-obligation fraction is allowed. Keep remaining pending scope and versioned scenarios separate. Replace matched forecast by actual or post one versioned delta exactly once; show partial and final settlement without summing superseded scenarios. Unknown waste routes/fates remain gaps. |  |
| `no_credits` | service outputs | Fees, advertising revenue, business gains and content popularity are not physical allocation drivers by default. Do not credit claimed avoided hardware, saved travel, recycled material or offsets inside native inventories. Compare only function/quality/duration-compatible systems with separately justified study scenarios. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_integration_power` | integration | integration_power | event/meter/history record | phase; build/job ID; endpoint/server meter kWh start/end; measured W and hours if no meter; client cohort; shared pool drivers; server/provider boundary; accepted/failed/rework outcome; original cohort/Q | Read workload-linked electricity submeters and endpoint meters; integrate measured power over timestamps where metering is unavailable; reconcile excluded cloud coverage. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | MJ | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | original record IDs, calibration/invoice/configuration, version and reconciliation; unknowns explicit |
| `cp_integration_workstation` | integration | integration_workstation | event/meter/history record | asset serial; processor/memory/storage configuration; original N0; original manufacture basis R0; prior posted portions; remaining native quantity or carried vector; phase capacity; reserved hours; beneficiaries; retirement; original cohort/Q | Read purchase/configuration and original asset environmental history; match phase reservations to integration jobs including failures and idle reserve. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | Item(s) | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | original record IDs, calibration/invoice/configuration, version and reconciliation; unknowns explicit |
| `cp_operation_power` | operation | operation_power | event/meter/history record | rack/facility meter boundaries; intervals; CPU/GPU work; memory reservation; GB-hours; ingress/egress; codec/resolution; requests/duration; cold starts; failed retries; facility auxiliary kWh; tenant and standby drivers; PUE coverage; original cohort/Q | Reconcile facility and IT submeters with telemetry at compatible time resolution; apply measured PUE only to matching IT-only kWh and never to already facility-inclusive readings. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | MJ | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | original record IDs, calibration/invoice/configuration, version and reconciliation; unknowns explicit |
| `cp_operation_server` | operation | operation_server | event/meter/history record | serial/configuration; original N0/R0; manufacture posted/native/carried stage flags; remaining capacity and burden; CPU/GPU-memory-storage reserved capacity-time; tenant/failure/idle responsibility; phase revision evidence; retirement; original cohort/Q | Inspect hardware bills and configurations; reconcile native and carried histories to supplier scope; measure reserved-resource time with a documented bottleneck/resource-vector attribution rather than CPU alone. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | Item(s) | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | original record IDs, calibration/invoice/configuration, version and reconciliation; unknowns explicit |
| `cp_operation_cloud` | operation | operation_cloud | event/meter/history record | supplier/version; contracted application bundle; regional configuration; reference S; accepted bundle quantity; actual obligations; coverage matrix; idle reserve; exclusions; per-function resource telemetry; original cohort/Q | Match delivery logs to exact supplier functional/configuration reference and boundary; request missing upstream inventory and preserve gaps rather than derive a service from CPU-hours or fees. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | Item(s) | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | original record IDs, calibration/invoice/configuration, version and reconciliation; unknowns explicit |
| `cp_cooling_water` | operation | cooling_water | event/meter/history record | municipal potable-water supplier/grade declaration; facility-inlet meter ID and boundary; local source mix/supply-treatment-distribution coverage; applicable quality specification; dated water certificate/relevant conductivity, hardness and residual-disinfectant records; cooling system ID; meter start/end m3; measured density kg/m3 and temperature basis; evaporation/blowdown/recirculation; interval; facility/tenant attribution; blowdown composition/custody; original cohort/Q | Match actual municipal potable-water contract, inlet connection/meter, supplier quality certificate and applicable quality specification; calculate kg=m3*measured density only for this grade at this inlet; use separate cards for other grades and subsequent treatment. Reconcile water balance and blowdown analytical/operator evidence with gaps explicit; attribute then divide original Q once, per reference flow. | kg | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | water-grade/quality certificates matched to actual connection; meter calibration and density/temperature record; upstream-boundary and water/blowdown-gap reconciliation; no universal quality limit |
| `cp_r134a_supply` | operation | r134a_supply | event/meter/history record | chemical purity/SDS; virgin purchases; original cohort/manufacture posting; unused opening/closing stock; measured charge; recovered charge; spill; air/nonair fates; returned stock; original cohort/Q | Weigh virgin cylinders and transfers against maintenance logs, distinguish unused stock, circuit and recovered compartments, retain original manufacture history. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | kg | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | original record IDs, calibration/invoice/configuration, version and reconciliation; unknowns explicit |
| `cp_delivery_transit` | delivery | delivery_transit | event/meter/history record | route/endpoints; GB definition; measured transmitted bytes including retransmissions and failed streams; cache origin/edge duplication; interval; supplier reference S; energy/hardware boundary; original cohort/Q | Use interface/CDN counters and supplier delivery logs; reconcile decimal GB=10^9 bytes or documented GiB conversion and remove only demonstrable duplicate boundary segments. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | GB | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | original record IDs, calibration/invoice/configuration, version and reconciliation; unknowns explicit |
| `cp_support_power` | followup | support_power | event/meter/history record | duty/event ID; original cohort/Q; contract end; actual support device/server kWh; worker activity timestamps; supplier coverage; pending forecast version; actual replacement links; failed work responsibility; original cohort/Q | Read duty ticket and accepted closure evidence; measure endpoint/server energy for actual internal work, register remaining forecast separately until actual completion. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | MJ | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | original record IDs, calibration/invoice/configuration, version and reconciliation; unknowns explicit |
| `cp_server_recycling` | treatment | server_recycling | event/meter/history record | waste lot/server configuration and incoming weighing basis; original generating cohort/Q; generated/stored/dispatched/received/completed kg and dates; operator qualification/manual-route records; hazardous-component identification and safe-removal records; hand/tool disassembly logs; physical sorting and segregated-storage signoff; internal handling/energy/consumables; same-configuration all-stages-completed input reference S; each actual fraction measured mass/chemistry/grade/custody and downstream route; unknown masses/fates; pending-scenario version | Match incoming weighing/custody to lot-specific signoff for manual depollution, hand/tool disassembly, physical sorting and on-site segregated storage. Only same-configuration input kg completing all included stages to the sorted-fraction gate can match S; receipt is not completion. Reconcile individually measured actual output fractions and unknown balance residuals; separately evidence off-site transport/further recovery/disposal and use distinct cards for other technologies; post only to original cohort and divide original Q once. | kg | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | same-configuration incoming weighing; qualified operator and stage-specific manual-route completion signoff; matched S/inventory boundary; measured sorted outputs and unresolved mass/downstream fates; original Q and scenario replacement chain; no default credit |
| `cp_r134a_reclamation` | treatment | r134a_reclamation | event/meter/history record | R134a lot/purity; original generating cohort/Q; kg stored/dispatched/received/completed; reclaim operator/technology; reference S; measured recovered product and residue fates; pending/actual versions; original cohort/Q | Read cylinder weight and chemical assay, custody and actual completion reports; confirm supplier reference covers completed R134a input and any residual treatment. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | kg | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | original record IDs, calibration/invoice/configuration, version and reconciliation; unknowns explicit |
| `cp_support_workstation` | followup | support_workstation | event/meter/history record | asset serial; processor/memory/storage configuration; original N0; original manufacture basis R0; prior posted portions; remaining native quantity or carried vector; phase capacity; reserved hours; beneficiaries; retirement; original finite support duty ID; actual performing resource; original cohort/Q | Read actual support workstation configuration and original manufacture history; match reserved-resource time to dated duty tickets and all other beneficiaries including failed work and standby. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | Item(s) | each event and appropriate meter interval | complete contract/operation and linked original history | actual process facilities, suppliers and responsible cohorts | per reference flow | original record IDs, calibration/invoice/configuration, version and reconciliation; unknowns explicit |
| `cp_application_output` | operation | application_output | acceptance/weighing/species-fate record | one complete declared functional package; accepted equivalent packages Q; configuration; function; interval; SLA; failures/rework; accepted count; original cohort/Q | Reconcile contract, service telemetry and acceptance for identical functional package definitions; Q is finite positive and excludes failed deliveries. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | Item(s) | each acceptance/transfer/release event | original service and generation/subsequent treatment period | process facilities, clients and custody chain | per reference flow | acceptance/weighing/fate evidence and unresolved differences; no duplicate supplier expansion |
| `cp_server_waste` | operation | server_waste | acceptance/weighing/species-fate record | serial/lot; weighed kg; retirement event; original users/cohorts/Q; earlier postings; generated/stored/dispatched/received/completed records; composition; fate; treatment link; original cohort/Q | Weigh retired server assembly after separating external components; preserve custody chain and actual responsible service cohorts; generation has zero supplier calls. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | kg | each acceptance/transfer/release event | original service and generation/subsequent treatment period | process facilities, clients and custody chain | per reference flow | acceptance/weighing/fate evidence and unresolved differences; no duplicate supplier expansion |
| `cp_r134a_waste` | operation | r134a_waste | acceptance/weighing/species-fate record | chemical identity; cylinder lot; opening/closing recovered kg; transfers/recharge; dispatched mass; original service cohort/Q; custody receipt; completion/fate status; original cohort/Q | Weigh recovered cylinder dispatch separately from internal recovered recharge; reconcile destination receipt and completion with treatment register. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | kg | each acceptance/transfer/release event | original service and generation/subsequent treatment period | process facilities, clients and custody chain | per reference flow | acceptance/weighing/fate evidence and unresolved differences; no duplicate supplier expansion |
| `cp_r134a_air` | operation | r134a_air | acceptance/weighing/species-fate record | chemical species; direct leak measurement or species-specific mass balance/model; unused/circuit/recovered compartment transfers; recovery/nonair disposal; time; uncertainty; unknown fates; original cohort/Q; original cohort/Q | Use validated R134a leak measurements or a complete compartment balance supported by nonair fate evidence; a residual is unknown until its fate is evidenced, never automatically air. Attribute under applicable rules then divide original Q once, aggregating per reference flow. | kg | each acceptance/transfer/release event | original service and generation/subsequent treatment period | process facilities, clients and custody chain | per reference flow | acceptance/weighing/fate evidence and unresolved differences; no duplicate supplier expansion |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_energy` | integration_power; operation_power; support_power | energy MJ=3.6*kWh; integrated kWh=sum(W*h)/1000; only disjoint measured intervals | meter kWh; W; h | MJ before attribution |  |
| `calculate_native` | all input rows | Use allocate_pools, asset_phase and stock_history for eligible attributed native quantities; supplier calls=(q_native/S)/Q; carried vectors post same share directly/Q with zero supplier calls | q_native; S; Q; histories | calls/environmental vector per reference flow |  |
| `calculate_outputs` | application_output; server_waste; r134a_waste; r134a_air | Reference output1 Item(s); other outputs attributed measured quantity/Q with zero supplier calls; species emissions need measurement or complete specific model, unknowns explicit | accepted packages Q; measured outputs; fate records | native outputs per reference flow |  |
| `settle_events` | support_power; server_recycling; r134a_reclamation | Replace matched forecast by event/original cohort/Q and actual resource record, or post one versioned delta; partial completion retains remainder and final excludes superseded forecast | event IDs; original Q; versions; actual resources | separate actual and remaining scenario |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_identity` | all rows | Verify exact flow/configuration/chemistry and supplier reference; unresolved UUIDs cannot be presumed supported | official objects, configuration bills, SDS and supplier boundary |
| `quality_time` | all processes | Align telemetry, meter, delivery and cohort intervals; retain all histories/original Q and distinguish modeled from measured | timestamped original records and versions |
| `quality_complete` | actual case | Screen all actual resources and finite duties; quantify unresolved quantities by species, route and missing card; never substitute zero | coverage matrix, history balances, responsibility and fate reports |

### Synthetic arithmetic examples (not defaults)

A declared managed streaming package includes 30 days, an exact encoded output profile, retained storage, delivery/SLA and finite internal support. Q=4 accepted identical packages for cohort A; cohort B has Q=6. Request/session counts remain telemetry, not extra outputs. A disjoint measured 100 kWh pool (including retry and standby power) has responsible drivers A=40 and B=60; A receives40 kWh, B60 kWh and the pool closes. A's40 kWh=144 MJ; compatible electricity supplier S=12 MJ gives12 supplier calls total, then12/4=3 calls per reference. B receives216 MJ/12/6=3 calls per reference. If 100 W is measured for20 h, energy is100*20/1000=2 kWh, then7.2 MJ; it is not2000 kWh. These quantities do not establish an actual supplier.

For a configured reusable server let N0=1 Item(s), R0=1 unexpanded manufacture item and original capacity100 resource-hours. A historical phase uses20 and posts0.2 item; C=80 and R=0.8. The next phase uses40 (A30 including10 failed/idle-reserve responsibility; B10), draws0.8*40/80=0.4 item; A0.3, B0.1; C=40,R=0.4. Supplier S=2 identical configured servers gives A0.15 calls/4=0.0375 per reference; B0.05/6=0.0083333333. Prospective evidence revises remaining capacity40 to60 without changing0.6 posted. A later phase uses30 (A10,B20), draws0.4*30/60=0.2; A0.0666666667,B0.1333333333; C=30,R=0.2. Early retirement posts the remaining0.2 to actual original beneficiaries by evidenced responsibility, here A0.08,B0.12. History closes1=0.2+0.4+0.2+0.2; A/B are final cohorts, not a zero-output account. If the original manufacture is instead an already-expanded environmental vector B0=(200 kg CO2,4 kg SO2), exactly the same shares post respectively(40,0.8),(80,1.6),(40,0.8),(40,0.8); there are zero manufacture supplier calls. These are alternative histories and must never be summed. Retirement waste treatment is a separate actual route, not part of an assumed lifetime fraction.

A synthetic R134a register has unused opening2 kg (1 kg manufacture already posted to A,1 kg unexpanded), virgin receipt1 kg and unused closing1 kg; unused stock transfers1.5 kg to circuit, loses0.5 kg irreversibly and closes2+1=1+1.5+0.5. Transfer1.5 consists of1 posted+0.5 native; loss0.5 is native; remaining1 is native. Only1 kg native manufacture becomes eligible this period; supplier S=2 kg gives0.5 call/4=0.125 per A reference. The previously posted1 kg transfers without another manufacture call. Circuit opening3 kg (manufacture already posted) plus1.5 virgin charge plus0.4 recovered recharge equals closing3.8+recovery0.8+evidenced air0.2+unknown0.1=4.9 kg. Recovered opening0.2 (manufacture already posted)+recovery0.8=closing0.3+recharge0.4+off-site dispatch0.3=1 kg. The unused loss0.5 has evidenced nonair hazardous-residue fate requiring an additional exact residue/treatment card before study completeness; it is not an air emission. Air is only0.2/4=0.05 kg per reference and makes zero supplier calls; unknown0.1 kg is explicitly unresolved. Off-site R134a0.3 kg is a waste output, also zero supplier calls. Internal transfers cancel; total opening5.2+receipt1=closing4.1+nonair0.5+air0.2+unknown0.1+off-site0.3+unused closing1=6.2 kg. No environmental closure is claimed for unknown0.1 or missing nonair treatment.

For A's finite internal support event, an initial forecast3 kWh is a separately marked scenario. First actual work1 kWh replaces its matched forecast portion, leaving2 kWh pending; an interim view is1 actual+2 remaining scenario, not4. Final work1.4 kWh closes the event, replaces the remaining2 and leaves2.4 kWh actual, zero pending. Matched native support_power=8.64 MJ; supplier S=12 MJ gives0.72 calls/4=0.18 per reference. The support_workstation card independently records a configured workstation with original N0=1, unposted R0=1 item and100 remaining resource-hours; this duty uses10 hours, draws0.1 item and leaves90 hours/0.9 item. Compatible manufacture supplier S=2 identical workstations gives0.05 calls/4=0.0125 per reference. The electricity supplier is energy-only and contains no workstation manufacture; the resource boundaries therefore do not overlap. This is internal work, not a purchased support session. The nonexchange duty ticket itself makes zero calls.

A prior waste lot of20 kg discarded rack server retains original A/Q=4 even if treated during B's period. Generation20, storage20, dispatch20 and receipt20 do not each add20 kg treatment. Initially a20 kg-completion scenario is separate; actual completion5 replaces5 of that scenario, leaving15 pending; final completion15 replaces the remainder, yielding20 actual, zero pending. This example uses only the server_recycling route: manual depollution, hand/tool dismantling, physical sorting and on-site segregated storage to the sorted-fraction gate. The20 kg is incoming server assembly of the same configuration/weighing basis; the5 and15 kg each complete every included stage. Supplier S=50 kg of same-configuration input on that weighing basis completing the same entire route gives20/50=0.4 calls, then/original Q4=0.1 per A reference and zero B calls. Zero pending refers only to this manual route, not off-site transport, further fraction recovery or final disposal. Each fraction's actual mass, chemistry/grade and downstream route requires separate evidence/exact cards; unknown output masses/fates remain unresolved, with no assumed yields or credits. For recovered R134a0.3 kg, completion0.1 plus pending0.2 is interim; later completion0.2 gives final0.3 once. Compatible completed-R134a supplier S=2 kg gives0.15 calls/4=0.0375 per A reference. Receipt-basis suppliers require a distinct documented reference/coverage and may not be treated as proof of completion. Specific output fates and any residues still require operator evidence.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_reference` | reference and scope | Require exact accepted function package, Q>0, quality, duration and configuration, all process-owned protocols and one linked reference output; no equivalence from requests, GB, CPU-hours, money or vendor brand alone. |  |
| `validate_conservation` | all histories and pools | Check disjoint pool closure, responsible failure/idle beneficiaries, finite denominators, asset capacity/burden histories, manufacture eligibility, stock compartments and once-only normalization/expansion. Unknown is not zero; required absent actual cards and unmatched supplier scope make the study incomplete. |  |
| `validate_treatment` | duties and fates | Verify original cohort/Q, actual performing resources, pending scope, custody versus completion, species/route compatibility and nonduplicated scenario replacement. Quantify unknown fates/uncertainty and preserve unresolved identity/coverage flags; a methodological draft does not establish an approved dataset. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Application-provisioning inventory for a defined function and boundary |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only matching function/quality/duration and compatible configuration; preserve native/carried status and supplier coverage |
| excluded_use | Arbitrary SaaS/platform equivalence; fees or CPU-hours as function substitutes; content itself; completeness claims with undisclosed resource/duty gaps |
| required_metadata | Reference qualifiers, interval, Q, geography, configuration, ownership, original histories, supplier S, protocols and scenario versions |
| required_quality_disclosure | Measurement/model, unresolved identities/resources/fates, allocation/remaining capacity, uncertainty and pending duties |
| update_trigger | Changed function/configuration/SLA or supplier boundary; prospective capacity revision; actual replacing forecast; new evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | UNSD, CPC Version3.0 Explanatory Notes, 30 June2025, complete pp416–419. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Parent/leaf and adjacent boundaries only; no environmental intensities or process recipe |
| `sci-1-1` | standard | Green Software Foundation, Software Carbon Intensity specification, Version1.1.0. https://sci.greensoftware.foundation/ | Limited GHG methodology context for software-support infrastructure, reserved/idle resources, energy and hardware shares; not this PCR conserved event ledgers, universal life, measured factors or all-impact inventories |
