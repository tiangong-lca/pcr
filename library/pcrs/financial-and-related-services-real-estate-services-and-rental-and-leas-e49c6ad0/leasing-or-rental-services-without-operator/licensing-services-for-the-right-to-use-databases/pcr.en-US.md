---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-databases
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Licensing services for the right to use database content

## 1. Scope and Applicability

This PCR covers commercial exploitation rights in database CONTENT: reproduce/distribute compiled facts or information and incorporate whole databases or components into other databases/applications, across providers and content domains. The reference is a qualified rights grant with documented obligations, not kilograms of facts, a generic user account, a download or database-engine SaaS. Two strata—reproduction/distribution and component incorporation—must retain their distinct extent and fulfillment. Examples do not restrict category scope. UN parent733 and subclass73312 determine this product boundary. Quantities are foreground requirements; no empirical default recipe, useful life, energy intensity or universal licensing driver is supplied.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-databases |
| classification_refs | CPC3.0:73312; classification context only, not an accepted mapping decision |
| covered_products | Rights to reproduce/distribute database compilations; rights to incorporate database components into other databases/applications |
| excluded_products | Packaged non-customized databases; limited end-user licenses; database software73311; general SaaS/hosting; separately supplied legal and rights management services |
| representative_product | One specified factual database snapshot reproduction/distribution grant with a declared term, territory, extent and delivery obligation |
| production_route | Content acquisition/compilation/curation → rights qualification → authorized export or component fulfillment → declared updates/support → actual waste reconciliation; conditional physical media |
| market_state | Intangible licensed exploitation right accompanied by actual content fulfillment; physical carrier optional |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Database-content reproduction/distribution or incorporation licensing service for one identified snapshot/component and grant scope |
| How much | 1 completed qualified grant, counted as1 Item(s); aggregate only equivalent rights and obligations |
| How well | Authorized scope, integrity checksum, agreed coverage/completeness, format/schema and acceptance criteria met; data accuracy limits disclosed |
| How long or cycle | Declared grant term and actual fulfillment/update/support obligation period; no default year or per-user hour |
| reference_flow_link | license_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Database-content reproduction, distribution or incorporation licensing service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | content_snapshot_checksum/version; grant_stratum; licensed_content/component_extent; reproduction/distribution/incorporation_rights; territory; grant_term; authorized_copy/incorporation_limits; fulfillment_method; accuracy/coverage_acceptance; updates/support/retention_obligations; original_content_provenance; original_and_current_beneficiaries; original_burden_history; Q_and_equivalence; supplier_boundary; infrastructure_scope; treatment_status |

The service flow UUID remains unresolved. The verified item property/unit group supports counting only and does not prove a Tiangong service match. Declare every required qualifier in the foreground dataset metadata or process/reference-flow notes; missing qualifiers make the reference incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_grants | reference output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount is1; inventory is per1 completed qualified grant. Collect cohort totals and Q equivalent accepted grants, divide once by Q>0. Non-equivalent rights stay in separate strata. |
| m_energy | electricity rows | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Energy unitgroup93a60a57-a3c8-11da-a746-0800200c9a66 has1 kWh=3.6 MJ; record supplier boundary before expansion. |
| m_native | all native exchanges | Exchange-specific property | native unit and declared R_s | Retain quantities in native units; x/R_s is dimensionless only for compatible properties and boundaries. GB-day, vehicle-km, kg, server item equivalents and grant counts are not interchangeable. Unknown conversion requires review. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Content provenance and actual original compilation history, purchased components, resource assets and carried inventories at documented opening date |
| starting_condition_role | Collection starting point; never a zero-burden cutoff for pre-existing database content or hardware |
| product_classification_scope | Database-content exploitation licensing defined by UN73312 and parent733 |
| recursive_input_rule | Purchased same-category component rights terminate at a pinned upstream native reference/boundary and carried vector; disclose missing original data; prevent circular expansion and duplicate original compilation |
| upstream_dataset_requirement | Configuration/content-matched native inventories for original component, hardware, cloud, media, transport and actual treatment; missing data blocks complete all-impact claim |
| disclosure | Rights/obligation scope; original/current beneficiaries; site/period; allocation alternatives; supplier overlaps; pending/scenario/actual treatment; unmeasured or excluded exchanges |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `b_scope` | category | Cover cross-provider reproduction/distribution grants and component incorporation grants for compilations of facts/information. Database engine/software rights belong to73311; packaged non-customized databases and limited end-user licenses, general SaaS/hosting, legal preparation/certification82130 and standalone rights management85999/96140/96290 are excluded as product outputs. Separable inputs actually needed for fulfillment remain inventoried with their own scope. | `un-cpc3-2025` |
| `b_original` | content provenance | Include actual original acquisition/compilation, verification, curation and relevant updates, or the evidenced carried original upstream inventory. Original burden is neither zero because facts are intangible nor repeated in full for every grant. Differentiate originally generated facts, acquisition of existing facts, compilation and associated research: unrelated original fact-generating industries do not automatically become database burdens. Trace the actual purchased/in-house content boundary and disclose exclusions. | `un-cpc3-2025` |
| `b_fulfillment` | grant obligations | Include actual grant fulfillment, authorized export, delivered snapshot checks, updates and retention/support obligations with their real period and infrastructure. Downstream independent licensee copying, products, query operations and unrelated user devices are not automatically attributed; include only a declared causally connected obligation/scenario, separately identified. There is no universal per-user-hour multiplier. | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `b_completeness` | route completeness | Cards are concrete common exemplars, never the category limit. Add actual printing ink, other coolant species, fuels, data acquisition survey travel, measuring equipment, media materials, process water/discharge, specific emissions and treatment technology exchanges as separate atomic cards with process-owned protocols. Unsupported routes remain incomplete/manual review; no generic disposal or non-CO2 default is supplied. | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `b_source_limits` | source interpretation | UN establishes classification only. SCI1.1.0 supports the operational software GHG submodel: reserved/provisioned energy, supporting systems, hardware time/resource shares and compatible functional-unit conversion. It does not authorize an all-impact licensing lifecycle, original-content allocation, default lives/quantities or royalty-based allocation. All-impact vectors, allocation choices and authored equations here require study-specific evidence and independent review. | `un-cpc3-2025`; `gsf-sci-1-1-0` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `content` | Original content acquisition, compilation and curation | `required` | Evaluate actual provenance; include own original creation and updates or a verified upstream original inventory, with shared-beneficiary attribution. | content original and update cohorts | Native process totals allocated to Q qualified grants |
| `grant` | Rights definition and grant fulfillment | `required` | Every qualified grant, including failed/reworked fulfillment resources attributable to the grant cohort. | completed qualified grants | Native process totals allocated to Q qualified grants |
| `infrastructure` | Shared compilation and fulfillment infrastructure | `conditional` | Actual owned or purchased computing/storage/network/supporting resources; separate from supplier-inclusive cloud inventory. | resource reservations by interval and beneficiary | Native process totals allocated to Q qualified grants |
| `media` | Conditional physical carrier and delivery | `conditional` | Only actual media, packaging and transport supplied to fulfill the licensed database-content grant. | carrier batches and dispatch records | Native process totals allocated to Q qualified grants |
| `treatment` | Waste fate and actual treatment reconciliation | `conditional` | Waste generated by included activity, plus historical stored waste under its original responsibility; select actual operator routes. | identified waste lots and treatment milestones | Native process totals allocated to Q qualified grants |

