---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-r-and-d-products
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Licensing services for the right to use R&D products


## 1. Scope and Applicability

This category covers licensing the right to exploit outcomes of R&D: constitutions/compositions of matter, processes, mechanisms, electrical/electronic circuits and devices, pharmaceutical formulations, and artificially developed living varieties. It is independent of brand and patent status. A patented circuit is one possible case, not the category boundary. [Source: `un-cpc3-2025`, full group733 and subclass73330.]

Exclude performing R&D as the purchased service (811), limited end-user rights bundled with a product, legal drafting/certification (82130), industrial-rights administration (85999), film-rights management (96140), artistic-rights management (96290), and the separate production of licensee goods unless a declared responsibility makes an identified activity part of this grant. A purchased 811 research service can be upstream evidence for an original, while the output of this PCR remains the licensing service.

Screen the actual contract and primary activity evidence across all six functional strata above: dry/computational design; material synthesis and analytical testing; mechanical prototyping; circuit fabrication/testing; chemical/biological pharmaceutical development; and living-variety breeding, propagation and preservation. Physical research, failed trials, prototypes, cold storage, test specimens, support and future duties cannot be assumed absent because rights are intangible. The cards below are conditional atomic examples, not a complete technology recipe; add each actual substance, material, fuel, emission and route before a study can be complete.

The native routing, history and conservation algorithms in this candidate are authored foreground collection rules, not equations supplied by the sources. WIPO2015 supplies historical business/function context for distinct grants, unfinished development, delivery, territory, support and updates only; it supplies no LCA factor, empirical recipe, life, default unit, legal conclusion or current jurisdictional authority. Unsupported method relationships remain manual review.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-r-and-d-products |
| classification_refs | CPC 3.0:73330; classification is scope evidence, not identity |
| covered_products | R&D-output exploitation rights across matter, processes, mechanisms, circuits/devices, pharmaceutical formulations and artificially developed living varieties |
| excluded_products | Standalone R&D execution; goods sales; limited end-user product licences; legal and rights-management services; separate licensee manufacture |
| representative_product | One comparable, accepted right-to-use package for a precisely identified R&D outcome and full declared licence term |
| production_route | Original provenance and source routing → grant/delivery acceptance → complete support/preservation obligations → actual and future treatment reconciliation |
| market_state | Business exploitation permission; declared complete or unfinished technology and acceptance status; no assumed product mass |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Grant the documented right to use a named R&D output; technology transfer, samples and support only when included |
| How much | 1 comparable accepted rights package; foreground output Q>0 Item(s) is measured accepted package-equivalents |
| How well | Match object/version, permitted acts/field, territory, exclusivity, acceptance specification and disclosed residual obligations |
| How long or cycle | Full explicitly dated grant term and all included post-term obligations; reporting cutoff does not erase future duties |
| reference_flow_link | right_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted R&D-output licensing rights package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | object and invention/version; included right acts and field of use; territory and exclusivity; grant start/end; acceptance evidence and Q equivalence definition; complete support/development/preservation duties and dates; original vintages/provenance; allocation drivers and all beneficiaries; supplier native references/overlaps; waste stage/fate and historical Q; actual/scenario/pending status; evidence gaps |

Acceptance counts delivery of the rights grant, not completion of every continuing duty; the full-term dataset must retain those future duties as scenarios/pending, and cannot claim a fully actual complete service. All qualifiers are required in the foreground package metadata. Count support does not identify the unresolved service product flow. Incomplete term/duties or unverified output identity must be disclosed.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `m_reference` | Reference output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q is measured accepted equivalent rights packages; match functional qualifiers before summing. Failed/revoked/unissued rights are not completed output, but their attributed activities remain in the responsible numerator. Q=0 cannot be normalized. |
| `m_native` | Every source exchange | Role-specific native property | role-specific native unit | Only compatible new purchase quantity x and supplier R share a native unit, and x/R is a dimensionless invocation. Direct emissions/waste kg, accepted output and carried stock-vector releases have no new supplier expansion. Preserve their native coordinates, route history and final own Q once. |
| `m_energy` | Electricity rows | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Owning protocols collect raw kWh and convert E_MJ=3.6 E_kWh once; supplier R must match MJ and the supply boundary. No supplier factor is established by flow UUID. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Named original vintages plus current grant cohort, full contractual duties and known opening stock/assets/waste; source-owned predecessor inventories required |
| starting_condition_role | Foreground bookkeeping boundary; it does not make earlier research or opening stock burden-free |
| product_classification_scope | R&D output exploitation rights; distinguish source production and licensee manufacture |
| recursive_input_rule | Record a purchased predecessor licence as one bounded native supplier exchange with explicit rights object, provenance, R and vector; do not recursively invent its original or include the same activity twice |
| upstream_dataset_requirement | Need matched native supplier inventory for each component/service/material/asset; unavailable production remains a disclosed gap, not zero |
| disclosure | State included original creation, current development, support, biological maintenance, travel, infrastructure, wastes, complete future duties, exclusions and overlaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `b_scope` | All grants | Use full UN733 parent and73330 leaf. Separate pure grant, separate R&D execution, management/legal services and downstream manufacturing; contract-linked physical activity is screened individually. | `un-cpc3-2025`; `wipo-stl-2015` |
| `b_route` | Each native source interval | Before rights-beneficiary allocation, assign exclusive route IDs to original_vintage:v, current_duty:d, other, failed/idle and residual. Document causal responsibility and all beneficiaries; no infrastructure exchange may enter an original and also post directly to its grant. Supplier-inclusive operations/materials/assets are excluded from duplicate direct rows. |  |
| `b_future` | Included duties | Keep the entire actual contractual future event list through duty_end, including updates, training, samples, variety preservation and final waste duties. Scenarios, pending stages and actual completions are distinct. Unknown quantities/routes remain incomplete; a present reporting period or lifetime amortization shortcut cannot cancel them. | `un-cpc3-2025`; `wipo-stl-2015` |
| `b_chemistry` | Physical routes | The named cards apply only to measured actual chemistry/technology. Add every actual ingredient, acid/base, precursor, fuel, packaging, specimen, waste and elementary species separately. No default ethanol route for every pharmaceutical, or agar route for every living variety. Require actual supplier/plant technology and treatment-stage evidence. |  |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `original` | Original creation and vintage assembly | conditional | Creation, purchased R&D or components and testing causally responsible for this original; map all beneficiaries before licensing shares. | Foreground responsibility ledger | Q accepted equivalent packages |
| `grant` | Grant and accepted delivery | required | Rights register, documented permitted exploitation and acceptance for comparable packages. | Foreground responsibility ledger | Q accepted equivalent packages |
| `support` | Contractual support and preservation | conditional | Include complete included duties, training, maintenance, cultivation/preservation, changes and end events across the declared contract term. | Foreground responsibility ledger | Q accepted equivalent packages |
| `assets` | Shared infrastructure and reusable assets | conditional | Actual source-owned activities and assets; separate original-vintage and current-duty routes. | Foreground responsibility ledger | Q accepted equivalent packages |
| `treatment` | Characterized waste treatment and obligations | conditional | Actual included waste duties, named stage and full future event list; incomplete downstream fate remains pending. | Foreground responsibility ledger | Q accepted equivalent packages |

### Process: Original creation and vintage assembly (`original`)

#### Inputs

##### Product flows

###### Alternating current (`original_electricity`)

Only metered research, design, synthesis, prototyping, testing or cultivation causally belonging to the named original vintage. Distinguish original creation from current contracted development.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: cp_original_electricity retains measured native purchase x and compatible supplier R; route x_kr=x beta_kr before exactly one B_kr=(x_kr/R)V expansion. Original routes enter J_v only and use a_original remaining withdrawals; current-duty routes enter only their own ledgers. Normalize each disjoint final owned contribution by its own Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_original_electricity`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_original_electricity)
  - Upper: max(H_original_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for original_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ethanol, anhydrous (`ethanol`)

Only actual identified ethanol synthesis, extraction or cleaning reagent in a matter-composition, process or pharmaceutical research route; purity and measured mass required.

- Selected flow: Ethanol, anhydrous
- Flow property / unit: Mass / kg
- Amount rule: cp_ethanol keeps physical q_use/q_loss separate from M_rem_open and C_open. Under a_stock release C_use/C_loss directly to the owned vintage/duty; do not re-expand physical withdrawal or released vector. Retain the matching manufacturing-equivalent native m and original non-unit R only as history/equivalence evidence; final owned share divides by Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

###### Stainless steel 304 sheet (`steel`)

Only weighed 304 sheet actually consumed or irreversibly lost in mechanical prototype work; reusable rig is a separate asset, not consumable sheet.

- Selected flow: Stainless steel 304 sheet
- Flow property / unit: Mass / kg
- Amount rule: cp_steel keeps physical q_use/q_loss separate from M_rem_open and C_open. Under a_stock release C_use/C_loss directly to the owned vintage/duty; do not re-expand physical withdrawal or released vector. Retain the matching manufacturing-equivalent native m and original non-unit R only as history/equivalence evidence; final owned share divides by Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steel`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

