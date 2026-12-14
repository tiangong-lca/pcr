---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.business-process-management-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Business process management services

## 1. Scope and Applicability

This candidate method covers bundled IT-intensive services combined with manual/professional labour, machinery and facilities to support, host and manage a client business process. It spans financial transaction/card/payment/lending processes; benefits/payroll/personnel; inventory/procurement/logistics/production scheduling/orders; help desk/call centre/customer service; electric, chemical, petroleum and other vertical-industry processes; and residual client business processes. Select and declare functional strata; the examples do not limit providers or brands. [unsd-cpc3-2025]

Advice alone is management consulting, not this operational bundle. Standalone specialist processing must be distinguished by delivered function and bundling: the UN payroll subclass 82223 explicitly excludes payroll provided in a management bundle to 83117. This does not reclassify all payroll, banking, transport, warehousing, software development or client production as BPM. A call centre is one stratum, not the category boundary. Actual contracted machinery/facilities, process labour, exception handling, technical/field and industry responsibilities are included; unrelated client output is excluded. [unsd-cpc3-2025]

The contract-period reference, inventory and temporal ledgers below are authored candidate methods requiring independent methodological review. GHG Product Standard supports general function, boundary and allocation principles only; it supplies neither BPM empirical factors nor complete multi-impact LCA compliance. No universal resource intensity, machine mass, default lifespan, current-law claim or avoided-emission credit is prescribed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.business-process-management-services |
| classification_refs | CPC 3.0 83117 |
| covered_products | Bundled operation across financial, HR, supply-chain, customer-relations, vertical-industry and residual client processes |
| excluded_products | Advice alone; standalone specialist processing outside a BPM bundle; unassigned client production |
| representative_product | One accepted homogeneous contract-period BPM package, with explicit completed workload and SLA |
| production_route | Transition and test → operate/host/manage → exception handling and field duties → reconcile and accept → finite close-out |
| market_state | Performed and accepted process responsibility for a defined period |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fulfil a declared client-process responsibility through an IT/labour/machinery/facility bundle |
| How much | 1 Item(s) accepted contract-period package specifying completed operations, population, sites and workload |
| How well | Contracted SLA: accuracy, throughput, availability, response/resolution, controls and acceptance evidence; retain failures and corrective work |
| How long or cycle | Actual stated start/end, coverage hours and operating cycle; separate finite retention/closure duties by event |
| reference_flow_link | `p02_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted business process management contract-period package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Contract/package/cohort ID; actual bundled function and process perimeter; period and coverage hours; completed workload and population/sites; SLA and acceptance/failure evidence; machinery/facility/field/industry responsibilities; supplier scope; homogeneous Q; assets/stock source history; finite future event duties and versions; exclusions |

Declare all qualifiers in dataset metadata/process/reference comments. Q is the count of completed and accepted homogeneous packages in one matched cohort, not consultant hours, transaction money, employee salaries or all client output. Record workload measures alongside package count; unlike packages cannot be pooled merely because Item(s) matches. Count support establishes no service UUID. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `m_reference` | p02_output | Number of items | Item(s) | 1 Item(s) is one qualified accepted package. cp_p02 records Q and c_normalize divides all attributable native quantities by Q exactly once. |
| `m_energy` | p02_electricity | Net calorific value | MJ | cp_p02 retains meter kWh; c_energy gives MJ=3.6*kWh; supplier energy reference R_s must be in the same unit before expansion. |
| `m_stock` | all inventory rows | Native property | Declared row unit | Preserve physical inventory, supplier R_s and expanded vector separately. Count-to-mass uses measured item mass; vCPU-hour, GB and passenger-km require actual definitions and compatible suppliers. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Client process handover and actual existing assets/data/stocks with original source history |
| starting_condition_role | Foreground starting state, not an automatic zero burden for pre-existing resources |
| product_classification_scope | CPC 3.0 83117 |
| recursive_input_rule | Purchased compatible BPM inputs enter p02_sub_bpm at their own supplier reference; preserve supplied coverage and stop foreground recursion without omitting upstream |
| upstream_dataset_requirement | Match actual function, property/unit, technology, location/time and covered processes; incompatible inputs remain unresolved |
| disclosure | Client/provider/host responsibility, transition, actual operations, reserved/failed capacity, capital/overhead, field/industry duties, stocks and finite later duties |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `b_scope` | all inventory rows | Include attributable transition, production operation, facilities and machinery, network, support, staff activity resources, failed/reworked operations and evidenced contracted vertical-industry duties. Labour hours are drivers, not elementary flows or salaries converted to mass. | unsd-cpc3-2025; ghg-product-2011 |
| `b_client` | all inventory rows | Assign operational control/responsibility at event level; include actual managed physical duties where assigned, not all client electricity, chemical product, transported goods, financial assets or production merely because the process is managed. No forecast client savings credit. | unsd-cpc3-2025; ghg-product-2011 |
| `b_coverage` | all inventory rows | Inventory cards are conditional atomic exemplars, not a cut-off list. Screen each functional stratum: payroll/card processing and controls; warehouse/logistics execution; customer contact/media; electric/chemical/petroleum control/support; residual duties. Add every actual material, fuel, chemical species, waste, emission and specific treatment route as separate owned rows before completeness is claimed. | unsd-cpc3-2025; ghg-product-2011 |
| `b_temporal` | all inventory rows | Separate current operating resources from historical asset burden, physical stocks and original-cohort finite later duties. Current treatment cannot acquire lifetime asset fractions. Dispatch/receipt is not completion; pending and scenario remain explicit. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p01 | Transition, induction and operating control design | required | Contract-defined transition; actual training, records, testing and failure correction included | Foreground process | Same qualified package cohort Q |
| p02 | Managed process operation and acceptance | required | IT-intensive plus labour and facilities across selected functional strata | Foreground process | Same qualified package cohort Q |
| p03 | Infrastructure, machinery and facilities support | conditional | Owned or dedicated infrastructure/facility responsibility; supplier-covered items excluded from duplicate collection | Foreground process | Same qualified package cohort Q |
| p04 | Field and vertical-industry operating support | conditional | Actual contracted site operation, logistics handling, technical support or control duties | Foreground process | Same qualified package cohort Q |
| p05 | Waste custody, actual treatment and finite close-out duties | conditional | Generated material or event-specific after-period duties; actual custody and completion distinguished | Foreground process | Same qualified package cohort Q |

### Process: Transition, induction and operating control design (`p01`)

#### Inputs

##### Product flows

###### Data migration service (`p01_migration`)

Migration actually commissioned for the contracted process; reconcile accepted migration scope and supplier reference; no double count with cloud/setup bundle.

Mandatory quantity derivation and state restrictions: Collect attributable native Item(s) using cp_p01; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Data migration service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p01`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p01_migration)
  - Upper: max(H_p01_migration)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for p01_migration
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated office paper (`p01_paper`)

