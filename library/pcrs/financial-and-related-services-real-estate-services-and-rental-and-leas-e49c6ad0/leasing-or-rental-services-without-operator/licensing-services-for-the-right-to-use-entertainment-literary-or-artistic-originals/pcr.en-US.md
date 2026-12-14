---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-entertainment-literary-or-artistic-originals
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Licensing services for the right to use entertainment, literary or artistic originals

## 1. Scope and Applicability

This category covers commercial grants to reproduce, distribute, incorporate, broadcast or show entertainment, literary, musical and artistic originals. It includes original films, sound recordings, radio and television programmes, prerecorded tapes and videos, reproduction of original artworks, and reprinting/copying manuscripts, books, journals and periodicals. It applies across licensors, publishers, studios, authors, artists and other rights holders; a brand, delivery technology or royalty arrangement does not determine the category. The grant object, permitted exploitation, territory, duration, quality, exclusivity and licensed capacity must be declared. Ordinary viewing/listening/subscription access and limited end-user licences bundled with products do not establish this category. Legal drafting/certification, standalone copyright revenue management, motion-picture rights management and artistic-rights management are separate services, although an attributable purchased service can be an input to a grant. These distinctions follow `un-cpc3-2025`.

Screen separately (a) original-vintage creation/acquisition and physical master preparation; (b) current negotiation, rights verification, licensing delivery and agreed support; (c) archival retention, protection and termination; and (d) actual downstream reproduction/distribution only to the extent that the stated service boundary owns it. The functional strata include audiovisual broadcasting/showing, sound/music exploitation, artwork reproduction, and literary/periodical reprinting. The cards below are conditional examples of atomic exchanges, not limits on these strata and not a mandatory production recipe. Physical filming, audio recording, printing, artwork materials, travel, venue use, storage and actual reproduction can be material. Every actual additional fuel, pigment, solvent, film stock, paper grade, vehicle, emission species and waste composition requires its own card and protocol rather than being hidden in an administration total.

This is an authored candidate accounting specification. `ghg-product-2011` supports general service definition, boundary disclosure and allocation principles; it does not prescribe an IP-specific unit, lifetime, formula, treatment recipe, emission factor or current legal duty. The ledger and prospective conservation rules here are explicit candidate rules requiring study-specific review. There are no empirical default consumptions, asset lives, royalties-to-impact factors or universal disposal routes.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.licensing-services-for-the-right-to-use-entertainment-literary-or-artistic-originals |
| classification_refs | CPC 3.0 73320; classification context, not an accepted mapping decision |
| covered_products | Commercial exploitation rights for all entertainment, literary, musical and artistic originals described above |
| excluded_products | Ordinary consumer access; limited end-user licences; legal drafting/certification; standalone rights/revenue management; software/database/R&D/trademark rights |
| representative_product | One fulfilled, contract-qualified grant to reproduce an identified original; examples span book reprinting, artwork reproduction, film showing and recording incorporation |
| production_route | Verified original provenance → source-vintage burden routing → current rights fulfilment/support → beneficiary allocation → one reference-flow normalization |
| market_state | Contractually specified rights delivered with declared support and remaining obligations |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one legally specified commercial exploitation grant for an identified original or declared bundle |
| How much | 1 Item(s) of an accepted rights grant; Q is the positive actual count of conforming grants in the collection interval |
| How well | Contract-specific permitted exploitation, original/version, territory, quality/format, licensed capacity, exclusivity and acceptance criteria; no equivalence inferred from price |
| How long or cycle | The exact contractual term and support/retention/termination schedule; no default year, stream-hour or work life |
| reference_flow_link | rights_grant |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Commercial exploitation grant for an identified entertainment, literary or artistic original |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | original_id; original_version; original_provenance; right_type; permitted_use; territory; contractual_term; exclusivity; licensed_capacity_unit; quality_format; acceptance_rule; Q_interval; support_schedule; retention_termination_duties; boundary_ownership; beneficiary_register; source_vintage; allocation_version; future_duty_status |