### Process: Original content acquisition, compilation and curation (`content`)

#### Inputs

##### Product flows

###### Alternating current (`content_electricity`)

For actual data acquisition, scanning, cleaning, deduplication, verification, schema/metadata preparation and curation. Human hours identify activity; human metabolism is not an exchange.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Record collected kWh and disjoint meter scope; convert E_MJ=3.6×E_kWh once. Use source route_id and native stage1 share before expansion: original_vintage→B_v→actual license beneficiaries; current_duty→specified duty cohort/Q; other→its ledger. Reconcile supplier overlaps. Cooling overhead is added only for verified IT-only scope; include failed/idle reservations and preserve future/unposted history.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content_electricity`
- Sources: `gsf-sci-1-1-0`; `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_content_electricity)
  - Upper: max(H_content_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for content_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Licensed factual database compilation component (`source_content_right`)

A specific externally acquired database-content component is incorporated into the licensed compilation; record scope and upstream inventory. A price alone supplies no environmental quantity.

- Selected flow: Licensed factual database compilation component
- Flow property / unit: Number of items / Item(s)
- Amount rule: Preserve actual native component-grant quantity and compatible supplier R_s; the royalty price is not an environmental quantity. Use the identified source lot/native reference and conserved route history. Stage1 assign native quantities and expand once to original_vintage→B_v, current_duty→its obligation, or other→its beneficiary. Stage2 distributes only the original-vintage vector through the vintage license ledger; no duplicate direct-Q posting. Retain future reservations unposted.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_source_content_right`
- Sources: `un-cpc3-2025`

##### Waste flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Elementary flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

#### Outputs

##### Product flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Waste flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Elementary flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

### Process: Rights definition and grant fulfillment (`grant`)

#### Inputs

##### Product flows

###### Alternating current (`grant_electricity`)

Actual rights checking, preparation of licensed content snapshot/export, entitlement administration, checksum verification and contractually included updates/support.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Record collected kWh and disjoint meter scope; convert E_MJ=3.6×E_kWh once. Use source route_id and native stage1 share before expansion: original_vintage→B_v→actual license beneficiaries; current_duty→specified duty cohort/Q; other→its ledger. Reconcile supplier overlaps. Cooling overhead is added only for verified IT-only scope; include failed/idle reservations and preserve future/unposted history.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_grant_electricity`
- Sources: `gsf-sci-1-1-0`; `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_grant_electricity)
  - Upper: max(H_grant_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for grant_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Elementary flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

#### Outputs

##### Product flows

###### Database-content reproduction, distribution or incorporation licensing service (`license_output`)

Mandatory quantity derivation: Reference amount 1 Item(s); Q accepted equivalent grants in the declared cohort are normalized to 1 once.

Original collection and normalization context: per declared reference flow


Only a completed grant meeting all declared rights and fulfillment qualifiers. A royalty payment, download, API request or end-user account alone is not this service.

- Selected flow: Database-content reproduction, distribution or incorporation licensing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_license_output`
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

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Elementary flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

### Process: Shared compilation and fulfillment infrastructure (`infrastructure`)

#### Inputs

##### Product flows

###### Alternating current (`infra_electricity`)

Owned/shared hardware energy, cooling and supporting infrastructure not already included in content/grant meters or supplier inventory. Include backup, redundancy, failed and idle reservations.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Record collected kWh and disjoint meter scope; convert E_MJ=3.6×E_kWh once. Use source route_id and native stage1 share before expansion: original_vintage→B_v→actual license beneficiaries; current_duty→specified duty cohort/Q; other→its ledger. Reconcile supplier overlaps. Cooling overhead is added only for verified IT-only scope; include failed/idle reservations and preserve future/unposted history.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_infra_electricity`
- Sources: `gsf-sci-1-1-0`; `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_infra_electricity)
  - Upper: max(H_infra_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for infra_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rack-mounted database server (`server_asset`)

A specific owned server whose manufacture is not included in a supplier service. Use actual configuration and original inventory, not a default machine mass or life.

- Selected flow: Rack-mounted database server
- Flow property / unit: Number of items / Item(s)
- Amount rule: At original acquisition store N0/R_h and B0 once. After historical P_N/P_B and any capacity revision, use n_route=N_rem×d_route/K_rem and B_route=B_rem×d_route/K_rem, not N0 times the new phase fraction. Expand n_route/R_h only if the unchanged uniform supplier vector proves equality to B_route. Send original-vintage share only into B_v; current-duty share only into its duty, then normalize at the appropriate final ledger once.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_server_asset`
- Sources: `gsf-sci-1-1-0`; `un-cpc3-2025`

###### Managed database-snapshot storage service (`cloud_storage`)

Specific supplier storage service when actually purchased, with replication, backup, retention and transfer boundaries documented.

- Selected flow: Managed database-snapshot storage service
- Flow property / unit: Data volume-time / GB-day
- Amount rule: Native storage quantity is the integral of actual decimal GB stored over days, with explicit replication/retention boundary; divide by matching supplier R_s GB-day without a generic GB-to-energy conversion. Use the identified source lot/native reference and conserved route history. Stage1 assign native quantities and expand once to original_vintage→B_v, current_duty→its obligation, or other→its beneficiary. Stage2 distributes only the original-vintage vector through the vintage license ledger; no duplicate direct-Q posting. Retain future reservations unposted.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cloud_storage`
- Sources: `gsf-sci-1-1-0`; `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_storage)
  - Upper: max(H_cloud_storage)
  - Unit: GB-day
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mains water for evaporative cooling (`cooling_water`)

Only actual water-cooled supporting infrastructure outside supplier-inclusive service. Distinguish withdrawal, discharge and evaporation.

- Selected flow: Mains water for evaporative cooling
- Flow property / unit: Volume / m3
- Amount rule: Use submeter water withdrawals in m3 and supported disjoint interval shares; distinguish withdrawals from consumption by the measured discharge/evaporation/storage balance. Use the identified source lot/native reference and conserved route history. Stage1 assign native quantities and expand once to original_vintage→B_v, current_duty→its obligation, or other→its beneficiary. Stage2 distributes only the original-vintage vector through the vintage license ledger; no duplicate direct-Q posting. Retain future reservations unposted.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling_water`
- Sources: `gsf-sci-1-1-0`; `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane refrigerant (`r134a_input`)

Only an actual HFC-134a circuit outside supplier-inclusive inventory. The same chemical may come from external fresh acquisition or inherited stock/charge, each with a separate source lot and previously posted versus carried burden. Internal stock-to-circuit transfers are not fresh purchases.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Keep external fresh acquisition kg as a raw source inflow, distinct from inherited quantities. The reference attributable native drawdown/loss excludes retained stock/charge and cancelling internal issues/returns; expand only its unposted source-lot share or carry the existing unposted vector once. Previously posted manufacture stays in its original history; do not multiply all purchases or stock issues by Q. Air release and waste mass are separately reported, with no repeated upstream posting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_r134a_input`
- Sources: `gsf-sci-1-1-0`; `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_input)
  - Upper: max(H_r134a_input)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Elementary flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

#### Outputs

##### Product flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Waste flows

###### Recovered 1,1,1,2-tetrafluoroethane waste (`r134a_waste`)

Only identified HFC-134a removed irreversibly from reusable stock/circuit and transferred to external waste custody. Recovery returned to usable stock remains internal; mixed oil-contaminated waste requires a different atomic identity. No default destruction or regeneration route is assumed.

- Selected flow: Recovered 1,1,1,2-tetrafluoroethane waste
- Flow property / unit: Mass / kg
- Amount rule: Weigh external HFC-134a waste by source lot; reconcile against stock/circuit loss and carried upstream vector, preserving original responsibility/Q. Generation and external custody do not prove completed treatment; actual chemistry-specific treatment needs its own technology card and supplier reference.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_r134a_waste`
- Sources: `un-cpc3-2025`; `gsf-sci-1-1-0`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_waste)
  - Upper: max(H_r134a_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded rack-mounted database server (`server_waste`)

Only actual server retirement in included owned asset ledger. Lifetime service allocation and present waste responsibility remain separate.

- Selected flow: Discarded rack-mounted database server
- Flow property / unit: Mass / kg
- Amount rule: Measured net mass of retired configuration, not invented per-machine weight; assign waste to original asset responsibility and treatment history.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_server_waste`
- Sources: `gsf-sci-1-1-0`; `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_server_waste)
  - Upper: max(H_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane to air (`r134a_air`)

Actual HFC-134a loss to air with species and compartment confirmed; no universal leakage rate or combustion-CO2 formula.

- Selected flow: 1,1,1,2-Tetrafluoroethane to air
- Flow property / unit: Mass / kg
- Amount rule: Report only confirmed HFC-134a air release separately for stock and circuit, with species/compartment evidence. Stock equation: opening+external+unused_returns+recovered_returns=issues+closing+intact_external_transfer+confirmed_air+waste. Circuit equation: opening+issues=unused_returns+recovered_returns+closing_charge+intact_external_transfer+confirmed_air+waste. Internal transfers cancel; unknown discrepancy remains unresolved rather than automatic air release. Use original-vintage/duty responsibility for routing and Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_r134a_air`
- Sources: `gsf-sci-1-1-0`; `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Conditional physical carrier and delivery (`media`)

#### Inputs

##### Product flows

###### USB flash drive for licensed database delivery (`usb_carrier`)

Only actual USB-based fulfillment; downloads do not consume this carrier. Inventory is configuration-specific.

- Selected flow: USB flash drive for licensed database delivery
- Flow property / unit: Number of items / Item(s)
- Amount rule: Issued drives and attributable irreversible unused losses, with stock reconciliation and previously posted manufacturing separated.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_usb_carrier`
- Sources: `un-cpc3-2025`

###### Uncoated printing paper (`paper_insert`)

Actual printed license instructions, not all administrative office supplies.

- Selected flow: Uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Measured net paper mass including attributable spoilage; count-to-mass conversion uses measured sheet mass/configuration.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_insert`
- Sources: `un-cpc3-2025`

###### Corrugated fibreboard box (`box`)

Only actual boxed carrier delivery; no default package mass.

- Selected flow: Corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Weighed new box mass including attributable damage/loss; returnable boxes require their own reuse history.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_box`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_box)
  - Upper: max(H_box)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for box
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Light-goods van transport service (`delivery_vkm`)

Actual physical dispatch/return with loaded, empty and failed trips. Select compatible supplier vehicle-km scope.

- Selected flow: Light-goods van transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Trip vehicle-km × justified route beneficiary share, with all trips reconciled; use included-empty supplier scope only if verified.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_delivery_vkm`
- Sources: `un-cpc3-2025`

##### Waste flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Elementary flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

#### Outputs

##### Product flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Waste flows

###### Discarded USB flash drive (`usb_waste`)

Actual failed/unused-loss carrier leaving use for waste custody; retained stock is not yet treated waste.

- Selected flow: Discarded USB flash drive
- Flow property / unit: Mass / kg
- Amount rule: Weighed discarded drive mass by lot; generation, storage, dispatch, receipt and completed treatment remain distinct.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_usb_waste`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_usb_waste)
  - Upper: max(H_usb_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for usb_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

### Process: Waste fate and actual treatment reconciliation (`treatment`)

#### Inputs

##### Product flows

###### Mechanical casing separation and shredding service for battery-free USB flash drives (`usb_treatment`)

Conditional fixed exemplar: an operator mechanically separates casings and shreds the remaining battery-free USB drive fraction; actual casing/board composition, excluded batteries and input mass scope must match the supplier reference. No thermal destruction, metal refining or universal recovery yield is included. Completed service refers only to this named preparation stage; record separated outputs and every downstream route/fate separately before claiming full treatment completion. If the actual route differs, add a distinct atomic technology card. UN/SCI does not select this empirical route.

- Selected flow: Mechanical casing separation and shredding service for battery-free USB flash drives
- Flow property / unit: Mass / kg
- Amount rule: Only actual completed input kg of this fixed technology stage divided by matching R_s kg, expanded once under original responsibility/Q; scenario/prospective amounts stay explicitly scenario. Preserve separation outputs and all downstream pending stages. Replace the matched event scenario or post its unique versioned delta; do not count custody receipt as completion or duplicate asset-supplier included EOL.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_usb_treatment`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_usb_treatment)
  - Upper: max(H_usb_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for usb_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Manual depollution and dismantling service for rack-mounted database servers (`server_treatment`)

Conditional fixed exemplar: an operator manually removes batteries/other documented hazardous components and dismantles the identified server into separated component fractions. Actual configuration, removed parts, input mass and separation balance must match the supplier reference. This manual preparation service excludes shredding, smelting, refrigerant destruction and downstream recycling/disposal. Stage completion is not terminal treatment completion; retain each downstream fraction/route and pending duty. Different routes require separate atomic cards. No source-prescribed recovery yield is assumed.

- Selected flow: Manual depollution and dismantling service for rack-mounted database servers
- Flow property / unit: Mass / kg
- Amount rule: Only actual completed input kg of this fixed technology stage divided by matching R_s kg, expanded once under original responsibility/Q; scenario/prospective amounts stay explicitly scenario. Preserve separation outputs and all downstream pending stages. Replace the matched event scenario or post its unique versioned delta; do not count custody receipt as completion or duplicate asset-supplier included EOL.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_server_treatment`
- Sources: `un-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_server_treatment)
  - Upper: max(H_server_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for server_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Elementary flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

#### Outputs

##### Product flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Waste flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

##### Elementary flows

No default exchange in this group; add an actual specific applicable exchange and matching protocol when present.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `a_status` | allocation scope | The following conservation and beneficiary rules are authored candidate requirements, not empirical rules mandated by UN or a claim that SCI governs original rights. They require independent methodological review and study-specific drivers. | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `a_disjoint` | every source and route | First subdivide direct activities. For shared source k define mutually exclusive route_id and route_kind=original_vintage/current_duty/other, with vintage_id, duty_id or other beneficiary and measured causal driver. Stage1 native shares beta_kr, including failed/idle/unassigned overhead and all non-license beneficiaries, plus explicit residual sum to1. Original-vintage shares enter only that content inventory B_v; ongoing-duty shares enter only the specified grant obligation ledger. Stage2 allocates B_v to actual license beneficiaries by supported alpha_vj; never also post its infrastructure directly to Q. Keep native x_k, supplier R_s, vector version, posted/remaining history and source-overlap keys. Revenue and arbitrary user time are not automatic drivers; unsupported drivers remain review. | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `a_content_history` | non-rival original content | For each vintage retain source-route ledger entries comprising original native activities, acquired component references and stage1 infrastructure shares; B_v is their disjoint expanded vector. Store posted-to-actual-beneficiaries P_v, unposted B_rem=B_v-P_v and future beneficiary reservations in a separate prospective plan W_rem, not a physical rental capacity. A future reservation is not an actual posting. On realization consume its identified reservation, post once and reduce B_rem; revisions redistribute only the remaining vector without rewriting historical P_v. New curation/update is another vintage. Retire unposted residual explicitly. Unlimited rights and unknown beneficiaries do not justify fabricated finite capacity. | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `a_hardware_history` | reusable hardware and route history | Original item quantity N0 [Item(s)], supplier native reference R_h [Item(s)] and V_h per R_h establish B0=N0/R_h×V_h once. Keep posted item-quantity history P_N [Item(s)] and vector P_B by source route; remaining item quantity N_rem=N0-P_N [Item(s)] and B_rem=B0-P_B, with evidence for any nonuniform configuration/component split. N0, P_N, N_rem and route item quantity n_r are all Item(s), never dimensionless supplier invocations. Original K0, actual interval usage and remaining phase K_rem use compatible resource-time units and include all beneficiaries/idle/failed/residual. A revised phase assigns n_r=N_rem×d_r/K_rem [Item(s)] and B_r=B_rem×d_r/K_rem; do not multiply N0 again or reset B0 when life/capacity changes. Separately, supplier invocation count n_r/R_h is dimensionless; never subtract n_r/R_h or another supplier invocation from N0 or other Item(s) quantities. Expansion (n_r/R_h)×V_h is allowed only when the unchanged uniform supplier vector proves equivalence to B_r; otherwise retain actual vector history. Route original-vintage B_r into B_v only and current-duty B_r to its duty only. Future reservations stay unposted until used; retirement unused residual is explicit. Exclude duplicated supplier-inclusive hardware or a second full purchase. | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `a_stock` | existing stock and loss | Stock mass/count closes opening+receipts=issued+irreversible_unused_loss+closing. For each lot keep previously posted manufacturing and carried unposted vector separately. Consumed/lost stock posts its unposted carried share once; already posted manufacture is not repeated. Irreversible unused loss is assigned to its generating purpose or residual, never disappears because it produces no grant. Waste treatment remains a separate responsibility ledger. | `un-cpc3-2025` |
| `a_treatment` | full-period treatment duties and events | Generation, storage, dispatch, receipt, named technology-stage completion and terminal fate completion are distinct. Keep original generator/vintage/duty beneficiaries and Q for historical waste. Actual included contract duties cover their entire term, including future events after the reporting period; maintain obligation_id, duty_start/end, unique event_id, scenario/pending/actual vector, remaining events and supplier overlaps. Unknown quantities/routes remain disclosed incomplete scenarios rather than zero or excluded duties. On actual completion replace the matching scenario or post a unique versioned actual-minus-scenario delta once under original Q. Current treatment does not automatically acquire hardware/content lifetime shares. This PCR establishes no independent lifetime-capacity amortization algorithm; no L0/R_t or borrowed K/W allocation is authorized. Keep real future responsibility through event-specific accounting, not exclusion. No default route or recovery credit. | `un-cpc3-2025`; `gsf-sci-1-1-0` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_content_electricity` | `content` | `content_electricity` | Primary activity record plus attributable calculation | meter_id; meter_scope; kWh_open; kWh_close; E_kWh_collected; E_MJ_target; conversion_factor_3.6_MJ_per_kWh; conversion_posting_id; PUE_scope; supplier_overlap; source_ledger_id; source_interval; route_id; route_kind original_vintage/current_duty/other; vintage_id or duty_id; source_native_quantity; supplier_R_s; supplier_vector_version; stage1_native_share; posted_native/vector_history; remaining_native/vector; meter/supplier_overlap_key; stage2_license_beneficiary_id; stage2_weight; Q_owner; future_reserved_vs_posted | Reconcile compilation-job telemetry with calibrated meter and utility statement; separate current update from original batch. Mandatory derivation and reconciliation before delivery: E_kWh_collected=kWh_close-kWh_open, adjusted only for documented meter scope; E_MJ_target=3.6×E_kWh_collected once, before compatible supplier MJ/R_s expansion. Stage1 allocate disjoint native source quantities to route_id: original_vintage→identified B_v only; current_duty→identified obligation/grant cohort; other→its own beneficiary ledger. Expand matching R_s once; retain unused carried and future-reserved vectors. Stage2 distribute only B_v to actual license beneficiaries under the vintage ledger; do not also post its infrastructure directly to Q. Current_duty vector divides once by its own Q after complete obligation-period attribution; future reservations remain unposted. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | collected kWh; target MJ | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_source_content_right` | `content` | `source_content_right` | Primary activity record plus attributable calculation | component_id; component_version; grant_rights; native_quantity; R_s; supplier_boundary; vector_version; beneficiary_weights; source_ledger_id; source_interval; route_id; route_kind original_vintage/current_duty/other; vintage_id or duty_id; source_native_quantity; supplier_R_s; supplier_vector_version; stage1_native_share; posted_native/vector_history; remaining_native/vector; meter/supplier_overlap_key; stage2_license_beneficiary_id; stage2_weight; Q_owner; future_reserved_vs_posted | Read grant and content provenance; obtain supplier native-reference inventory or disclose missing original production. Mandatory derivation and reconciliation before delivery: Stage1 allocate disjoint native source quantities to route_id: original_vintage→identified B_v only; current_duty→identified obligation/grant cohort; other→its own beneficiary ledger. Expand matching R_s once; retain unused carried and future-reserved vectors. Stage2 distribute only B_v to actual license beneficiaries under the vintage ledger; do not also post its infrastructure directly to Q. Current_duty vector divides once by its own Q after complete obligation-period attribution; future reservations remain unposted. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s) | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_grant_electricity` | `grant` | `grant_electricity` | Primary activity record plus attributable calculation | meter_id; meter_scope; kWh_open; kWh_close; E_kWh_collected; E_MJ_target; conversion_factor_3.6_MJ_per_kWh; conversion_posting_id; PUE_scope; supplier_overlap; source_ledger_id; source_interval; route_id; route_kind original_vintage/current_duty/other; vintage_id or duty_id; source_native_quantity; supplier_R_s; supplier_vector_version; stage1_native_share; posted_native/vector_history; remaining_native/vector; meter/supplier_overlap_key; stage2_license_beneficiary_id; stage2_weight; Q_owner; future_reserved_vs_posted | Reconcile export/entitlement logs, meter and fulfillment acceptance; retain failed jobs in numerator and outside Q. Mandatory derivation and reconciliation before delivery: E_kWh_collected=kWh_close-kWh_open, adjusted only for documented meter scope; E_MJ_target=3.6×E_kWh_collected once, before compatible supplier MJ/R_s expansion. Stage1 allocate disjoint native source quantities to route_id: original_vintage→identified B_v only; current_duty→identified obligation/grant cohort; other→its own beneficiary ledger. Expand matching R_s once; retain unused carried and future-reserved vectors. Stage2 distribute only B_v to actual license beneficiaries under the vintage ledger; do not also post its infrastructure directly to Q. Current_duty vector divides once by its own Q after complete obligation-period attribution; future reservations remain unposted. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | collected kWh; target MJ | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_license_output` | `grant` | `license_output` | Primary activity record plus attributable calculation | grant_id; content_checksum; scope; reproduction/distribution/incorporation; territory; term; rights_limit; acceptance; exclusions; Q | Audit signed grant, authorized snapshot and acceptance record; equivalent qualification required before aggregation. | Item(s) | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | Close native ledger; direct assignment or supported conserved share; compatible R_s expansion; divide once by Q; historical treatment uses original Q | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_infra_electricity` | `infrastructure` | `infra_electricity` | Primary activity record plus attributable calculation | meter_id; meter_scope; kWh_open; kWh_close; E_kWh_collected; E_MJ_target; conversion_factor_3.6_MJ_per_kWh; conversion_posting_id; PUE_scope; supplier_overlap; source_ledger_id; source_interval; route_id; route_kind original_vintage/current_duty/other; vintage_id or duty_id; source_native_quantity; supplier_R_s; supplier_vector_version; stage1_native_share; posted_native/vector_history; remaining_native/vector; meter/supplier_overlap_key; stage2_license_beneficiary_id; stage2_weight; Q_owner; future_reserved_vs_posted | Match reservation scheduler to meter period; reconcile shares including unassigned overhead with the complete facility total. Mandatory derivation and reconciliation before delivery: E_kWh_collected=kWh_close-kWh_open, adjusted only for documented meter scope; E_MJ_target=3.6×E_kWh_collected once, before compatible supplier MJ/R_s expansion. Stage1 allocate disjoint native source quantities to route_id: original_vintage→identified B_v only; current_duty→identified obligation/grant cohort; other→its own beneficiary ledger. Expand matching R_s once; retain unused carried and future-reserved vectors. Stage2 distribute only B_v to actual license beneficiaries under the vintage ledger; do not also post its infrastructure directly to Q. Current_duty vector divides once by its own Q after complete obligation-period attribution; future reservations remain unposted. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | collected kWh; target MJ | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_server_asset` | `infrastructure` | `server_asset` | Primary activity record plus attributable calculation | asset_id; configuration; N0_Item(s); R_h_Item(s); V_h_per_R_h; original_B0; original_K0; P_N_Item(s); P_B; N_rem_Item(s); B_rem; phase_K_rem; capacity_revision_evidence; route_reserved_resource_time; n_r_Item(s)_by_route; supplier_invocations_n_r_over_R_h_dimensionless; actual_posted_vs_future_reserved; retirement_native/vector_residual; source_ledger_id; source_interval; route_id; route_kind original_vintage/current_duty/other; vintage_id or duty_id; source_native_quantity; supplier_R_s; supplier_vector_version; stage1_native_share; posted_native/vector_history; remaining_native/vector; meter/supplier_overlap_key; stage2_license_beneficiary_id; stage2_weight; Q_owner; future_reserved_vs_posted | Read asset register, supplier native inventory and reservations; close original, posted, remaining and retirement residual ledgers. Mandatory derivation and reconciliation before delivery: Stage1 allocate disjoint native source quantities to route_id: original_vintage→identified B_v only; current_duty→identified obligation/grant cohort; other→its own beneficiary ledger. Expand matching R_s once; retain unused carried and future-reserved vectors. Stage2 distribute only B_v to actual license beneficiaries under the vintage ledger; do not also post its infrastructure directly to Q. Current_duty vector divides once by its own Q after complete obligation-period attribution; future reservations remain unposted. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s) | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_cloud_storage` | `infrastructure` | `cloud_storage` | Primary activity record plus attributable calculation | supplier; service_tier; GB_time_series; replicas; retention_days; R_s; region; included_energy/hardware/network; vector; source_ledger_id; source_interval; route_id; route_kind original_vintage/current_duty/other; vintage_id or duty_id; source_native_quantity; supplier_R_s; supplier_vector_version; stage1_native_share; posted_native/vector_history; remaining_native/vector; meter/supplier_overlap_key; stage2_license_beneficiary_id; stage2_weight; Q_owner; future_reserved_vs_posted | Reconcile supplier usage export and invoice with snapshot retention and verified service inventory. No universal GB-to-kWh factor. Mandatory derivation and reconciliation before delivery: Stage1 allocate disjoint native source quantities to route_id: original_vintage→identified B_v only; current_duty→identified obligation/grant cohort; other→its own beneficiary ledger. Expand matching R_s once; retain unused carried and future-reserved vectors. Stage2 distribute only B_v to actual license beneficiaries under the vintage ledger; do not also post its infrastructure directly to Q. Current_duty vector divides once by its own Q after complete obligation-period attribution; future reservations remain unposted. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | GB-day | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_cooling_water` | `infrastructure` | `cooling_water` | Primary activity record plus attributable calculation | water_meter; m3_withdrawn; discharged_m3; evaporated_m3; storage_change; interval; reservation_share; source_ledger_id; source_interval; route_id; route_kind original_vintage/current_duty/other; vintage_id or duty_id; source_native_quantity; supplier_R_s; supplier_vector_version; stage1_native_share; posted_native/vector_history; remaining_native/vector; meter/supplier_overlap_key; stage2_license_beneficiary_id; stage2_weight; Q_owner; future_reserved_vs_posted | Close water balance from submeter, operating logs and discharge measurement; attach treatment route for actual discharge. Mandatory derivation and reconciliation before delivery: Stage1 allocate disjoint native source quantities to route_id: original_vintage→identified B_v only; current_duty→identified obligation/grant cohort; other→its own beneficiary ledger. Expand matching R_s once; retain unused carried and future-reserved vectors. Stage2 distribute only B_v to actual license beneficiaries under the vintage ledger; do not also post its infrastructure directly to Q. Current_duty vector divides once by its own Q after complete obligation-period attribution; future reservations remain unposted. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | m3 | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_r134a_input` | `infrastructure` | `r134a_input` | Primary activity record plus attributable calculation | CAS811-97-2; source_lot; route_id/vintage_id/duty_id; supplier_R_s_kg; supplier_vector; external_fresh_acquired_kg; inherited_stock_kg; inherited_charge_kg; previously_posted_native/vector; inherited_carried_native/vector; stock_issues_to_circuit_kg; unused_return_to_stock_kg; recovered_return_to_stock_kg; intact_external_transfer_kg; stock/circuit_confirmed_air_kg; stock/circuit_irreversible_waste_kg; retained_stock_kg; retained_charge_kg; fresh_carried_vector; unposted_drawdown/loss_vector; unresolved_discrepancy; origin_Q; weighing_uncertainty ; route_kind original_vintage/current_duty/other; stage1_native_share; vintage_B_v_posting_id; stage2_license_beneficiary_and_weight; all_beneficiaries_and_residual; source_overlap_key | Weigh service cylinders and stock; reconcile circuit and storage separately with service engineer records. Mandatory derivation and reconciliation before delivery: Close stock and circuit separately, cancelling issues, unused returns and recovered returns in the combined balance. External fresh acquisition first enters its native source lot; do not charge retained stock or internal transfers to a grant. Allocate only unposted attributable drawdown/loss vector once, keeping prior posting and retained vectors; route original_vintage through B_v then license beneficiaries, current_duty through its Q. Air and external waste are separately measured outputs, not additional manufacturing postings. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_r134a_air` | `infrastructure` | `r134a_air` | Primary activity record plus attributable calculation | CAS811-97-2; source_lot; route_id/vintage_id/duty_id; supplier_R_s_kg; supplier_vector; external_fresh_acquired_kg; inherited_stock_kg; inherited_charge_kg; previously_posted_native/vector; inherited_carried_native/vector; stock_issues_to_circuit_kg; unused_return_to_stock_kg; recovered_return_to_stock_kg; intact_external_transfer_kg; stock/circuit_confirmed_air_kg; stock/circuit_irreversible_waste_kg; retained_stock_kg; retained_charge_kg; fresh_carried_vector; unposted_drawdown/loss_vector; unresolved_discrepancy; origin_Q; weighing_uncertainty ; route_kind original_vintage/current_duty/other; stage1_native_share; vintage_B_v_posting_id; stage2_license_beneficiary_and_weight; all_beneficiaries_and_residual; source_overlap_key | Use species-specific mass balance or measured leak report; unexplained discrepancy remains unresolved, not assumed air emission or zero. Mandatory derivation and reconciliation before delivery: Close stock and circuit separately, cancelling issues, unused returns and recovered returns in the combined balance. External fresh acquisition first enters its native source lot; do not charge retained stock or internal transfers to a grant. Allocate only unposted attributable drawdown/loss vector once, keeping prior posting and retained vectors; route original_vintage through B_v then license beneficiaries, current_duty through its Q. Air and external waste are separately measured outputs, not additional manufacturing postings. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_r134a_waste` | `infrastructure` | `r134a_waste` | Primary activity record plus attributable calculation | CAS811-97-2; source_lot; route_id/vintage_id/duty_id; supplier_R_s_kg; supplier_vector; external_fresh_acquired_kg; inherited_stock_kg; inherited_charge_kg; previously_posted_native/vector; inherited_carried_native/vector; stock_issues_to_circuit_kg; unused_return_to_stock_kg; recovered_return_to_stock_kg; intact_external_transfer_kg; stock/circuit_confirmed_air_kg; stock/circuit_irreversible_waste_kg; retained_stock_kg; retained_charge_kg; fresh_carried_vector; unposted_drawdown/loss_vector; unresolved_discrepancy; origin_Q; weighing_uncertainty; waste_lot; composition/purity; custody; dispatch/receipt; treatment_pending_or_actual; operator_route_unresolved ; route_kind original_vintage/current_duty/other; stage1_native_share; vintage_B_v_posting_id; stage2_license_beneficiary_and_weight; all_beneficiaries_and_residual; source_overlap_key | Weigh source-lot waste, verify chemical composition/purity and custody/dispatch/receipt, and match stock/circuit balances plus posted/carried vectors; actual treatment requires its own route evidence. Mandatory derivation and reconciliation before delivery: Close stock and circuit separately, cancelling issues, unused returns and recovered returns in the combined balance. External fresh acquisition first enters its native source lot; do not charge retained stock or internal transfers to a grant. Allocate only unposted attributable drawdown/loss vector once, keeping prior posting and retained vectors; route original_vintage through B_v then license beneficiaries, current_duty through its Q. Air and external waste are separately measured outputs, not additional manufacturing postings. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_usb_carrier` | `media` | `usb_carrier` | Primary activity record plus attributable calculation | sku; capacity; opening; receipts; issued; unused_lost; closing; carried_vector; manufacture_posted | Count by stockkeeping lot; obtain supplier per-drive vector; historical stock carries only unposted burden. Mandatory derivation and reconciliation before delivery: Close native ledger; direct assignment or supported conserved share; compatible R_s expansion; divide once by Q; historical treatment uses original Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s) | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_paper_insert` | `media` | `paper_insert` | Primary activity record plus attributable calculation | paper_grade; sheet_size; counted_sheets; sampled_mass; balance; spoils; opening/receipts/closing; carried_vector | Weigh representative configuration and reconcile issued mass to stock and spoilage; add separate ink card for actual printing. Mandatory derivation and reconciliation before delivery: Close native ledger; direct assignment or supported conserved share; compatible R_s expansion; divide once by Q; historical treatment uses original Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_box` | `media` | `box` | Primary activity record plus attributable calculation | box_spec; tare; count; net_kg; opening/receipts/issued/lost/closing; prior_posted; carried_vector | Calibrated scale and warehouse reconciliation per box configuration; separate tape and inserts if present. Mandatory derivation and reconciliation before delivery: Close native ledger; direct assignment or supported conserved share; compatible R_s expansion; divide once by Q; historical treatment uses original Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_delivery_vkm` | `media` | `delivery_vkm` | Primary activity record plus attributable calculation | trip; odometer/GPS; loaded_km; empty_km; failed_km; route_share; all_consignees; supplier_R_s; included_empty | Read complete trip chain; use volume/time/stop driver where causal and documented. Zero cargo tonne-km does not erase empty travel. Mandatory derivation and reconciliation before delivery: Close native ledger; direct assignment or supported conserved share; compatible R_s expansion; divide once by Q; historical treatment uses original Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | vehicle-km | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_usb_waste` | `media` | `usb_waste` | Primary activity record plus attributable calculation | waste_lot; drive_configuration; kg_generated; kg_stored; kg_dispatched; origin_Q; responsibility; receipt; treatment_status | Weigh actual rejected drives and trace custody to treatment ledger; no inferred material recovery credit. Mandatory derivation and reconciliation before delivery: Close native ledger; direct assignment or supported conserved share; compatible R_s expansion; divide once by Q; historical treatment uses original Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_server_waste` | `infrastructure` | `server_waste` | Primary activity record plus attributable calculation | asset_id; retired_configuration; measured_kg; weighing_scope; origin_beneficiaries; origin_Q; waste_lot; prior_scenario | Reconcile asset retirement and calibrated net weighing with component removals and custody records. Mandatory derivation and reconciliation before delivery: Close native ledger; direct assignment or supported conserved share; compatible R_s expansion; divide once by Q; historical treatment uses original Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event/lot plus interval close | Matched grant cohort and original historical periods; retain opening/closing dates | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_usb_treatment` | `treatment` | `usb_treatment` | Primary activity record plus attributable calculation | contract_duty_id; duty_start/end; full_period_future_event_id; source_lot; original_generator; original_vintage/duty/beneficiary; origin_Q; projected_kg; stored/dispatch/receipt/stage_completed_kg; terminal_completed_kg; pending_kg; actual_composition; excluded_components; segregation_mass_balance; operator; fixed_technology_stage; supplier_input_boundary; supplier_R_s_kg; vector_version; downstream_stage_ids/fates; scenario_version/vector; actual_version/vector; replaced_event_id; posted_delta_id/vector; remaining_future_event_vector; supplier_included_EOL_overlap ; scheduled_event_date; actual_stage_completion_date; status_as_of | Read weighbridge, transfer and actual operator completion certificates plus supplier route inventory; no completion from transfer receipt alone. Mandatory derivation and reconciliation before delivery: For this named technology stage, expand actual completed compatible input kg/R_s once under original responsibility and origin_Q; distinguish stage completion from terminal fate completion. Maintain full included contract-duty horizon with unique future event scenarios and pending/actual states, including events after the reporting period. Replace that event scenario or post one versioned actual-minus-scenario delta; retain remaining future events. No lifetime-capacity amortization is established here. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event/lot plus interval close | Original generating period and entire contract duty_start/end, including scheduled post-report events; distinguish actual/pending/scenario at status_as_of. | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |
| `cp_server_treatment` | `treatment` | `server_treatment` | Primary activity record plus attributable calculation | contract_duty_id; duty_start/end; full_period_future_event_id; source_lot; original_generator; original_vintage/duty/beneficiary; origin_Q; projected_kg; stored/dispatch/receipt/stage_completed_kg; terminal_completed_kg; pending_kg; actual_composition; excluded_components; segregation_mass_balance; operator; fixed_technology_stage; supplier_input_boundary; supplier_R_s_kg; vector_version; downstream_stage_ids/fates; scenario_version/vector; actual_version/vector; replaced_event_id; posted_delta_id/vector; remaining_future_event_vector; supplier_included_EOL_overlap ; scheduled_event_date; actual_stage_completion_date; status_as_of | Link asset inventory and actual treatment records; reconcile completed/pending mass and previously provisioned treatment component. Mandatory derivation and reconciliation before delivery: For this named technology stage, expand actual completed compatible input kg/R_s once under original responsibility and origin_Q; distinguish stage completion from terminal fate completion. Maintain full included contract-duty horizon with unique future event scenarios and pending/actual states, including events after the reporting period. Replace that event scenario or post one versioned actual-minus-scenario delta; retain remaining future events. No lifetime-capacity amortization is established here. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event/lot plus interval close | Original generating period and entire contract duty_start/end, including scheduled post-report events; distinguish actual/pending/scenario at status_as_of. | Named supplier/site, configuration, content version and responsibility | per reference flow | Traceable signed/exported primary records; calibration or supplier boundary; duplicate/missing record audit; uncertainty and review gaps |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `c_normalize` | all rows | For native source x_k and vector V_k per R_k, Stage1 allocate beta_kr×x_k by original_vintage/current_duty/other route before expansion. Store original-vintage expanded vector only in B_v; Stage2 distributes only its unposted remaining vintage vector to realized license beneficiaries by alpha_vj, leaving future reservations unposted. Current-duty vectors enter their own full-period obligation/event ledger. Sum only disjoint final paths and divide once by the corresponding Q>0; never also post original infrastructure directly. Retained stock/carried vectors are not consumed reference exchanges. Hardware uses remaining native/vector history rather than resetting N0. | x_k; R_k; V_k; route_id/kind; beta; vintage_id/B_v/P_v/B_rem; actual_vs_reserved_alpha; duty/event_id; Q_owner; overlap_keys | unique final normalized inventory paths plus unposted reservations/carried balances | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `c_energy` | electricity cards | E_MJ=3.6×E_kWh after disjoint boundary/share reconciliation. Data-center overhead multiplier applies only to IT-only energy with absent supplier overhead; otherwise1. SCI carbon calculation E_kWh×region-specific factor is a separate GHG result, never a substitute for the all-impact inventory. | meter kWh; interval shares; meter/supplier scope; verified overhead | native electricity MJ; separately labelled operational GHG if supported | `gsf-sci-1-1-0` |
| `c_reservations` | hardware and supporting energy | For phase p, d_jp=integral of reserved resource_j(t) dt; K_p=integral of available resource(t) dt. Reconcile all reservations plus idle/unassigned capacity to K_p; no overlapping double reservations. Hardware fractions and operational energy fractions are distinct and use causally compatible driver units. Native GB-day storage does not become server hours without a measured mapping. | reservation telemetry; phase configurations; available capacity; all beneficiaries | conserved phase shares and remaining history | `gsf-sci-1-1-0` |
| `c_stock` | stock and refrigerant | Stock/charge physical ledgers distinguish inherited amounts, external fresh acquisition, internal issues/unused returns/recovered returns, retained stock/charge, intact external transfers, confirmed species-specific air and irreversible waste. Reconcile the two equations in r134a_air; internal transfers cancel. Upstream original vector=prior_posted+new_postings+retained_unposted, including fresh acquisition vector in the relevant source lot. Post only attributable unposted consumption/loss once; air/waste is not a second manufacturing posting. Unexplained discrepancy remains a gap. General stock opening+receipts=issued+unused_loss+closing; water withdrawal=discharge+evaporation+storage_change with matched scope. | source lots; external/inherited stock and charge; all transfers; prior/carried/new vectors; confirmed air; external waste; retained balances; route/Q | closed native stock/circuit and conserved upstream vectors, separate emissions/waste | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `c_fate` | waste lots | Opening stored+generated=dispatched+closing stored; operator opening custody+received=stage_completed+pending+documented transfers for the named stage. Stage-completed separated fractions remain pending downstream until terminal fate evidence. Keep all included contract future events through duty_end. For each matched event post actual vector once by replacing scenario, or delta=V_actual-V_scenario; keep other future scenario vectors and original Q unchanged. Incomplete routes remain gaps; no lifetime-capacity distribution is used. | duty_start/end; event_id; stage and terminal milestones; source responsibility/Q; R_s; matched actual/scenario; unique delta; future remaining events | full-period actual/pending/scenario event inventory with unique settlements | `un-cpc3-2025` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope` | grant and Q | Retain content snapshot checksum/version, rights, territory, term, authorized extent and fulfillment evidence. Failed/non-equivalent grants never inflate Q. | Signed grants; acceptance and equivalence ledger |
| `dq_sources` | source support | Separate UN classification support, SCI operational GHG method and authored candidate allocation/conservation equations. No quantitative source defaults are adopted. Obtain product-specific original/upstream vectors before complete all-impact claims. | Provenance; supplier inventory boundaries; method review |
| `dq_meters` | each active card | Actual process-owned protocol, native unit, synchronized period/site, calibrated meter or traceable primary source and uncertainty are mandatory; absence is unresolved, not zero. | Meter certificates; usage exports; bills; reconciliations |
| `dq_history` | all original and durable ledgers | Preserve original quantities/references, posted and remaining vectors, historical beneficiaries, prospective revisions and residual disposition. Expose missing life/driver support and allocation sensitivity. | Versioned native asset/content/stock/treatment ledger |
| `dq_fate` | route completeness | Actual chemistry, carrier composition, treatment operator technology and terminal fates need specific evidence; unresolved species/route identities remain review blockers. No universal treatment credit or CO2-derived non-CO2 estimate. | Safety sheets; manifests; completion certificates; specific factors |

### Synthetic reconciliation example

All following values are synthetic bookkeeping checks, not empirical parameters or defaults. Q=4 equivalent current grants. Native server N0=2 Item(s), supplier R_h=2 Item(s), V_h=[200 MJ] per R_h give B0=[200 MJ] once. Original K0=100 resource-hours; historical40 resource-hours have P_N=0.8 Item(s) and P_B=[80 MJ], leaving N_rem=1.2 Item(s), B_rem=[120 MJ], K_rem=60 resource-hours after the supported phase revision. Remaining actual routes: original_vintage:vA10 resource-hours→0.2 Item(s)/[20 MJ]; current_duty:dA20→0.4/[40 MJ]; other20→0.4/[40 MJ]; other idle/failed5→0.1/[10 MJ]; retirement unused5→0.1/[10 MJ]. Native sum1.2 and vector sum120, plus history0.8/80 recover2/200. No new phase multiplies N0 again.

Vintage vA original inventory B_v=[100 MJ,2 kg water] consists of disjoint direct original activities [80 MJ,2 kg] plus ONLY the original_vintage:vA server route [20 MJ]. Current-duty server40 MJ is excluded from B_v. Original previously posted P_v=[40 MJ,0.8 kg], remaining[60 MJ,1.2 kg], prospective W_rem=12 driver-units: current realized cohort6→[30,0.6], realized internal/free1→[5,0.1], realized failed/idle2→[10,0.2], future commercial reserved3→[15,0.3]. Actual new posts sum[45,0.9]; P_v becomes[85,1.7], unposted remaining/future reservation[15,0.3], sum[100,2]. Future15 MJ is not posted now; realization later consumes that reservation once, without changing prior85. Current original share=[30,0.6]/Q=[7.5 MJ,0.15 kg water].

Current-duty:dA direct electricity, disjoint from original80 MJ and all server manufacturing, is30 kWh→108 MJ by3.6 once. Current direct electricity27 MJ/grant plus ongoing server40/4=10 plus original-vintage license share30/4=7.5 equals44.5 MJ/grant and0.15 kg water/grant. The original-server20 MJ reaches grants only through B_v, never as a second direct infrastructure addition. This illustrative water vector is not a SCI carbon score. Every actual energy/cloud/water/coolant route must use the same source→vintage/duty→beneficiary distinction, while retaining its own unit and driver.

Synthetic stock: opening10 drives, receipts5, issued8, irreversible unused loss2, closing5; 10+5=8+2+5. At2 MJ/drive original manufacture, the15 drives represent30 MJ. Prior posting is10 MJ; carried unposted burden20 MJ. The consistent lot ledger has5 previously posted drives within the8 issued; issued posted10 MJ plus unposted6 MJ, lost2 drives unposted4 MJ, closing5 drives unposted10 MJ. Newly post6+4=10 MJ, closing carried10, historical10+new10+closing10=30 MJ. If the current cohort caused both issue and loss, its incremental stock posting is10/4=2.5 MJ/grant; previously posted10 MJ remains with its historical responsibility.

Synthetic waste: historical lot opening stored3 kg, current generated1 kg, dispatch2 kg, closing stored2 kg; 3+1=2+2. The2 kg dispatched historical waste is received2 kg, completed in the named preparation stage1.5 kg and pending that stage0.5 kg; receipt is not full treatment. Its original cohort Q_old=5, scenario vector for the completed1.5 kg is[6 MJ], actual matched preparation-stage vector[9 MJ]. Replace6 with9 or post unique delta3 MJ=0.6 MJ per original grant; never divide this delta by current Q=4. The pending0.5 kg and stored2 kg retain separate status and responsible original/current lots; no complete treatment is asserted. Terminal downstream fates remain separately evidenced/pending; the full future-duty event example below covers included post-period responsibility without a lifetime amortization algorithm.

Synthetic HFC-134a example, all kg: inherited stock6 plus inherited circuit charge4, external fresh acquisition3. Stock issues4 to circuit; unused return1 and recovered reusable return2 go back to stock. Stock irreversible external waste1, stock air0, closing stock7:6+3+1+2=4+1+0+7. Circuit confirmed air1, circuit waste0, intact external transfer0, closing charge4:4+4=1+2+1+0+0+4. Combined13=closing stock7+retained charge4+external waste1+confirmed air1; internal4/1/2 transfers cancel. Recovery2 is reusable stock, not waste or assumed destruction. Waste1 retains pending chemistry-specific treatment evidence, and unknown discrepancies would remain gaps.

At a synthetic5 MJ/kg upstream reference, inherited10 kg has original50 MJ: prior posted20 MJ and unposted carried30 MJ. Fresh3 kg brings15 MJ to its source stock lot, not automatically to current grants. Closing11 kg contains the prior-posted4 kg/20 MJ plus7 kg/35 MJ unposted; the two irreversible1 kg losses (air and waste) are traced to inherited unposted lots, each carrying5 MJ. Therefore original50+fresh15=prior20+new loss postings10+retained unposted35=65 MJ. Only new10 MJ is attributed to the responsible current-duty cohort Q=4, giving2.5 MJ/grant; confirmed air1/Q=0.25 kg/grant and external waste1/Q=0.25 kg/grant are separate outputs, not another upstream manufacture charge. Fresh acquired15 MJ remains carried within retained35. Original-vintage responsibility would instead enter B_v before second-stage licensing.

Synthetic full-contract future duty, no lifetime amortization: original Q_old=5 has two distinct future event scenarios e1=[6 MJ] and e2=[8 MJ], total14 MJ over the disclosed obligation term including post-report dates. On evidenced completion of the fixed preparation stage e1 actual=[9 MJ], replace its6 with9 or post unique delta3 once. Duty ledger becomes actual9+still-future8=17 MJ, i.e.3.4 MJ per original grant; incremental delta3/5=0.6. e2 remains scenario/pending, and separated downstream fractions of e1 remain pending until their own route completion evidence. If14 was previously posted, cumulative14+3=17; do not also add a second full9. Unknown additional future stages remain an explicit completeness gap, never zero or excluded responsibility.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `v_identity` | reference output | Require complete grant qualifiers and content/software distinction. Flow UUID is unresolved; verified item property/unit support cannot establish licensing service identity. Never substitute a software/hosting flow by name or unit compatibility. | `un-cpc3-2025` |
| `v_inventory` | every applicable row | Require one atomic exchange, matching property/unit and process-owned protocol with real records. Add all applicable route-specific exchanges; verify direct-read UUID/support chains and exact Chinese official display where present. Unavailable identities stay blank. | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `v_balance` | allocation and conversion | Check native reference factors, all beneficiary/residual conservation, original and remaining history, stock/circuit/water/trip/waste balances, no supplier overlap and exactly one Q normalization. Q<=0 or unsupported driver is incomplete/manual review. | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `v_treatment` | full-period waste duties and actual stage/fate | Require original responsibility/Q, contract-duty horizon, event IDs and state-specific evidence. A receipt is not stage completion and stage completion is not terminal fate. All included future duties retain identified scenarios/pending events after the report date; missing estimates/routes remain gaps. Actual evidence replaces only its matched event scenario or creates one versioned delta. No independent lifetime-capacity amortization is established; duties remain fully covered through event accounting. | `un-cpc3-2025`; `gsf-sci-1-1-0` |
| `v_limit` | reported result | Distinguish accepted input, performed/skipped checks, unresolved flow identities, supplier gaps, allocation uncertainty and GHG versus all-impact scope. Mechanical checks do not establish scientific, translation or publication approval. | `un-cpc3-2025`; `gsf-sci-1-1-0` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset after study-specific qualification |
| downstream_use | One equivalent qualified database-content exploitation grant with declared obligations and original burden share |
| allowed_use | Matched content/grant stratum, territory/term, extent, production provenance and actual infrastructure boundary |
| excluded_use | Generic per-user SaaS, database software rights, all databases default, unrelated downstream operations or unverified complete all-impact claims |
| required_metadata | All required qualifiers; native references; supplier versions; original/remaining ledgers; Q; periods/sites; allocation and treatment status |
| required_quality_disclosure | Unresolved flow/property/unit identities; missing original/supplier inventory; drivers and sensitivity; skipped checks; SCI GHG scope versus all-impact inventory |
| update_trigger | Content/version or grant changes; revised original beneficiaries; capacity/life change; new primary data; actual treatment replacing scenario; supplier boundary/factor change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | `official_guidance` | UNSD CPC Version3.0 Explanatory Notes,30June2025, PDF396,401–403. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Parent733 and leaf73312 product boundary and exclusions only; does not support quantities, allocation drivers, lifetimes or empirical recipes. |
| `gsf-sci-1-1-0` | `method_factor` | Green Software Foundation, Software Carbon Intensity Specification1.1.0. https://sci.greensoftware.foundation/ | Operational software GHG submodel: reserved energy, hardware resource/time shares, supporting systems and functional-unit compatibility. Not all-impact licensing/original-content authority; examples and linked standards not adopted. Authored ledger extensions require independent review. |
