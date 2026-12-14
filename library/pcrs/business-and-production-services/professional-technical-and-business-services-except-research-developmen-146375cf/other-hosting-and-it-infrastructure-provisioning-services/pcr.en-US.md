---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-hosting-and-it-infrastructure-provisioning-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Other hosting and IT infrastructure provisioning services

## 1. Scope and Applicability

This cross-provider category PCR uses one explicitly specified service episode; it does not define a universal cloud-VM unit or per-token environmental factor. Select and declare the functional stratum before collecting resources. The following collection architecture and conditional route cards are authored candidate methods requiring study-specific evidence and review. UN CPC is classification evidence only; ITU-T L.1410 supports the lifecycle/checklist and allocation hierarchy, not these site-specific chemicals, asset lives, service recipes or factors. NIST SP800-145 supports only cloud resource/responsibility distinctions, not LCA intensities.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-hosting-and-it-infrastructure-provisioning-services |
| classification_refs | CPC 3.0 83159 (identity context only) |
| covered_products | Colocation; non-monetary-authority crypto issuance without corresponding liability; storage/backups/hierarchical migration; ongoing data administration; cloud structure; PaaS; IaaS; computer timeshare; other residual hosting/infrastructure provision |
| excluded_products | Website hosting; hosted application provisioning including SaaS/FaaS; software publishing/originals; standalone systems design; principal client-network/systems management; monetary-authority issuance |
| representative_product | Specified storage/backup service episode; illustrative only, not a category restriction |
| production_route | Contract and responsibility definition → provision/migrate → reserve/operate/monitor → accept qualified interval/outcome → settle actual finite duties and waste events |
| market_state | Provider-delivered hosting/infrastructure capability with explicitly declared function, location, configuration, duration and quality |
## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One specified episode of the selected hosting/infrastructure function, with explicit owner/operator/client responsibility matrix |
| How much | One service episode; declare actual rack/compute/storage/administration/issuance extent and capacity, homogeneous cohort Q; no default workload quantity |
| How well | Declared availability, durability, latency/throughput, security, replication, recovery and acceptance criteria appropriate to selected function |
| How long or cycle | Explicit start/end and finite service interval or issuance cycle; separately enumerate finite retained backup, deletion, correction and support events with deadlines |
| reference_flow_link | `service_episode` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specified hosting and IT infrastructure service episode |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum and actual extent/capacity; configuration and geography; ownership/responsibility and supplier coverage; time interval/cycle; quality/SLA and acceptance; original homogeneous Q; active/reserved/idle/failure allocation; backup/replication/restore/deletion and finite duties; actual issuance algorithm if applicable; asset/stock history and treatment completion scope |
The service product-flow UUID remains unverified. The verified count property and unit group do not identify this service. Required qualifiers must be present in the foreground package; absence makes its reference incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `service_count` | reference output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is 1 Item(s) per reference flow; Q is finite positive accepted episodes of the same declared function/quality/duration, not CPU-hours, heat, bytes or currency. |
| `electricity_conversion` | planning_electricity; host_electricity; cooling_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Preserve native metered kWh and convert 1 kWh=3.6 MJ; W*h/1000 gives kWh. Keep site, interval, voltage and delivery loss boundary. |
| `supplier_basis` | eligible product/service inputs | compatible native property | row native unit | Q and supplier S are distinct. Require finite positive S in the row unit and compatible functional extent, technology and completed/received boundary before q_ref/S. No conversion based solely on matching unit labels. |
## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual contract, starting hardware/software/data holdings, unused/circuit/recovered stock and prior manufacture postings at episode start |
| starting_condition_role | Documented opening state, not a zero-burden waiver |
| product_classification_scope | Full semantic category with selected functional strata; classification does not prescribe technology or environmental intensity |
| recursive_input_rule | Same-category purchased hosting stays an atomic upstream service input with verified boundary/S; expand only its eligible attributed native amount once, remove overlapping hardware/energy; unresolved supplier remains a gap |
| upstream_dataset_requirement | Compatible actual product/configuration/grade, region/period, native reference S, lifecycle stages and inclusion of hardware, electricity, cooling, software, network and end treatment |
| disclosure | Functional responsibility matrix; omitted client resources; facility construction and ICT/support assets; software; supplier overlaps; causal allocation and history; pending duties/waste; unresolved UUIDs and routes. Building/cooling infrastructure manufacture is explicitly assessed or disclosed as excluded with sensitivity under the study goal, not silently zeroed. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `functional_strata` | category | The category covers colocation rack space with secured facility, network connection and routine server monitoring while the client manages its operating system, hardware and software; crypto-asset issuance without a corresponding liability by a non-monetary authority; storage, backup and hierarchical migration; ongoing data administration including bundled database development; cloud structure; PaaS; IaaS; computer timeshare and residual infrastructure hosting. Declare the selected functions and actual responsibility matrix; an illustrative machine or vendor does not limit this category. Website hosting, hosted application/SaaS/FaaS provisioning, software publishing/originals, standalone systems design, and client-system/network management as the principal service are distinct categories. Classification supplies identity context only, never environmental factors. | `un-cpc3-2025`; `itu-l1410-2024` |
| `complete_service_boundary` | all processes | Collect initiation/migration, actual processing and storage, replication, backup/restore tests, monitoring/security, power conversion, cooling, network transmission, software/platform development and maintenance, provider offices/travel, repair, retirement and contracted finite follow-up. Trace provider-owned and client-owned hardware, energy and facilities separately, with declared inclusion and exclusion at the hosting boundary; exclude the client-managed equipment manufacture/use only when outside the selected service function, and disclose it for comparisons. For cryptographic issuance identify the actual consensus/issuance algorithm, validators/miners, hashes/computation, network nodes, energy and issued-cohort success/failure; token price and market value do not measure physical resource use. Do not assume proof-of-work or a universal issuance intensity. | `un-cpc3-2025`; `itu-l1410-2024` |
| `inventory_states` | assets, stock and supplier inputs | Maintain mutually exclusive states for each manufacture portion: finalized in prior cohorts, unexpanded native-eligible quantity, or already-expanded carried environmental vector. Asset/stock physical movement is nonexpandable for finalized or carried portions. Only a positive attributable unexpanded quantity of an upstream product/service INPUT may call a compatible supplier with finite positive reference S in that same native unit: multiplier q_native/S. Allocate before expansion; post carried signed environmental vectors directly, with their original boundary and units, once. Direct elementary outputs and generated waste call no supplier; actual treatment is a separate input. Never re-expand a reference output, carried burden, recovered internal refrigerant or a physical asset purchase whose manufacture is already posted. | `un-cpc3-2025`; `itu-l1410-2024` |
| `route_completeness` | conditional example routes | Inventory cards illustrate an electricity-supplied hosting facility with R134a water-cooled chilling, municipal potable tap-water makeup, and optional 12.5% by mass sodium hypochlorite dosing. These are conditional candidates, not compulsory technologies, recipes or default quantities. Use actual records to establish absence; unknown is not not_applicable. Add a specific card and protocol for each actual alternative refrigerant, supplied water grade, chemical, fuel, generator emission species, packaging, transport, building/material input and waste route before claiming completeness. Purchased heat is an energy input in MJ, not an activity unit. Disclose unresolved route gaps; no generic waste-disposal factor, assumed material composition, default lifetime, recovery yield, substitution or avoided-carbon credit is supplied. | `un-cpc3-2025`; `itu-l1410-2024` |
| `event_obligations` | follow-up and treatment | Internal restoration, migration correction, data deletion verification, warranty or support duties are finite nonexchange event records tied to original service cohort and original finite Q>0, deadline, responsible performer, pending scope and actual resource row IDs. A purchased support session does not stand for internal work. Retain actual/scenario versions and replace the matched pending part once, or post an explicitly reconciled delta once; later resources remain attributed to their original cohort. Ordinary current waste treatment never acquires asset-lifetime fractions. No generic durable waste obligation is created. | `un-cpc3-2025`; `itu-l1410-2024` |
| `waste_custody` | waste outputs and treatment inputs | Link waste generation, storage, dispatch, receipt and actual completed treatment by waste-lot/chemistry and generating cohort. Receipt is not completion. Prior stored waste retains its historical generating Q; current booking or payment does not change it. Distinguish actual completed-input supplier reference from received-input reference and match included stages and outputs; never use one for the other. Partial actual completion replaces only its matching scenario, leaving the balance pending; preserve reconciled physical storage, transit, receipt, completion and downstream fate totals. | `un-cpc3-2025`; `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `planning` | Provisioning, data administration and finite follow-up | conditional | Initiation, database administration, monitoring and actual internal follow-up for selected functions | supporting_process | service activity attributed to original Q |
| `hosting` | Hosting operation and service delivery | conditional | Selected function matrix, actual interval, redundancy and success/quality | reference_process | 1 Item(s) specified service episode |
| `assets` | Reusable ICT and standby assets | conditional | Actual ownership, supplier coverage, native/vector histories and responsibility | supporting_process | service activity attributed to original Q |
| `cooling` | Cooling, chemistry and releases | conditional | Actual facility technology and chemical/water grades; alternative routes require their own cards | supporting_process | service activity attributed to original Q |
| `treatment` | Waste custody and completed treatment | conditional | Actual generated/stored lots and evidenced technology/completion, including pending scope | supporting_process | service activity attributed to original Q |

### Process: Provisioning, data administration and finite follow-up (`planning`)

#### Inputs

##### Product flows

###### Provisioning and internal follow-up electricity (`planning_electricity`)

Submeter task and internal correction/restore/delete-verification activity, including failed attempts and standby; attribute to original cohort then divide by Q. Do not substitute purchased support sessions.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Submeter task and internal correction/restore/delete-verification activity, including failed attempts and standby; attribute to original cohort then divide by Q. Do not substitute purchased support sessions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_planning_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_planning_electricity)
  - Upper: max(H_planning_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for planning_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs


### Process: Hosting operation and service delivery (`hosting`)

#### Inputs

##### Product flows

###### Compute/storage/network electricity (`host_electricity`)

Use interval IT/network meters for actual selected function and replicas, idle/reserved/failure load; allocate native MJ before expansion and divide by Q. Exclude separately metered cooling from this row.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Use interval IT/network meters for actual selected function and replicas, idle/reserved/failure load; allocate native MJ before expansion and divide by Q. Exclude separately metered cooling from this row.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_host_electricity)
  - Upper: max(H_host_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for host_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Subcontracted IaaS (`upstream_iaas`)

Record compatible contracted VM service episodes from actual provisioned/reserved configuration, region, interval and SLA. Use only if this input is subcontracted; reconcile supplier inclusion of hardware/power/cooling/network/software against own rows, remove overlaps, then attribute and divide by Q. Supplier reference S must describe exactly this episode, not a generic CPU-hour.

- Selected flow: IaaS virtual-machine hosting service, specified configuration and interval
- Flow property / unit: Number of items / Item(s)
- Amount rule: Record compatible contracted VM service episodes from actual provisioned/reserved configuration, region, interval and SLA. Use only if this input is subcontracted; reconcile supplier inclusion of hardware/power/cooling/network/software against own rows, remove overlaps, then attribute and divide by Q. Supplier reference S must describe exactly this episode, not a generic CPU-hour.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_iaas`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_upstream_iaas)
  - Upper: max(H_upstream_iaas)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for upstream_iaas
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### External network transmission (`network_transmission`)