###### Single-crystal silicon wafer, unprocessed (`silicon`)

Only actual circuit/device research using an unprocessed wafer; retain measured mass, diameter and thickness; no generic wafer mass. Other dopants, resist and etchants require separate chemical cards.

- Selected flow: Single-crystal silicon wafer, unprocessed
- Flow property / unit: Mass / kg
- Amount rule: cp_silicon keeps physical q_use/q_loss separate from M_rem_open and C_open. Under a_stock release C_use/C_loss directly to the owned vintage/duty; do not re-expand physical withdrawal or released vector. Retain the matching manufacturing-equivalent native m and original non-unit R only as history/equivalence evidence; final owned share divides by Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_silicon`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

###### D-glucose, anhydrous (`glucose`)

Only measured glucose in the recorded cultivation or biological pharmaceutical route; distinguish substrate input from living output and carbon fate.

- Selected flow: D-glucose, anhydrous
- Flow property / unit: Mass / kg
- Amount rule: cp_glucose keeps physical q_use/q_loss separate from M_rem_open and C_open. Under a_stock release C_use/C_loss directly to the owned vintage/duty; do not re-expand physical withdrawal or released vector. Retain the matching manufacturing-equivalent native m and original non-unit R only as history/equivalence evidence; final owned share divides by Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_glucose`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

###### Agar powder (`agar`)

Only weighed agar actually used in recorded artificial-variety culture; other salts, growth regulators and media ingredients are separate actual chemical cards.

- Selected flow: Agar powder
- Flow property / unit: Mass / kg
- Amount rule: cp_agar keeps physical q_use/q_loss separate from M_rem_open and C_open. Under a_stock release C_use/C_loss directly to the owned vintage/duty; do not re-expand physical withdrawal or released vector. Retain the matching manufacturing-equivalent native m and original non-unit R only as history/equivalence evidence; final owned share divides by Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_agar`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

###### Deionized water (`water`)

Only measured laboratory make-up water; distinguish recirculation, discharge, retained culture and evaporation with boundary-matched records.

- Selected flow: Deionized water
- Flow property / unit: Mass / kg
- Amount rule: cp_water retains measured native purchase x and compatible supplier R; route x_kr=x beta_kr before exactly one B_kr=(x_kr/R)V expansion. Original routes enter J_v only and use a_original remaining withdrawals; current-duty routes enter only their own ledgers. Normalize each disjoint final owned contribution by its own Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen, liquid (`nitrogen`)

Only weighed liquid nitrogen for actual preservation of artificially developed varieties or biological material; capture storage boil-off separately with measured species and fate if in scope.

- Selected flow: Nitrogen, liquid
- Flow property / unit: Mass / kg
- Amount rule: cp_nitrogen keeps physical q_use/q_loss separate from M_rem_open and C_open. Under a_stock release C_use/C_loss directly to the owned vintage/duty; do not re-expand physical withdrawal or released vector. Retain the matching manufacturing-equivalent native m and original non-unit R only as history/equivalence evidence; final owned share divides by Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_nitrogen`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

#### Outputs

##### Waste flows

###### Spent aqueous ethanol solution (`ethanol_waste`)

Only weighed research solvent waste; retain ethanol/water/contaminant composition, original generator vintage and generating duty/Q even when treatment occurs later.

