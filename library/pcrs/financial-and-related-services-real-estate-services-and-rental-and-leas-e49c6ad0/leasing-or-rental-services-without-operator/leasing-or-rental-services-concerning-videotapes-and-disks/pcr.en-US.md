---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-videotapes-and-disks
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning videotapes and disks

## 1. Scope and Applicability

This cross-provider category covers operational leasing, renting and hiring of pre-recorded video media for predominantly home entertainment and of video games. Preserve separate video-title and game-title/platform strata; VHS and other videotape formats, video CDs, DVDs, Blu-ray video, game optical discs and ROM cartridges are included when actually supplied. Brands and models do not define the category. CPC 3.0 PDF396/400/402 supplies the classification context; duration does not determine CPC73 membership. An audio CD is not automatically video media. Audio recordings and playback hardware rental belong to the neighbouring category; financial leasing and rights to reproduce/distribute/exploit IP are excluded as distinct products.

Do not silently omit actually supplied digital video/game rental. Establish from the contract and an authoritative classification decision whether a limited end-user rental of a named title belongs here; streaming broadcasting, permanent downloads, cloud gaming and general subscriptions are not automatically equivalent to physical media hire. Retain uncertain cases as an applicability gap and a separately labelled scenario, not an accepted CPC mapping. If admitted, inventory the evidenced delivery/access architecture, client activity and reserved capacity using the same declared functional service; neither all internet traffic nor content-exploitation licence value is attributable by default. A bundle has disjoint service components and no duplicated reference output.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-videotapes-and-disks |
| classification_refs | CPC 3.0 73220 |
| covered_products | Cross-brand operational video-media and video-game rental; all actual videotape, video-disc and game-medium formats with explicit strata |
| excluded_products | Audio recordings; playback hardware as rental output; financial leasing; permanent media sales; reproduction/distribution/exploitation IP licences; unproved digital equivalence |
| representative_product | One title/compatible seat usable rental access, with no default brand or medium |
| production_route | Acquire or subhire exact copy/access; reserve; issue/authorize; maintain; return/terminate; refurbish; retire; conditional verified digital access |
| market_state | Physical or applicable digital rental; exact title, platform, territory, technical condition and concurrent seat declared |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Maintained usable access to one named video or game title on one compatible seat |
| How much | 1 Item(s), defined as one title-seat access hour |
| How well | Declared format/platform/region, language, content edition, video resolution or game functionality, usable condition and concurrency |
| How long or cycle | 3600 elapsed usable duty seconds per item; actual observation and contract endpoints; no fixed calendar year |
| reference_flow_link | access_output |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | One-hour usable video or game title rental access service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | video or game function; exact title and edition; medium or digital-delivery architecture; platform and technical compatibility; language and territory; resolution or game functionality; concurrent seats and copy links; contract and observation UTC endpoints; usable/outage and replacement criteria; asset capacity and phase basis; supplier coverage; actual or prospective lifecycle; digital classification applicability |


The reference object is one service item: one hour of maintained, usable access to one identified video or game title, on one declared compatible platform/format and one contracted concurrent seat. It is access availability, not one hour of watching, one completed film, one game completion, one disc, a sale or a licence to exploit IP. Q is the sum of accepted duty-slot seconds divided by (3600 seconds/service item). Each slot links the contractual promise, medium or digital entitlement, access checks and responsible supplier; clip half-open UTC intervals [start,end) to the observation window, union overlaps for the same promise, subtract evidenced unavailable intervals, and disallow the same physical copy fulfilling incompatible concurrent promises. A working replacement continues the same promise without a second output. Independent genuinely supplied seats may be summed within one homogeneous stratum.

Authorized usable early-return time ends only when the access duty actually ends; an unapproved late return does not automatically create service output. Failed/cancelled/reversed and unavailable service contributes no accepted seconds but retains caused inputs. Idle inventory creates no output and retains capacity burden. Rental item counts, transaction counts, prices, actual viewing duration and generic subscriptions cannot substitute for Q. Positive finite Q is mandatory; unknown or zero Q prevents normalization and is never zero impact. Keep video duration/quality and game platform/features in metadata; equal hours alone do not prove comparative functional equivalence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| mu_duty | access_output | Number of items | Item(s) | The reference object is one service item: one hour of maintained, usable access to one identified video or game title, on one declared compatible platform/format and one contracted concurrent seat. It is access availability, not one hour of watching, one completed film, one game completion, one disc, a sale or a licence to exploit IP. Q is the sum of accepted duty-slot seconds divided by (3600 seconds/service item). Each slot links the contractual promise, medium or digital entitlement, access checks and responsible supplier; clip half-open UTC intervals [start,end) to the observation window, union overlaps for the same promise, subtract evidenced unavailable intervals, and disallow the same physical copy fulfilling incompatible concurrent promises. A working replacement continues the same promise without a second output. Independent genuinely supplied seats may be summed within one homogeneous stratum. |
| mu_energy | access_electricity, digital_electricity, use_electricity | Net calorific value | MJ | 1 kWh=3.6 MJ; this identity does not determine grid/provider/voltage or a GHG factor. |
| mu_native | All inventory rows | Native amount versus expanded vector | native row unit; dimensionless d/C; Item(s) | Preserve each row unit; N0/R/d/C, supplier service reference, retirement responsibility and Q are independently typed. Time/count support cannot verify equivalence. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original media/content and asset supply with declared supplier coverage; no burden-free old stock |
| starting_condition_role | upstream_input |
| product_classification_scope | CPC73 operational rental; CPC73220 video/game scope; digital scope requires evidence |
| recursive_input_rule | Purchased same-category subhire retains its immutable source/reference and is expanded once; avoid cycles and duplicated owned-copy burdens |
| upstream_dataset_requirement | Exact medium/configuration, original R/unit, lifecycle coverage, geography/time and content/asset/treatment boundaries |
| disclosure | Boundary, activity window, title strata, all omitted/unknown burdens and actual/scenario treatment ownership |


Include original medium manufacture and duplication, cases and replacement components, procurement/delivery/return, storage and booking, inspection/cleaning/repair, failed work, attributable premises and digital infrastructure, necessary incremental user travel and playback/game operation, and retirement. This PCR deliberately includes attributable capital and participant activity; the GHG Product Standard supports functional reference, life-cycle mapping and allocation principles, not a claim that it mandates all these capital inclusions or constitutes all-impact LCA. Supplier scope determines whether original content creation/mastering is included: identify its actual physical production burden and any supplier coverage; an omitted or unknown content-creation share is an explicit gap, never a zero because royalties are financial. No impact is inferred from the monetary rights fee.

Distinguish observed-period inventory, completed-lifetime inventory and prospective full lifecycle. Period records are not completed-lifetime evidence. Prospective cleaning, replacement, lost copies, content updates and end-of-life require site-specific obligations and uncertainty. Collect future maintenance in the owning medium/circulation/asset protocol and retirement in cp_retirement. For evidenced durable-cohort retirement, pair future original obligation T0 with an independent lifetime responsibility capacity C_T, allocate to all responsible duty/non-rental/failed/idle beneficiaries before Q, and disclose past postings; remaining obligations pair only with matching remaining responsibility capacity. Do not assign all retirement to the period of dispatch. Actual treatment replaces the same cohort scenario or a versioned delta, never adds a second whole burden. Upstream datasets may be already expanded; preserve their basis rather than expanding again.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_access | Access duty and booking | required | Accepted duty slots and all attempted service | foreground | Native process totals before common Q |
| p_medium | Reusable medium procurement | conditional | Physical copies actually used; exact format branches | foreground | Native process totals before common Q |
| p_circulation | Circulation and care | conditional | Actual return, cleaning, replacement and transport | foreground | Native process totals before common Q |
| p_digital | Digital infrastructure | conditional | Booking system or admitted digital-title rental | foreground | Native process totals before common Q |
| p_use | Attributable end-user operation | conditional | Necessary actual playback/game duty and incremental travel | foreground | Native process totals before common Q |
| p_retirement | Retirement and treatment custody | conditional | Actual retired cohorts and evidenced future obligations | foreground | Native process totals before common Q |