The required qualifiers belong in dataset metadata, process notes, reference-flow comments or equivalent fields. Count support identifies a property/unit chain only; it is not evidence that an unverified rights-service flow exists. A bundle is one item only where the declared contract and acceptance rule support that indivisible function. Separate unlike grants instead of silently adding licences, viewers, impressions, editions, copies and broadcast slots. Failed, revoked, idle or undelivered opportunities retain their burdens and status; they do not increase Q.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| rights_count | rights_grant | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Measure Q from actual accepted deliveries with the same qualifiers and interval; retain failed/revoked/idle and future reservations outside Q. |
| energy_conversion | creation_power, grant_power, archive_power, paper_pulp_power, disk_destroy_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ | MJ | Owning electricity protocols retain raw kWh and meter interval; convert native kWh × 3.6 = MJ before allocation; never convert again after expansion. |
| native_quantity | all inventory rows | Native physical or service property | Declared row unit | Keep native kg, MJ, tonne-km, asset unit, original unit and completed waste-treatment kg distinct from dimensionless supplier invocation n=x/r. Supplier expansion is only for a product/service INPUT with a verified matching upstream reference r and units; waste generation/transfer, measured elementary emission and reference outputs remain native-only. |
| single_normalization | all inventory rows | Attributable native amount or expanded vector | per reference flow | Preserve raw source amount, physical losses and all attribution shares; divide final allocated amount/vector by matching actual Q once. A 1 kg treatment dataset invocation is not a kg emission. |
| component_mass | archive_disk | Measured mass | kg | Measure the same serial/configuration disk component on a calibrated scale, with enclosure/packaging scope declared. No assumed per-machine mass and no borrowed camera/server capacity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified original/version with verified provenance, prior posting history and documented contractual grant; no assumption that an acquired or old original is burden-free |
| starting_condition_role | Source-vintage transfer condition; current rights fulfilment and future duties are separately owned |
| product_classification_scope | Commercial original-exploitation rights; consumers and independent licensee production are separately bounded |
| recursive_input_rule | For sublicensed rights record upstream original/grant identity, functional scope, exact supplier reference, carried vector and transfer ID; stop at verified supplied boundary, exclude overlapping direct activity and retain upstream gaps |
| upstream_dataset_requirement | Verified native reference amount/unit, technology/time/geography, source-vintage and completion stage, system boundary and allocation; otherwise preserve unexpanded native data and disclose unavailable vector |
| disclosure | Original strata, creation/acquisition ownership, downstream use/reproduction ownership, failed/idle beneficiaries, assets, old-Q duties, scenario/pending events, missing species/materials and exclusions |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_scope | all studies | Declare all functional strata and evaluate their actual causal physical activity. Ordinary access and a product-bundled end-user licence are excluded; owning a right does not automatically own every licensee/consumer activity. | un-cpc3-2025 |
| boundary_original | source original and current grant | Use two distinct routing stages. First route each source-native event to original vintage, current duty, reusable asset or historical generating responsibility using causal records. Then allocate each routed pool among its complete actual beneficiaries. Unique source_event_id and transfer_id prevent posting the source both directly and through its original/supplier vector. | ghg-product-2011 |
| boundary_duties | support retention termination | Inventory the complete contractual schedule of future support, updates, preservation, recall, destruction or return even where current work is small. Unperformed duties remain scenario/pending events for their original generating cohort Q; current completion settles that cohort or posts one versioned actual-minus-scenario delta. Reservations are not historical consumption or delivered Q. | ghg-product-2011 |
| boundary_routes | conditional physical routes | Apply paper pulping only to operator-accepted segregated paper of known coating/ink/contamination, and magnetic-disk destruction only to actual disks of known construction. A chemical bath, photographic fixer, nitrate/acetate film, solvent-bearing art waste or lithium battery needs its own chemistry-specific authorised route, inventory and downstream completion evidence; none is defaulted to these example routes. | ghg-product-2011 |
| boundary_completion | waste and supplier chains | Generation, stock, dispatch, receipt and actual treatment completion are different events. Do not label dispatch or receipt as end-of-life completion, claim a recycling credit without a matched method, or hide downstream wastewater/residue gaps. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| original | Original creation and master preparation | conditional | Actual study-owned attributable creation/master work; inspect audiovisual, musical, artwork and literary routes separately | source_vintage | One identified original/version with native output count N0 and source-vintage transfer history |
| grant | Commercial grant fulfilment | required | All studies; includes owned agreed delivery/support work | reference_process | Q actual accepted qualified grants |
| archive | Preservation and reusable archive component | conditional | Actual retention/security/return or archive-component obligation | support | Actual retention interval and component native capacity, not a default rights lifetime |
| paper_pulp | Segregated manuscript-paper pulping | conditional | Only actual operator-approved paper composition, pulping technology and completed batch | treatment | Actual completed dry-paper kg W, original generation cohort retained |
| disk_destroy | Secure magnetic-disk mechanical destruction | conditional | Only actual disk construction, decontamination, operator evidence and completed shred batch | treatment | Actual completed disk kg Wd, original component/obligation history retained |

### Process: Original creation and master preparation (`original`)

#### Inputs

##### Product flows

###### Alternating current (`creation_power`)

Only actual study-owned creation or master preparation; split supplier-covered power.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Original source E0=creation meter kWh × 3.6 is retained in cp_original_vintage; current attributable native amount is sum b×t divided by Q, where t is the documented actual interval withdrawal, not the full E0. Select native exchange OR its compatible expanded vector once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_creation_power)
  - Upper: max(H_creation_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for creation_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated woodfree printing paper (`manuscript_paper`)

Only this actual paper grade in owned manuscript/master/proof preparation; other grades separate.

- Selected flow: Uncoated woodfree printing paper
- Flow property / unit: Mass / kg
- Amount rule: Reconciled dry-paper consumption including irreversible unused loss, separated from opening carried burden; route and allocate to Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_manuscript_paper`
- Sources: `ghg-product-2011`

###### Titanium dioxide, rutile pigment (`art_titanium_dioxide`)

Only verified use of separate rutile pigment in owned art-master production; binder and solvent are separate rows if present.

- Selected flow: Titanium dioxide, rutile pigment
- Flow property / unit: Mass / kg
- Amount rule: Actual dry TiO2 mass from weighed pigment and verified composition, including rejected artwork loss; source-route then allocate to Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_art_titanium_dioxide`
- Sources: `ghg-product-2011`

###### Creation service for one identified original creative work (`supplied_original`)

Only an actual commissioned or acquired original with verified original/version and supplier scope; exclude all directly inventoried creation covered by its vector.

- Selected flow: Creation service for one identified original creative work
- Flow property / unit: Number of original works / Item(s)
- Amount rule: Original supplied x0 original-work units and reference r original-work units are retained in cp_original_vintage. Current released t excludes historical h and retained future c; dimensionless n=t/r expands only the compatible released U. Allocate released t/U by b and divide grant Q once; omit directly measured creation already included in this supplier scope.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplied_original`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Waste uncoated manuscript paper (`original_paper_waste`)

Only actual segregated waste of this grade; contamination/composition determines route.

- Selected flow: Waste uncoated manuscript paper
- Flow property / unit: Mass / kg dry
- Amount rule: Generation dry mass and stock/dispatch/receipt/completion ledger; associated generation responsibility allocated to Q, never equated to completed treatment
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_original_paper_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_original_paper_waste)
  - Upper: max(H_original_paper_waste)
  - Unit: kg dry
  - Basis: Per reference flow, independently screened by qa_matched_records for original_paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Commercial grant fulfilment (`grant`)

#### Inputs

##### Product flows

###### Alternating current (`grant_power`)

Actual negotiations, verification and licensed delivery; shared baseload retains all beneficiaries.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual grant-fulfilment native kWh × 3.6, separated from original creation/archive power, beneficiary share / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_grant_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_grant_power)
  - Upper: max(H_grant_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for grant_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Commercial exploitation grant for an identified entertainment, literary or artistic original (`rights_grant`)

Only accepted grants meeting all required qualifiers; actual future delivery is not presumed.

- Selected flow: Commercial exploitation grant for an identified entertainment, literary or artistic original
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rights_grant`
- Sources: `ghg-product-2011`; `un-cpc3-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Preservation and reusable archive component (`archive`)

#### Inputs

##### Product flows

###### Alternating current (`archive_power`)

Only contractually owned archive/support; distinguish current actual from future scenario.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual retention/support interval native kWh × 3.6; current-duties and original-cohort old-Q settlements separately allocated
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_archive_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_archive_power)
  - Upper: max(H_archive_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for archive_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Magnetic hard disk drive (`archive_disk`)

Only an actual separately inventoried disk; physical repair/replacement input recorded as new component event.

- Selected flow: Magnetic hard disk drive
- Flow property / unit: Mass / kg
- Amount rule: Use cp_archive_disk: D0 measured original manufacture kg; h_D posted kg; d_rem=D0−h_D; separate capacity K0/K_rem in component-hours. For actual use u_j, current d_j=d_rem×u_j/K_rem kg; native supplier n_j=d_j/r_kg dimensionless; corresponding V_j=R_V×u_j/K_rem. Record native kg exchange OR compatible expanded vector once, then / matching Q. Neither d_j nor retirement kg-equivalent is a new purchase or physical waste mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_archive_disk`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_archive_disk)
  - Upper: max(H_archive_disk)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for archive_disk
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Waste magnetic hard disk drive (`archive_disk_waste`)