- Selected flow: Spent aqueous ethanol solution
- Flow property / unit: Mass / kg
- Amount rule: Route measured generated/custody lot kg directly as W_kr, preserving lot composition, physical mass balance and original generating responsibility/Q; no supplier expansion or implied emissions/treatment. Attributed original W coordinates use cp_original_vintage_history without changing custody totals; purchased completed treatment is a separate service row.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol_waste`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ethanol_waste)
  - Upper: max(H_ethanol_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ethanol_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded agar plant-tissue culture (`culture_waste`)

Only actual cultivar research waste, retaining moisture, biomass, agar and biological hazard characterization; no assumed universal deactivation route.

- Selected flow: Discarded agar plant-tissue culture
- Flow property / unit: Mass / kg
- Amount rule: Route measured generated/custody lot kg directly as W_kr, preserving lot composition, physical mass balance and original generating responsibility/Q; no supplier expansion or implied emissions/treatment. Attributed original W coordinates use cp_original_vintage_history without changing custody totals; purchased completed treatment is a separate service row.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_culture_waste`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_culture_waste)
  - Upper: max(H_culture_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for culture_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Grant and accepted delivery (`grant`)

#### Inputs

##### Product flows

###### Alternating current (`grant_electricity`)

Only actual entitlement, documentation transfer and acceptance jobs; count unsuccessful transfer energy in the numerator while failed grants do not enlarge Q.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: cp_grant_electricity retains measured native purchase x and compatible supplier R; route x_kr=x beta_kr before exactly one B_kr=(x_kr/R)V expansion. Original routes enter J_v only and use a_original remaining withdrawals; current-duty routes enter only their own ledgers. Normalize each disjoint final owned contribution by its own Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_grant_electricity`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_grant_electricity)
  - Upper: max(H_grant_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for grant_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated printing paper (`paper`)

Only measured printed technical documentation furnished under the grant; electronic-only delivery may demonstrate absence.

- Selected flow: Uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: cp_paper keeps physical q_use/q_loss separate from M_rem_open and C_open. Under a_stock release C_use/C_loss directly to the owned vintage/duty; do not re-expand physical withdrawal or released vector. Retain the matching manufacturing-equivalent native m and original non-unit R only as history/equivalence evidence; final owned share divides by Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

#### Outputs

##### Product flows

###### Accepted R&D-output licensing rights package (`right_output`)

Output Q counts accepted comparable licensing packages for the declared invention/version, grant scope, territory, quality and complete term. This unresolved service flow is not inferred from count-property identity.

- Selected flow: Accepted R&D-output licensing rights package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_right_output`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Contractual support and preservation (`support`)

#### Inputs

##### Product flows

###### Alternating current (`support_electricity`)

Only actual contract-owned training, test assistance, documentation updates, new release delivery or preservation monitoring. Future included duties remain separately scenario/pending through duty_end.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: cp_support_electricity retains measured native purchase x and compatible supplier R; route x_kr=x beta_kr before exactly one B_kr=(x_kr/R)V expansion. Original routes enter J_v only and use a_original remaining withdrawals; current-duty routes enter only their own ledgers. Normalize each disjoint final owned contribution by its own Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_support_electricity`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger transport by electric intercity rail (`rail`)

Only actual staff journeys for included technology training/support, using passenger itinerary distance and declared travel class; no royalty-to-travel factor.

- Selected flow: Passenger transport by electric intercity rail
- Flow property / unit: Passenger distance / person-km
- Amount rule: cp_rail retains measured native purchase x and compatible supplier R; route x_kr=x beta_kr before exactly one B_kr=(x_kr/R)V expansion. Original routes enter J_v only and use a_original remaining withdrawals; current-duty routes enter only their own ledgers. Normalize each disjoint final owned contribution by its own Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

### Process: Shared infrastructure and reusable assets (`assets`)

#### Inputs

##### Product flows

###### Alternating current (`infra_electricity`)

Only measured shared laboratory, office, preservation-room or IT electricity; subtract submeter scope overlap before allocation, not all departmental energy to licensing.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: cp_infra_electricity retains measured native purchase x and compatible supplier R; route x_kr=x beta_kr before exactly one B_kr=(x_kr/R)V expansion. Original routes enter J_v only and use a_original remaining withdrawals; current-duty routes enter only their own ledgers. Normalize each disjoint final owned contribution by its own Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_infra_electricity`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_infra_electricity)
  - Upper: max(H_infra_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for infra_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Engineering workstation, specified configuration (`workstation`)

Only actual reusable configured workstation supporting design, documentation or grant duties, with its own supplier inventory and full historical/remaining native ledger.

- Selected flow: Engineering workstation, specified configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Apply own a_assets remaining-native/remaining-vector history. Post n_r and its preserved B_r route once; a compatible unchanged supplier n_r/R_h expansion is an alternative equality representation of B_r, never an added call. Route original shares through cp_original_vintage_history; final owned share divides by Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_workstation`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

###### Laboratory centrifuge, specified configuration (`centrifuge`)

Only actual reusable centrifuge supporting formulation/cultivation research or an included support duty; own capacity and history cannot be borrowed from workstation.

- Selected flow: Laboratory centrifuge, specified configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Apply own a_assets remaining-native/remaining-vector history. Post n_r and its preserved B_r route once; a compatible unchanged supplier n_r/R_h expansion is an alternative equality representation of B_r, never an added call. Route original shares through cp_original_vintage_history; final owned share divides by Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_centrifuge`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

###### Replacement centrifuge rotor, specified configuration (`rotor`)

Only an actual independently acquired reusable replacement rotor, with separate acquisition, fit, native R and use history; exclude rotor already inside the original centrifuge inventory.

- Selected flow: Replacement centrifuge rotor, specified configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Apply own a_assets remaining-native/remaining-vector history. Post n_r and its preserved B_r route once; a compatible unchanged supplier n_r/R_h expansion is an alternative equality representation of B_r, never an added call. Route original shares through cp_original_vintage_history; final owned share divides by Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rotor`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

#### Outputs

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane to air (`r134a`)

Only a verified R134a-containing preservation unit with evidenced species-specific air release under c_nonco2. Equipment transfers, recovery, non-air fates and unexplained residual are not air release; CO2 stoichiometry is inapplicable.

- Selected flow: 1,1,1,2-Tetrafluoroethane to air
- Flow property / unit: Mass / kg
- Amount rule: Measure species/compartment air loss in kg; route native G_kr=x_kg beta_kr directly. No supplier reference or expansion. An original route carries this G coordinate through cp_original_vintage_history; a current-duty route normalizes actual owned kg by its own Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_r134a`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a)
  - Upper: max(H_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Characterized waste treatment and obligations (`treatment`)

#### Inputs

##### Product flows

###### Rectification treatment of spent aqueous ethanol (`ethanol_recovery`)

Conditional named operator rectification stage for characterized compatible solvent lot, using actual completed feed kg and supplier R_t in kg feed. Receipt is not completion; recovered distillate and contaminated bottoms require downstream fate records.

- Selected flow: Rectification treatment of spent aqueous ethanol
- Flow property / unit: Mass / kg
- Amount rule: cp_ethanol_recovery retains measured native purchase x and compatible supplier R; route x_kr=x beta_kr before exactly one B_kr=(x_kr/R)V expansion. Original routes enter J_v only and use a_original remaining withdrawals; current-duty routes enter only their own ledgers. Normalize each disjoint final owned contribution by its own Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ethanol_recovery`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

###### Steam deactivation treatment of agar plant-tissue culture (`culture_deactivation`)

Conditional validated operator steam deactivation stage for a characterized compatible culture lot; retain actual time/temperature/load verification, no invented default cycle. Deactivation does not establish final disposal.

- Selected flow: Steam deactivation treatment of agar plant-tissue culture
- Flow property / unit: Mass / kg
- Amount rule: cp_culture_deactivation retains measured native purchase x and compatible supplier R; route x_kr=x beta_kr before exactly one B_kr=(x_kr/R)V expansion. Original routes enter J_v only and use a_original remaining withdrawals; current-duty routes enter only their own ledgers. Normalize each disjoint final owned contribution by its own Q once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_culture_deactivation`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`

###### Dedicated aqueous-ethanol rectification capacity reservation (`dedicated_capacity`)

Only a separately acquired durable fixed capacity obligation with its own native L0/R_t and supplier fixed-capacity vector, independent of variable operation per kg. A mere present treatment invoice cannot become a lifetime asset; unsupported contract or split leaves this route unavailable.

- Selected flow: Dedicated aqueous-ethanol rectification capacity reservation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Apply independent a_obligation native L0/R_t and remaining fixed vector T_rem. Actual l_r/T_r posts once; an equivalent supplier representation is not a second call. Preserve own capacity/history and original Q; no duplication of separately completed variable treatment.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_dedicated_capacity`
- Sources: `un-cpc3-2025`; `wipo-stl-2015`


## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `a_two_stages` | Disjoint sources and rights | Classify each source by ledger_role. For a new product/service purchase only, route measured native x_kr=x_k beta_kr before the one compatible supplier expansion B_kr=(x_kr/R_k)V_k. Stock-carried routes use a_stock direct vector release, not another expansion. Measured elementary emissions route species/compartment kg directly as G_kr; physical waste generation/custody routes characterized lot kg directly as W_kr, separate from purchased completed treatment. Reference output is Q/Q=1 without supplier R or expansion. Exclusive beta shares sum to1 including other/failed/idle/residual. Unique transfer_id(source,interval,role,route,vintage/duty,version) prevents reposting. Original routes assemble J_v=(B_v,G_v,W_v), keeping expanded upstream inventory, direct species emissions and waste responsibility coordinates distinct; current-duty routes enter only their own ledgers. The second stage withdraws only opening remaining J_rem_open under a_original and cp_original_vintage_history; never theta times original J_v. Sum disjoint actual withdrawals and current-duty coordinates, then divide each by its own Q once. Physical custody events remain immutable and are not emissions merely because W is allocated. |  |
| `a_original` | Non-rival originals | Own the original ledger under cp_original_vintage_history: original J_v=(B_v,G_v,W_v); prior actual P_open_v; opening remainder J_rem_open=J_v-P_open_v. In a supported remaining-driver plan record D_rem_open>0, actual realized d_vj for every current/internal/free/nonlicensing/failed/idle/retired beneficiary and future reserved d_vf; their sum must equal D_rem_open. theta_vj=d_vj/D_rem_open is a fraction of OPENING REMAINDER, and new actual withdrawal DeltaJ_vj=theta_vj J_rem_open componentwise, not theta_vj J_v. P_close_v=P_open_v+sum_actual DeltaJ_vj; J_rem_close=J_rem_open-sum_actual DeltaJ_vj. Future reservations F_vf=(d_vf/D_rem_open)J_rem_open are inside J_rem_close and never also actual posts. Subsequent realization consumes its identified reservation once using that later opening remainder and driver basis. Prospective revisions affect only remaining inventory/driver plan; preserve prior posts and explicitly retire unused residual. Original and closing ledgers distinguish B, each species/compartment G and each waste lot/stage W; attributed W shares do not alter custody kg. Unlimited rights or unknown future beneficiaries cannot establish a fabricated finite driver basis; unsupported theta/history stays manual review. New development is a new vintage or current duty, not a reset. | `un-cpc3-2025`; `wipo-stl-2015` |
| `a_assets` | Every reusable component | Store original native N0 [Item(s)], supplier R_h [Item(s)] and B0=(N0/R_h)V_h once; P_N and P_B record native/vector posts, N_rem=N0-P_N and B_rem=B0-P_B. Own original K0, interval use and revised K_rem use compatible resource-time; reconcile all users, failed/idle and retirement residual. For actual phase driver d_r, n_r=N_rem d_r/K_rem [Item(s)] and B_r=B_rem d_r/K_rem. n_r/R_h is a dimensionless invocation. Use that expansion only if unchanged uniform supplier inventory proves equality to B_r; otherwise preserve vector history. No N0 reset after life revision. Each rotor, rig and preservation device needs its own collection/history and cannot borrow parent capacity. Future usage reserves, then posts once when actual. |  |
| `a_stock` | Consumables and opening stock | Use the direct-carried-vector route for every material lot. Physical opening q_open+receipts=consumed q_use+irreversible unused loss q_loss+closing q_close. A new receipt establishes its own original manufacturing inventory ONCE from native M0/R_s and V_s; do not add a live supplier call on subsequent old-stock withdrawal. Keep original manufacturing-equivalent native M0, prior posted P_M, unposted M_rem_open=M0-P_M and original/posted/carried vectors B0/P_B/C_open. These manufacturing-equivalent kg are ledger quantities, not the physical stock kg. For a proven uniform opening lot with no receipt, f_use=q_use/q_open and f_loss=q_loss/q_open; m_use=M_rem_open f_use, m_loss=M_rem_open f_loss, m_close=M_rem_open(1-f_use-f_loss); release C_use=C_open f_use and C_loss=C_open f_loss directly, with C_close=C_open-C_use-C_loss. Preserve historical P_M/P_B; add only m_use+m_loss and C_use+C_loss to new posts, retaining closing remainder. Route the released vectors to responsible vintage/duty before second-stage withdrawal; report physical use/loss separately, never expand q_use+q_loss. m/R_s times unchanged V_s may prove equivalence only as a diagnostic, not an additional inventory call. Multiple receipts/nonuniform lots require separate identified sublots, not averaging an unsupported history. Unknown original/posted/carried history remains a gap; irreversible unused loss keeps its responsible beneficiaries. |  |
| `a_treatment` | Waste and contractual events | Keep generation, storage, dispatch, operator receipt, named stage completion and terminal fate distinct. Original generating vintage/duty and historical Q remain attached to stored waste. Event actual replaces its scenario, or a versioned delta V_actual-V_scenario posts once under original Q; record complete remaining future events. Current operating treatment receives its actual input only and cannot acquire arbitrary equipment/original lifetime shares. No automatic recovery credit; each recovered output has mass, quality, owner and separate boundary decision. |  |
| `a_obligation` | Independent durable treatment capacity only | Only proven fixed-capacity contractual inventory separate from variable completed operation can use native L0 [Item(s)], R_t [Item(s)], original T0=(L0/R_t)V_fixed and historical P_L/P_T. L_rem=L0-P_L, T_rem=T0-P_T; its own kg-capacity C_rem and actual beneficiary driver g_r give l_r=L_rem g_r/C_rem [Item(s)], T_r=T_rem g_r/C_rem. Invocation l_r/R_t is dimensionless; all beneficiaries, idle/failed and retirement residual close C_rem and remaining history. Future reservations do not post; revise only remainder. Separate current kg treatment events and fixed reservation vectors with overlap keys. No proof of independent native obligation/inventory/capacity means unavailable amortization and full event-specific responsibility remains. |  |


## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

The source links on the cards establish category/function screening only. Their quantities and allocation/history equations come from these authored foreground protocols; neither UN nor WIPO supplies the physical recipe or algorithm. Every named process owns a separate protocol per row, including its native unit and complete source/period/beneficiary history.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_original_electricity` | `original` | `original_electricity` | Primary record plus attributable calculation | meter_id; raw_kWh_open/close; target_MJ; factor3.6; meter_scope; conversion_id; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Reconcile calibrated meter, job/room reservation and utility period; remove overlap with supplier-inclusive operations. Mandatory derivation and reconciliation before delivery: E_MJ=3.6×(kWh_close-kWh_open) once, with evidenced scope corrections; then route MJ before expansion. For new purchases only, allocate native x by beta and expand compatible supplier R exactly once. Original routes enter J_v only and use c_original remaining-ledger withdrawal; current routes enter their own duty only. Normalize the final owned contribution by Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw kWh → MJ | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_ethanol` | `original` | `ethanol` | Primary record plus attributable calculation | lot_id; identity/purity; physical_q_open/receipts/use/loss/close; M0_manufacturing_equivalent_native; original_R_s/unit; original_V_s; original_B0; P_M_prior; P_B_prior; M_rem_open; C_open; uniformity_evidence; f_use/f_loss; m_use/m_loss/m_close; C_use/C_loss/C_close; P_M_close/P_B_close; diagnostic_only_invocation; no_live_supply_call; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Weigh actual individual material lot; reconcile goods receipt, laboratory/prototype use and disposal; audit a_stock history. Mandatory derivation and reconciliation before delivery: For each identified uniform no-receipt sublot, q_open=q_use+q_loss+q_close; M_rem_open=M0-P_M; C_open=B0-P_B. m_use/loss=M_rem_open×q_use/loss/q_open and C_use/loss=C_open×q_use/loss/q_open. Add these new native-manufacture/vector posts once; m_close/C_close remain unposted. Record physical kg separately; use direct C releases without re-expanding physical q or m. A non-unit R_s is retained only for original acquisition/equivalence audit. Separate new receipts as new original-ledger sublots. Route direct C_use/C_loss with beta to owned original/current/other ledgers; only original coordinates undergo c_original remaining withdrawal, then each final owned path divides by its own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_steel` | `original` | `steel` | Primary record plus attributable calculation | lot_id; identity/purity; physical_q_open/receipts/use/loss/close; M0_manufacturing_equivalent_native; original_R_s/unit; original_V_s; original_B0; P_M_prior; P_B_prior; M_rem_open; C_open; uniformity_evidence; f_use/f_loss; m_use/m_loss/m_close; C_use/C_loss/C_close; P_M_close/P_B_close; diagnostic_only_invocation; no_live_supply_call; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Weigh actual individual material lot; reconcile goods receipt, laboratory/prototype use and disposal; audit a_stock history. Mandatory derivation and reconciliation before delivery: For each identified uniform no-receipt sublot, q_open=q_use+q_loss+q_close; M_rem_open=M0-P_M; C_open=B0-P_B. m_use/loss=M_rem_open×q_use/loss/q_open and C_use/loss=C_open×q_use/loss/q_open. Add these new native-manufacture/vector posts once; m_close/C_close remain unposted. Record physical kg separately; use direct C releases without re-expanding physical q or m. A non-unit R_s is retained only for original acquisition/equivalence audit. Separate new receipts as new original-ledger sublots. Route direct C_use/C_loss with beta to owned original/current/other ledgers; only original coordinates undergo c_original remaining withdrawal, then each final owned path divides by its own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_silicon` | `original` | `silicon` | Primary record plus attributable calculation | lot_id; identity/purity; physical_q_open/receipts/use/loss/close; M0_manufacturing_equivalent_native; original_R_s/unit; original_V_s; original_B0; P_M_prior; P_B_prior; M_rem_open; C_open; uniformity_evidence; f_use/f_loss; m_use/m_loss/m_close; C_use/C_loss/C_close; P_M_close/P_B_close; diagnostic_only_invocation; no_live_supply_call; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Weigh actual individual material lot; reconcile goods receipt, laboratory/prototype use and disposal; audit a_stock history. Mandatory derivation and reconciliation before delivery: For each identified uniform no-receipt sublot, q_open=q_use+q_loss+q_close; M_rem_open=M0-P_M; C_open=B0-P_B. m_use/loss=M_rem_open×q_use/loss/q_open and C_use/loss=C_open×q_use/loss/q_open. Add these new native-manufacture/vector posts once; m_close/C_close remain unposted. Record physical kg separately; use direct C releases without re-expanding physical q or m. A non-unit R_s is retained only for original acquisition/equivalence audit. Separate new receipts as new original-ledger sublots. Route direct C_use/C_loss with beta to owned original/current/other ledgers; only original coordinates undergo c_original remaining withdrawal, then each final owned path divides by its own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_glucose` | `original` | `glucose` | Primary record plus attributable calculation | lot_id; identity/purity; physical_q_open/receipts/use/loss/close; M0_manufacturing_equivalent_native; original_R_s/unit; original_V_s; original_B0; P_M_prior; P_B_prior; M_rem_open; C_open; uniformity_evidence; f_use/f_loss; m_use/m_loss/m_close; C_use/C_loss/C_close; P_M_close/P_B_close; diagnostic_only_invocation; no_live_supply_call; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Weigh actual individual material lot; reconcile goods receipt, laboratory/prototype use and disposal; audit a_stock history. Mandatory derivation and reconciliation before delivery: For each identified uniform no-receipt sublot, q_open=q_use+q_loss+q_close; M_rem_open=M0-P_M; C_open=B0-P_B. m_use/loss=M_rem_open×q_use/loss/q_open and C_use/loss=C_open×q_use/loss/q_open. Add these new native-manufacture/vector posts once; m_close/C_close remain unposted. Record physical kg separately; use direct C releases without re-expanding physical q or m. A non-unit R_s is retained only for original acquisition/equivalence audit. Separate new receipts as new original-ledger sublots. Route direct C_use/C_loss with beta to owned original/current/other ledgers; only original coordinates undergo c_original remaining withdrawal, then each final owned path divides by its own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_agar` | `original` | `agar` | Primary record plus attributable calculation | lot_id; identity/purity; physical_q_open/receipts/use/loss/close; M0_manufacturing_equivalent_native; original_R_s/unit; original_V_s; original_B0; P_M_prior; P_B_prior; M_rem_open; C_open; uniformity_evidence; f_use/f_loss; m_use/m_loss/m_close; C_use/C_loss/C_close; P_M_close/P_B_close; diagnostic_only_invocation; no_live_supply_call; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Weigh actual individual material lot; reconcile goods receipt, laboratory/prototype use and disposal; audit a_stock history. Mandatory derivation and reconciliation before delivery: For each identified uniform no-receipt sublot, q_open=q_use+q_loss+q_close; M_rem_open=M0-P_M; C_open=B0-P_B. m_use/loss=M_rem_open×q_use/loss/q_open and C_use/loss=C_open×q_use/loss/q_open. Add these new native-manufacture/vector posts once; m_close/C_close remain unposted. Record physical kg separately; use direct C releases without re-expanding physical q or m. A non-unit R_s is retained only for original acquisition/equivalence audit. Separate new receipts as new original-ledger sublots. Route direct C_use/C_loss with beta to owned original/current/other ledgers; only original coordinates undergo c_original remaining withdrawal, then each final owned path divides by its own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_water` | `original` | `water` | Primary record plus attributable calculation | water_meter; withdrawal; return/discharge; evaporation; retained; opening/closing; density_if_volume; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Read water mass meter or volume meter with measured temperature/density; reconcile reservoir and culture records. Mandatory derivation and reconciliation before delivery: Opening+withdrawal=return/discharge+evaporation+retained+closing; do not count recirculation twice. For new purchases only, allocate native x by beta and expand compatible supplier R exactly once. Original routes enter J_v only and use c_original remaining-ledger withdrawal; current routes enter their own duty only. Normalize the final owned contribution by Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; raw volume only with density | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_nitrogen` | `original` | `nitrogen` | Primary record plus attributable calculation | lot_id; identity/purity; physical_q_open/receipts/use/loss/close; M0_manufacturing_equivalent_native; original_R_s/unit; original_V_s; original_B0; P_M_prior; P_B_prior; M_rem_open; C_open; uniformity_evidence; f_use/f_loss; m_use/m_loss/m_close; C_use/C_loss/C_close; P_M_close/P_B_close; diagnostic_only_invocation; no_live_supply_call; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Weigh actual individual material lot; reconcile goods receipt, laboratory/prototype use and disposal; audit a_stock history. Mandatory derivation and reconciliation before delivery: For each identified uniform no-receipt sublot, q_open=q_use+q_loss+q_close; M_rem_open=M0-P_M; C_open=B0-P_B. m_use/loss=M_rem_open×q_use/loss/q_open and C_use/loss=C_open×q_use/loss/q_open. Add these new native-manufacture/vector posts once; m_close/C_close remain unposted. Record physical kg separately; use direct C releases without re-expanding physical q or m. A non-unit R_s is retained only for original acquisition/equivalence audit. Separate new receipts as new original-ledger sublots. Route direct C_use/C_loss with beta to owned original/current/other ledgers; only original coordinates undergo c_original remaining withdrawal, then each final owned path divides by its own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_grant_electricity` | `grant` | `grant_electricity` | Primary record plus attributable calculation | meter_id; raw_kWh_open/close; target_MJ; factor3.6; meter_scope; conversion_id; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Reconcile calibrated meter, job/room reservation and utility period; remove overlap with supplier-inclusive operations. Mandatory derivation and reconciliation before delivery: E_MJ=3.6×(kWh_close-kWh_open) once, with evidenced scope corrections; then route MJ before expansion. For new purchases only, allocate native x by beta and expand compatible supplier R exactly once. Original routes enter J_v only and use c_original remaining-ledger withdrawal; current routes enter their own duty only. Normalize the final owned contribution by Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw kWh → MJ | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_paper` | `grant` | `paper` | Primary record plus attributable calculation | lot_id; identity/purity; physical_q_open/receipts/use/loss/close; M0_manufacturing_equivalent_native; original_R_s/unit; original_V_s; original_B0; P_M_prior; P_B_prior; M_rem_open; C_open; uniformity_evidence; f_use/f_loss; m_use/m_loss/m_close; C_use/C_loss/C_close; P_M_close/P_B_close; diagnostic_only_invocation; no_live_supply_call; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Weigh actual individual material lot; reconcile goods receipt, laboratory/prototype use and disposal; audit a_stock history. Mandatory derivation and reconciliation before delivery: For each identified uniform no-receipt sublot, q_open=q_use+q_loss+q_close; M_rem_open=M0-P_M; C_open=B0-P_B. m_use/loss=M_rem_open×q_use/loss/q_open and C_use/loss=C_open×q_use/loss/q_open. Add these new native-manufacture/vector posts once; m_close/C_close remain unposted. Record physical kg separately; use direct C releases without re-expanding physical q or m. A non-unit R_s is retained only for original acquisition/equivalence audit. Separate new receipts as new original-ledger sublots. Route direct C_use/C_loss with beta to owned original/current/other ledgers; only original coordinates undergo c_original remaining withdrawal, then each final owned path divides by its own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_right_output` | `grant` | `right_output` | Primary record plus attributable calculation | contract_id; invention/version; rights/territory/exclusivity; term; accepted_Q_Item(s); failed/revoked; equivalence; future_event_list; output_id; no_supplier_expansion; output_owner; contract_id; Q; actual_vs_future_duties; no_purchase_route | Read signed rights schedule and accepted deliverables; reconcile original vintage, complete duty list and register; quantify no incompatible package together. | Item(s) | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | Q=sum accepted comparable grant equivalents; normalized output Q/Q=1 Item(s). No supplier reference, original withdrawal or supplier expansion applies to this reference output; future duties remain separately scenario/pending. | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_support_electricity` | `support` | `support_electricity` | Primary record plus attributable calculation | meter_id; raw_kWh_open/close; target_MJ; factor3.6; meter_scope; conversion_id; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Reconcile calibrated meter, job/room reservation and utility period; remove overlap with supplier-inclusive operations. Mandatory derivation and reconciliation before delivery: E_MJ=3.6×(kWh_close-kWh_open) once, with evidenced scope corrections; then route MJ before expansion. For new purchases only, allocate native x by beta and expand compatible supplier R exactly once. Original routes enter J_v only and use c_original remaining-ledger withdrawal; current routes enter their own duty only. Normalize the final owned contribution by Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw kWh → MJ | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_rail` | `support` | `rail` | Primary record plus attributable calculation | passenger_id; itinerary; actual_distance; class; purpose; duty_id; supplier_reference; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Reconcile ticket, attendance/training and actual route; count each passenger leg once; no invented occupancy conversion. Mandatory derivation and reconciliation before delivery: Sum actual passenger-km assigned to the owned duty; supplier R must use matching person-km, then allocate and normalize once. For new purchases only, allocate native x by beta and expand compatible supplier R exactly once. Original routes enter J_v only and use c_original remaining-ledger withdrawal; current routes enter their own duty only. Normalize the final owned contribution by Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | person-km | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_infra_electricity` | `assets` | `infra_electricity` | Primary record plus attributable calculation | meter_id; raw_kWh_open/close; target_MJ; factor3.6; meter_scope; conversion_id; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Reconcile calibrated meter, job/room reservation and utility period; remove overlap with supplier-inclusive operations. Mandatory derivation and reconciliation before delivery: E_MJ=3.6×(kWh_close-kWh_open) once, with evidenced scope corrections; then route MJ before expansion. For new purchases only, allocate native x by beta and expand compatible supplier R exactly once. Original routes enter J_v only and use c_original remaining-ledger withdrawal; current routes enter their own duty only. Normalize the final owned contribution by Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw kWh → MJ | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_workstation` | `assets` | `workstation` | Primary record plus attributable calculation | asset/component_id; configuration; N0_Item(s); R_h_Item(s); V_h; B0; K0; P_N; P_B; N_rem; B_rem; phase_K_rem; all_resource_time; idle/failed; future_reservations; retirement_residual; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Read acquisition and supplier configuration inventory; collect own scheduler/calibrated use logs and whole history of this asset/component; audit included components. Mandatory derivation and reconciliation before delivery: Apply a_assets using remaining native quantity and vector; sum all actual/idle/failed/retirement phase shares to compatible remaining capacity; no history reset or borrowed component capacity. Use preserved remaining-vector route only once; equivalent unchanged native/R representation is not an additional supplier call. Original routes use c_original and cp_original_vintage_history; current duty divides by own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); resource-hours driver | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_centrifuge` | `assets` | `centrifuge` | Primary record plus attributable calculation | asset/component_id; configuration; N0_Item(s); R_h_Item(s); V_h; B0; K0; P_N; P_B; N_rem; B_rem; phase_K_rem; all_resource_time; idle/failed; future_reservations; retirement_residual; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Read acquisition and supplier configuration inventory; collect own scheduler/calibrated use logs and whole history of this asset/component; audit included components. Mandatory derivation and reconciliation before delivery: Apply a_assets using remaining native quantity and vector; sum all actual/idle/failed/retirement phase shares to compatible remaining capacity; no history reset or borrowed component capacity. Use preserved remaining-vector route only once; equivalent unchanged native/R representation is not an additional supplier call. Original routes use c_original and cp_original_vintage_history; current duty divides by own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); resource-hours driver | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_rotor` | `assets` | `rotor` | Primary record plus attributable calculation | asset/component_id; configuration; N0_Item(s); R_h_Item(s); V_h; B0; K0; P_N; P_B; N_rem; B_rem; phase_K_rem; all_resource_time; idle/failed; future_reservations; retirement_residual; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Read acquisition and supplier configuration inventory; collect own scheduler/calibrated use logs and whole history of this asset/component; audit included components. Mandatory derivation and reconciliation before delivery: Apply a_assets using remaining native quantity and vector; sum all actual/idle/failed/retirement phase shares to compatible remaining capacity; no history reset or borrowed component capacity. Use preserved remaining-vector route only once; equivalent unchanged native/R representation is not an additional supplier call. Original routes use c_original and cp_original_vintage_history; current duty divides by own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); resource-hours driver | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_r134a` | `assets` | `r134a` | Primary record plus attributable calculation | species; compartment; opening_charge; additions; closing_charge; recovered_transfers; leak_log; uncertainty; native_emission_kg; G_coordinate; no_supplier_reference; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history; charged_equipment_in; charged_equipment_out; non_air_exits_transformation; independent_air_evidence; unexplained_residual; paired_transfer_id | Verify refrigerant label and species-specific charge/recovery weighings, maintenance evidence and ownership; exclude supplier-included leak. Reconcile c_nonco2 including equipment transfers and non-air fates; an unexplained difference blocks an air-emission inference. Mandatory derivation and reconciliation before delivery: Use only the evidenced air-release mass accepted under c_nonco2, excluding non-air fates and unexplained residual. Route species/compartment kg directly as G_kr=air_kg beta_kr, no R or supplier call. Original G uses c_original and cp_original_vintage_history; current G divides by own Q once. Preserve species identity and no duplicate supplier-inclusive leak. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_ethanol_waste` | `original` | `ethanol_waste` | Primary record plus attributable calculation | lot_id; composition; hazard; generator/vintage/duty; historical_Q; generated; opening/closing; dispatched; received; stage_complete; pending; downstream_fate; native_waste_kg; W_coordinate; no_supplier_reference; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Weigh generation and each custody transfer; read operator receipts and actual stage evidence; trace generator responsibility and old Q. Mandatory derivation and reconciliation before delivery: Close physical generator/operator custody balances under c_waste. Route characterized generation/custody kg directly as W_kr with original responsibility/Q; no R, supply expansion or inferred treatment/emission. Original W responsibility shares use c_original without changing physical custody; a separate purchased completed-stage treatment service has its own compatible R. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_culture_waste` | `original` | `culture_waste` | Primary record plus attributable calculation | lot_id; composition; hazard; generator/vintage/duty; historical_Q; generated; opening/closing; dispatched; received; stage_complete; pending; downstream_fate; native_waste_kg; W_coordinate; no_supplier_reference; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Weigh generation and each custody transfer; read operator receipts and actual stage evidence; trace generator responsibility and old Q. Mandatory derivation and reconciliation before delivery: Close physical generator/operator custody balances under c_waste. Route characterized generation/custody kg directly as W_kr with original responsibility/Q; no R, supply expansion or inferred treatment/emission. Original W responsibility shares use c_original without changing physical custody; a separate purchased completed-stage treatment service has its own compatible R. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_ethanol_recovery` | `treatment` | `ethanol_recovery` | Primary record plus attributable calculation | lot/composition; supplier/operator; stage; R_t_kg; completed_feed_kg; stage_receipt; pending; outputs/fate; original_Q; duty_start/end; all_future_events; scenario/actual/version/delta; overlap; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Match chemistry/hazard and actual operator technology; weigh actual completed stage feed; verify named stage evidence separately from receipt and terminal fate; retain all included future events. Mandatory derivation and reconciliation before delivery: Only completed feed/R_t expands actual stage vector. Pending and future quantities have separate scenario/missing vectors; replace matched scenario or post unique versioned delta once under original Q. For new purchases only, allocate native x by beta and expand compatible supplier R exactly once. Original routes enter J_v only and use c_original remaining-ledger withdrawal; current routes enter their own duty only. Normalize the final owned contribution by Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg completed feed; dimensionless invocation=kg/R_t_kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_culture_deactivation` | `treatment` | `culture_deactivation` | Primary record plus attributable calculation | lot/composition; supplier/operator; stage; R_t_kg; completed_feed_kg; stage_receipt; pending; outputs/fate; original_Q; duty_start/end; all_future_events; scenario/actual/version/delta; overlap; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Match chemistry/hazard and actual operator technology; weigh actual completed stage feed; verify named stage evidence separately from receipt and terminal fate; retain all included future events. Mandatory derivation and reconciliation before delivery: Only completed feed/R_t expands actual stage vector. Pending and future quantities have separate scenario/missing vectors; replace matched scenario or post unique versioned delta once under original Q. For new purchases only, allocate native x by beta and expand compatible supplier R exactly once. Original routes enter J_v only and use c_original remaining-ledger withdrawal; current routes enter their own duty only. Normalize the final owned contribution by Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg completed feed; dimensionless invocation=kg/R_t_kg | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_dedicated_capacity` | `treatment` | `dedicated_capacity` | Primary record plus attributable calculation | obligation_id; signed_scope; L0_Item(s); R_t_Item(s); V_fixed; T0; original_C0_kg; P_L; P_T; L_rem; T_rem; phase_C_rem_kg; own_g_r_kg; all_beneficiaries; fixed_variable_overlap; future_reserved; retirement; source_id; interval_start/end; ledger_role; route_id/kind; vintage_id/duty_id; transfer_id; beta; all_beneficiaries; actual_vs_future_reserved; Q_owner; overlap_key; original_history_protocol=cp_original_vintage_history | Read independently acquired fixed-capacity obligation and separately scoped supplier inventory, own capacity/use and historical records; no generic treatment invoice substitution. Mandatory derivation and reconciliation before delivery: Apply a_obligation only with proven independent native quantities, R and fixed vector. Close historical+actual+future unposted+residual; variable treatment events and full future duties remain separate. Use preserved remaining-vector route only once; equivalent unchanged native/R representation is not an additional supplier call. Original routes use c_original and cp_original_vintage_history; current duty divides by own Q once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); own kg-capacity driver | Each lot/event and interval close | Original creation/history plus full declared contract term and future duties | Named supplier/site/configuration and responsible vintage/duty | per reference flow | Signed/calibrated records, supplier inventory boundary, duplicate audit, historical/carried/scenario trace and uncertainty |
| `cp_original_vintage_history` | `original` | original_vintage_beneficiary_withdrawal | Versioned original ledger and actual beneficiary record | vintage_id; disjoint_transfer_ids; J_v_B_G_W; P_open_v; J_rem_open; remaining_plan_version; D_rem_open; actual_d_vj_by_all_beneficiaries; future_d_vf; theta; DeltaJ_actual; P_close_v; J_rem_close; F_future_inside_remainder; realization_id; retirement_residual; physical_custody_lot_links; own_Q; no_current_route_overlap | Reconcile the named original register, source-route transfers, prior beneficiary posts and supported remaining-driver plan against actual grant/internal/failed/idle events; preserve future reservations and immutable custody links. | B vector native coordinates; G species/compartment kg; W characterized lot/stage kg; supported driver unit; Item(s) Q | Every realization and prospective revision | Original establishment through all actual/future beneficiary events | Named vintage and full beneficiary register | J_rem_open=J_v-P_open_v; theta_vj=d_vj/D_rem_open; DeltaJ_vj=theta_vj J_rem_open; P_close_v=P_open_v+sum_actual DeltaJ_vj; J_rem_close=J_rem_open-sum_actual DeltaJ_vj; future F_vf=(d_vf/D_rem_open)J_rem_open remains unposted inside J_rem_close. Require sum_actual d_vj+sum_future d_vf=D_rem_open. Apply componentwise to B, every G species/compartment and W lot/stage, preserving physical custody; use cp_original_vintage_history. | Hash-bound source transfers, historical posts, actual acceptance/use, driver support and conserved closing ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `c_native` | Each collected row | Choose ledger_role first: purchase→x_kr=x_k beta_kr, one B_kr=(x_kr/R_k)V_k; stock_carried→direct C_use/C_loss from c_stock, no repeat call; elementary→G_kr=measured species/compartment kg×beta_kr directly; waste→W_kr=generated/custody lot kg×beta_kr directly, no treatment inferred; reference_output→Q/Q=1. Original routes enter J_v=(B_v,G_v,W_v) only; invoke c_original for remaining-ledger withdrawals. Current duties keep their own disjoint B/G/W. Final owned B/G/W=(sum actual DeltaJ_vj + disjoint current-duty coordinates)/Q; no supplier expansion of emissions, waste kg, output or already released carried vector. | ledger_role; native source interval; compatible purchase R,V; beta; transfer_id; original/history/remainder; actual and future drivers; own Q | unique normalized vector |  |
| `c_original` | Every original-vintage beneficiary withdrawal | J_rem_open=J_v-P_open_v; theta_vj=d_vj/D_rem_open; DeltaJ_vj=theta_vj J_rem_open; P_close_v=P_open_v+sum_actual DeltaJ_vj; J_rem_close=J_rem_open-sum_actual DeltaJ_vj; future F_vf=(d_vf/D_rem_open)J_rem_open remains unposted inside J_rem_close. Require sum_actual d_vj+sum_future d_vf=D_rem_open. Apply componentwise to B, every G species/compartment and W lot/stage, preserving physical custody; use cp_original_vintage_history. | cp_original_vintage_history; J_v; P_open_v; J_rem_open; D_rem_open; d_vj; d_vf; own Q | New actual DeltaJ, closing history and unposted future reservations |  |
| `c_energy` | Electricity | E_MJ=3.6(E_kWh_close-E_kWh_open) after evidenced meter-scope adjustments; route native MJ, use matching supplier MJ reference and divide by Q only at final path. | meter interval; overlap; MJ/R_s; Q | allocated MJ and expanded vector |  |
| `c_history` | Assets and fixed obligations | Use a_assets/a_obligation remaining-native and remaining-vector equations, own phase capacity and all beneficiaries; require positive compatible remaining capacity. Preserve original and all prior posts through prospective revisions. | N0 or L0; R; B0/T0; historical P; remaining; capacity; phase drivers | conserved native/vector history |  |
| `c_stock` | Each material lot | For each identified uniform no-receipt sublot, q_open=q_use+q_loss+q_close; M_rem_open=M0-P_M; C_open=B0-P_B. m_use/loss=M_rem_open×q_use/loss/q_open and C_use/loss=C_open×q_use/loss/q_open. Add these new native-manufacture/vector posts once; m_close/C_close remain unposted. Record physical kg separately; use direct C releases without re-expanding physical q or m. A non-unit R_s is retained only for original acquisition/equivalence audit. Separate new receipts as new original-ledger sublots. | physical q_open/use/loss/close; M0; P_M; M_rem_open; B0; P_B; C_open; original R_s; uniformity; Q | stock closure and one-time released vector |  |
| `c_waste` | Each waste lot and duty | Opening stored+generated=dispatched+closing stored; operator opening+received=completed named stage+pending+documented transfer. Stage completion is not terminal fate. Preserve old Q, replace matched scenario or post delta once; retain every future duty event. | lot; composition; custody/stage receipts; event/version; scenario/actual; Q | completed/pending/future custody and burden |  |
| `c_nonco2` | R134a and any other species | For a verified R134a-containing preservation unit, record opening/closing charge, actual additions, charged-equipment gas in/out, recovery, other evidenced non-air exits/transformation and independent species-specific air-release evidence in one matched interval. Candidate difference = opening charge + additions + charged-equipment in - closing charge - recovery - charged-equipment out - other evidenced non-air exits/transformation. It is not automatically an air emission. Use a residual air estimate only if the complete boundary and all competing fates are evidenced, species-specific leak records support it and uncertainty is reconciled. Otherwise retain the discrepancy as manual_review; do not put it in r134a or assume zero. Pair internal stock/charge/recovery transfers and keep stock/recovery air releases disjoint from installed-equipment releases. Other species need their own measured/model basis, species, compartment and uncertainty; no substitution of CO2 mass or GWP for native mass. | species-specific charge/leak/recovery | kg specific emission |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_function` | All output | Use contract, object/version and acceptance evidence; separate incompatible rights, no one-patent=one-research-program assumption. | Signed contract/deliverable register |
| `dq_complete` | All actual routes | Reconcile source physical quantities and all responsibility routes, including failed/idle and unassigned; actual reagent, specimen and preservation inventory needed across covered R&D strata. | Meters, bills of materials, laboratory and custody logs |
| `dq_temporal` | Full duty period | Record exact original/phase/duty dates, opening histories, future event list and versioned settlements; no current-year-only erasure. | Versioned asset, stock, original and obligation ledgers |
| `dq_supplier` | Each expansion | Pin supplier reference quantity/unit/vector scope and geography/time/technology; detect inclusive electricity/assets/treatment and missing downstream inventory. | Supplier inventory and overlap matrix |
| `dq_gaps` | Unresolved identities/methods | Blank unresolved UUIDs and field-specific review list; do not claim complete LCA or methodology approval from syntactic checks. No empirical ranges/factors are established here. | Identity receipts, foreground evidence and uncertainty assessment |