### Process: Access duty and booking (`p_access`)

#### Inputs

##### Product flows

###### Alternating current (`access_electricity`)

Mandatory quantity derivation: Meter only this process-owned electricity; convert kWh*3.6 to MJ, use direct total or shared_native once. Exclude supplier-inclusive hosting/premises/subhire electricity; retain idle/failed share. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_access_energy`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_access_electricity)
  - Upper: max(H_access_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for access_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Occupation of serviced retail premises (`rented_premises`)

Mandatory quantity derivation: Measured attributable occupied original area*time; supplier R uses the same original serviced-area boundary and actual h, not sale/rental value. Declare building construction, maintenance, HVAC and electricity coverage; add uncovered specific flows. Owned-building branch below is disjoint. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Occupation of serviced retail premises
- Flow property / unit: Native quantity / m2 h
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_access_assets`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rented_premises)
  - Upper: max(H_rented_premises)
  - Unit: m2 h
  - Basis: Per reference flow, independently screened by qa_matched_records for rented_premises
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retail building construction (`retail_building`)

Mandatory quantity derivation: Only this actual asset with exact configuration and supplier boundary. Use capital_phase; building N0/R are ORIGINAL floor m2, others original items. Raw area/resource/copy time yields dimensionless d/C; match residual and capacity phases. Exclude supplier-contained construction/manufacture and rented-hardware output. All maintenance and retirement not covered by supplier need specific actual added cards or gaps. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Retail building construction
- Flow property / unit: Native quantity / m2
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_access_assets`

###### Steel media storage shelving manufacture (`shelving_asset`)

Mandatory quantity derivation: Only this actual asset with exact configuration and supplier boundary. Use capital_phase; building N0/R are ORIGINAL floor m2, others original items. Raw area/resource/copy time yields dimensionless d/C; match residual and capacity phases. Exclude supplier-contained construction/manufacture and rented-hardware output. All maintenance and retirement not covered by supplier need specific actual added cards or gaps. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Steel media storage shelving manufacture
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_access_assets`

#### Outputs

##### Product flows

###### One-hour usable video or game title rental access service (`access_output`)

Mandatory quantity derivation: Reference output 1 Item(s), with Q determined by duty_seconds. Exclude from supplier expansion and inventory impact sum.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: One-hour usable video or game title rental access service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_access`

### Process: Reusable medium procurement (`p_medium`)

#### Inputs

##### Product flows

###### Pre-recorded VHS video cassette (`vhs_copy`)

Mandatory quantity derivation: Conditional on this exact manufactured medium/configuration. Use capital_phase from serial/cohort N0 and residual-capacity ledger, including original recording/duplication and case coverage; original supplier R is items. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Pre-recorded VHS video cassette
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_medium`

###### Pre-recorded video CD (`video_cd_copy`)

Mandatory quantity derivation: Conditional on this exact manufactured medium/configuration. Use capital_phase from serial/cohort N0 and residual-capacity ledger, including original recording/duplication and case coverage; original supplier R is items. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Pre-recorded video CD
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_medium`

###### Pre-recorded DVD-Video disc (`dvd_video_copy`)

Mandatory quantity derivation: Conditional on this exact manufactured medium/configuration. Use capital_phase from serial/cohort N0 and residual-capacity ledger, including original recording/duplication and case coverage; original supplier R is items. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Pre-recorded DVD-Video disc
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_medium`

###### Pre-recorded Blu-ray video disc (`bluray_video_copy`)

Mandatory quantity derivation: Conditional on this exact manufactured medium/configuration. Use capital_phase from serial/cohort N0 and residual-capacity ledger, including original recording/duplication and case coverage; original supplier R is items. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Pre-recorded Blu-ray video disc
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_medium`

###### Pre-recorded CD-ROM game disc (`game_cd_copy`)

Mandatory quantity derivation: Conditional on this exact manufactured medium/configuration. Use capital_phase from serial/cohort N0 and residual-capacity ledger, including original recording/duplication and case coverage; original supplier R is items. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Pre-recorded CD-ROM game disc
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_medium`

###### Pre-recorded DVD-ROM game disc (`game_dvd_copy`)

Mandatory quantity derivation: Conditional on this exact manufactured medium/configuration. Use capital_phase from serial/cohort N0 and residual-capacity ledger, including original recording/duplication and case coverage; original supplier R is items. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Pre-recorded DVD-ROM game disc
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_medium`

###### Pre-recorded BD-ROM game disc (`game_bd_copy`)

Mandatory quantity derivation: Conditional on this exact manufactured medium/configuration. Use capital_phase from serial/cohort N0 and residual-capacity ledger, including original recording/duplication and case coverage; original supplier R is items. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Pre-recorded BD-ROM game disc
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_medium`

###### Pre-recorded ROM game cartridge (`game_cartridge`)

Mandatory quantity derivation: Conditional on this exact manufactured medium/configuration. Use capital_phase from serial/cohort N0 and residual-capacity ledger, including original recording/duplication and case coverage; original supplier R is items. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Pre-recorded ROM game cartridge
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_medium`

###### Subhire of one named video or game title access seat (`purchased_subhire`)

Mandatory quantity derivation: Only actual purchased subhire slice; cp_medium records consumed/available contract hours and supplier original R h/package. B is attributable supplied h, not a copy manufacture fraction; exclude owned copy capital for the same slice. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Subhire of one named video or game title access seat
- Flow property / unit: Native quantity / h
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_medium`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purchased_subhire)
  - Upper: max(H_purchased_subhire)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for purchased_subhire
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Circulation and care (`p_circulation`)

#### Inputs

##### Product flows

###### Polypropylene optical disc case (`replacement_case`)

Mandatory quantity derivation: Actual separate replacement case only; exclude case already in manufactured copy. A reusable new case uses capital_phase over its own N0/f/C; disposal/replacement is not a new media copy. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Polypropylene optical disc case
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_circulation`

###### Deionized water (`clean_water`)

Mandatory quantity derivation: Only evidenced compatible wet-cleaning occurrence, measured water supplied and unposted irreversible loss under lot_balance; no mandatory recipe or default wet cleaning. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Deionized water
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_circulation`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_clean_water)
  - Upper: max(H_clean_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for clean_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Isopropanol (`clean_isopropanol`)

Mandatory quantity derivation: Only exact measured isopropanol compatible with the actual surface and safety protocol; lot_balance counts consumed/unposted loss once. This is an authored candidate, not LOC-mandated practice. Reconcile air, wastewater and collected-solvent cuts. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Isopropanol
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_circulation`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_clean_isopropanol)
  - Upper: max(H_clean_isopropanol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for clean_isopropanol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Specialist VHS videotape cleaning service (`specialist_tape_care`)

Mandatory quantity derivation: Actual completed specialist operation on one identified cassette; supplier R is the documented service operation. Record unsuccessful care too, without extra reference output; supplier chemicals/energy/waste not repeated. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Specialist VHS videotape cleaning service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_circulation`
- Sources: `loc-av-care`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_specialist_tape_care)
  - Upper: max(H_specialist_tape_care)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for specialist_tape_care
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Road freight transport of video and game media (`loaded_freight`)