Induction, process manuals and compliance copies: total actual physical withdrawal n_i includes consumed and irreversibly lost unused paper, with both subquantities separately retained. Track lots, previously posted manufacture, unposted manufacture-equivalent u_i and carried vectors. Expand only the unposted attributable portion, not all physical withdrawals.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p01; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p01`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`

#### Outputs

##### Waste flows

###### Waste uncoated office paper (`p01_paper_waste`)

Actual generated paper waste by lot and generating service cohort, including confidential destruction; generation recorded once.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p01; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Waste uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p01`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p01_paper_waste)
  - Upper: max(H_p01_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p01_paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Managed process operation and acceptance (`p02`)

#### Inputs

##### Product flows

###### Alternating current (`p02_electricity`)

Meter attributable IT, workstations and premises electricity; convert kWh to MJ once; exclude electricity already included in cloud/managed-hosting suppliers.

Mandatory quantity derivation and state restrictions: Collect attributable native MJ using cp_p02; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p02`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p02_electricity)
  - Upper: max(H_p02_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for p02_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Virtual machine hosting service (`p02_cloud`)

Record actually provisioned instance configuration, reserved/idle capacity, memory/storage/network coverage and supplier dataset reference. Unused reserved capacity retains its responsible beneficiary.

Mandatory quantity derivation and state restrictions: Collect attributable native vCPU-hour using cp_p02; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Virtual machine hosting service
- Flow property / unit: Declared service quantity / vCPU-hour
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p02`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`

###### Managed data transmission service (`p02_network`)

Actual client process network transfer including retries, backups and monitoring; record direction and GB definition; no assumed universal energy per GB.

Mandatory quantity derivation and state restrictions: Collect attributable native GB using cp_p02; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Managed data transmission service
- Flow property / unit: Declared service quantity / GB
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p02`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p02_network)
  - Upper: max(H_p02_network)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for p02_network
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Subcontracted business process management service (`p02_sub_bpm`)

Record compatible accepted subcontract packages and covered duties; supplier R_s is not the final package Q; retain supplier reference and avoid adding its covered infrastructure again.

Mandatory quantity derivation and state restrictions: Collect attributable native Item(s) using cp_p02; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Subcontracted business process management service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p02`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p02_sub_bpm)
  - Upper: max(H_p02_sub_bpm)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for p02_sub_bpm
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable tap water (`p02_water`)

Actual attributable worker/facility tap-water supply, using measured volume and recorded density if conversion is needed; cooling water is separately scoped.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p02; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Potable tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p02`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p02_water)
  - Upper: max(H_p02_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p02_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Accepted business process management contract-period package (`p02_output`)

1 Item(s) per reference flow; Q accepted homogeneous contract-period packages are collected by cp_p02.

Reference-output qualifications: 1 Item(s) per reference flow; Q accepted homogeneous contract-period packages are collected by cp_p02.

- Selected flow: Accepted business process management contract-period package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p02`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Infrastructure, machinery and facilities support (`p03`)

#### Inputs

##### Product flows

###### Rack server (`p03_server`)

Physical server deployment and attributed original manufacturing inventory are separate fields, bound to actual source event N0, supplier R_s, B0 and capacity history; only assigned unposted equivalents u_i or carried vector expand. No arbitrary server mass or lifespan.