Only actual magnetic disk retirement; batteries and unrelated electronics excluded and separately inventoried.

- Selected flow: Waste magnetic hard disk drive
- Flow property / unit: Mass / kg
- Amount rule: Measured discarded disk mass; generation/stock/dispatch/receipt/completion separated; retirement residual returned to original beneficiary cohorts before / matching Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_archive_disk_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_archive_disk_waste)
  - Upper: max(H_archive_disk_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for archive_disk_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Segregated manuscript-paper pulping (`paper_pulp`)

#### Inputs

##### Product flows

###### Alternating current (`paper_pulp_power`)

Actual pulping batch; no electricity implied by dispatch alone.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Completed-batch meter kWh × 3.6, allocated to that native W and original generating Q; native MJ divided by matching supplier reference if expanded
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_pulp_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_pulp_power)
  - Upper: max(H_paper_pulp_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_pulp_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Freshwater, industrial process supply (`paper_pulp_water`)

Actual pulper water input; supplied-water boundary and metered returns explicit.

- Selected flow: Freshwater, industrial process supply
- Flow property / unit: Mass / kg
- Amount rule: Measured batch makeup water using volume × measured density where needed; recirculation distinguished; treatment share / original Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_pulp_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_pulp_water)
  - Upper: max(H_paper_pulp_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_pulp_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Waste uncoated manuscript paper (`paper_pulp_feed`)

Segregated known-composition paper accepted by an actual pulper; stored/received-only amounts pending.

- Selected flow: Waste uncoated manuscript paper
- Flow property / unit: Mass / kg dry
- Amount rule: Actual completed dry-paper feed W only, matched to generation/receipt IDs; allocate treatment to original generating cohorts and their Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_pulp_feed`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_pulp_feed)
  - Upper: max(H_paper_pulp_feed)
  - Unit: kg dry
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_pulp_feed
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Recovered cellulose pulp, wet (`paper_fibre`)

Only actual saleable recovered pulp; reject fractions separately characterized.

- Selected flow: Recovered cellulose pulp, wet
- Flow property / unit: Mass / kg wet
- Amount rule: Measured wet pulp with dry-solids fraction; preserve native coproduct output before consistent allocation; no automatic avoided-virgin-paper credit
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_fibre`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_fibre)
  - Upper: max(H_paper_fibre)
  - Unit: kg wet
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_fibre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Wastewater from uncoated-paper pulping (`paper_effluent`)

Only actual effluent with characterized composition; not an elementary discharge until actual release demonstrated.

- Selected flow: Wastewater from uncoated-paper pulping
- Flow property / unit: Mass / kg
- Amount rule: Metered aqueous effluent with dry suspended-solids/contaminant assay; retain storage/transfer and unresolved downstream treatment, original Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_effluent`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_effluent)
  - Upper: max(H_paper_effluent)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_effluent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Secure magnetic-disk mechanical destruction (`disk_destroy`)

#### Inputs

##### Product flows

###### Alternating current (`disk_destroy_power`)

Actual mechanical destruction electricity only; separate downstream refining and receipt-only batches.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Completed shred-batch raw kWh × 3.6; assign actual completed feed Wd and original generating responsibility, then divide matching historical Q once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_disk_destroy_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_disk_destroy_power)
  - Upper: max(H_disk_destroy_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for disk_destroy_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Waste magnetic hard disk drive (`disk_destroy_feed`)

Actual secure mechanical shredding after documented decontamination; no assumed chemistry or entire-board recycling.

- Selected flow: Waste magnetic hard disk drive
- Flow property / unit: Mass / kg
- Amount rule: Actual completed shred feed Wd with serial/batch identity; match original generation cohort and retirement obligation; / its Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_disk_destroy_feed`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_disk_destroy_feed)
  - Upper: max(H_disk_destroy_feed)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for disk_destroy_feed
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Aluminium scrap from magnetic-disk destruction (`disk_aluminium`)

Only actually separated aluminium of stated composition; other metals/board residue separately recorded.

- Selected flow: Aluminium scrap from magnetic-disk destruction
- Flow property / unit: Mass / kg
- Amount rule: Weighed separated aluminium fraction and assay; retain downstream metal recovery stage and method; allocate original responsibility / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_disk_aluminium`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_disk_aluminium)
  - Upper: max(H_disk_aluminium)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for disk_aluminium
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Polymer-rich magnetic-disk shredder residue (`disk_residue`)

Only actual residue; hazardous components have separate chemistry-specific route and cards.

- Selected flow: Polymer-rich magnetic-disk shredder residue
- Flow property / unit: Mass / kg
- Amount rule: Measured characterized residual fraction with composition, transfer/completion status and original generating cohort / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_disk_residue`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_disk_residue)
  - Upper: max(H_disk_residue)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for disk_residue
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Particulate matter, diameter less than 2.5 micrometres, to air (`disk_pm25`)

Only actual environmental release; captured dust remains a characterized waste row, not an air emission.