Mandatory quantity derivation: Sum loaded mass kg/1000*actual km across outbound and return legs, each custody event once. Declare supplier empty-return coverage; neither parcel count nor km equals t km. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Road freight transport of video and game media
- Flow property / unit: Native quantity / t km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_circulation`

###### Empty delivery van travel service (`empty_freight`)

Mandatory quantity derivation: Actual separately attributable empty vehicle km only when excluded by loaded-freight supplier. Do not multiply by shipment mass or combine with t km; use disjoint trip allocation once. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Empty delivery van travel service
- Flow property / unit: Native quantity / vehicle km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_circulation`

#### Outputs

##### Elementary flows

###### Isopropanol emitted to air (`isopropanol_air`)

Mandatory quantity derivation: Independent measured/validated-model airborne isopropanol for this process, disjoint from collected liquid/effluent. cp_circulation is sole release owner. Direct elementary B=E; use E/Q once without supplier expansion; unexplained stock residual is not automatically air.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Isopropanol emitted to air
- Flow property / unit: Native quantity / kg
- Amount rule: Independent measured/validated-model airborne isopropanol for this process, disjoint from collected liquid/effluent. cp_circulation is sole release owner. Direct elementary B=E; use E/Q once without supplier expansion; unexplained stock residual is not automatically air.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_circulation`

### Process: Digital infrastructure (`p_digital`)

#### Inputs

##### Product flows

###### Alternating current (`digital_electricity`)

Mandatory quantity derivation: Meter only this process-owned electricity; convert kWh*3.6 to MJ, use direct total or shared_native once. Exclude supplier-inclusive hosting/premises/subhire electricity; retain idle/failed share. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_digital_energy`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_digital_electricity)
  - Upper: max(H_digital_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for digital_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rack server manufacture (`server_asset`)

Mandatory quantity derivation: Only this actual asset with exact configuration and supplier boundary. Use capital_phase; building N0/R are ORIGINAL floor m2, others original items. Raw area/resource/copy time yields dimensionless d/C; match residual and capacity phases. Exclude supplier-contained construction/manufacture and rented-hardware output. All maintenance and retirement not covered by supplier need specific actual added cards or gaps. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Rack server manufacture
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_digital_assets`

###### Reserved virtual CPU hosting service (`hosting_reserved`)

Mandatory quantity derivation: Actual reserved resource-time integral, with disclosed busy/idle and billing endpoints. Supplier coverage includes declared server/cooling/operation; exclude own covered asset/electricity. R remains original vCPU h, never output service items. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Reserved virtual CPU hosting service
- Flow property / unit: Native quantity / vCPU h
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_digital`
- Sources: `gsf-sci-110`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hosting_reserved)
  - Upper: max(H_hosting_reserved)
  - Unit: vCPU h
  - Basis: Per reference flow, independently screened by qa_matched_records for hosting_reserved
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reserved digital storage hosting service (`storage_reserved`)

Mandatory quantity derivation: Actual reserved bytes/10^9*h integral, distinct from traffic GB. Scope storage replication, backup, redundancy and supplier infrastructure; do not count the same capacity twice. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Reserved digital storage hosting service
- Flow property / unit: Native quantity / GB h
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_digital`
- Sources: `gsf-sci-110`

###### Internet data transmission service (`network_transfer`)

Mandatory quantity derivation: Actual scoped bytes/10^9; count protocol overhead, retries and downloads in their actual bounded path, not all internet. Reserved network capacity not contained in this traffic dataset needs a separate specific native service card and gap. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Internet data transmission service
- Flow property / unit: Native quantity / GB
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_digital`
- Sources: `gsf-sci-110`

### Process: Attributable end-user operation (`p_use`)

#### Inputs

##### Product flows

###### Alternating current (`use_electricity`)

Mandatory quantity derivation: Meter only this process-owned electricity; convert kWh*3.6 to MJ, use direct total or shared_native once. Exclude supplier-inclusive hosting/premises/subhire electricity; retain idle/failed share. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use_energy`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_use_electricity)
  - Upper: max(H_use_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for use_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### LCD television manufacture (`tv_asset`)

Mandatory quantity derivation: Only this actual asset with exact configuration and supplier boundary. Use capital_phase; building N0/R are ORIGINAL floor m2, others original items. Raw area/resource/copy time yields dimensionless d/C; match residual and capacity phases. Exclude supplier-contained construction/manufacture and rented-hardware output. All maintenance and retirement not covered by supplier need specific actual added cards or gaps. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: LCD television manufacture
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use_assets`

###### Video game console manufacture (`console_asset`)

Mandatory quantity derivation: Only this actual asset with exact configuration and supplier boundary. Use capital_phase; building N0/R are ORIGINAL floor m2, others original items. Raw area/resource/copy time yields dimensionless d/C; match residual and capacity phases. Exclude supplier-contained construction/manufacture and rented-hardware output. All maintenance and retirement not covered by supplier need specific actual added cards or gaps. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Video game console manufacture
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use_assets`

###### VHS cassette player manufacture (`vhs_player_asset`)

Mandatory quantity derivation: Only this actual asset with exact configuration and supplier boundary. Use capital_phase; building N0/R are ORIGINAL floor m2, others original items. Raw area/resource/copy time yields dimensionless d/C; match residual and capacity phases. Exclude supplier-contained construction/manufacture and rented-hardware output. All maintenance and retirement not covered by supplier need specific actual added cards or gaps. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: VHS cassette player manufacture
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use_assets`

###### Optical disc player manufacture (`disc_player_asset`)

Mandatory quantity derivation: Only this actual asset with exact configuration and supplier boundary. Use capital_phase; building N0/R are ORIGINAL floor m2, others original items. Raw area/resource/copy time yields dimensionless d/C; match residual and capacity phases. Exclude supplier-contained construction/manufacture and rented-hardware output. All maintenance and retirement not covered by supplier need specific actual added cards or gaps. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Optical disc player manufacture
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use_assets`

###### Passenger car travel by media renter (`participant_travel`)

Mandatory quantity derivation: Only evidenced incremental rental-purpose passenger distance; if source is vehicle km convert using observed occupancy and purpose share once, with compatible supplier R. Do not allocate the whole independent journey or add supplier-contained fuel. Native B is attributable total before Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Passenger car travel by media renter
- Flow property / unit: Native quantity / passenger km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use_travel`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_participant_travel)
  - Upper: max(H_participant_travel)
  - Unit: passenger km
  - Basis: Per reference flow, independently screened by qa_matched_records for participant_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Retirement and treatment custody (`p_retirement`)

#### Inputs

##### Product flows

###### Mechanical recycling of composite optical discs (`treat_optical`)

Mandatory quantity derivation: Conditional actual composite-disc acceptance and polycarbonate separation route; supplier owns coating/adhesive fines and unrecovered residues through final fate. Evidence establishes T_done separately from dispatch. This durable-medium/case retirement branch uses obligation_basis for the evidenced originating durable cohort and independent original/remaining responsibility capacity; actual evidence replaces that cohort scenario or a versioned delta. Do not transfer lifetime retirement to dispatch period or apply this branch to current cleaning residues/wastewater. These are authored candidates, not source-verified routes. Native B is attributable total before its matching Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Mechanical recycling of composite optical discs
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_optical)
  - Upper: max(H_treat_optical)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_optical
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Controlled incineration of VHS cassette waste (`treat_tape`)

Mandatory quantity derivation: Conditional actual permitted facility accepting cassette polymer/magnetic coating and shell together; supplier owns flue gas, ash and pollution-control residues. Evidence establishes T_done separately from dispatch. This durable-medium/case retirement branch uses obligation_basis for the evidenced originating durable cohort and independent original/remaining responsibility capacity; actual evidence replaces that cohort scenario or a versioned delta. Do not transfer lifetime retirement to dispatch period or apply this branch to current cleaning residues/wastewater. These are authored candidates, not source-verified routes. Native B is attributable total before its matching Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Controlled incineration of VHS cassette waste
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_tape)
  - Upper: max(H_treat_tape)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_tape
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dismantling and recycling of ROM game cartridges (`treat_cartridge`)