- Selected flow: Rack server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: This product input card carries only u_i/Q Item(s) of newly attributable original manufacture-equivalent from this exact server or battery source event, where u_i=N0*f_i under a_asset and cp_p03. Expand u_i/R_s once, OR allocate the matching carried vector f_i*B0; never both. Physical installed, deployed, replaced and retired counts are separate cp_p03 memo quantities, not another expandable product input. Already-final-posted source shares create no new manufacture-equivalent.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`

###### Lead-acid UPS battery (`p03_ups`)

Actual lead-acid chemistry only; source event/component replacement ledger and remaining capacity required. Other battery chemistries need separate cards. cp_p03 retains physical deployed quantities and separate attributed unposted manufacture-equivalents u_i; only those equivalents or their carried vector expand.

- Selected flow: Lead-acid UPS battery
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: This product input card carries only u_i/Q Item(s) of newly attributable original manufacture-equivalent from this exact server or battery source event, where u_i=N0*f_i under a_asset and cp_p03. Expand u_i/R_s once, OR allocate the matching carried vector f_i*B0; never both. Physical installed, deployed, replaced and retired counts are separate cp_p03 memo quantities, not another expandable product input. Already-final-posted source shares create no new manufacture-equivalent.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`

###### R134a refrigerant (`p03_r134a`)