Collect transmitted bytes including replication, retries and recovery on identified route; state GB=10^9 bytes versus GiB=2^30 bytes. Include only the uncovered supplier segment; allocate and divide by Q against compatible transmitted-input S.

- Selected flow: Packet data transmission service, specified route and byte basis
- Flow property / unit: Data quantity / GB
- Amount rule: Collect transmitted bytes including replication, retries and recovery on identified route; state GB=10^9 bytes versus GiB=2^30 bytes. Include only the uncovered supplier segment; allocate and divide by Q against compatible transmitted-input S.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_network`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Reference service output (`service_episode`)

1 Item(s) per reference flow. Original Q counts completed conforming episodes with the same function matrix, extent, quality, duration and finite attached duties; normalize the cohort once. Failed work burdens remain attributed; failed episodes are not conforming output.

- Selected flow: Specified hosting and IT infrastructure service episode
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_service`
- Sources: `itu-l1410-2024`


### Process: Reusable ICT and standby assets (`assets`)

#### Inputs

##### Product flows

###### Eligible server manufacture share (`rack_server`)

For this exact server configuration use eligible native manufacture draw R*d/C allocated to responsible cohorts, divided by Q; movement count is not that draw. Finalized portions have zero calls; carried vectors post directly. Include client-owned equipment only under declared selected-service responsibility.

- Selected flow: Rack-mounted computer server, specified complete configuration
- Flow property / unit: Number of items / Item(s)
- Amount rule: For this exact server configuration use eligible native manufacture draw R*d/C allocated to responsible cohorts, divided by Q; movement count is not that draw. Finalized portions have zero calls; carried vectors post directly. Include client-owned equipment only under declared selected-service responsibility.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_server`
- Sources: `itu-l1410-2024`

###### Eligible storage-drive manufacture share (`hard_disk`)

Use only a separately inventoried drive not included in the complete server supplier. Draw its native manufacture R*d/C using actual retained/reserved capacity-time and history, allocate and divide by Q; carried manufacture is direct vector only.

- Selected flow: Magnetic hard disk drive, specified capacity and form factor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use only a separately inventoried drive not included in the complete server supplier. Draw its native manufacture R*d/C using actual retained/reserved capacity-time and history, allocate and divide by Q; carried manufacture is direct vector only.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disk`
- Sources: `itu-l1410-2024`

###### Eligible switch manufacture share (`ethernet_switch`)