Mandatory quantity derivation: Conditional actual cartridge e-waste route with shell, PCB and component scope; supplier owns plastics separation and metal-processing residues through final fate. Evidence establishes T_done separately from dispatch. This durable-medium/case retirement branch uses obligation_basis for the evidenced originating durable cohort and independent original/remaining responsibility capacity; actual evidence replaces that cohort scenario or a versioned delta. Do not transfer lifetime retirement to dispatch period or apply this branch to current cleaning residues/wastewater. These are authored candidates, not source-verified routes. Native B is attributable total before its matching Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Dismantling and recycling of ROM game cartridges
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_cartridge)
  - Upper: max(H_treat_cartridge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_cartridge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical recycling of polypropylene disc cases (`treat_case`)

Mandatory quantity derivation: Conditional accepted polypropylene with known label/insert removal; supplier includes wash water, rejected labels and recycling residues. Evidence establishes T_done separately from dispatch. This durable-medium/case retirement branch uses obligation_basis for the evidenced originating durable cohort and independent original/remaining responsibility capacity; actual evidence replaces that cohort scenario or a versioned delta. Do not transfer lifetime retirement to dispatch period or apply this branch to current cleaning residues/wastewater. These are authored candidates, not source-verified routes. Native B is attributable total before its matching Q; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Mechanical recycling of polypropylene disc cases
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_case)
  - Upper: max(H_treat_case)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_case
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Distillation recovery of isopropanol cleaning residue (`treat_solvent`)

Mandatory quantity derivation: Conditional actual accepted isopropanol concentration/water/feed contamination and distillation route; supplier owns still bottoms, air loss and unrecovered fraction. No recovered-product credit without a reviewed allocation. Evidence establishes T_done separately from dispatch. Apply operational_treatment by generating activity/lot and its Q_g: direct already-attributed current operational B=T_done; a shared compatible pool is attributed once only. Prior-period stored amounts remain with their original generating cohort and scenario/posting history; replace/delta there or disclose a separate prior-period correction, never charge current Q. Pending and future recurring scenarios use the same generating activity basis, not durable-asset lifetime capacity. These are authored candidates, not source-verified routes. Native B is attributable total before matching Q_g; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Distillation recovery of isopropanol cleaning residue
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_solvent)
  - Upper: max(H_treat_solvent)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_solvent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Biological treatment of aqueous disc-cleaning wastewater (`treat_water`)

Mandatory quantity derivation: Conditional actual biological acceptance and measured COD/solvent loading; supplier covers sludge and effluent. Incompatible feed needs a distinct actual technology, not this label. Evidence establishes T_done separately from dispatch. Apply operational_treatment by generating activity/lot and its Q_g: direct already-attributed current operational B=T_done; a shared compatible pool is attributed once only. Prior-period stored amounts remain with their original generating cohort and scenario/posting history; replace/delta there or disclose a separate prior-period correction, never charge current Q. Pending and future recurring scenarios use the same generating activity basis, not durable-asset lifetime capacity. These are authored candidates, not source-verified routes. Native B is attributable total before matching Q_g; apply supplier_expand once.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Biological treatment of aqueous disc-cleaning wastewater
- Flow property / unit: Native quantity / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_water)
  - Upper: max(H_treat_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Retired composite optical disc (`waste_optical`)

Mandatory quantity derivation: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Retired composite optical disc
- Flow property / unit: Native quantity / kg
- Amount rule: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_optical)
  - Upper: max(H_waste_optical)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_optical
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired VHS video cassette (`waste_tape`)

Mandatory quantity derivation: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Retired VHS video cassette
- Flow property / unit: Native quantity / kg
- Amount rule: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tape)
  - Upper: max(H_waste_tape)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tape
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired ROM game cartridge (`waste_cartridge`)

Mandatory quantity derivation: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Retired ROM game cartridge
- Flow property / unit: Native quantity / kg
- Amount rule: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cartridge)
  - Upper: max(H_waste_cartridge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cartridge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded polypropylene disc case (`waste_case`)

Mandatory quantity derivation: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Discarded polypropylene disc case
- Flow property / unit: Native quantity / kg
- Amount rule: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_case)
  - Upper: max(H_waste_case)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_case
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Collected isopropanol cleaning residue (`waste_solvent`)

Mandatory quantity derivation: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Collected isopropanol cleaning residue
- Flow property / unit: Native quantity / kg
- Amount rule: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_solvent)
  - Upper: max(H_waste_solvent)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_solvent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Collected aqueous disc-cleaning wastewater (`wastewater`)

Mandatory quantity derivation: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.

Original collection and normalization context: per reference flow; native attributable total before Q, expanded only as specified


One exact exchange conditional on actual occurrence; missing identity or occurrence evidence remains explicit.