### Synthetic non-unit closure checks

All numbers below are synthetic bookkeeping checks, not observations, defaults, emission factors or recommended lives. Let a current compatible cohort have Q=4 Item(s), historical waste Q_old=2 Item(s). Vectors contain two illustrative environmental coordinates [MJ, kg water]; native process electricity MJ is distinct from expanded vector MJ.

1. Reusable workstation: N0=2 Item(s), R_h=2 Item(s), V_h=[200,20] per R_h gives B0=[200,20]. Original K0=100 resource-hours; previously posted40 gives P_N=0.8 Item(s), P_B=[80,8]. Supported prospective remainder K_rem=60, N_rem=1.2, B_rem=[120,12]. Actual phase original_vintage:v1 uses10→0.2 Item(s)/[20,2]; current_duty:d1 uses20→0.4/[40,4]; other uses20→0.4/[40,4]; failed/idle uses5→0.1/[10,1]; retirement unused5→0.1/[10,1]. Native sums1.2 and vector sums[120,12], plus history recovers2/[200,20]. Invocation for original0.2/R_h2=0.1, not0.2 Item(s). No resetting N0; no borrowed rotor history.

2. Shared electricity source interval: meter difference50 kWh→180 MJ once; beta routes original90 MJ, current54 MJ, other36 MJ sum180. An explicitly synthetic supplier R_s=2 MJ, V_s=[2,0.2] per R_s gives original[90,9], current[54,5.4], other[36,3.6]. The original vintage B_v=[200,20] consists ONLY of direct original[90,9], routed original electricity[90,9] and workstation original route[20,2]. Current54 and workstation40 never enter B_v. Previously posted original P_v=[80,8] leaves[120,12]. Under cp_original_vintage_history, J_rem_open B=[120,12], D_rem_open=12 and current d=6 give theta=6/12 and DeltaB=(6/12)[120,12]=[60,6], NOT(6/12)[200,20]. The same opening-remainder plan allocates realized current6→[60,6], realized internal1→[10,1], realized failed/idle2→[20,2], future reserved3→[30,3]. New actual posts[90,9] give P_v=[170,17], still unposted[30,3]; sum[200,20]. The supported actual drivers6+1+2=9 plus future3 close D_rem_open12. Closing D_rem=3 and B_rem_close=[30,3]; later realization d=3 withdraws(3/3)[30,3] once from that later opening remainder, consuming its reservation without changing prior170. Current final contribution from ONLY these closed paths is ([60,6]+[54,5.4]+[40,4])/Q=[38.5,3.85] per package. Other/failed/history/future paths are not silently assigned to Q.