- Selected flow: Particulate matter, diameter less than 2.5 micrometres, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual species-specific PM2.5 stack/fugitive measurement or operator model with exhaust volume, PM mass and size fraction; original generating share / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_disk_pm25`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_disk_pm25)
  - Upper: max(H_disk_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for disk_pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_hierarchy | all pools | First subdivide and directly assign attributable events; justify any avoided allocation. Where unavoidable, use a demonstrated physical relationship; if none exists, document a justified economic or other relationship and sensitivity. Royalties are financial allocation data only, never physical quantity or an environmental factor. Apply the same method to matched input/output chains. | ghg-product-2011 |
| allocate_two_stage | source-vintage and current duty | Native attribution applies to every row without inventing an upstream burden. Retain original native x0_s[u_s], prior native posting h_s and actual addition add_s; x_avail_s=x0_s+add_s−h_s. Route available quantities to original/current-duty destinations o with a_s,o, sum a=1. Evidence-based interval withdrawal w_s,o gives t_s,o=w_s,o×a_s,o×x_avail_s; retain c_s,o=(1−w_s,o)×a_s,o×x_avail_s as unposted attribution carry. Stage 2 allocates only released t among actual beneficiaries with b_s,o,j, sum b=1 including failed/idle. x_j=sum_s,o b_s,o,j×t_s,o; divide by matching Q_j once. Native closure is h_s+sum t_s,o+sum c_s,o=x0_s+add_s. Actual waste generation/stock/transfer, directly measured elementary emissions and reference-product outputs use this native attribution only: no supplier r, fictitious manufacture vector or upstream expansion is required or permitted for the waste/emission/output itself. Keep physical event quantity/date separately from attribution equivalents, so a future beneficiary allocation never creates a second generation/transfer/emission. Only product/service INPUTS with a verified matching upstream reference r_s and fixed source-bound Vref_s may additionally use B0_s=(x0_s/r_s)×Vref_s, R_open_s=B0_s+Badd_s−H_s, U_s,o=w_s,o×a_s,o×R_open_s and C_s,o=(1−w_s,o)×a_s,o×R_open_s. For those eligible inputs only, V_j=sum b_s,o,j×U_s,o and H_s+sum U+sum C=B0_s+Badd_s; n_s,o=t_s,o/r_s is dimensionless and may expand only where n×Vref reproduces U. Missing supplier support leaves the input native-only with an explicit vector gap. Direct measured emissions remain their measured species/compartment coordinate, never a second upstream supplier vector. Original-owned product/service input history uses cp_original_vintage; cp_original_paper_waste keeps its separate native generation/attribution ledger. Actual treatment resources/services are separate inputs and cannot be inferred by expanding waste mass. Never re-expand full original x0, change old postings using a new factor, combine a native input with its expanded vector, or post one source directly and through transfer. | ghg-product-2011 |
| allocate_original_history | acquired/old originals and consumable stock | For original or material vintage retain original burden B0/native N0, all historical postings H, remaining burden R=B0−H, physical opening quantity, additions, consumption, loss and closing. A transfer carries the actual remaining vector with a unique ID; previously posted fractions cannot be manufactured again. Irreversible unused loss belongs to generating beneficiaries, not to a disappearing closing-stock balance. Unsupported or missing history remains a gap rather than zero. | ghg-product-2011 |
| allocate_reusable | each independently inventoried asset or component | Record original N0 native capacity and B0, historical use/burden, remaining physical capacity K and remaining burden R per phase. Allocate actual interval use to all beneficiaries including idle/failed use. Prospective revision changes only the remaining capacity and redistributes conserved R; old postings H stay fixed. Incremental repairs are new events with their own capacity/history. Archive disks, camera parts and replaced components require their own native quantity/history; no borrowing a whole-machine denominator. At retirement allocate unused R to original beneficiaries or disclosed residual responsibility; H plus allocated retirement residual must equal B0 plus repairs. | ghg-product-2011 |
| allocate_treatment | actual waste treatment and durable obligations | Current operational treatment resources follow actual completed native waste quantities and original generating cohorts/Q. This PCR supplies no independent lifetime-amortization algorithm for a preservation/disposal promise and assigns it no additional fixed burden vector. Every real contract-included preservation, support, return and disposal duty remains in the complete full-term event schedule cp_contract_duties, as actual, scenario or pending with original responsibility/Q. Scenario estimates are replaced by actual resources or adjusted once through a versioned delta, never posted together in full or added to a second duty vector. | ghg-product-2011 |

The vector notation preserves every environmental exchange separately, including its species, compartment and unit. It does not author a combined flow card or imply that an unresolved supplier vector is available. Prospective beneficiary reservations can support scenario capacity but are not actual historical postings; revised demand cannot silently erase future contractual obligations.

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

Every protocol is owned by the listed process and produces the listed row only. Preserve the original native quantity/unit alongside the normalized output. A missing supplier vector does not make the physical quantity zero. For unlisted actual materials or chemicals, add one specific atomic card and its process-owned measurement/composition protocol before modelling. The source citation supports principles only; actual contractual, technical and quantity evidence must come from the study.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_creation_power | original | creation_power | contract, meter, material and responsibility ledger | source_event_id; original_id/version; meter_start/end; raw_kWh; time/site; supplier_reference_MJ; creation_ownership; a; b; transfer_id; Q ; cp_original_vintage and interval t/U plus closing c/C | Read calibrated meter/submeter and reconcile source-vintage register; exclude supplier-overlapped power Follow cp_original_vintage for source-original, posted, current released and future carried quantities; historical creation attribution equivalents do not create new current physical consumption. Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw kWh → MJ (×3.6) | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_manuscript_paper | original | manuscript_paper | contract, meter, material and responsibility ledger | stock_vintage; dry_opening/additions/used/lost/closing; moisture; paper_grade; historical_H; carried_R; invoice/weighing; transfer_id; Q ; cp_original_vintage and interval t/U plus closing c/C | Weigh dry-equivalent stocks and scrap; reconcile opening + additions = used + irreversible loss + closing; separate prior postings and carried vector Follow cp_original_vintage for source-original, posted, current released and future carried quantities; historical creation attribution equivalents do not create new current physical consumption. Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw wet kg; dry fraction → dry kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_art_titanium_dioxide | original | art_titanium_dioxide | contract, meter, material and responsibility ledger | original_id; pigment_batch; raw_pigment_kg; TiO2_mass_fraction; rejected/lost/retained; binder/solvent_ids; source_event_id; a; b; Q ; cp_original_vintage and interval t/U plus closing c/C | Calibrated weighing plus supplier composition/assay; multiply pigment kg by verified TiO2 fraction; separately inventory binder/solvent and actual residues Follow cp_original_vintage for source-original, posted, current released and future carried quantities; historical creation attribution equivalents do not create new current physical consumption. Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw pigment kg × fraction → dry TiO2 kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_original_paper_waste | original | original_paper_waste | contract, meter, material and responsibility ledger | generation_id; original_cohort_Q; wet_kg; dry_fraction; contamination; opening/generated/dispatched/received/completed/closing; batch_id | Weigh and characterize at generation; maintain separate physical stock, in-transit and operator completion records; reconcile same dry basis Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw wet kg × dry fraction → dry kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_grant_power | grant | grant_power | contract, meter, material and responsibility ledger | source_event_id; grant_id; meter_start/end; raw_kWh; supplier_reference_MJ; beneficiary_idle_failed; current_duty_id; a; b; Q | Read calibrated meter or reconciled shared billing with physical driver and all beneficiaries; exclude original/archive overlap Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw kWh → MJ (×3.6) | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_rights_grant | grant | rights_grant | contract, meter, material and responsibility ledger | grant_id; original_id/version; permitted_use; territory; term; exclusivity; capacity_unit; quality; acceptance_date; failed/revoked/idle; interval; Q; future_duty_schedule | Reconcile signed licence scope and actual acceptance/delivery records; count unique conforming grants; keep forecasts and reservations separate | raw accepted Item(s) → Item(s) | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_archive_power | archive | archive_power | contract, meter, material and responsibility ledger | archive_id; original_vintage; duty_id; generating_Q; raw_kWh; meter_interval; actual/scenario/pending; prior_scenario_version; source_event_id; transfer_id; a; b | Read calibrated archive meter and reconcile each contractual duty interval; separate current obligations from old-Q settlements and future forecasts Link cp_contract_duties full schedule, event IDs and one replacement/delta. Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw kWh → MJ (×3.6) | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_archive_disk | archive | archive_disk | contract, meter, material and responsibility ledger | component_serial/configuration; measured_D0_kg; supplier_r_kg; source_bound_Vref; n0; B0; native_posted_h_D_kg; native_remaining_d_rem_kg; vector_history_H_V; vector_remaining_R_V; original_capacity_K0_component_hours; phase_K_rem; actual_u_j; idle_failed; repair_event_ids; current_d_j_kg/n_j/V_j; retirement_native_equivalent/vector; physical_retired_mass_kg; representation_mode; transfer/posting_id; original_Q | Calibrated same-component weighing establishes D0, procurement establishes original supplier r_kg/reference version/vector. Reconcile h_D+d_rem=D0 and H_V+R_V=B0 with the same fixed source reference. Independently inspect component-hours K0, historical use, phase revision and remaining K_rem. Calculate current d_j=d_rem×u_j/K_rem and n_j=d_j/r_kg; verify vector compatibility before selecting native OR expanded representation, then original Q once. Actual discarded kg has a separate waste record. Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw D0/r_kg/h_D/d_rem/d_j [kg]; independent K0/K_rem/u [component-hours] → current kg/Q OR compatible vector/Q | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_archive_disk_waste | archive | archive_disk_waste | contract, meter, material and responsibility ledger | component_serial; original_B0/H/R; retirement_date; measured_kg; composition; generation_id; original_generating_Q; stock/dispatch/receipt/completion; residual_assignment | Weigh retired component and reconcile serial/history plus transfer/receipt/completion certificates; retain uncompleted downstream stages Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw weighed kg → kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_paper_pulp_feed | paper_pulp | paper_pulp_feed | contract, meter, material and responsibility ledger | batch_id; generation_id; original_cohort_Q; received_wet_kg; dry_fraction; completed_dry_W; rejected_kg; opening/closing_stock; technology/operator; coating/ink/contamination | Verify actual pulper completion sheet and dry-basis weighbridge/assay; keep received-but-untreated quantities pending Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw wet kg × dry fraction → completed dry kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_paper_pulp_power | paper_pulp | paper_pulp_power | contract, meter, material and responsibility ledger | batch_id; original_generation_id/Q; raw_kWh_start/end; completed_W; supplier_reference_MJ; operator_boundary; actual/scenario_version | Read actual completed-batch meter and reconcile operator boundary; match actual resources to original generating cohorts rather than current grants Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw kWh → MJ (×3.6) | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_paper_pulp_water | paper_pulp | paper_pulp_water | contract, meter, material and responsibility ledger | batch_id; makeup_volume_m3; measured_density_kg_m3; recirculated_kg; returned_kg; water_boundary; completed_W; original_Q | Use calibrated supply meter and density/temperature evidence; multiply volume by density, exclude internal recirculation from new supply Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw m3 × measured kg/m3 → kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_paper_fibre | paper_pulp | paper_fibre | contract, meter, material and responsibility ledger | batch_id; wet_pulp_kg; dry_fraction; saleable_acceptance; reject_kg; original_Q; coproduct_method; downstream_boundary | Weigh actual recovered wet pulp and measure solids; reconcile dry-fibre/contaminant/water balance and coproduct allocation Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw wet kg; dry fraction → wet kg and dry kg auxiliary | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_paper_effluent | paper_pulp | paper_effluent | contract, meter, material and responsibility ledger | batch_id; effluent_kg; suspended_solids_fraction; contaminants; water_balance; storage/dispatch/receipt/completion; original_Q; downstream_gap | Meter effluent and sample actual composition; reconcile water and dry-solid fractions, route to actual receiving treatment and retain pending stages Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw effluent kg and assay fractions → kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_disk_destroy_feed | disk_destroy | disk_destroy_feed | contract, meter, material and responsibility ledger | batch_id; component_serials; generation_id; original_Q; received_kg; completed_Wd; composition; decontamination; shred_technology; pending_kg | Check completion certificates and weighed feed with serial reconciliation; actual secure shredding is distinct from dispatch and downstream refining Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw weighed completed kg → kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_disk_aluminium | disk_destroy | disk_aluminium | contract, meter, material and responsibility ledger | batch_id; output_kg; aluminium_assay; other_metal_kg; original_Q; coproduct_method; next_operator; downstream_completion | Weigh separated aluminium fraction and assay; retain actual downstream recovery handoff, avoiding assumed pure-metal or avoided-burden credit Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw weighed fraction kg → kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_disk_residue | disk_destroy | disk_residue | contract, meter, material and responsibility ledger | batch_id; residue_kg; polymer/metal/contaminant_assay; stock/dispatch/receipt/completion; original_Q; downstream_gap | Weigh actual residual material, characterize and match operator route; add separate rows for other actual recovered metals, captured dust and hazardous fractions Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw weighed residue kg → kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_disk_pm25 | disk_destroy | disk_pm25 | contract, meter, material and responsibility ledger | batch_id; exhaust_m3; particulate_mg_m3; PM2.5_fraction; capture_efficiency_boundary; fugitive_measurement; species_model; original_Q | Measure actual stack/fugitive PM2.5 or use operator-specific species model: exhaust m3 × mg/m3 × size fraction / 1e6 = kg; separately reconcile captured dust and avoid duplicate stack/fugitive scope Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw m3; mg/m3; size fraction → PM2.5 kg | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_supplied_original | original | supplied_original | contract, meter, material and responsibility ledger | source_event_id; original_id/version/stratum; supplier_original_units_x; reference_r_original_units; supplier_scope; B0/H/R; transfer_id; a; b; grant_Q ; cp_original_vintage and interval t/U plus closing c/C | Verify supplier original units/reference and full source boundary; reconcile original-vintage unposted vector with prior H and direct-creation exclusions before expansion Follow cp_original_vintage for source-original, posted, current released and future carried quantities; historical creation attribution equivalents do not create new current physical consumption. Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw original-work Item(s); reference original-work Item(s) → dimensionless n; separate vector per grant | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_disk_destroy_power | disk_destroy | disk_destroy_power | contract, meter, material and responsibility ledger | batch_id; generation_id; original_cohort_Q; raw_kWh_start/end; completed_Wd; supplier_reference_MJ; operator_scope; actual_scenario_version | Read calibrated actual completed-shred-batch meter and completion certificate, retaining original cohort and downstream refinery gaps Mandatory derivation and reconciliation before delivery: Reconcile native quantity → mutually exclusive source_event_id/transfer_id routing → all-beneficiary allocation → matching Q once; per reference flow Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | raw kWh → MJ (×3.6) | each event or completed batch; interval reconciliation | whole source-vintage history; current interval and future duties separate | original/fulfilment site, actual operator and component serial scope | per reference flow | contract, calibration, composition, acceptance, native reference, burden history, transfer and completion evidence |
| cp_original_vintage | original | original_source_history | owned-original source quantity/vector and transfer ledger | original_id/version/stratum; source_event_id; direct_or_supplier_path; original_x0_s/u_s; optional_verified_input_supplier_r_s/fixed_Vref_s/B0_s; separate_add_s/optional_Badd_s_events; posted_h_s/optional_H_s; available_x_avail_s/optional_R_open_s; a_s,o; actual_w_s,o/evidence; release_t_s,o/optional_U_s,o; closing_c_s,o/optional_C_s,o; b_s,o,j/all_failed_idle; future_reservation_status; posting/transfer_id; original_cohort_Q | This protocol covers original-owned product/service INPUT sources only. Reconcile native x0 from creation meter, weighing or composition and historical native postings independently. Prove x0+add=h+sum t+sum c from actual w and both routes. Supplier r, fixed Vref, B0/H/R and vector conservation are conditional on a separately verified matching upstream input; without that support retain native-only data and disclose the vector gap. Where eligible, split fixed reference versions by vintage, prove B0+Badd=H+sum U+sum C and expand current t/r only when matching U. Waste generation/transfer, measured emissions and reference outputs have separate native ledgers and never acquire a supplier vector through this protocol. | per-source native u_s: kWh×3.6→MJ, wet kg×dry fraction→dry kg or original Item(s); optional eligible upstream t/r dimensionless; verified input vector only | each source event, withdrawal and phase revision | complete original-vintage history, current interval and unposted future carry | original-process-owned product/service INPUT sources only; exclude waste generation/transfer, measured elementary emission and reference-output ledgers | allocate only current t/U by b and divide matching Q once; historical h/H and future c/C excluded from current numerator | original records, fixed supplier reference, historical postings, actual utilization, all beneficiaries, exclusive transfers and conservation checks |
| cp_contract_duties | grant | complete_contract_future_events | full-term contractual duty and once-only settlement event ledger | contract_id; original/version; original_responsibility/Q; complete_term; every_duty_event_id/type/due_date/beneficiary_failed_idle; native_quantity/unit; scenario_reference/version; actual_owning_process/protocol; source/posting/transfer/settlement_id; actual_measurement; actual/scenario/pending; replacement_marker_or_signed_delta; unfulfilled_reason/release_transfer_evidence | Read full contract/amendments and enumerate every support, preservation, return and disposal event through the final due date. Retain native scenario/pending quantity, owning measurement protocol and original Q for each event; on completion link actual process record and replace its forecast or post one actual-minus-prior-forecast delta. This ledger only routes the same resource events; it generates no additional fixed vector or lifetime amortization. | separate event-native units; electricity kWh×3.6→MJ, disposal measured kg; no unlike-unit sum | contract creation, every amendment and every event due/completion | whole contract term, historic forecast versions and entire unfulfilled schedule | grant-owned complete contract and actual archive/paper_pulp/disk_destroy process records | settle each event to original responsibility/Q once; actual separate from scenario/pending; no second obligation vector added to actual operational resources | full contract, schedule reconciliation, actual evidence, unique settlement IDs and no-overlap checks |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| native_energy | creation_power, grant_power, archive_power, paper_pulp_power, disk_destroy_power | E0_MJ = 3.6 × raw_kWh is the original native meter source; cp_original_vintage retains prior h/H and closing c/C. Only a verified matching upstream electricity input may use source-bound n=t_MJ/r_MJ for actual released t, not full E0; absent supplier support retain native MJ and a vector gap; current actually performed operational electricity has h=0,w=1. Keep native MJ, dimensionless n and compatible vector separate, selecting native OR expanded once. | owning meter protocol; raw_kWh; matching r_MJ; verified V_supplier | native MJ; dimensionless n; separate vector | ghg-product-2011 |
| two_stage_route | all inventory rows | All rows: native x0+add=h+sum t+sum c; route/release t by actual a,w and allocate only t by b before matching Q once. Waste generation/transfer, measured elementary emissions and reference output remain native-only, without supplier r or a manufactured upstream vector. cp_original_vintage applies only to original product/service INPUT history; verified upstream inputs may additionally conserve B0+Badd=H+sum U+sum C and expand released t/r once. Actual treatment inputs stay separate from waste quantities. | all rows: source_event_id; transfer_id; x0; h; x_avail; a; w; t; c; b; Q; eligible original product/service input only: cp_original_vintage and optional verified R_open/U/C/supplier native reference | exclusive native amounts, vectors and per-reference values | ghg-product-2011 |
| stock_conservation | manuscript_paper, archive_disk | Opening + additions = used + irreversible lost + closing; B0 + added burden = prior H + current postings + closing carried R. Physical losses carry their unposted vector to generating responsibility | vintage quantities; B0; H; R; losses; transfer history | physical and burden closure independently | ghg-product-2011 |
| component_phase | archive_disk | cp_archive_disk retains D0[kg], supplier r_kg, n0=D0/r_kg and B0=n0×Vref, native h_D/d_rem and vector H_V/R_V independently from capacity K0/K_rem[component-hours]. After a prospective K_rem revision, actual use u_j yields d_j=d_rem×u_j/K_rem; n_j=d_j/r_kg; V_j=R_V×u_j/K_rem. Require n_j×the fixed source-bound Vref=V_j before expansion. Freeze h_D/H_V; next d_rem subtracts sum d_j and next R_V subtracts sum V_j. Preserve failed/idle use and assign residual kg-equivalent/vector at retirement. Actual discarded mass is measured separately, not equal to unallocated manufacture share. Keep each repair as a distinct source; select native OR expanded representation once. | cp_archive_disk; D0; r_kg; source-bound Vref; n0; B0; h_D; d_rem; H_V; R_V; K0; K_rem; u_j; repair events; original Q; representation_mode | phase history and conserved unallocated remainder | ghg-product-2011 |
| duty_settlement | archive_power, paper_pulp_feed, disk_destroy_feed | Actual completion replaces matching forecast, or post one signed versioned delta = actual − previous scenario. Keep original cohort Q and original generating responsibility. Use cp_contract_duties for the complete actual/scenario/pending schedule and once-only postings; no independent obligation amortization/vector is added to operational resources. Treatment resources use actual completed W only | cp_contract_duties; duty event; complete term/schedule; completion evidence; original Q; scenario version; source/posting/settlement ID; delta ID | actual/scenario/pending status and no duplicate settlement | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Worked Closure Examples

All values below are synthetic dimensional demonstrations, not empirical factors, expected service consumption or recommended lives. Each coordinate of a real environmental vector is kept separately. The illustrative supplier vector must never be used as actual evidence.

1. **Two routing stages with prior history, partial withdrawal, future carry and non-unit Q.** This example is an eligible product INPUT with a matching synthetic upstream supply, not an emission or waste flow. The historical source meter recorded x0=18 kWh=64.8 MJ, with invented source-bound r=3.6 MJ and Vref=(2 kg CO2,0.01 kg NOx), hence original n0=18 and B0=(36,0.18). cp_original_vintage records prior native posting h=12.96 MJ and H=(7.2,0.036), leaving x_avail=51.84 MJ and R_open=(28.8,0.144). Causal records route a_O=75% to original vintage O and a_D=25% to the current-duties responsibility pool D: available O=38.88 MJ/(21.6,0.108), D=12.96 MJ/(7.2,0.036). Actual O withdrawal w_O=50% releases t_O=19.44 MJ/U_O=(10.8,0.054) and retains c_O=19.44 MJ/C_O=(10.8,0.054); D w_D=100% releases12.96 MJ/(7.2,0.036) and retains0. Future O reservations remain unposted carry; no current physical electricity is invented by withdrawing historical attribution. O released beneficiaries are A40%, B40%, failed20%; D released beneficiaries are A50%, B25%, idle25%. A receives7.776+6.480=14.256 MJ, n_A=3.96 and vector(7.92,0.0396); B receives7.776+3.240=11.016 MJ, n_B=3.06 and(6.12,0.0306); failed receives3.888 MJ, n=1.08 and(2.16,0.0108); idle receives3.240 MJ, n=0.90 and(1.80,0.0090). Current released total=32.4 MJ, n=9 and(18,0.09). Original closure is prior12.96+current32.4+carried19.44=64.8 MJ, prior n3.6+current9+carried5.4=18, and prior(7.2,0.036)+current(18,0.09)+carried(10.8,0.054)=(36,0.18). With actual Q_A=3 and Q_B=2, A/reference=4.752 MJ and(2.64,0.0132), B/reference=5.508 MJ and(3.06,0.0153). Failed/idle have no accepted Q. Source S and transfer IDs S→O/S→D plus unique posting IDs prohibit direct posting or full-source re-expansion of64.8 MJ; only released32.4 MJ is currently attributable. Native MJ and its compatible species vector are alternative model representations, not additive burdens.

2. **Reusable disk native kg, independent capacity revision, supplier reference, failed/idle and retirement.** For this synthetic component only, measured original D0=0.6 kg and supplier r_kg=0.2 kg with source-bound Vref=(10 kg CO2,0.02 kg PM2.5). Original n0=D0/r_kg=3 and B0=(30,0.06). Independent original capacity K0=100 component-hours; prior actual40 component-hours posted h_D=0.24 kg, n_H=1.2 and H_V=(12,0.024), leaving d_rem=0.36 kg, K_rem=60 and R_V=(18,0.036). Technical revision supports only30 further component-hours; freeze h_D/H_V, retain the same0.36 kg and(18,0.036), revise K_rem from60 to30 without new manufacture. Actual current use10 component-hours contains A6, B2, failed1 and idle1. Current native manufacture equivalents are A0.072 kg/n0.36, B0.024 kg/n0.12, failed0.012 kg/n0.06, idle0.012 kg/n0.06. Their vectors are A(3.6,0.0072), B(1.2,0.0024), failed(0.6,0.0012), idle(0.6,0.0012). Current totals are0.12 kg, dimensionless n=0.6 and(6,0.012); remaining d=0.24 kg, K_rem=20, n=1.2 and R_V=(12,0.024). Retirement assigns this residual native equivalent/vector to the documented original responsibility, not nonexistent future users. Original native closure is0.24 prior+0.12 current+0.24 retirement=0.6 kg; supplier invocation1.2+0.6+1.2=3; vector(12,0.024)+(6,0.012)+(12,0.024)=(30,0.06). With Q_A=3 and Q_B=2, current A/reference=0.024 kg or compatible(1.2,0.0024), B/reference=0.012 kg or compatible(0.6,0.0012); use native exchange OR its expanded vector, never both. Historical/retirement pools retain their own Q. No new0.6 kg drive is purchased in this interval; physical discarded disk mass0.6 kg is a separate waste event, not the0.24 kg retirement manufacturing equivalent. Actual replacement/repair is a new independently inventoried event.

3. **Opening stock, unused loss and prior posting.** A paper vintage has original 10 dry kg and original illustrative B0=20 kg CO2. Prior use of 4 kg posted H=8, leaving opening stock 6 kg with carried R=12. Current use is 3 kg, irreversible unused loss 1 kg and closing stock 2 kg: 6=3+1+2. Current posted vector is 6+2=8 kg CO2; closing carried vector=4; total prior8+current8+closing4=20. With Q=2 current grants, ordinary use contributes 3 and unused loss 1 kg CO2/reference, total4. Neither manufacture of opening 6 kg nor the lost 1 kg is omitted or repeated. Transfer records distinguish physical consumption from previously posted burden.

4. **Waste stage and old-Q settlement across intervals.** Opening paper waste is 3 dry kg from old cohort Q_old=2; current generation is 2 dry kg from Q_new=3. Dispatch4 leaves on-site1; reception3.5 leaves in-transit0.5; actual pulping completion3 leaves received-but-unprocessed0.5. Closure is 5 = completed3 + on-site1 + in-transit0.5 + received-pending0.5. Batch IDs show all completed3 came from the old cohort; no completed treatment is assigned to Q_new. Its synthetic 1.5 kWh =5.4 MJ belongs to Q_old and gives2.7 MJ/reference. An earlier scenario posted4 MJ for that old event: replace4 with5.4, or post one delta+1.4 MJ (0.7/reference) alongside frozen prior4; never add full5.4 to4. Remaining2 dry kg stays pending with its original cohort split. For the completed batch3 dry kg plus10 kg makeup water gives8 kg wet pulp (2.7 dry solids+5.3 water) plus5 kg effluent (0.3 dry solids+4.7 water); total input13=output13 kg, dry3=2.7+0.3 and water10=5.3+4.7. Effluent treatment is still pending, so pulping completion is not a complete downstream recovery claim. These waste generation/stock/transfer quantities are native physical and responsibility records; they require no supplier r or waste-manufacture vector and the waste itself is not expanded. Actual pulping electricity/water and any verified treatment service are separate inputs, not inferred from the waste transfer.

5. **Complete future duties without a second lifetime-amortization vector.** cp_contract_duties for originating Q_old=2 records the whole remaining four-month contract: event A preservation in month1 forecast3 kWh, B preservation in month2 forecast5 kWh, C return preparation in month3 forecast2 kWh, and D terminal disk disposal in month4 of0.4 measured kg with route/factor still pending. All four events retain the original duty and generating Q; D is not deleted because its factor is unavailable. A now actually uses4 kWh=14.4 MJ recorded once in cp_archive_power. Replace its prior forecast3 kWh=10.8 MJ, or retain that version and post exactly one delta1 kWh=3.6 MJ, giving7.2 MJ/reference actual (or prior5.4 plus delta1.8). The same source_event_id, duty_event_id and settlement_id prevent cp_contract_duties adding a second actual-power or independent duty vector. B+C stay scenario7 kWh=25.2 MJ and D stays pending0.4 kg, each with full-term due date; future unperformed work is not counted as actual. Energy-schedule reconciliation is prior forecast10 kWh+replacement delta1=actual A4+remaining scenario7=11 kWh, or36+3.6=14.4+25.2=39.6 MJ, explicitly separating actual and scenario. Disposal kg is never added to MJ. Any later actual B/C/D settles only its own original event/Q once; cancellation or early termination retains the remaining obligations until their evidenced release/transfer/settlement, rather than erasing them.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | all studies | Reconcile every original stratum, actual contractual physical duties and full original/current/future responsibility, with exclusions and gaps | contracts, original provenance, technical process map |
| dq_native | all inventory rows | Verify native property/unit, measurement interval, composition and exact supplier reference; never infer factor from flow identity | meters, scales, assays, actual supplier reference and boundary |
| dq_history | stock originals assets duties | Retain original source x0/B0 and posted/current/carried native/vector history, component D0/r_kg/K0, all h_D/H_V and remaining d_rem/K_rem/R_V, transfer IDs, failed/idle beneficiaries, full actual/scenario/pending contractual schedule and original Q | versioned native quantity and burden ledgers |
| dq_uncertainty | missing data | Do not silently set absent measurements, UUIDs, unperformed future duties, unverified treatment or missing supplier vectors to zero | specific unresolved-field list and study collection plan |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_identity | rights_grant | All required qualifiers and actual Q are present; reference link selects the unique product output rights_grant. Unverified flow identity stays unresolved despite verified count units. | un-cpc3-2025 |
| validate_paths | all sources | Verify exclusive native original/current-duty/asset/historical routes, a/b sums over their corresponding released pools, source/transfer IDs, and no duplicate direct/transferred posting. Supplier r and upstream vector compatibility apply only to eligible verified product/service inputs; waste generation/transfer, measured elementary emissions and reference outputs retain native ledgers without fictitious upstream manufacture or expansion. | ghg-product-2011 |
| validate_history | original stock assets obligations | Close physical stock separately from attribution-native equivalents and vectors using original x0/B0, posted h/H, current t/U and retained c/C. For disks verify D0=h_D+current d+remaining d and fixed supplier r_kg, independently of K0/K_rem. Freeze history under prospective revision, preserve failed/idle and retirement residual, and check the complete contractual event schedule without a second amortized duty vector. | ghg-product-2011 |
| validate_treatment | waste and future duties | Reconcile generation, stock, transit, receipt, completed and pending/scenario stages; retain original Q and evidence of actual technology/composition. Check that one actual replacement or delta settles each forecast once. | ghg-product-2011 |
| validate_species | emissions | Use species-specific measured/modelled evidence and actual compartment. Never copy a CO2 fuel formula to PM2.5, NOx, refrigerants or solvent species. Missing emissions/species and downstream treatment remain explicit gaps. | ghg-product-2011 |
| validate_completeness | all datasets | Report accepted input, checks performed/skipped, findings, uncertainty and completeness. Unsupported allocation, future-duty relationship, chemistry, unit conversion or supplier boundary requires review, not a claimed pass. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Traceable unit inventory for qualified original-exploitation grants, usable in larger systems only with matching function and boundary |
| allowed_use | Explicit reference or supplier expansion where function, term, territory, quality, licensed capacity, responsibility and evidence match |
| excluded_use | Consumer per-viewing-hour factor; universal royalty factor; automatic ownership of all licensee production; unreviewed comparative claims |
| required_metadata | All qualifiers, native reference, UUID status, source-vintage and supplier boundaries, allocation version, Q, history and future duties |
| required_quality_disclosure | Time/geography/technology, collection method, actual/scenario/pending, failed/idle, future reservations, missing history, unverified UUIDs and emission/downstream gaps |
| update_trigger | Changed rights scope, original version, contractual duties, actual Q, remaining asset/obligation capacity, source history, supplier data or treatment completion |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pages 402–404; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full parent733 and73320 scope/exclusions and examples; no environmental factor, recipe or legal approval |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pages 30,33,38,44,64–65 (printed28,31,36,42,62–63); https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General principles for service function/magnitude/quality/duration, attribution/boundary disclosure and allocation hierarchy. Not empirical evidence for IP-specific physical inventories, this PCR ledger formulas, lifetimes, treatment technology, future legal duties or synthetic vectors |