- Selected flow: Collected aqueous disc-cleaning wastewater
- Flow property / unit: Native quantity / kg
- Amount rule: Measured custody dispatch for this one stream, with composition/moisture and W generation/opening/closing reconciliation. This is a waste ledger only: do not expand or add to I; treatment owns a separate compatible actual amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_retirement`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater)
  - Upper: max(H_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

capital_phase is an authored native-quantity accounting rule, not a source empirical formula. For each exact medium, case or asset, retain original quantity N0 (items or original floor m2), prior postings and original service capacity. At phase opening freeze residual fraction f_p and remaining capacity C_p together. Native attributable B_a=N0*f_p*d_a/C_p, where d_a is the target share of finite evidenced copy-hours, resource-hours or original-area-hours. N0>0, C_p>0, 0<=f_p<=1; all d are finite nonnegative, each d<=C_p and sum of current phase d<=C_p. Include all users, failed and idle capacity; do not redistribute idle to successful Q covertly. At revision subtract only current-phase postings from the phase-opening residual; freeze the new residual and matching remaining capacity together or consistently restate all affected history. At retirement the old phase residual includes every current-phase allocation. Whole-history postings plus residual equal N0; no negative remainder, default useful life, default mass or re-purchase at every issue. Never derive N0 from an environmental vector. Supplier manufacture vector reference R_a is original asset quantity, not an attributed quantity; B_a and R_a have matching units.

Subdivide direct activities before allocating a shared native pool X. Direct/already attributed X bypasses another share. For positive X use B=X*d_target/sum(d_all), with complete finite nonnegative causal drivers including other products, failed work and idle provision; sum(d_all)>0 and target<=sum(d_all). Evidenced zero pools bypass division; unknown positive pools remain gaps. Resource-time for server reservations, occupied area-time for premises and recorded task time for repair are possible different drivers, not interchangeable defaults. Monetary rental revenue is not a universal physical allocator. Purchased subhire, premises or hosting native B is measured actual service, never an owned-asset fraction; do not add owned manufacture/electricity over the same supplier-inclusive duty slice.

Selected normalization order: FIRST build disjoint attributable native totals B, THEN divide once by Q, THEN expand each purchased product or actual owned-treatment service j as I_j=(B_j/Q)*(I_supplier,j/R_j), with positive finite compatible supplier R_j. Thus a 24-hour purchased rental package R=24 h stays 24 h; the selected one-hour output never changes supplier R to 1. I_j is an expanded environmental vector and cannot re-enter B. Direct collected elementary quantities E use E/Q without supplier expansion. An inherited attributable expanded total H uses H/Q; an inherited compatible already-normalized vector is retained unchanged, with no second Q or supplier expansion. Waste dispatch is a custody ledger, not an extra environmental vector. Final I is the sum of these disjoint product expansions, treatment expansions, E/Q and the stated inherited vectors; exclude the reference output, unexpanded waste dispatch and internal transfers.

Collect serial/cohort opening, receipts, issue, paired return, replacement, loss, dispatch and closing stocks. Reusable original medium supply is capital_phase, not gross issue. Consumables reconcile opening/receipts/returns/use/irreversible loss/closing and prior upstream-posting state per child lot: post previously unposted consumed and irreversible discarded mass once, never issue mass plus unused return credit. Optical disc dusting/inspection and videotape specialist care are format-specific; the LOC source establishes care distinctions only, not a mandatory cleaning recipe or solvent default. Any actual cleaning chemical, component, air-can propellant or release needs its own chemically specific card and evidence; none may be hidden inside water or zero by omission.

Use measured waste dispatch W_out as primary custody quantity; reconcile W_gen+W_open=W_out+W_close+other evidenced transfers without adjusting W_out twice. Treatment T_done is separately evidenced and may differ from dispatch. The cards below are conditional authored candidate technologies, not verified available routes: match actual medium composition, moisture, acceptance, recovery cut and supplier residues. One owner expands treatment once; supplier-contained electricity, recycling residues and final disposal are not added again. Uncovered residuals require specific added cards and fate evidence. Pending T is an explicit gap or tagged scenario, replaced upon actual evidence. No automatic recycling credit, assumed incineration or default landfill. Loss of a copy is not proof of air emission or known disposal.

For admitted digital rental or the booking system, measure reserved and busy/idle resource intervals separately. Integrate seconds/(3600 s/h); storage uses bytes/10^9 times elapsed hours for GB h (GiB=2^30 bytes); traffic uses bytes/10^9 for GB with ingress/egress and repeated downloads scoped once. Actual calendar billing endpoints include leap days; no fixed 365-day year. Zero traffic can retain real reserved resource burden. Do not treat a financial discount as reservation. Purchased supplier-inclusive hosting/network paths exclude duplicate owned hardware, electricity and PUE; a bare IT meter needs evidenced additional cooling and infrastructure. SCI supports software energy/embodied and reserved-capacity distinctions only; its carbon score and illustrative factors are not a supplier inventory or full category LCA.

Operational cleaning treatment follows operational_treatment, not capital_phase or durable lifetime capacity. For each generating activity/lot g retain generation period and matching reference Q_g, attribution state, treatment already posted and scenario version. An already-attributed current operational amount uses native B_g=T_done,g directly; a genuinely shared treatment pool uses its complete compatible causal denominator once, then bypasses another share. Current-period Q includes only that period's generation responsibility. Earlier-period stored waste remains linked to its originating activity and Q_g: actual treatment replaces its previous scenario through a versioned native/vector delta in the original generation study or a separately disclosed prior-period correction, never an added burden divided by current Q. If no prior treatment was posted, disclose the missing original obligation and revise that original cohort; dispatch in the current period cannot transfer responsibility. A prospective recurring cleaning scenario uses its matching projected generating activity and Q_g; it cannot borrow media/case lifetime C_T. Keep physically untreated balances as pending; missing treatment evidence does not prove completion.

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_access | p_access | Reference duty | Title/seat contractual access ledger | promise ID; title; video/game stratum; format/platform; seat; copy or entitlement ID; UTC endpoints; observation endpoints; outage; replacement link; acceptance/cancellation/return state | Reconcile promised duty with issue/return and access tests; record replacement continuity and physical-copy concurrent constraints; union and clip only same-promise intervals. | s; h; Item(s) | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | duty_seconds yields Q; actual accepted intervals only; cancelled/failed/idle remain in cost and capacity ledgers. | Contracts; entitlement checks; signed handover; timestamped outage and replacement evidence |
| cp_medium | p_medium | Owned media and purchased subhire | Copy/cohort and subhire service ledger | asset/copy/cohort ID; exact configuration; original N0; supplier original R; original capacity; phase opening f and C; phase version; raw resources/area/copies; UTC reservation endpoints; target/all/idle drivers; prior and current postings; remaining capacity; retirement; supplier coverage; subhire contract ID; actual supplied access hours; package R hours; supplier content/duplication/case/retirement coverage | Read actual acquisition and supplier scope; match serial and original configuration; construct measured capacity*time and identify disjoint beneficiaries. Independently justify useful capacity; retain all past phase postings, repair and retirement obligations. Never infer native asset count from kg CO2. Mandatory derivation and reconciliation before delivery: capital_phase before supplier_expand; freeze residual/capacity together; original building quantity is original floor area; service procurement uses measured native service instead and is mutually exclusive for covered scope. Subhire B uses actual h; retain R h/package unchanged. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); copy h; h | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Original invoices/specifications; supplier vector R/scope; asset register; capacity basis; versioned conservation; maintenance and retirement evidence |
| cp_access_assets | p_access | Process-owned assets or inclusive procurement | Asset phase and supplier-service register | asset/copy/cohort ID; exact configuration; original N0; supplier original R; original capacity; phase opening f and C; phase version; raw resources/area/copies; UTC reservation endpoints; target/all/idle drivers; prior and current postings; remaining capacity; retirement; supplier coverage | Read actual acquisition and supplier scope; match serial and original configuration; construct measured capacity*time and identify disjoint beneficiaries. Independently justify useful capacity; retain all past phase postings, repair and retirement obligations. Never infer native asset count from kg CO2. Mandatory derivation and reconciliation before delivery: capital_phase before supplier_expand; freeze residual/capacity together; original building quantity is original floor area; service procurement uses measured native service instead and is mutually exclusive for covered scope. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); m2; resource h; m2 h | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Original invoices/specifications; supplier vector R/scope; asset register; capacity basis; versioned conservation; maintenance and retirement evidence |
| cp_digital_assets | p_digital | Process-owned assets or inclusive procurement | Asset phase and supplier-service register | asset/copy/cohort ID; exact configuration; original N0; supplier original R; original capacity; phase opening f and C; phase version; raw resources/area/copies; UTC reservation endpoints; target/all/idle drivers; prior and current postings; remaining capacity; retirement; supplier coverage | Read actual acquisition and supplier scope; match serial and original configuration; construct measured capacity*time and identify disjoint beneficiaries. Independently justify useful capacity; retain all past phase postings, repair and retirement obligations. Never infer native asset count from kg CO2. Mandatory derivation and reconciliation before delivery: capital_phase before supplier_expand; freeze residual/capacity together; original building quantity is original floor area; service procurement uses measured native service instead and is mutually exclusive for covered scope. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); m2; resource h; m2 h | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Original invoices/specifications; supplier vector R/scope; asset register; capacity basis; versioned conservation; maintenance and retirement evidence |
| cp_use_assets | p_use | Process-owned assets or inclusive procurement | Asset phase and supplier-service register | asset/copy/cohort ID; exact configuration; original N0; supplier original R; original capacity; phase opening f and C; phase version; raw resources/area/copies; UTC reservation endpoints; target/all/idle drivers; prior and current postings; remaining capacity; retirement; supplier coverage | Read actual acquisition and supplier scope; match serial and original configuration; construct measured capacity*time and identify disjoint beneficiaries. Independently justify useful capacity; retain all past phase postings, repair and retirement obligations. Never infer native asset count from kg CO2. Mandatory derivation and reconciliation before delivery: capital_phase before supplier_expand; freeze residual/capacity together; original building quantity is original floor area; service procurement uses measured native service instead and is mutually exclusive for covered scope. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); m2; resource h; m2 h | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Original invoices/specifications; supplier vector R/scope; asset register; capacity basis; versioned conservation; maintenance and retirement evidence |
| cp_access_energy | p_access | Process-owned electricity | Meter and supplier coverage ledger | meter ID; opening/closing readings; kWh; timestamps; source/provider/voltage; own vs supplier scope; target/all/idle driver; correction and calibration | Read calibrated meters for this process; identify supplier-inclusive exclusions and separately meter shared pools; do not apply PUE to already complete electricity. Mandatory derivation and reconciliation before delivery: energy_convert then direct native B or shared_native once; supplier_expand after Q. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; MJ | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Meter series/calibration; supplier boundary; complete beneficiary denominator |
| cp_digital_energy | p_digital | Process-owned electricity | Meter and supplier coverage ledger | meter ID; opening/closing readings; kWh; timestamps; source/provider/voltage; own vs supplier scope; target/all/idle driver; correction and calibration | Read calibrated meters for this process; identify supplier-inclusive exclusions and separately meter shared pools; do not apply PUE to already complete electricity. Mandatory derivation and reconciliation before delivery: energy_convert then direct native B or shared_native once; supplier_expand after Q. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; MJ | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Meter series/calibration; supplier boundary; complete beneficiary denominator |
| cp_use_energy | p_use | Process-owned electricity | Meter and supplier coverage ledger | meter ID; opening/closing readings; kWh; timestamps; source/provider/voltage; own vs supplier scope; target/all/idle driver; correction and calibration | Read calibrated meters for this process; identify supplier-inclusive exclusions and separately meter shared pools; do not apply PUE to already complete electricity. Mandatory derivation and reconciliation before delivery: energy_convert then direct native B or shared_native once; supplier_expand after Q. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; MJ | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Meter series/calibration; supplier boundary; complete beneficiary denominator |
| cp_circulation | p_circulation | Consumables, cases, freight and direct release | Issue/return care and custody ledger | copy and task ID; medium format; case serial/cohort ID; case original N0 Item(s); case supplier original R Item(s) and vector scope; case original evidenced capacity; case phase ID/version and opening f_p/C_p; case raw count and UTC duty endpoints; case target/all-beneficiary/failed/idle capacity drivers; case historical and current-phase postings; case remaining capacity; case retirement date/residual; lot and child ID; prior upstream-posting flag; opening; received; unused return; consumed; irreversible loss; closing; chemical identity/concentration; separate measured airborne isopropanol; wastewater/solvent custody; loaded kg and km; empty vehicle km; trip purpose/all beneficiaries | Weigh/trace exact materials; validate format compatibility with specialist/maker instructions; pair transfers and split partial lots; measure air independently from liquid collection. Obtain freight logs and empty-return supplier scope. For each reusable replacement case independently bind original item quantity and supplier R; read actual case count/duty endpoints to derive disjoint case-hour drivers. Freeze case residual fraction and remaining capacity together; reconcile all historical and current-phase postings and retirement residual. Keep this capital ledger separate from chemical child-lot prior-posting flags. Mandatory derivation and reconciliation before delivery: lot_balance supply postings; capital_phase case; freight_distance; direct air E/Q only. Reconcile unused/consumed/air/collected-water/solvent quantities without residual-to-air inference. Case capital_phase uses its own original R and independently evidenced phase driver/capacity ledger; preserve residual conservation; chemicals remain on separate lot_balance. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s); t km; vehicle km; case h | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Calibrated weighing; compatibility instruction; original lot flags; custody receipts; task logs; direct-release method and uncertainty; route records; case acquisition/specification and supplier R; case capacity/duty series; all phase/history postings and retirement reconciliation |
| cp_digital | p_digital | Purchased compute, storage and network | Reservation, billing and traffic series | service ID; reserved resource; busy/idle time; UTC billing endpoints; storage bytes; traffic bytes/direction; replication/backup; retries; supplier original R/unit; coverage and hardware/electricity exclusion | Read actual resource reservations and telemetry independently of price; preserve raw byte and second dimensions; bind suppliers to component and avoid covered overlaps. Mandatory derivation and reconciliation before delivery: digital_native integral produces B; shared_native only if genuinely shared and not already attributed; supplier_expand once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | s; vCPU h; bytes; GB h; GB | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Contract/bill; raw telemetry; reservation proof; source unit and R; infrastructure scope |
| cp_use_travel | p_use | Necessary incremental participant journey | Journey-purpose and occupancy record | journey ID; passenger/vehicle distance; actual occupancy; rental purpose share; other purposes; supplier scope; out/return legs | Collect actual incremental rental trip and distinguish passenger km from vehicle km; allocate purpose once and include zero-output attempts. Mandatory derivation and reconciliation before delivery: travel_native yields compatible B before Q; supplier fuel is not added again. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | passenger km; vehicle km | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Travel log; purpose explanation; occupancy; distance and supplier reference proof |
| cp_retirement | p_retirement | Waste custody and independent treatment responsibility | Weighbridge and cohort-obligation ledger | cohort/waste ID; exact medium/component/chemistry/moisture; W_gen/open/out/close; dispatch receipt; actual T_done and facility date; acceptance and technology; supplier R; residues; original T0 and C_T; past responsibility drivers/postings; remaining T/C_T; scenario ID/version; replacement delta; waste generating process/activity/lot and generation period; original Q_g; direct versus shared attribution state; compatible complete treatment-pool drivers; originating durable versus operational branch; prior treatment amount/vector postings; actual scenario segment replaced and pending segment | Weigh actual distinct streams; reconcile storage independently of treatment evidence; independently inspect acceptance technology/residue coverage. Bind future obligations to responsible original/remaining lifetime capacity and record actual scenario replacement. Trace operational liquid waste to its generating activity/period and immutable lot/custody links. Separate direct current treatment, shared operational pools and old stored lots from durable retirement; audit prior scenario segmentation before replacement. Mandatory derivation and reconciliation before delivery: waste_custody is ledger only; operational_treatment attributes current operational native B to its generating activity/Q_g, bypassing lifetime allocation and any already-applied share. Old stored-lot corrections stay with original Q_g and prior postings. Only evidenced durable-cohort retirement uses obligation_basis with its independent original/remaining responsibility capacity. Actual replaces corresponding scenario segment/vector or a versioned delta; supplier_expand each disjoint treatment once. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; responsibility h | per event; reconcile each reporting period | Declared UTC window plus linked cohort past/future ledger | All actual suppliers, sites, users, failed and idle beneficiaries in this process | per reference flow | Dispatch and separate treatment receipt; facility acceptance; full residue ownership; independent capacity proof; history/scenario reconciliation; generation-lot period/Q_g; original and corrected scenario/vector postings; separate current versus prior-period correction |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| duty_seconds | access_output | Q=sum(union of usable accepted duty-slot seconds clipped to W))/(3600 s/Item(s)); subtract unavailable periods and reject incompatible copy concurrency; replacement is same promise. | accepted intervals; unavailable intervals; observation window; promise/copy links; cp_access | Q |  |
| capital_phase | vhs_copy, video_cd_copy, dvd_video_copy, bluray_video_copy, game_cd_copy, game_dvd_copy, game_bd_copy, game_cartridge, retail_building, shelving_asset, server_asset, tv_asset, console_asset, vhs_player_asset, disc_player_asset, replacement_case | capital_phase is an authored native-quantity accounting rule, not a source empirical formula. For each exact medium, case or asset, retain original quantity N0 (items or original floor m2), prior postings and original service capacity. At phase opening freeze residual fraction f_p and remaining capacity C_p together. Native attributable B_a=N0*f_p*d_a/C_p, where d_a is the target share of finite evidenced copy-hours, resource-hours or original-area-hours. N0>0, C_p>0, 0<=f_p<=1; all d are finite nonnegative, each d<=C_p and sum of current phase d<=C_p. Include all users, failed and idle capacity; do not redistribute idle to successful Q covertly. At revision subtract only current-phase postings from the phase-opening residual; freeze the new residual and matching remaining capacity together or consistently restate all affected history. At retirement the old phase residual includes every current-phase allocation. Whole-history postings plus residual equal N0; no negative remainder, default useful life, default mass or re-purchase at every issue. Never derive N0 from an environmental vector. Supplier manufacture vector reference R_a is original asset quantity, not an attributed quantity; B_a and R_a have matching units. | N0; f_p; d_a; C_p; phase postings; original supplier R | B_a |  |
| shared_native | All actual shared native input pools | Subdivide direct activities before allocating a shared native pool X. Direct/already attributed X bypasses another share. For positive X use B=X*d_target/sum(d_all), with complete finite nonnegative causal drivers including other products, failed work and idle provision; sum(d_all)>0 and target<=sum(d_all). Evidenced zero pools bypass division; unknown positive pools remain gaps. Resource-time for server reservations, occupied area-time for premises and recorded task time for repair are possible different drivers, not interchangeable defaults. Monetary rental revenue is not a universal physical allocator. Purchased subhire, premises or hosting native B is measured actual service, never an owned-asset fraction; do not add owned manufacture/electricity over the same supplier-inclusive duty slice. | X; target driver; complete all-beneficiary denominator; prior attribution | B |  |
| supplier_expand | All purchased product and treatment cards except reference output | Selected normalization order: FIRST build disjoint attributable native totals B, THEN divide once by Q, THEN expand each purchased product or actual owned-treatment service j as I_j=(B_j/Q)*(I_supplier,j/R_j), with positive finite compatible supplier R_j. Thus a 24-hour purchased rental package R=24 h stays 24 h; the selected one-hour output never changes supplier R to 1. I_j is an expanded environmental vector and cannot re-enter B. Direct collected elementary quantities E use E/Q without supplier expansion. An inherited attributable expanded total H uses H/Q; an inherited compatible already-normalized vector is retained unchanged, with no second Q or supplier expansion. Waste dispatch is a custody ledger, not an extra environmental vector. Final I is the sum of these disjoint product expansions, treatment expansions, E/Q and the stated inherited vectors; exclude the reference output, unexpanded waste dispatch and internal transfers. | native B; Q; supplier I; original positive compatible R; inherited-vector basis | I |  |
| energy_convert | access_electricity, digital_electricity, use_electricity | MJ=kWh*3.6; preserve actual supplier reference energy and separate process scope; do not convert an environmental vector into energy. | meter kWh; 3.6 MJ/kWh; cp_access_energy; cp_digital_energy; cp_use_energy | MJ |  |
| lot_balance | clean_water, clean_isopropanol | Collect serial/cohort opening, receipts, issue, paired return, replacement, loss, dispatch and closing stocks. Reusable original medium supply is capital_phase, not gross issue. Consumables reconcile opening/receipts/returns/use/irreversible loss/closing and prior upstream-posting state per child lot: post previously unposted consumed and irreversible discarded mass once, never issue mass plus unused return credit. Optical disc dusting/inspection and videotape specialist care are format-specific; the LOC source establishes care distinctions only, not a mandatory cleaning recipe or solvent default. Any actual cleaning chemical, component, air-can propellant or release needs its own chemically specific card and evidence; none may be hidden inside water or zero by omission. | opening; receipts; consumed; irreversible loss; unused return; closing; prior posting flags; cp_circulation | B |  |
| freight_distance | loaded_freight, empty_freight | Loaded native B=sum(loaded kg/1000*km); empty native B=sum(attributable empty vehicle km) only outside supplier coverage; keep t km and vehicle km separate. E.g. 0.04 t*25 km=1 t km; 8 empty km is a separate 8 vehicle km exchange, never 9 t km. | loaded kg; km; empty vehicle km; supplier empty coverage; cp_circulation | B_loaded and B_empty |  |
| digital_native | hosting_reserved, storage_reserved, network_transfer | For admitted digital rental or the booking system, measure reserved and busy/idle resource intervals separately. Integrate seconds/(3600 s/h); storage uses bytes/10^9 times elapsed hours for GB h (GiB=2^30 bytes); traffic uses bytes/10^9 for GB with ingress/egress and repeated downloads scoped once. Actual calendar billing endpoints include leap days; no fixed 365-day year. Zero traffic can retain real reserved resource burden. Do not treat a financial discount as reservation. Purchased supplier-inclusive hosting/network paths exclude duplicate owned hardware, electricity and PUE; a bare IT meter needs evidenced additional cooling and infrastructure. SCI supports software energy/embodied and reserved-capacity distinctions only; its carbon score and illustrative factors are not a supplier inventory or full category LCA. | reserved resources; raw bytes; raw seconds; billing endpoints; supplier coverage; cp_digital | B_compute, B_storage, B_network |  |
| travel_native | participant_travel | If raw passenger km, use the evidenced incremental purpose-attributed total directly. If raw vehicle km, convert to passenger km with actual passenger count and then the one purpose share. Supplier R must match; do not divide by occupancy twice. | raw distance; dimension; actual passenger count; purpose share; cp_use_travel | B_travel |  |
| waste_custody | All waste output cards | Use measured waste dispatch W_out as primary custody quantity; reconcile W_gen+W_open=W_out+W_close+other evidenced transfers without adjusting W_out twice. Treatment T_done is separately evidenced and may differ from dispatch. The cards below are conditional authored candidate technologies, not verified available routes: match actual medium composition, moisture, acceptance, recovery cut and supplier residues. One owner expands treatment once; supplier-contained electricity, recycling residues and final disposal are not added again. Uncovered residuals require specific added cards and fate evidence. Pending T is an explicit gap or tagged scenario, replaced upon actual evidence. No automatic recycling credit, assumed incineration or default landfill. Loss of a copy is not proof of air emission or known disposal. | W_gen; W_open; W_out; W_close; other transfers; T_done; cp_retirement | W ledger |  |
| obligation_basis | treat_optical, treat_tape, treat_cartridge, treat_case | Durable retirement only: Original obligation: B_T=T0*d_T/C_T with original lifetime responsibility capacity; retain all past postings. Remaining obligation: B_T=T_remaining*d_remaining/C_T_remaining only with matching remaining basis. Finite nonnegative drivers across all beneficiaries/idle, positive capacity and original>=past+current postings are required; phase changes conserve history. Actual treatment or maintenance replaces the same-cohort scenario or posts versioned delta; never dump future T on current Q. Current cleaning residue/wastewater and their recurring operational scenarios use operational_treatment, never this capacity allocation. | original or remaining T; matching original or remaining responsibility capacity; past postings; target driver; actual/scenario cohort ID; cp_retirement | B_T |  |
| operational_treatment | treat_solvent, treat_water | Operational cleaning treatment follows operational_treatment, not capital_phase or durable lifetime capacity. For each generating activity/lot g retain generation period and matching reference Q_g, attribution state, treatment already posted and scenario version. An already-attributed current operational amount uses native B_g=T_done,g directly; a genuinely shared treatment pool uses its complete compatible causal denominator once, then bypasses another share. Current-period Q includes only that period's generation responsibility. Earlier-period stored waste remains linked to its originating activity and Q_g: actual treatment replaces its previous scenario through a versioned native/vector delta in the original generation study or a separately disclosed prior-period correction, never an added burden divided by current Q. If no prior treatment was posted, disclose the missing original obligation and revise that original cohort; dispatch in the current period cannot transfer responsibility. A prospective recurring cleaning scenario uses its matching projected generating activity and Q_g; it cannot borrow media/case lifetime C_T. Keep physically untreated balances as pending; missing treatment evidence does not prove completion. | T_done by generating lot; generation period; Q_g; attribution state; shared-pool drivers; prior amount/vector postings; scenario segments; cp_retirement | B_g and versioned correction |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | Every title/platform stratum | Prove physical class and digital applicability; declare all functional/quality qualifiers and no audio/hardware/IP exploitation substitution. | Original contract; classification decision; title/format/platform manifest |
| dq_identity | Every selected row and reference output | Use official direct-read flow and support chain; unresolved UUID remains blank; count support alone proves neither service identity nor time equivalence. | Original response/receipt; exact flow/property/group; unit conversion |
| dq_quantity | Every native/expanded exchange | Retain raw dimension, attribution owner, original R, Q, phase/obligation postings and supplier coverage. Missing positive inventory, Q or denominator is a gap; no invented life/mass/use rate. | Raw logs; conservation calculation; coverage and typed expansion audit |
| dq_completeness | Actual and future whole lifecycle | Give occurrence/absence evidence for each conditional card; additional actual fuels, chemicals, asset repairs, title creation, hosting capacities or residues require specific cards and identity gaps; unlisted does not mean zero. | Completeness register; supplier original scope; residual ledger; prospective scenario uncertainty |


Synthetic dimensional checks, not empirical defaults: a promised slot from elapsed hour 0 to hour 30 has 2 h outage; the replacement overlaps for 3 h while covering the same promise, so Q=28 service items, not 31. Two distinct compatible seats for another 5 h give 10 additional items only if both are independently supplied. A 12-copy cohort N0=12 items has f_p=0.60 and C_p=900 copy h; target raw capacity is 3 copies*6 h=18 copy h, B=0.144 items. Other current-phase postings are 1.656 items: new residual fraction is (7.2-0.144-1.656)/12=0.45. Evidenced remaining capacity becomes 600 copy h; next target 2 copies*15 h=30 copy h gives B=12*0.45*30/600=0.27 items, not a repeat 12-copy purchase. Prior historical 4.8 plus current 1.8 plus next 0.27 plus remaining 5.13 equals 12. These asset drivers are independent of output Q.

With target Q=28, purchased subhire B=48 h and supplier vector 6 kg CO2 per R=24 h, the contribution is (48 h/28 items)*(6 kg CO2/24 h)=0.428571 kg CO2/item; 48/24 must not be divided by the one-hour output again. Future original retirement T0=9 kg pairs with original C_T=1200 duty h; prior responsible drivers 400 h imply 3 kg already posted, target 28 h implies 0.21 kg before Q. Remaining 6 kg pairs with remaining 800 h, never with C_p=600 copy h. Actual 8 kg treatment replaces a prior 9 kg same-cohort scenario via -1 kg before the same responsibility allocation, not 8+9. Waste 3 kg generated+1 kg opening=2.5 kg dispatched+1.5 kg closing; 2 kg treated leaves 0.5 kg dispatched pending, not another 2.5 kg treatment. A measured 18 kWh becomes 64.8 MJ before compatible supplier expansion; 2 GB transferred over a reserved 4 h service is neither 8 GB nor zero reserved capacity.

Repair verification examples (synthetic, not empirical defaults): current cleaning lot A generates 4 kg wastewater for Q_A=20 service items. Dispatch 3 kg and actual same-lot treatment 2 kg are independent: B_A=2 kg, not 2*d/C_T; actual normalized treatment is 0.1 kg/item. The 2 kg not yet treated (1 kg dispatched pending plus 1 kg still stored) stays an explicit pending gap or separate 2 kg scenario. A previous-period lot B has opening stored 3 kg and original Q_B=12; its prior whole-lot scenario posted 3 kg. In the current period B dispatches 3 kg but only 2.4 kg is actually treated: replace the corresponding 2.4 kg scenario by the actual 2.4 kg technology/vector and retain 0.6 kg pending scenario, never add 2.4 kg to Q_A. A native delta is zero if actual equals its replaced mass, while a supplier-technology vector delta may be nonzero; record both. For illustration only, a prior scenario vector of 10 kg CO2 per R=1 kg and actual vector of 12 kg CO2 per R=1 kg yield a correction 2.4 kg*(12-10) kg CO2/kg=4.8 kg CO2, or 4.8/12=0.4 kg CO2 per original-period item; 28.8 actual+6 pending=34.8 kg CO2 replaces the original 30 kg CO2 scenario. This correction is not divided by current Q_A=20. Overall opening 3+generation 4=dispatch 6+closing 1; actual treatment 2+2.4=4.4 and dispatched pending 6-4.4=1.6, independent of the 1 kg still stored. A genuine current shared cleaning-treatment pool of 6 kg with complete compatible generating-activity drivers 2 target, 3 other and 1 failed gives B=6*2/(2+3+1)=2 kg once; an already attributed 2 kg bypasses this share.

A reusable replacement-case cohort has original N0=20 items and supplier R=20 original items; historical postings are 4 items. Phase p opens f_p=0.8/C_p=800 case h. Raw target 4 cases*5 h=20 case h gives B=20*0.8*20/800=0.4 items; other disjoint raw drivers are 9 cases*20 h=180 case h, giving phase postings 20*0.8*180/800=3.6 items. Remaining capacity is 800-20-180=600 case h. Freeze the next residual (16-0.4-3.6)/20=0.6 with independently evidenced remaining capacity 600 case h. Next-period raw target 3 cases*10 h=30 case h gives B=20*0.6*30/600=0.6 items; retirement residual is 12-0.6=11.4 items. Historical4+phase4+next0.6+residual11.4=20 items. Supplier R stays 20, not 0.4 or 0.6; each attributable B is divided only by its matching service Q before expansion. No case is purchased again on every issue, and chemical consumption remains on lot_balance.

## 9. Validation Rules

Reject incomplete qualifiers, unknown Q, unsupported service/count conversion, overlapping incompatible copy promises, supplier R<=0, mixed native/vector units, double attribution/normalization, phase residual/capacity mismatch, unpaired future obligations, untracked content creation, and duplicate treatment. Check each conditional occurrence and exact row identity; report evidence gaps, skipped checks and uncertainty. A finite structural/measurement check does not scientifically approve this methodology or establish full TIDAS validation.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground service process inventory with explicit lifecycle components |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Declared homogeneous video/game rental stratum after applicability, identity and methodological review |
| excluded_use | Unqualified cross-title/media comparisons; audio or hardware rental; IP exploitation; unverified streaming equivalence; scientific approval claims |
| required_metadata | All required qualifiers; Q/window; service architecture; original supplier R; source hashes; raw units; asset and obligation phase histories; treatment/scenario owner |
| required_quality_disclosure | All unresolved identities/evidence; omitted lifecycle parts; actual vs prospective coverage; native/vector normalization basis; performed/skipped checks and uncertainty |
| update_trigger | Title/platform/format/entitlement, asset life/capacity, content creation, supplier scope, duty acceptance, delivery architecture, actual treatment or classification evidence changes |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF396/400–402: parent/leaf and adjacent audio, hardware and IP-rights distinctions only. Does not settle digital rental classification. |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011); https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29–32,37–40,64–65: functional reference, process map, lifecycle disclosure and allocation hierarchy. Product GHG only; no empirical media default or all-impact certification. PCR accounting equations are authored rules. |
| loc-av-care | official_guidance | Library of Congress, Care, Handling, and Storage of Audio Visual Materials; web snapshot 2026-12-04; https://loc.gov/preservation/care/record.html | Care, storage and maintenance/cleaning sections: format-specific handling and specialist magnetic-tape cleaning context. No lifetime, solvent quantity, operating setpoint or waste technology inferred. |
| gsf-sci-110 | standard | Green Software Foundation, Software Carbon Intensity Specification v1.1.0; https://sci.greensoftware.foundation/ | Energy, embodied emissions and software-boundary sections: reserved/provisioned infrastructure and coherent functional scaling for actual software components only. Not proof of rental applicability or full lifecycle inventory; numerical examples not adopted. |