3. Independent fixed solvent-treatment reservation: L0=2 Item(s), R_t=2 Item(s), V_fixed=[100,10] give T0=[100,10]. Original capacity100 kg; prior completed40 kg posted P_L=0.8, P_T=[40,4], leaving L_rem=1.2, T_rem=[60,6], C_rem=60 kg. Actual old-waste duty10 kg→0.2/[10,1]; current duty20→0.4/[20,2]; other20→0.4/[20,2]; failed/idle5→0.1/[5,0.5]; retirement5→0.1/[5,0.5]. Sum native1.2 and vector[60,6], plus history recovers2/[100,10]; original and all phase capacity100 kg close. Current fixed share[20,2]/Q=[5,0.5]; old fixed[10,1]/Q_old=[5,0.5]. This is fixed reservation only, not variable treatment operation or a general lifetime rule.

4. Ethanol stock, direct-carried route with non-unit supplier R_s=2 kg and V_s=[4,0.4] per R_s: original manufacturing-equivalent M0=10 kg gives B0=(10/2)[4,0.4]=[20,2] ONCE. Physical opening q_open=10 kg, no receipts; prior posted manufacture P_M=4 kg/P_B=[8,0.8] leaves M_rem_open=6 kg/C_open=[12,1.2]. Uniform physical consumption6 kg, irreversible unused loss1 kg and closing3 kg close10=6+1+3. f_use=0.6, f_loss=0.1 and f_close=0.3. Direct carried releases C_use=[7.2,0.72], C_loss=[1.2,0.12], C_close=[3.6,0.36]; matching unposted manufacturing-equivalent quantities are m_use=3.6 kg, m_loss=0.6 kg and m_close=1.8 kg, closing6=3.6+0.6+1.8. Prior manufacture4 kg plus new4.2 kg plus remaining1.8 kg recovers M0=10; prior vector[8,0.8]+new[8.4,0.84]+remaining[3.6,0.36]=[20,2]. Historical shares of consumed/lost/closing physical lots are respectively2.4/0.4/1.2 kg manufacturing-equivalent and[4.8,0.48]/[0.8,0.08]/[2.4,0.24]; their sums retain P_M4/P_B[8,0.8], not fresh posts. Diagnostic m_new/R_s=4.2/2=2.1 times V_s equals[8.4,0.84], but is NOT an additional supplier invocation: only direct carried releases enter current duty d_stock. Physical7 kg is not re-expanded to14 MJ. With own Q=4, consumed direct[7.2,0.72]/4=[1.8,0.18] plus loss[1.2,0.12]/4=[0.3,0.03] gives[2.1,0.21] per package. This separate stock-duty example is not added into example2's closed paths.