Draw eligible native R*d/C with actual port/capacity-time and idle-reservation beneficiaries; allocate and divide by Q. Avoid overlap with upstream network service; preserve prior postings.

- Selected flow: Ethernet network switch, specified port configuration
- Flow property / unit: Number of items / Item(s)
- Amount rule: Draw eligible native R*d/C with actual port/capacity-time and idle-reservation beneficiaries; allocate and divide by Q. Avoid overlap with upstream network service; preserve prior postings.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_switch`
- Sources: `itu-l1410-2024`

###### Eligible standby-battery manufacture share (`vrla_battery`)

Use actual VRLA chemistry/capacity and standby/cycle retirement history; draw native R*d/C without assumed life or mass, allocate across protected workloads including standby, then divide by Q. Keep batteries included in a complete UPS supplier outside this separate card.

- Selected flow: Valve-regulated lead-acid UPS battery, specified rated capacity
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use actual VRLA chemistry/capacity and standby/cycle retirement history; draw native R*d/C without assumed life or mass, allocate across protected workloads including standby, then divide by Q. Keep batteries included in a complete UPS supplier outside this separate card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_battery`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Retired drive generation (`waste_disk`)

Weigh actual discarded drives excluding packaging, reconcile original asset/secure-erasure record and generating cohort; generation/Q only, zero supplier calls. Do not infer actual treatment from dispatch.

- Selected flow: Discarded magnetic hard disk drive
- Flow property / unit: Mass / kg
- Amount rule: Weigh actual discarded drives excluding packaging, reconcile original asset/secure-erasure record and generating cohort; generation/Q only, zero supplier calls. Do not infer actual treatment from dispatch.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disk_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_disk)
  - Upper: max(H_waste_disk)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_disk
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent battery generation (`waste_vrla`)

Weigh actual sealed spent VRLA batteries, track electrolyte containment and generating cohort; generation/Q with no supplier expansion. Chemistry alternatives require separate cards and routes.

- Selected flow: Spent valve-regulated lead-acid UPS battery
- Flow property / unit: Mass / kg
- Amount rule: Weigh actual sealed spent VRLA batteries, track electrolyte containment and generating cohort; generation/Q with no supplier expansion. Chemistry alternatives require separate cards and routes.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_battery_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_vrla)
  - Upper: max(H_waste_vrla)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_vrla
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Cooling, chemistry and releases (`cooling`)

#### Inputs

##### Product flows

###### Cooling and power-overhead electricity (`cooling_electricity`)

Meter chiller/pumps/towers and UPS losses as separately bounded intervals; reconcile facility minus IT subtotal without double counting. Use heat/load/capacity/reservation evidence to allocate; divide by Q. No universal PUE factor is supplied.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Meter chiller/pumps/towers and UPS losses as separately bounded intervals; reconcile facility minus IT subtotal without double counting. Use heat/load/capacity/reservation evidence to allocate; divide by Q. No universal PUE factor is supplied.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cool_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_electricity)
  - Upper: max(H_cooling_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling-tower makeup water (`potable_water`)

Conditional on actual supplied potable grade: measured volume times measured/declared density at recorded temperature; reconcile tower makeup, evaporation, drift, blowdown and storage. Attribute and divide by Q. Different supplied water grades need distinct cards.

- Selected flow: Municipal potable tap water, supplied at facility meter
- Flow property / unit: Mass / kg
- Amount rule: Conditional on actual supplied potable grade: measured volume times measured/declared density at recorded temperature; reconcile tower makeup, evaporation, drift, blowdown and storage. Attribute and divide by Q. Different supplied water grades need distinct cards.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_potable_water)
  - Upper: max(H_potable_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for potable_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional tower biocide (`hypochlorite`)

Only if this actual grade is dosed; weigh formulation withdrawn and irreversibly lost by native/carried/finalized stock portions, not active chlorine mass. Attribute eligible manufacture and carried vector once and divide by Q; actual composition/fates require records.

- Selected flow: Sodium hypochlorite aqueous solution, 12.5% by mass
- Flow property / unit: Mass / kg
- Amount rule: Only if this actual grade is dosed; weigh formulation withdrawn and irreversibly lost by native/carried/finalized stock portions, not active chlorine mass. Attribute eligible manufacture and carried vector once and divide by Q; actual composition/fates require records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_biocide`
- Sources: `itu-l1410-2024`

###### Eligible new R134a manufacture (`virgin_r134a`)

Use eligible unexpanded virgin stock consumed or irreversibly lost, with previously posted and carried manufacture separated; allocate and divide by Q. Recovered recharge, circuit transfer and gross purchase are not new manufacture amounts.

- Selected flow: Virgin refrigerant R134a (1,1,1,2-tetrafluoroethane)
- Flow property / unit: Mass / kg
- Amount rule: Use eligible unexpanded virgin stock consumed or irreversibly lost, with previously posted and carried manufacture separated; allocate and divide by Q. Recovered recharge, circuit transfer and gross purchase are not new manufacture amounts.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_refrigerant`
- Sources: `itu-l1410-2024`

###### Nonexpandable recovered recharge (`recovered_r134a`)

Record paired recovered-store-to-circuit transfer divided by Q as physical reconciliation only, zero supplier calls and zero new manufacture. Any actual recovery/purification resource is a separately recorded event.

- Selected flow: Recovered refrigerant R134a for internal recharge
- Flow property / unit: Mass / kg
- Amount rule: Record paired recovered-store-to-circuit transfer divided by Q as physical reconciliation only, zero supplier calls and zero new manufacture. Any actual recovery/purification resource is a separately recorded event.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_refrigerant`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Tower blowdown generation (`tower_blowdown`)

Record actual discharged mass and measured chemistry at outlet, storage and custody; generation/Q with zero supplier calls. Do not call this clean water or assume sewer acceptance. Other chemical routes need separate specific wastewater cards.

- Selected flow: Cooling-tower blowdown wastewater containing hypochlorite-dosing residues
- Flow property / unit: Mass / kg
- Amount rule: Record actual discharged mass and measured chemistry at outlet, storage and custody; generation/Q with zero supplier calls. Do not call this clean water or assume sewer acceptance. Other chemical routes need separate specific wastewater cards.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_blowdown`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tower_blowdown)
  - Upper: max(H_tower_blowdown)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tower_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a waste generation (`spent_r134a`)

Record identified non-reusable contaminated R134a compartment and waste-lot custody, divided by generating Q; no supplier expansion and no assumed air release. Retain unknown fate as a gap.