Actual R134a purchases/charge transfer for cooling equipment within responsibility; distinguish opening charge, added/recovered/transferred amounts and ending charge.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p03; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: R134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`

###### Diesel fuel (`p03_diesel`)

Backup generator fuel actually withdrawn, including tests and failed starts; reconcile tank stocks and deliveries, use measured conversion.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p03; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p03_diesel)
  - Upper: max(H_p03_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p03_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Demineralized cooling makeup water (`p03_cooling_water`)

Only actual demineralized-water cooling route; collect feed/blowdown/evaporation and stock change; no default cooling route.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p03; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Demineralized cooling makeup water
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p03_cooling_water)
  - Upper: max(H_p03_cooling_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p03_cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded rack server (`p03_e_waste`)

Measured discarded server mass and original event/cohort; retired source burden is settled separately from current physical waste treatment.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p03; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Discarded rack server
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p03_e_waste)
  - Upper: max(H_p03_e_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p03_e_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent lead-acid UPS battery (`p03_battery_waste`)

Actual spent lead-acid battery mass and custody; identify electrolyte status and authorized operator route before modelling treatment.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p03; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Spent lead-acid UPS battery
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p03_battery_waste)
  - Upper: max(H_p03_battery_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p03_battery_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a refrigerant waste (`p03_recovered_r134a`)

Actual recovered R134a transferred to treatment/reclamation, weighed and tied to charge balance and custody.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p03; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Recovered R134a refrigerant waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p03_recovered_r134a)
  - Upper: max(H_p03_recovered_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p03_recovered_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling tower blowdown wastewater (`p03_cooling_effluent`)

Conditional measured tower blowdown; chemical composition and operator technology required; no default generic disposal.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p03; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Cooling tower blowdown wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p03_cooling_effluent)
  - Upper: max(H_p03_cooling_effluent)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p03_cooling_effluent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### R134a to air (`p03_r134a_air`)

Species-specific net charge balance, reconciled service losses and measured recovery; do not apply CO2 combustion factors.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p03; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: R134a to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p03_r134a_air)
  - Upper: max(H_p03_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p03_r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon dioxide, fossil, to air (`p03_co2_air`)

Actual generator fuel carbon, oxidation and exhaust basis with retained source; report fuel-derived CO2 only; CH4/NOx/particles need independent species-specific evidence and cards.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p03; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p03`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p03_co2_air)
  - Upper: max(H_p03_co2_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p03_co2_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Field and vertical-industry operating support (`p04`)

#### Inputs

##### Product flows

###### Passenger rail transport service (`p04_rail`)

Actual operations/support site visits with passenger journeys and distance; remote operation does not justify assumed travel.

Mandatory quantity derivation and state restrictions: Collect attributable native passenger-km using cp_p04; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Passenger rail transport service
- Flow property / unit: Declared service quantity / passenger-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p04`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`

###### Compressed nitrogen gas (`p04_nitrogen`)

Conditional actual instrument purge/calibration within a vertical-industry management support duty; record cylinder composition, mass and responsibility; no blanket charge of client chemical production.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p04; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Compressed nitrogen gas
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p04`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`

### Process: Waste custody, actual treatment and finite close-out duties (`p05`)

#### Inputs

##### Product flows

###### Waste office paper recycling service (`p05_paper_treatment`)

Only operator-confirmed completed treatment mass with matching route and supplier reference; dispatch or receipt alone is not treatment.

Mandatory quantity derivation and state restrictions: Collect attributable native kg using cp_p05; c_normalize gives native quantity/Q; preserve original source-event ledgers where relevant.

- Selected flow: Waste office paper recycling service
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p05`
- Sources: `unsd-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p05_paper_treatment)
  - Upper: max(H_p05_paper_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p05_paper_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Finite archive export service (`p05_closure_service`)

Only actual purchased and accepted archive-export tasks within an identified finite contractual event are collected here. Internal execution records task acceptance in the event register but collects resources in performing p01–p04 rows, for example p02_electricity, p02_cloud, p02_network, p03_server and actual p04 support; these are not also expanded as purchased archive service. Supplier resources used to build a purchased-service dataset are supplier scope and are not duplicated as own foreground resources. cp_p05 retains original owner/cohort/Q, interval, task acceptance, status, prior scenario version/posting, unique actual replacement or delta and remaining task count. Pending scenarios remain explicitly separate from actual completion; no annual or lifetime duty is invented.

Mandatory quantity derivation and state restrictions: Purchased archive-export service only: actual accepted export tasks n_E/original Q, using cp_p05 and the separately verified actual supplier reference R_A/V_A under c_supplier. Internally performed tasks have no purchased-service amount or supplier expansion here; link their actual native resources to performing p01–p04 rows under event E and normalize only by original Q. Pending scenarios remain separate. Resource/source-event membership and current-cohort exclusion/attribution transfer prevent adding the same resource through current operations and the historical actual/delta.

- Selected flow: Archive export service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_p05`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p05_closure_service)
  - Upper: max(H_p05_closure_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for p05_closure_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `a_driver` | all inventory rows | Subdivide metered and contracted duties first. Allocate remaining shared resources with measured causal service drivers (IT resource-time, staff task-time, site area-time, actual equipment duty); cover all served clients, failed/idle reservations and nonselected services. Shares sum to one for each source/interval; do not silently discard failed work or allocate by money without justified sensitivity. | ghg-product-2011 |
| `a_supplier` | all inventory rows | For ordinary compatible purchased input i, after attribution n_i, supplier vector V_s is per R_s native units: burden=(n_i/R_s)*V_s; final result is burden/Q. For historical stocks/assets, retain physical n_i separately and expand only unposted manufacture-equivalent u_i or an already carried vector under a_asset/a_stock. Native card n_i/Q is not an environmental vector or multiplier. Direct emissions, waste custody and accepted output have no supplier expansion. Use supplier-covered boundaries once. | ghg-product-2011 |
| `a_asset` | all inventory rows | For each actual reusable source/component retain N0, R_s, V_s and B0=(N0/R_s)*V_s. Scalar source share starts F0=1, independent of vector components, including zeros. Final prior assignments total F_post; carried-but-unassigned remainder F_rem=1-F_post, native equivalent U_rem=N0*F_rem and vector B_rem=F_rem*B0. In a phase with positive evidenced remaining capacity C_rem, beneficiary b uses x_b capacity units and receives f_b=F_rem*x_b/C_rem, u_b=N0*f_b and B_b=f_b*B0. Include all served, failed and idle-reservation beneficiaries. Closing F_rem_new=F_rem-sum(f_b), U_rem_new=N0*F_rem_new, B_rem_new=F_rem_new*B0 and C_rem_new=C_rem-sum(x_b). Prospective capacity revision changes only future C_rem, preserving scalar/native/vector remainder and all final postings. At retirement assign remaining source share once using evidenced original-beneficiary weights g_b summing to one: f_ret_b=F_rem*g_b, u_ret_b=N0*f_ret_b and B_ret_b=f_ret_b*B0, then close all remainders to zero. Original receipt/recipient and original accepted Q accompany every final assignment/correction; missing or zero recipient Q leaves an explicit unnormalized review ledger, never division by zero or transfer to present customers. Already-final-posted means assigned to a named original recipient with posting ID and no remaining manufacture burden; carried-but-unassigned means still held by the identified source ledger, not a new receipt. Product cards p03_server/p03_ups carry only new attributable manufacture-equivalents u_i/Q; physical equipment counts remain nonexpandable memo fields. Either expand u_i using the original R_s/V_s OR allocate B_b from carried vector; do not expand both. A new battery/replacement/maintenance source has its own N0, F/C history and posting recipients; never inherit server history. No invented asset or lifetime. | ghg-product-2011 |
| `a_stock` | all inventory rows | Keep physical withdrawals/losses visible even if their manufacture was previously posted. Use the complete lot-level transfer balance in c_conservation. Separate previously posted manufacture from unposted manufacture equivalents and carried vectors; attribute unposted consumed and irreversibly lost stock once. Do not repeatedly manufacture carried stock or erase unused loss. | ghg-product-2011 |
| `a_event` | all inventory rows | Only actual finite contractual event duties may carry later support/retention/closure scenarios. Bind event, responsible owner, original cohort/Q, interval, quantity/route, status, scenario version, prior posting and remaining duty. On actual completion replace the matched scenario or post its versioned delta once; no lifetime fractions or invented general durable waste exception. | ghg-product-2011 |

These detailed conservation/stock/event protocols are candidate author designs informed by general completeness/allocation principles, not claimed quotations or specific prescriptions of the GHG source. No financial flows, client productivity gains or recyclate substitution credits are environmental exchanges.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_p01` | `p01` | All listed p01 rows; source/event membership retained | Primary operational and source-event ledger | source/event/lot ID; row_id; owner; contract/cohort and original Q; original/prior/opening/current/closing quantities; native unit/conversion; supplier R_s/V_s/coverage; interval/site; allocation driver/share; previous posting and evidence; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Migration acceptance and paper stock/induction records; materials lots separate posted and unposted manufacture; retain transition failures Mandatory aggregation derivation: Attribute native quantity by source/interval first; preserve all other beneficiaries; divide by matched accepted Q once using c_normalize; historical/event corrections use original Q For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | Item(s); kg | Per event and matched period close | Contract period plus relevant prior source and finite later event intervals | All responsible sites, hosts, tenants and suppliers | per reference flow | Meter calibration; invoices/logs and operator completion; contracts and signed acceptance; balanced opening/closing/source ledgers; independent reconciliation |
| `cp_p02` | `p02` | All listed p02 rows; source/event membership retained | Primary operational and source-event ledger | source/event/lot ID; row_id; owner; contract/cohort and original Q; original/prior/opening/current/closing quantities; native unit/conversion; supplier R_s/V_s/coverage; interval/site; allocation driver/share; previous posting and evidence | Package acceptance/Q; completed workload/SLA/coverage by function; payroll/card transaction IDs or order/contact logs, exceptions and operator task time; meter opening/end kWh, cloud resource-time/GB invoices and subcontract references; reconcile all tenants/reservations Mandatory aggregation derivation: Attribute native quantity by source/interval first; preserve all other beneficiaries; divide by matched accepted Q once using c_normalize; historical/event corrections use original Q | GB; Item(s); MJ; kg; vCPU-hour | Per event and matched period close | Contract period plus relevant prior source and finite later event intervals | All responsible sites, hosts, tenants and suppliers | per reference flow | Meter calibration; invoices/logs and operator completion; contracts and signed acceptance; balanced opening/closing/source ledgers; independent reconciliation |
| `cp_p03` | `p03` | All listed p03 rows; source/event membership retained | Primary operational and source-event ledger | source/event/lot ID; row_id; owner; contract/cohort and original Q; original/prior/opening/current/closing quantities; native unit/conversion; supplier R_s/V_s/coverage; interval/site; allocation driver/share; previous posting and evidence; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Original N0/R_s/V_s/B0/C0; source F0/F_post/F_rem and U_rem/B_rem; phase C_rem/x_b/f_b/u_b; exact final posting ID/original recipient/original Q versus unassigned carry; physical installed/deployed/replaced/retired counts separate from expandable equivalents; independent component source and all beneficiary histories; prior use/postings and remaining capacity/burden at phase start/end; prospective revision and retirement owner/original Q; charge/fuel/water tanks, additions, recoveries, losses, exports and closing stock; species-specific exhaust evidence Mandatory aggregation derivation: Attribute native quantity by source/interval first; preserve all other beneficiaries; divide by matched accepted Q once using c_normalize; historical/event corrections use original Q For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Reconcile source-specific releases with the net total on the same boundary. | Item(s); kg | Per event and matched period close | Contract period plus relevant prior source and finite later event intervals | All responsible sites, hosts, tenants and suppliers | per reference flow | Meter calibration; invoices/logs and operator completion; contracts and signed acceptance; balanced opening/closing/source ledgers; independent reconciliation |
| `cp_p04` | `p04` | All listed p04 rows; source/event membership retained | Primary operational and source-event ledger | source/event/lot ID; row_id; owner; contract/cohort and original Q; original/prior/opening/current/closing quantities; native unit/conversion; supplier R_s/V_s/coverage; interval/site; allocation driver/share; previous posting and evidence | Actual site duties, client/provider causal boundary, operation/maintenance/control event logs; passenger itinerary/distance and supplier references; nitrogen cylinder composition and measured opening/closing mass; residual/vent route and extra actual industrial atomic rows Mandatory aggregation derivation: Attribute native quantity by source/interval first; preserve all other beneficiaries; divide by matched accepted Q once using c_normalize; historical/event corrections use original Q | kg; passenger-km | Per event and matched period close | Contract period plus relevant prior source and finite later event intervals | All responsible sites, hosts, tenants and suppliers | per reference flow | Meter calibration; invoices/logs and operator completion; contracts and signed acceptance; balanced opening/closing/source ledgers; independent reconciliation |
| `cp_p05` | `p05` | All listed p05 rows; source/event membership retained | Primary operational and source-event ledger | source/event/lot ID; row_id; owner; contract/cohort and original Q; original/prior/opening/current/closing quantities; native unit/conversion; supplier R_s/V_s/coverage; interval/site; allocation driver/share; previous posting and evidence; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Matched interval/cohort producer opening/generation/dispatch/closing; transit opening/dispatch/receipt/closing; operator untreated opening/receipt/completed/closing; route/composition, actual auxiliaries and transformation outputs/losses/internal inventory; original generator Q; finite duty ID/owner/original Q/interval/status; purchased-versus-internal flag; scenario and actual source/dataset version, R_s/V_s and nonoverlapping resource boundary/derivation; performing row IDs/source event IDs; current-cohort exclusion or attribution-transfer record; prior posting/unique actual replacement-or-delta/remaining duty Mandatory aggregation derivation: Attribute native quantity by source/interval first; preserve all other beneficiaries; divide by matched accepted Q once using c_normalize; historical/event corrections use original Q For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | Item(s); kg | Per event and matched period close | Contract period plus relevant prior source and finite later event intervals | All responsible sites, hosts, tenants and suppliers | per reference flow | Meter calibration; invoices/logs and operator completion; contracts and signed acceptance; balanced opening/closing/source ledgers; independent reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `c_normalize` | all inventory rows | Attributable native exchange per reference flow = n_i/Q; Q>0 homogeneous accepted packages. Historical corrections bind original Q. Keep this native amount separate from supplier expansion. | n_i; Q; cp_p01; cp_p02; cp_p03; cp_p04; cp_p05 | Native quantity per reference flow | ghg-product-2011 |
| `c_energy` | p02_electricity | MJ = 3.6 * kWh | kWh; cp_p02 | MJ | ghg-product-2011 |
| `c_supplier` | product inputs | Ordinary expanded burden per package=(n_i/R_s)*V_s/Q after causal allocation; for asset/stock source events use unposted manufacture-equivalent u_i instead of physical n_i, or allocate the carried source vector without re-expansion. R_s positive and compatible. Do not apply to elementary flows, waste custody or output. | n_i; u_i; R_s; V_s; Q | Separate environmental vector | ghg-product-2011 |
| `c_conservation` | p01; p03; p05 |  Asset: B0=prior postings+current postings+remaining; use revised remaining capacity prospectively.  For each original waste lot keep its generating cohort and original finite positive Q, one common interval [t0,t1) and a declared compatible material/moisture/input basis. G_store, T_transit and O_pending are mutually exclusive generator, transit and operator-pending states. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Every direct transfer, rejection, return and pre-completion loss has dated event IDs and an explicit direction: an operator return via transit is O other_out/T other_in, then T return_received_G/G return_received_G. A direct operator-to-generator return uses O other_out/G other_in instead; direct generator-to-operator delivery uses G other_out/O other_in. A dedicated dispatch, receipt or return_received_G event is never repeated in other_in/other_out. Split other_out into paired internal transfers, actual boundary exits and independently evidenced pre-completion losses with specific fate and continuing responsibility. Cancel paired internal legs only once before summing: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Gross repeated dispatch/receipt is not new generation or completion. Stocks and actual flows are finite nonnegative; retain signed unexplained residuals as blocking gaps, not inferred air, completed input or balancing quantities. completed_input is actual original input whose specifically named operation completed, not receipt, pretreatment loss or recovered-product yield. If partial processing changes physical composition, keep O_pending in evidenced original-input status equivalents including unfinished process portions, separately from measured physical stocks; an unresolved conversion blocks reconciliation. Separately reconcile the actual treatment process: physical opening stock+actual feed+auxiliary water+each other material input=physical closing stock+products+residues+species-specific releases/losses, on matched mass/constituent/moisture bases; energy retains its own units. Process feed can differ from completed input during the interval. Treatment products, residues and releases are not additional pre-completion losses or second deductions from pending status, and supplier-covered releases are not posted twice. Omitting openings requires an evidenced zero-opening lot origin over the whole cumulative interval; simple forward-only equations additionally require no reverse/other flows. Retain original Q through custody, scenario replacement and any transferred follow-on duties; successive downstream stages cannot multiply completion of the same named operation. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | source events; opening/closing; cp_p01; cp_p03; cp_p05; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Closed source, stock and custody ledgers | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_identity` | all inventory rows | Unconfirmed UUID/support fields stay blank; verify actual full official object and receipt before selection; no identity from unit alone | Direct response and source chain |
| `dq_scope` | p01; p02; p03; p04; p05 | No completeness claim before actual non-office, residual and industry responsibilities, emissions, stock and later duties are screened; no default zero for missing data | Contract duty register; meter, event and supplier reconciliation |

### Synthetic conservation examples — not defaults

All values are synthetic teaching values, not observations or recommended service intensities. Each numbered example is an independent restricted ledger case using a qualified homogeneous package cohort A, Q_A=4; examples 3 and 4 are not a single jointly collected paper ledger. Other beneficiaries remain explicit.

1. Current supply: attributable electricity n=36 MJ, supplier R_s=12 MJ and V_s=6 vector-units per R_s. Native electricity=9 MJ/package; supplier multiplier=3; total expanded vector=18, final=4.5/package. Neither 3 nor 4.5 is the native electricity card. Direct measured emission 0.8 kg remains 0.2 kg/package with no R_s.
2. Actual reusable server source: N0=6 servers, R_s=2 servers, V_s=100 vector-units, B0=300; F0=1 and U0=6. Original capacity C0=1200 server-duty-hours; prior use400 finalized F_post=1/3, U_post=2, B_post=100 to explicitly identified historical recipients. Opening remainder F_rem=2/3,U_rem=4,B_rem=200,C_rem=800. Current phase use200 gives total f=(2/3)*(200/800)=1/6,u=1,B=50: A uses120, f_A=0.10,u_A=0.60,B_A=30; other/failed reservations use80,f_other=1/15,u_other=0.40,B_other=20. Closing F=0.5,U=3,B=150,C=600. Prospective condition review changes remaining capacity600 to500 without changing F=0.5,U=3,B=150 or prior postings. Next use100 gives f=0.10,u=0.60,B=30: A40 hours receives f=0.04,u=0.24,B=12; other/failed60 receives f=0.06,u=0.36,B=18. Remainder F=0.4,U=2.4,B=120,C=400. Retirement uses original-beneficiary weights g_A=0.4,g_other=0.6: f_ret_A=0.16,u_ret_A=0.96,B_ret_A=48; f_ret_other=0.24,u_ret_other=1.44,B_ret_other=72; all remainders close to zero. A totals f=0.30,u=1.80,B=90; original Q_A=4 gives0.45 server-equivalents and22.5 vector-units/package. Other recipients including failed/idle reservations retain f=0.70,u=4.20,B=210 in an explicit unnormalized original-recipient ledger until their own valid Q is available, with no Q=0 division. Totals F=1,U=6,B=300. Physical installation/deployment/retirement counts are independently recorded and never expanded a second time. Every scalar formula remains valid if a vector component is zero. Separate actual battery source event B1: N0=2 lead-acid batteries,R_s=1 battery,V_s=20,B0=40,C0=400 battery-duty-hours,F0=1,U0=2,prior0. First100 duty-hours (A60,other/failed40) assigns f=0.25,u=0.5,B=10, split A f0.15/u0.3/B6 and other f0.10/u0.2/B4. Closing F0.75/U1.5/B30/C300. If that component is then retired, evidenced weights A0.6/other0.4 assign residual A f0.45/u0.9/B18 and other f0.30/u0.6/B12. Battery totals A f0.6/u1.2/B24 (original Q_A4:0.3 battery-equivalents and6 vector-units/package), other f0.4/u0.8/B16, sum F1/U2/B40; remainder0. B1 never inherits server history. No default lifespan or mass is prescribed; physical retirement treatment is a separate event.
3. Paper opening stock 10 kg comprises 4 kg previously manufacture-posted lot P and 6 kg unposted lot U; current receipts=0. Consumption P=3,U=4; irreversible unused loss P=0,U=1; closing P=1,U=1. Physical balance 10=7+1+2. The paper card retains total physical withdrawal n_i=8 kg (2 kg/package), with consumed paper=7/4=1.75 kg/package and unused loss=1/4=0.25 kg/package separately visible; the loss also enters the appropriate physical waste-generation ledger, not a second paper input. Only U consumed+lost=5 kg creates new manufacture equivalents. With R_s=2 kg,V_s=8 vector-units, new vector=20 (5/package), unposted closing U carries 4 vector-units; P manufacture is not reposted. U original vector=24=20 posted+4 carried; P original vector=16 was finally posted under source posting P0 to named original recipient cohort P-original, original Q_P=2 (original posting16/2=8 per package; no new division/posting here); it is not an unassigned carried burden. The remaining physical P stock has manufacture already settled, so no P manufacture is reposted. No physical stock disappears.
4. Same-interval paper custody for original cohort A: producer opening=2 kg, generated=6, dispatched=7, closing=1 (2+6=7+1); transit opening=1, dispatched=7, operator receipts=6, transit closing=2 (1+7=6+2); operator untreated opening=3, receipts=6, actually completed=4, untreated closing=5 (3+6=4+5). Thus total opening=6 plus generation=6 equals completed=4 plus all closing stocks=8. The treatment route is a restricted synthetic dry mechanical paper separation with zero auxiliary mass, zero gaseous loss, zero internal opening/closing change: 4 kg completed=3 recovered paper+1 residual. Actual wet/chemical routes require auxiliaries/emissions/internal stock separately. The 4 kg completed treatment input and its 3+1 transformation outputs are separate ledgers; do not subtract 3+1 again from untreated stock. For R_s=2 kg completed treatment,V_s=10 vector-units, completed treatment vector=20 and original-Q_A result=5/package. Supplier-covered outputs/emissions are disclosed, not duplicated as foreground treatment releases. Receipts of 6 kg never become 6 kg completed treatment.
5. Actual finite archive event E (all quantities and source versions in this example are synthetic, not acquired empirical evidence) owes two specified export tasks in later interval T2 for original cohort A,Q_A=4. Record owner, task acceptance and purchased/internal flag. Scenario source S-export-v1 has reference R_S=2 exports,V_S=12 vector-units and declared provider export-operation boundary; prior scenario posting=12 (3/package). Actual purchased source S-export-actual-v2 is independently reconciled for the same function/boundary and R_A=2 completed exports. Its native provider ledger contains local workstation electricity24 MJ with electricity reference12 MJ/vector3, giving6, plus nonoverlapping remote hosting2 vCPU-hours with reference1 vCPU-hour/vector2, giving4. Thus V_A=6+4=10 per two exports, and (n_E=2/R_A=2)*V_A=10, rather than reusing V_S=12. This restricted synthetic boundary contains only those two resources; a real supplier study must evidence every actual resource or disclose unresolved omissions. Hosting excludes the local workstation meter, and underlying supplier resources are not duplicated in own foreground rows. Replace scenario12 with actual10 or post unique versioned delta-2 once; final E=10,2.5/original package, completed2,remaining0. If E is internally performed instead, no p05_closure_service purchase is recorded: event-tagged p02_electricity, p02_cloud and p02_network, applicable p03 asset equivalents and p01/p04 support resources produce the actual vector once; the event attribution transfer removes those same amounts from current-cohort allocation before original-Q settlement, and the task count itself is nonexpandable. Separate pending finite event E2 owes retention during fixed T2–T3 and one verified deletion task at T3, to the same original cohort/Q and named owner; it is not completed by E. E2-scenario-v1 has anticipated p02_cloud resource2 vCPU-hours at reference1/vector2, so pending scenario4 (1/original package), prior posting4, completed0,remaining1 duty. There is no actual E2 resource posting yet. Keep actual E10 and pending E2 scenario4 in separate status ledgers (combined disclosed commitment view14, not actual14); later E2 completion replaces its own scenario or posts its own unique delta using original Q, never E or the current cohort. Retain fixed interval, owner, performing rows, resource/source IDs, old/new versions, original recipients and settlement IDs. No recurring annual or lifetime obligation follows.

### Transfer and return arithmetic illustrations

These are synthetic bookkeeping cases, not measured defaults. For a waste period with operator opening2 kg, no generation/receipt/completion, and an operator return2 kg still in transit: O 2=0+other_out2; T other_in2=closing2. If received back by the generator, T other_in2=return_received_G2 and G return_received_G2=closing2. A direct return instead pairs O other_out2 with G other_in2 and leaves transit zero.

A separate zero-opening waste lot generates10 kg, is dispatched/received10, returns2 through transit to its generator, and is dispatched/received2 again before the same operation completes10. Gross dispatch and receipt are12, but G: 10+return2=dispatch12; T: dispatch12+return-leg-in2=receipt12+return-leg-out2; O: receipt12=completed10+return-leg-out2. Overall10=completed10, not12. An independent lot with generation10, evidenced pre-completion loss1 and completion9, all closing stocks0, closes10=9+1. A historical opening2 completed this period closes2=2 with its original Q and no new generation.

### Unused stock transfer arithmetic illustration

This is a synthetic case, not an empirical default. A paper lot with already-finalized manufacture opens10 kg, has no receipts, consumption or irreversible loss, returns2 kg unused to its supplier and closes8 kg. The physical equation is10=transfer_out2+closing8, not consumption2. Its finalized manufacture stays historical with no new manufacture or automatic credit. In a separate lot the same transfer could carry native-equivalent2 kg or an already-expanded vector (4,-0.4) in its own coordinate units: transfer that representation once with the portion and record receiving evidence; current consumption/loss postings remain0. The original remainder is the traced transferred portion plus local closing, not local closing alone.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `v_function` | all inventory rows | Reject missing bundled operational responsibility, workload/SLA/period/acceptance or unmatched Q. Advice-only and standalone specialist service cannot silently enter this reference. | unsd-cpc3-2025; ghg-product-2011 |
| `v_inventory` | all inventory rows | Reject mixed exchange labels, unsupported UUIDs, unowned rows, incompatible R_s units or duplicated supplier coverage. Missing species/field duties are unresolved, not zero. | unsd-cpc3-2025; ghg-product-2011 |
| `v_ledger` | all inventory rows | Require all source/stock/custody/transformation balances, all beneficiaries and prior postings. Keep original Q, event version and unique settlement for historical corrections, finite duties and retirement; dispatch/receipt cannot close treatment. | unsd-cpc3-2025; ghg-product-2011 |
| `v_review` | all inventory rows | Disclose unavailable identity/supplier/foreground evidence and methodological uncertainty; unsupported selected-check relationships remain manual_review. Authored candidate and aligned translation imply no scientific approval or publication. | unsd-cpc3-2025; ghg-product-2011 |
| verify_fossil_origin | p03_co2_air | PCR-defined check. Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Qualified BPM input with actual functional compatibility and supplier reference |
| allowed_use | Original scope/cohort/period/SLA comparison with full stated limits |
| excluded_use | Universal per-call/per-transaction factor; monetary financed emissions; all-client production; automatic savings; unresolved candidate as approved methodology |
| required_metadata | All reference qualifiers, native inventory, compatible supplier R_s/V_s, source/asset/stock/event histories and original Q |
| required_quality_disclosure | Actual coverage and gaps, uncertainty, boundaries, allocation, unavailable identities and scenario versions |
| update_trigger | Changed duties/SLA/technology/provider/region/period, capacity revision/retirement, stock correction, actual finite-event settlement |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `unsd-cpc3-2025` | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes (30 June 2025), PDF pp. 412–416. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete 83117 functions and parent/neighbour notes; 82223 bundled payroll distinction only. Classification source, no LCA factors or legal approval. |
| `ghg-product-2011` | official_guidance | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp. 30,33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service function, boundary/exclusion and allocation hierarchy. Candidate detailed protocols are author designs; no BPM factor, universal cut-off or full LCA certification. |