5. Old aqueous-ethanol waste: opening stored10 kg+generated2=dispatched8+closing4. Operator opening1+received8=completed named rectification6+pending3. The6 kg completed feed yields recovered distillate4 kg+bottoms2 kg, requiring separately documented downstream fates; neither pending3 nor stored4 has completed this stage. Historical duty H0 for Q_old=2 had scenario[12,1.2]; actual stage event H0=[15,1.5] replaces it, or posts delta[3,0.3] once, equivalent to[1.5,0.15]/Q_old. This is additional to independently proven fixed capacity, with scope overlap excluded. Included future H1 has scenario[8,0.8] and H2 has unknown quantity/route, so the full duty remains incomplete; future obligations cannot be zeroed by the fixed-capacity example.

6. Water interval: opening reservoir1 kg+withdrawal10=return/discharge6+evaporation2+retained culture2+closing1. Record withdrawal10 kg, not circulation. R134a unit: opening charge2 kg+addition0.5=closing2+recovery0.3+independently evidenced air loss0.2, with equipment transfers and other fates evidenced absent. If instead0.2 kg is a documented non-air exit, the air coordinate is zero; if its fate is unexplained, retain a0.2 kg discrepancy without inferring an air coordinate. In the first, independently evidenced air-release case, the0.2 kg is a current-duty native G coordinate and gives0.2/Q4=0.05 kg R134a to air per package directly, with no supplier R/call. An independent original-emission history check uses G_v=0.2 kg, P_open_G=0.08 kg and G_rem_open=0.12 kg with D_rem_open12: current6→0.06 kg, internal1→0.01 kg, failed/idle2→0.02 kg and future3→0.03 kg. New actual0.09 plus prior0.08 leaves0.03 future, conserving0.2; current original share0.06/Q4=0.015 kg. These are separate alternative ledger cases, not two postings of the same leak. Physical reference output Q=4 Item(s) gives Q/Q=1 Item(s), never a supplier expansion. Species kg is not CO2 or GWP. Every other ingredient, fuel, emission, asset and event still needs actual evidence before a complete study can be claimed.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `v_function` | Reference and scope | Require Q>0 and compatible full-term rights qualifiers; unsupported equivalence, original beneficiary basis, prior history or missing material scope is manual review. | `un-cpc3-2025`; `wipo-stl-2015` |
| `v_native` | Inventory and allocation | Audit every native unit, R and dimensionless invocation, exclusive source→vintage/duty transfer_id, all beneficiaries, remaining history and exactly one final Q division. Reject duplicated original/direct infrastructure or consumed stock manufacture. |  |
| `v_duties` | Treatment and full contract | Distinguish actual/scenario/pending; old waste retains old Q; completed named stage and terminal fate need separate evidence; each future event remains, with matching actual replacement/delta once. Fixed durable capacity requires independent native L0/R and its own history/capacity. |  |
| `v_atomic` | Bilingual flow and protocols | Each row is one actual atomic flow with process-owned protocol, source role, native unit and collection method. Verify official bilingual names only for confirmed UUIDs; add missing physical routes instead of treating conditional examples as universal. |  |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Category-specific foreground licensing-service inventory normalized to one accepted equivalent package |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only matching object/version, rights scope, territory, term, quality, boundary and duty responsibility with source-bound review |
| excluded_use | No default footprint per patent, royalty, research hour, drug dose or manufactured article; no method approval or legal certification |
| required_metadata | object and invention/version; included right acts and field of use; territory and exclusivity; grant start/end; acceptance evidence and Q equivalence definition; complete support/development/preservation duties and dates; original vintages/provenance; allocation drivers and all beneficiaries; supplier native references/overlaps; waste stage/fate and historical Q; actual/scenario/pending status; evidence gaps |
| required_quality_disclosure | Identity/method gaps; original/source and duty histories; actual/scenario/pending; complete future obligations; exclusions, uncertainty and missing downstream fates |
| update_trigger | New vintage or grant scope/term; physical technology/chemistry or supplier change; capacity revision; actual event/scenario settlement; discovery of missing source, prior post or beneficiary |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30Jun2025, PDF402–404, group733 and73330. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full parent/leaf function and exclusions only; no environmental factor, physical recipe or allocation formula. |
| `wipo-stl-2015` | official_guidance | WIPO, Successful Technology Licensing, second edition2015, PDF4,7–9,17–19,21–25,30–33 (printed2,5–7,15–17,19–23,28–31). https://www.wipo.int/edocs/pubdocs/en/licensing/903/wipo_pub_903.pdf | Historical business/function context for subject, rights, territory, unfinished technology, deliverables, support/training and updates; not LCA data, current law, lifetime, universal inventory or method formula. |