- Selected flow: Waste refrigerant R134a, contaminated and segregated
- Flow property / unit: Mass / kg
- Amount rule: Record identified non-reusable contaminated R134a compartment and waste-lot custody, divided by generating Q; no supplier expansion and no assumed air release. Retain unknown fate as a gap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_refrigerant`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_r134a)
  - Upper: max(H_spent_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Evidenced R134a air release (`r134a_air`)

Species-specific leak test, measured release and evidenced fate balance across unused/circuit/recovered compartments; attributable air mass/Q only, no supplier call. Unknown circuit residual is not automatically air.

- Selected flow: 1,1,1,2-Tetrafluoroethane (HFC-134a), emission to air
- Flow property / unit: Mass / kg
- Amount rule: Species-specific leak test, measured release and evidenced fate balance across unused/circuit/recovered compartments; attributable air mass/Q only, no supplier call. Unknown circuit residual is not automatically air.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_refrigerant`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tower evaporation (`water_vapour_air`)

Use validated tower heat/mass model or measured evaporation, not the unexplained water-meter residual; distinguish aerosol drift and chemistry. Divide attributable water vapour by Q; zero supplier calls.

- Selected flow: Water vapour, emission to air
- Flow property / unit: Mass / kg
- Amount rule: Use validated tower heat/mass model or measured evaporation, not the unexplained water-meter residual; distinguish aerosol drift and chemistry. Divide attributable water vapour by Q; zero supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_vapour_air)
  - Upper: max(H_water_vapour_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_vapour_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Waste custody and completed treatment (`treatment`)

#### Inputs

##### Product flows

###### Conditional completed drive treatment (`disk_treatment`)

Only for evidenced manual depollution/dismantling: starts at identified operator receipt, includes safe storage, removal of batteries/hazardous parts if present and mechanical/manual separation, ends at separated metal, circuit-board and residual output custody. Supplier S is kg of completed disk input, not receipt alone. Record each outgoing fraction/fate; downstream refining/residual disposal is uncovered unless explicitly inside supplier boundary and verified, otherwise a gap requiring distinct route cards. No default yield or credit. Attribute to original generating Q.

- Selected flow: Completed manual depollution and dismantling service for discarded magnetic hard disks
- Flow property / unit: Mass of completed input / kg
- Amount rule: Only for evidenced manual depollution/dismantling: starts at identified operator receipt, includes safe storage, removal of batteries/hazardous parts if present and mechanical/manual separation, ends at separated metal, circuit-board and residual output custody. Supplier S is kg of completed disk input, not receipt alone. Record each outgoing fraction/fate; downstream refining/residual disposal is uncovered unless explicitly inside supplier boundary and verified, otherwise a gap requiring distinct route cards. No default yield or credit. Attribute to original generating Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disk_treatment`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_disk_treatment)
  - Upper: max(H_disk_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for disk_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional battery pretreatment (`battery_treatment`)

Conditional actual enclosed crushing/separation operator: receipt and safe storage through separation of electrolyte, lead-bearing solids and polymer fractions with outlet custody. Supplier S is kg completed whole VRLA battery input. Lead smelting, electrolyte neutralization and polymer recovery/disposal remain separate downstream routes unless verified included; disclose gaps, do not assume recycling or avoided primary lead. Attribute actual completion to original generating Q.

- Selected flow: Completed enclosed crushing and electrolyte separation service for spent VRLA lead-acid batteries
- Flow property / unit: Mass of completed input / kg
- Amount rule: Conditional actual enclosed crushing/separation operator: receipt and safe storage through separation of electrolyte, lead-bearing solids and polymer fractions with outlet custody. Supplier S is kg completed whole VRLA battery input. Lead smelting, electrolyte neutralization and polymer recovery/disposal remain separate downstream routes unless verified included; disclose gaps, do not assume recycling or avoided primary lead. Attribute actual completion to original generating Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_battery_treatment`
- Sources: `itu-l1410-2024`

###### Conditional actual blowdown dechlorination (`blowdown_treatment`)

Only when actual operator demonstrates sodium-bisulfite dechlorination: inlet characterization/storage, controlled dosing, contact and residual-chlorine test through treated-effluent handover. Compatible S is kg actually completed wastewater input of matching chemistry; not received wastewater. Reagent/energy/sludge belong to supplier if verified included; unresolved effluent discharge and sludge fate require separate specific routes, not default sewer treatment. Attribute to original generating Q.

- Selected flow: Completed sodium-bisulfite dechlorination service for cooling-tower blowdown
- Flow property / unit: Mass of completed input / kg
- Amount rule: Only when actual operator demonstrates sodium-bisulfite dechlorination: inlet characterization/storage, controlled dosing, contact and residual-chlorine test through treated-effluent handover. Compatible S is kg actually completed wastewater input of matching chemistry; not received wastewater. Reagent/energy/sludge belong to supplier if verified included; unresolved effluent discharge and sludge fate require separate specific routes, not default sewer treatment. Attribute to original generating Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_blowdown_treatment`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_blowdown_treatment)
  - Upper: max(H_blowdown_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for blowdown_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional completed R134a reclamation (`r134a_reclamation`)

Only actual R134a distillation: identified lot receipt/storage, filtration/drying and distillation, quality testing to reclaimed output plus measured bottom residue and losses. Compatible S is kg actually completed contaminated R134a input. Record reclaimed product, residue and species-specific emissions; no default yield/credit. Downstream residue destruction/disposal is a gap unless verified inside supplier boundary, requiring its own specific card when known. Attribute to original generating Q; recovered recharge has no new manufacture.

- Selected flow: Completed distillation reclamation service for contaminated R134a refrigerant
- Flow property / unit: Mass of completed input / kg
- Amount rule: Only actual R134a distillation: identified lot receipt/storage, filtration/drying and distillation, quality testing to reclaimed output plus measured bottom residue and losses. Compatible S is kg actually completed contaminated R134a input. Record reclaimed product, residue and species-specific emissions; no default yield/credit. Downstream residue destruction/disposal is a gap unless verified inside supplier boundary, requiring its own specific card when known. Attribute to original generating Q; recovered recharge has no new manufacture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_r134a_treatment`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_reclamation)
  - Upper: max(H_r134a_reclamation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_reclamation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `shared_pools` | shared operations | Subdivide with submetered native inventories first. For each remaining positive pool P and each phase, use evidenced causal drivers d_i including successful, failed/reworked, reserved, idle and standby beneficiaries. Require finite d_i>=0 and finite D=sum(d_i)>0; a_i=d_i/D and sum(a_i)=1. Assign failure/rework/idle to the actual responsible final output cohorts or retain a disclosed unresolved gap; a zero-output intermediate account is not a terminal sink. A known zero pool bypasses division. Unknown/nonfinite/negative drivers block allocation. Record physical alternatives and sensitivity; fees, revenue, token value and an unvalidated CPU-hour surrogate cannot silently replace causal drivers. | `un-cpc3-2025`; `itu-l1410-2024` |
| `capacity_history` | reusable assets and software/facilities | For each original-stage native manufacture ledger require finite N0>=0, finite 0<=R<=N0 and a valid nonoverlapping original-stage posting/draw history whose entries are finite nonnegative and cumulative total is finite H, with H+R=N0 at every phase; reject duplicated, missing or incompatible original-stage history. For a carried-vector ledger, every component of B0, B and its prior postings must be finite; signed components are allowed and prior postings+B=B0 must conserve each component in its original unit. Before any zero-burden bypass, validate these states and history, and finite C>=0 and finite 0<=d<=C; invalid or unknown states block. Only a valid known zero remaining burden may bypass division, including C=0; a positive native burden or nonzero vector requires C>0 for a draw. Preserve original asset quantity N0 or original signed expanded vector B0, prior postings and all phase histories. In each phase hold remaining native manufacture R (same item/configuration basis) or remaining vector B and evidenced remaining capacity C. A draw requires finite C>0 and finite 0<=d<=C; draw R*d/C or B*d/C, update remaining capacity/burden, then assign the phase draw across all beneficiaries. Signed vector components are not nonnegative physical quantities. Zero capacity with remaining burden requires evidenced prospective revision or retirement settlement. A revision changes only future C and carries the unchanged residual; never rewrite original N0/B0 or historical postings. Retirement posts residual to evidenced responsible final cohorts, with original Q or explicitly documented responsibility; no loss into a zero-output account or repeated manufacture. | `un-cpc3-2025`; `itu-l1410-2024` |
| `stock_history` | consumables and refrigerant | Reconcile opening unused stock, new supply, internal transfers, consumed quantity, irreversible loss, recovered stock, circuit charge and closing compartments. Split each used/lost portion into previously posted manufacture, eligible unexpanded native manufacture and carried vector; only the eligible part calls its supplier, and the carried part is posted directly once. Irreversible unused loss stays with responsible cohorts but is not automatically an air emission. For R134a preserve paired unused-to-circuit and circuit-to-recovery transfers; recovered recharge has no new manufacture. Determine species-specific air/non-air fates from leak/fate evidence, not a circuit residual or carbon formula. Unknown fates remain explicit gaps. | `un-cpc3-2025`; `itu-l1410-2024` |
| `normalization_once` | all inventory rows | Collect whole-batch native amounts and unnormalized signed vectors, allocate to a homogeneous qualified cohort, then divide once by its original finite positive Q service episodes. Keep supplier S independent of Q and remaining-vector symbols. q_ref=q_attributed/Q; eligible supplier multiplier is q_ref/S; carried vector per reference is B_attributed/Q directly. The declared service output remains exactly 1 Item(s). Waste outputs and elementary outputs normalize by Q but have zero supplier calls. Heterogeneous functions/quality/duration cannot be pooled into a comparable service count. | `un-cpc3-2025`; `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_planning_power` | `planning` | `planning_electricity` | primary metering/activity ledger | task/event ID; original cohort/Q; start/end; worker terminal/server meter kWh; failed/rework/standby; scenario/actual version; pending scope; performer/deadline | Read task-bounded calibrated meters or logged W×h, join actual internal performer/resources to event, reconcile replacement of pending versions. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kWh; MJ | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_host_power` | `hosting` | `host_electricity` | primary metering/activity ledger | meter ID/voltage/provider/region; UTC interval; opening/closing kWh; IT boundary; function; workload/replica; active/idle/reserved/failure driver; all beneficiary cohorts | Read interval IT/network meters and orchestration logs; reconcile facility meter coverage and allocate matching physical pools before expansion. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kWh; MJ | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_iaas` | `hosting` | `upstream_iaas` | primary metering/activity ledger | supplier; VM configuration/OS responsibility; region; start/end; reserved/active/failed episodes; SLA; S/native unit; hardware/energy/cooling/network/software inclusions; overlaps | Match deployment and supplier primary activity records to the exact contracted episode and reference boundary; reconcile own-versus-supplier rows. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | Item(s) | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_network` | `hosting` | `network_transmission` | primary metering/activity ledger | route/segment; source/destination; UTC interval; delivered/retry/replication bytes; GB/GiB basis; supplier S; network/energy inclusion; beneficiaries | Read interface counters with rollover/reset reconciliation and route-specific supplier boundary; remove segments already in hosting supplier. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | byte; GB | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_server` | `assets` | `rack_server` | primary metering/activity ledger | server serial/configuration/owner; included disks; N0 or B0; finalized/native/carried portions; phase history; remaining R or B; C and d server-hours; future revision evidence; retirement responsibility; original cohorts/Q; S | Audit exact complete-server supplier against asset register and signed prior postings; measure service/reservation hours and prospective remaining capacity; apply capacity_history. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | Item(s); server-hour; vector native units | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_disk` | `assets` | `hard_disk` | primary metering/activity ledger | disk serial; capacity/form factor; server-inclusion exclusion; N0/B0; prior postings; R/B; C,d GB-hours; retained/backup/idle duty; retirement record; original cohorts/Q; S | Reconcile installed drives and storage retention/reservation logs; retain each phase history and avoid complete-server overlap. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | Item(s); GB-hour; vector native units | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_switch` | `assets` | `ethernet_switch` | primary metering/activity ledger | switch serial/ports; supplier coverage; N0/B0; prior postings; R/B; C,d port-hours; active/standby/reserved beneficiaries; retirement responsibility; Q; S | Audit switch asset ledger and port/reservation telemetry, including empty protected capacity; retain manufacture state and vector units. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | Item(s); port-hour; vector native units | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_battery` | `assets` | `vrla_battery` | primary metering/activity ledger | battery serial/VRLA chemistry/rated capacity; UPS supplier coverage; N0/B0; R/B; prior phases; C,d protected-capacity-hours; tests/cycles; replacement/retirement; cohorts/Q; S | Reconcile actual standby battery register, tests and replacement records; collect actual remaining capacity evidence without assuming lifespan or per-machine mass. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | Item(s); protected-capacity-hour; vector native units | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_cool_power` | `cooling` | `cooling_electricity` | primary metering/activity ledger | chiller/pump/tower/UPS meter; UTC interval; kWh; IT/facility coverage; load/heat/reservation drivers; failures/standby; all beneficiaries | Read component meters and reconcile facility minus IT against physical topology; validate heat/capacity drivers and allocate each phase pool. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kWh; MJ | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_water` | `cooling` | `potable_water`; `water_vapour_air` | primary metering/activity ledger | supply-grade certificate; interval/boundary; makeup M_P from m3 and density/temperature or weighing; measured H2O fraction w_P; dissolved/entrained constituents; opening/closing whole mass and H2O/constituent inventories; actual other liquid/solid/gas inputs and outputs; independently measured/modelled vapour E; drift whole M_F and measured w_F/chemistry; wet blowdown M_B and measured w_B/chemistry; reagent formulation M_D and measured w_D/other constituents; evidenced chemical reaction terms and conserved-element fates; unresolved fractions/masses/fates; uncertainty; beneficiaries; original Q | Reconcile whole-material, H2O-component and constituent/element ledgers under water_balance over identical boundaries/intervals. Collect each actual input, stock and output independently; do not infer vapour or missing water fractions from balance residuals. Other reagent constituents are not presumed water; unknown reaction/assay/fate stays a gap. Attribute only once and divide original Q once; wet wastewater and treatment remain whole-stream mass. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | m3; kg | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_biocide` | `cooling` | `hypochlorite` | primary metering/activity ledger | actual grade/NaOCl assay 12.5%; measured H2O mass fraction w_D and measured other constituents with uncertainty; lot; unused opening/purchase/withdrawal/loss/closing formulation kg; actual dosed M_D; dose point/time; original manufacture states; reaction/species and conserved-element transfers; corresponding wastewater chemistry/fate; original Q | Weigh actual formulation consumed/lost and actual dosed quantity separately; read dated full composition/assay and measure H2O w_D rather than assume 1-active fraction. Reconcile formulation stock/manufacture history, water_balance inputs and constituent/element fates; unknown composition/reaction remains a gap; allocate and normalize original Q once. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kg formulation | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_refrigerant` | `cooling` | `virgin_r134a`; `recovered_r134a`; `spent_r134a`; `r134a_air` | primary metering/activity ledger | R134a purity/lot/circuit; unused U0/new supply/charge/loss/U1 kg; finalized/native/carried portions; circuit opening/charge/recharge/recovery/closing; recovered opening/transfer/waste/closing; paired transfer IDs; measured air/leak species; non-air fate; uncertainty; cohort/Q; completion versions | Use weighed cylinders, service sheets and species-specific leak/fate evidence; balance unused, circuit and recovered stores independently, associate original manufacture and waste lot; recovered recharge never becomes virgin supply. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kg R134a | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_service` | `hosting` | `service_episode` | primary metering/activity ledger | contract/function stratum; ownership/responsibility matrix; extent/capacity; start/end; quality/SLA and security; backup/retention/restore/deletion duties; issuance algorithm/cohort if relevant; conforming accepted episodes Q; failure/resource cohorts; finite event IDs | Join signed service definition with operation/storage/issuance logs and quality acceptance; split heterogeneous cohorts and record original finite positive Q before later settlement. | Item(s) | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_disk_waste` | `assets` | `waste_disk` | primary metering/activity ledger | disk asset/lot; erasure; generating date/cohort/Q; net kg; generation/storage/dispatch/receipt/completion IDs; outlet fractions/fates | Weigh actual drives, reconcile retirement to custody and secure-erasure record; do not equate shipment/receipt with treatment. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kg | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_battery_waste` | `assets` | `waste_vrla` | primary metering/activity ledger | battery asset/VRLA chemistry/lot; generating cohort/Q; net kg; electrolyte containment/leaks; storage/transit/receipt/completion; outlet fates | Weigh batteries with chemistry and containment audit; retain any leak species/fate as its own gap/card, not an assumed whole-battery emission. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kg | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_blowdown` | `cooling` | `tower_blowdown` | primary metering/activity ledger | tower/date and common balance interval; outlet wet whole M_B by mass or volume/density; measured H2O mass fraction w_B; measured dissolved/entrained constituent composition, residual chlorine/pH and conserved elements; uncertainty; lot/original Q; opening/closing custody; paired transfers; actual completion; downstream fate | Measure actual whole wet wastewater M_B and its H2O fraction w_B independently; use w_B*M_B only in the H2O ledger and M_B in whole-material, waste-generation and compatible treatment ledgers. Reconcile constituent/element fates and original custody; unknown assays/fates stay gaps, not clean water or sewer acceptance. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kg | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_disk_treatment` | `treatment` | `disk_treatment` | primary metering/activity ledger | waste lot/original Q; operator/technology; received kg; completed kg/time; pending kg; supplier S/completed-input scope; separated metal/circuit-board/residual masses and next fates; actual/scenario versions | Verify actual dismantling completion certificate and output-custody mass balance, supplier coverage and downstream gaps, replace matched scenario once. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kg completed input | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_battery_treatment` | `treatment` | `battery_treatment` | primary metering/activity ledger | VRLA lot/original Q; enclosed crushing operator; received/completed/pending kg; separation proof; electrolyte/lead-solid/polymer outlet masses/fates; S; version IDs | Audit crushing/separation completion and outlet custody; distinguish pretreatment from downstream smelting/neutralization/disposal and retain gaps. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kg completed input | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_blowdown_treatment` | `treatment` | `blowdown_treatment` | primary metering/activity ledger | blowdown lot/chemistry/original Q; sodium-bisulfite operator; receipt/completion mass/time; dosing/contact/residual-chlorine evidence; S; effluent/sludge amounts/fates; pending/version IDs | Verify chemistry-compatible actual dechlorination endpoint and supplier included reagent/energy/residual scope; record unresolved discharge/sludge routes. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kg completed input | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |
| `cp_r134a_treatment` | `treatment` | `r134a_reclamation` | primary metering/activity ledger | contaminated R134a lot/original Q; distillation operator; received/completed/pending kg; drying/distillation/test evidence; S; reclaimed/residue/emissions by species; next fate; version | Verify completed R134a distillation and quality certificate, input-output mass balance and supplier boundary; no assumed residue destruction. Mandatory aggregation derivation: Reconcile native whole-batch amounts/history and all beneficiaries; allocate before expansion, then q_attributed/Q per reference flow. Preserve pending separately; reference output fixed 1 Item(s); carried vectors direct/Q. | kg completed input | per event and matched interval | complete original cohort and actual follow-up period | actual site/equipment/operator and all beneficiaries | per reference flow | signed primary records, calibration, boundary reconciliation, histories/versions and gaps |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `energy_conversion` | planning_electricity; host_electricity; cooling_electricity | E_kWh=sum(P_W*dt_h)/1000 or calibrated meter difference; E_MJ=3.6*E_kWh. Preserve interval and boundary; allocate native MJ then divide by Q. | P_W; dt_h; kWh; Q | MJ per reference flow | `itu-l1410-2024` |
| `native_supplier` | all eligible product/service inputs | q_ref=q_attributed/Q; calls=q_ref/S for compatible finite positive S in same unit. Applies only to unexpanded native-eligible input; zero quantities bypass division, carried vectors direct B_attributed/Q; direct outputs and physical recovered transfers have zero calls. | q_attributed; Q; S; B_attributed | native input multiplier or directly posted vector | `itu-l1410-2024` |
| `capacity_draw` | rack_server; hard_disk; ethernet_switch; vrla_battery | First apply capacity_history operand/history guards to the applicable native or carried-vector ledger: finite N0>=0 and 0<=R<=N0, finite nonnegative native posting/draw entries and cumulative H with H+R=N0; finite signed B0/B/prior vector components with prior postings+B=B0 componentwise; finite C>=0 and 0<=d<=C. Invalid, unknown, overlapping or unreconciled states block before any zero-burden bypass. Only a valid known zero burden bypasses division; a nonzero burden requires C>0. For each asset phase, finite C>0 and 0<=d<=C: z=d/C; native_draw=R*z OR vector_draw=B*z; residual burden=(1-z)*opening burden; C_next=C-d. Preserve historical sums and all beneficiary allocation; prospective revisions change only future C, retirement settles remaining burden to final responsible cohorts. | N0; B0; R; B; C; d; history; Q | phase draw, residual and attributed native/vector | `itu-l1410-2024` |
| `stock_fate` | hypochlorite; virgin_r134a; recovered_r134a; spent_r134a; r134a_air | For every compartment opening+external supply+paired incoming=consumption+paired outgoing+evidenced air+evidenced non-air loss+closing+unresolved fate. Partition manufacture histories independently; unknown fate blocks physical closure. No repeated manufacture of previously posted/carried/recovered portions. | opening; supply; transfers; air; non-air; closing; history; Q | species and manufacture ledgers | `itu-l1410-2024` |
| `water_balance` | potable_water; hypochlorite; tower_blowdown; water_vapour_air | Use one defined cooling-system boundary and interval before Q normalization. For every aqueous input/output j retain measured whole-stream M_j=volume_m3*density_kg_per_m3 (or direct weighing), measured H2O mass fraction w_j, constituent assays, uncertainty and separate opening/closing whole mass and H2O inventories. Include potable makeup M_P/w_P, dosed formulation M_D/w_D, every other actual liquid/solid/gas input, drift M_F/w_F, wet blowdown M_B/w_B, independently measured/modelled H2O vapour E, all other actual outputs and stocks. Whole-material balance: M_open+M_P+M_D+sum(other inputs)=M_close+M_F+M_B+E+sum(other outputs)+unresolved_mass; include all actual gas/reagent/solute boundary transfers, not only water. H2O-component balance: H_open+w_P*M_P+w_D*M_D+sum(other input H2O)+evidenced reaction H2O production=H_close+w_F*M_F+w_B*M_B+E+sum(other output H2O)+evidenced reaction H2O consumption+unresolved_H2O. Use measured/qualified w_D and w_B; 12.5% active NaOCl does not establish 87.5% water, because other measured constituents may exist. Keep dissolved/entrained constituents and conserved elements in separate species/element ledgers, with evidenced reaction formation/consumption and outgoing fates; no unmeasured remainder is assumed water. Unknown fraction, reaction or fate remains an explicit gap, never inferred vapour/air. The tower_blowdown output and its treatment input retain actual whole wet wastewater M_B, not w_B*M_B; retain species-specific releases separately without duplicate supplier calls. Attribute each physical row or vector to original Q and divide once only. | M_open/M_close; H_open/H_close; M_P/w_P; M_D/w_D; M_F/w_F; M_B/w_B; E; other actual inputs/outputs; measured constituents/elements; evidenced reaction terms; uncertainty/unknowns; original Q | kg per reference flow | `itu-l1410-2024` |
| `event_reconcile` | finite support and actual treatment | event ledger=actual completed scope+latest unmatched pending scope; each actual replaces the exact matched forecast once, or posts a versioned reconciled delta once. Event resource burden and treatment completed-input quantity use original cohort Q; keep historical postings and final actual close-out. | event/lot; original Q; actual/pending versions; completion; S | reconciled actual and pending native/vector inventories | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `identity` | all rows | Retain actual atomic chemistry/configuration/grade and verified supplier S; UUID gaps block identity claims, count support is not service identity. | official objects and supplier primary records |
| `coverage` | complete functional boundary | Audit all functional strata applicability and lifecycle checklist; each actual alternative asset/chemical/fuel/emission/route gets specific cards. Missing quantity/fate/route is an explicit gap, not zero. | responsibility matrix and completeness ledger |
| `time_history` | history and events | Preserve original N0/B0/Q, prior postings, phase capacity evidence, supplier periods, versions and retirement/follow-up completion. Test all finite denominators and residuals. | original ledgers and actual completion records |

### Synthetic consistency example

Synthetic consistency example (illustrative records, not factors, defaults or empirical performance): two identical accepted storage/backup service episodes A, each 100 GiB retained for 24 h with one specified backup/restore test and finite deletion verification by day 7, give original Q_A=2; other provider cohort B has Q_B=3. A and B are separate output cohorts. The functional output per reference is fixed 1 Item(s). A's backup, duration, quality and duties are not interchangeable with a colocation or issuance count.

A whole-site pool has planning 30 kWh, IT 120 kWh, cooling 50 kWh = 200 kWh. Validated physical driver totals are A:60 successful+10 failed+10 reserved=80; B:100 successful+20 idle=120. Both failed A work and B idle are explicitly the responsibility of their respective final output cohorts. D=200; a_A=0.4, a_B=0.6. Allocated energy is A 80 and B 120 kWh (sum 200); A per reference is planning 6+IT 24+cooling 10=40 kWh=144 MJ. A compatible electricity supplier with S=10 MJ per reference is called 14.4 times, not 144 times and not divided by Q again. An interval 100 W*2 h/1000=0.2 kWh=0.72 MJ uses the same conversion.

The internal deletion-verification event belongs to A's original Q_A=2. Initial scenario is 10 kWh of actual internal terminal/server resources, separately from the site pool. At partial completion, actual metered 3 kWh replaces its matched 6 kWh forecast; revised unmatched remaining scenario is 4 kWh, giving actual 3 plus pending 4, not 10+3+4. Actual-only A is then (80+3)/2=41.5 kWh=149.4 MJ; pending is 4/2=2 kWh. At final completion actual remaining 4 replaces that 4 scenario: event final actual 7 kWh, pending zero; A final (80+7)/2=43.5 kWh=156.6 MJ, comprising planning 34.2+IT86.4+cooling36 MJ; supplier S=10 MJ gives 15.66 calls. Performer, task IDs, readings and day-7 completion remain linked. No purchased support session or extra service output is invented.

For an exact complete-server manufacture portion N0=2 Item(s), historical finalized amount 0.5 leaves native R=1.5 and C=1500 server-hours. Phase1 actual d=300 gives draw0.3, residual1.2 and C1200; A receives0.12, B0.18. Evidence prospectively revises C from1200 to1800, keeping residual1.2 and history0.5+0.3 unchanged. Phase2 d450 gives draw0.3, residual0.9,C1350; A0.12,B0.18. A's two phase draws total0.24/Q_A=0.12 Item(s); supplier S=2 complete servers gives0.06 calls. If later actual retirement settles remaining0.9 to evidenced final cohorts A0.3,B0.6, total original manufacture reconciles0.5+0.3+0.3+0.9=2 and A's total current-plus-retirement native0.54/2=0.27 Item(s), S2 gives0.135 calls. Retirement is a separate actual state, not a duplicate forecast. In carried-vector mode a switch B0=(100 kg CO2, -2 kg water) with prior postings(20,-0.4) leaves(80,-1.6); d/C=1/4 draws(20,-0.4), leaves(60,-1.2); A0.4 share/Q2 posts(4,-0.08) directly, zero manufacture supplier calls. Negative signed vector components never become negative physical asset counts.

R134a unused opening1 kg comprises prior-finalized0.2, eligible native0.5 and carried0.3 with an already-expanded manufacture vector. No new purchase. Charge0.6 comprises finalized0.2+native0.3+carried0.1; a weighed, sealed contaminated unused loss0.1 is native and non-air; closing unused0.3 is native0.1+carried0.2. Thus1=0.6+0.1+0.3. The circuit opening2 kg and recovered-store opening0.5 kg have fully finalized prior manufacture, with retained original records; neither can acquire new manufacture. Circuit opening2+virgin charge0.6+recovered recharge0.2=closing2.4+recovery0.3+measured species-specific air release0.1=2.8. Recovered store opening0.5+recovery0.3-recharge0.2=closing0.6; both transfers have paired IDs. Records prove no unused/recovered air release in this synthetic case; the sealed contaminated0.1 becomes spent_r134a waste, not air. Total refrigerant air0.1/Q2=0.05 kg. Eligible virgin manufacture consumed/lost0.4/Q2=0.2 kg; compatible S=5 kg supply gives0.04 calls. Prior-finalized0.2 adds no manufacture, carried0.1 posts one-third of its original0.3 vector directly (then/Q2), and recharge0.2/Q2=0.1 kg has zero manufacture calls. Remaining native0.1 and carried0.2 preserve their own histories. Waste0.1 is stored pending reclamation, with no actual treatment claimed and no supplier calls; eventual distillation/residue fate needs evidence. Any unmeasured residual instead remains a gap and invalidates claimed air closure.

A separate measured water balance is makeup100 kg=validated water-vapour70+blowdown30, with no drift/storage change demonstrated by the synthetic tower records. At A's0.4 share/Q2 these are supplied20, vapour14 and blowdown6 kg per reference; chemistry remains separately measured. Water supplier S1000 kg gives0.02 calls; vapour and wastewater generation give zero calls. Blowdown actual completion is not assumed.

A historical discarded-disk lot generated6 kg by cohort H with original Q_H=3, not current Q_A, has actual storage2, operator receipt4, and only2 kg completed manual dismantling. The received4=completed2+operator pending2; total6=storage2+received4. Initial scenario6 is replaced by actual2 plus remaining pending4, not added. Compatible completed-input supplier S=4 kg gives actual2/3/4=1/6 calls; pending4/3/4=1/3 remains a separate scenario. On final evidenced completion of all6, actual6/(3*4)=0.5 calls and pending0, not initial0.5 plus final0.5. Dismantling records hypothetically reconcile6=metal4+circuit boards1+residual1 kg; refining and residual disposal remain explicitly UNRESOLVED downstream gaps, so this is arithmetic closure of the disclosed pretreatment only, not a complete end-of-life result. No recycling credit. A stored current spent battery or contaminated refrigerant cannot inherit H's Q or a durable lifetime fraction.

Synthetic balance challenge only, not a formulation/default: a closed interval has no opening/closing inventory or drift; a measured makeup lot has M_P=10 kg and w_P=1. A separately assayed dosed lot has M_D=1 kg, NaOCl=0.125 kg, H2O=0.85 kg and separately identified dissolved NaCl=0.025 kg; no reaction or other transfer occurs in this invented test. Independently evidenced E=8 kg and wet blowdown M_B=3 kg with measured H2O=2.85 kg (w_B=0.95) with unchanged NaOCl=0.125 kg and NaCl=0.025 kg (total solutes0.15 kg) close whole mass 10+1=8+3, H2O 10+0.85=8+2.85, and solutes 0.125+0.025=0.15. Treatment quantity is 3 kg whole wastewater, not 2.85 kg H2O. Missing w_D/w_B or any solute/reaction/fate record would remain an unresolved gap rather than establish this case.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `functional_check` | reference | Require the full function/resource/responsibility matrix, explicit episode duration and qualified Q, quality/SLA evidence, actual algorithms for issuance, and homogeneous scope. A count property UUID confirms counting support only; it never proves service-flow identity. Reject comparability based solely on rack-hours, CPU-hours, bytes, token count, fees or a vendor label. | `un-cpc3-2025`; `itu-l1410-2024` |
| `ledger_check` | all ledgers | Apply capacity_history and capacity_draw to the applicable native or carried-vector ledger before any zero-burden bypass: verify finite nonnegative N0/native posting-draw entries and cumulative H, finite 0<=R<=N0 and H+R=N0; verify finite signed B0/B/prior vector components and componentwise conservation; verify finite C>=0 and 0<=d<=C, requiring C>0 for nonzero-burden draws. Reject invalid/unknown native or vector states and missing/overlapping original-stage history before skipping division. Check finite operand conditions, driver closure, all asset/stock phase histories, original and residual conservation, final cohort responsibility, once-only manufacture and supplier compatibility, native units, Q/S separation, and direct-vector units/signs. Missing assets, internal follow-up resources, emissions, fates or downstream treatment remain explicit completeness gaps rather than zeros. | `un-cpc3-2025`; `itu-l1410-2024` |
| `event_check` | waste/support | Check original generating/served cohorts and Q, unique event/lot IDs, completion proof, actual/scenario reconciliation, deadline and pending scope, treatment technology/entry/exit scope and received/completed reference basis. No receipt-only completion, generic durable obligation, duplicated forecast, assumed emissions or automatic recycling credit is accepted. | `un-cpc3-2025`; `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Declared function/quality/duration-matched LCA; supplier-compatible recursive inventory with explicit unresolved scope |
| excluded_use | Universal cloud/crypto factor; token-price or fee proxy; unqualified comparison; methodology approval; complete end treatment where downstream routes remain unresolved |
| required_metadata | Function strata and responsibility matrix; episode specification and Q; boundary; location/time/technology; native supplier S; allocation; asset/stock history; event IDs/completion/pending; uncertainty |
| required_quality_disclosure | All unverified identities, excluded client resources, infrastructure/software gaps, supplier overlaps, scenario portions, unmeasured fates and unresolved downstream routes; candidate evidence limits |
| update_trigger | Function/SLA/ownership change; algorithm/region/configuration change; meter/supplier update; asset capacity revision/retirement; actual support or waste completion |
## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes (30 June 2025), PDF pp.416–419, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category/neighbor identity only. No environmental factors, technology recipe or allocation intensity. |
| `itu-l1410-2024` | standard | ITU-T L.1410 (11/2024), clauses7.2.2.4,7.2.3.4–7.2.4,7.3.2–7.3.3.9; PDF pp.35,44–47,55–60, https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT service functional scenarios, lifecycle checklist, data-centre/support boundary and allocation hierarchy. Candidate ledgers/protocols implement study-specific collection; no default service factor, chemistry, asset life, recovery yield or route is asserted by this source. |
| `nist-cloud-2011` | official_guidance | NIST SP800-145, The NIST Definition of Cloud Computing (September2011, editorial correction2012), PDF pp.5–7, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf | Cloud physical/abstraction layers and service responsibility distinctions only. PaaS and IaaS configure different customer-controlled layers; record actual contract rather than assuming a technology or intensity. |
