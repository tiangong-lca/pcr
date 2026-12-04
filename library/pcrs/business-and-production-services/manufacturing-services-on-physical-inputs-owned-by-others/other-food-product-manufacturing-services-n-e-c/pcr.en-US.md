---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-food-product-manufacturing-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Bulk oil-and-vinegar dressing toll blending

## 1. Scope and Applicability

Apply this PCR to fixed-site, separately paid batch blending that makes a new, pourable olive oil and red wine vinegar dressing from the commissioning party's identifiable, previously manufactured principal ingredients. The owner provides the physical lots and retains economic ownership of the principal inputs and complete output through first accepted bulk release. The provider holds custody during the work. Confirm the processing fee, material issue and receipt, batch genealogy, and the owner's acceptance at the plant gate. The product must be released as a finished bulk dressing without in-scope product heating, preservation, or refrigeration. The commercial offer in `viscofill-toll-blending` describes customer ownership and the bulk collection option. It supplies no verified lot for an individual study.

Oil extraction or refining, vinegar manufacture, prepared meals, fresh vegetable processing, dairy sauce, dry mixes, hospital or biological applications, own-account sales, and the filling or repacking of an already finished dressing are outside scope. So are external transport, retail packaging, preservation services, distribution and foodservice. Remove these from any bundled fee and inventory using documented subdivisions. Ownership of a recipe or label, an accounting credit, or use of substitute stock is insufficient.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-food-product-manufacturing-services-n-e-c |
| classification_refs | CPC 3.0 other food product manufacturing services n.e.c., narrower service scope |
| covered_products | Toll blending of bulk liquid olive oil and red wine vinegar dressing on another party's physical inputs |
| excluded_products | Oil and vinegar manufacture, complete meals, dairy sauces, finished-goods sales, preservation and filling-only operations |
| representative_product | Toll blending service measured by net accepted bulk oil-and-vinegar dressing |
| production_route | Receiving and staging traceable inputs, batch blending, finished bulk transfer and release at the same site, with attributable cleaning |
| market_state | Finished pourable dressing under customer title, in returnable bulk container at first accepted release |

The condiment goods category and the sauce-manufacturing activity support the product boundary. The CPC Division 88 service classification depends on the ownership and transformation fee for the transaction. See `unsd-cpc3-notes`, `unsd-cpc3-sauces` and `unsd-isic4-other-food`. The filed Annie’s and Chelten House agreement documents this kind of dressing manufactured under contract and supports a finished-product release boundary for context (`annies-chelten-manufacture-2011`). It describes retail packs and does not establish continuous output ownership.

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform toll blending until the customer's finished bulk dressing is released and accepted at the provider gate |
| How much | Service for 1 kg net accepted bulk dressing |
| How well | Recorded acceptance against the owner's declared finished dressing specification and agreed physical condition at the bulk gate |
| How long or cycle | Matched same-site batch cohort covering attributable starts, stops, failed runs, rework and cleaning through first accepted bulk release |
| reference_flow_link | `dressing_blending_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Bulk oil-and-vinegar dressing toll blending service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | principal input lots and ownership of the complete finished batch; separately identified conversion fee; site and reporting period; dressing specification and release condition; batch links and owner acceptance at gate; measured net accepted mass and container tare; rework and rejected quantities; utility and residual treatment boundary |

Report the physical dressing return as a distinct owner-material transfer linked to the service lot and mass. The service quantity and physical return describe one accepted output mass. They must be linked without creating a second functional unit or a product credit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use 1 kg of net accepted bulk dressing. Subtract the measured tare of the matching empty container, closure and associated weighing hardware from each calibrated gross release reading taken under the same weighing conditions. Deduplicate by accepted container and lot. Exclude held, rejected and discarded dressing. |
| `material_mass_basis` | ingredient and residual transfers | Mass | kg | Use actual transfer weights. Where only a liquid volume was measured, retain that reading and use measured or traceable density for the same material, lot and temperature. Preserve original readings and conversion units. Keep wastewater volume separate from the measured dressing mass it carries. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identifiable customer-owned olive oil and prepared red wine vinegar received at the blending site |
| starting_condition_role | Custody transfer from owner with principal materials already manufactured |
| product_classification_scope | Separately paid manufacture of a finished liquid condiment on others' physical inputs |
| recursive_input_rule | Link principal inputs and physical dressing return to owner-side records. Keep matched rework inside the conversion boundary and never connect the service to itself as a material input. |
| upstream_dataset_requirement | Link attributable supplier utility and consumable burdens. Link the owner's upstream ingredients and inbound transport separately in the dressing life cycle and identify who links them. Use actual treatment routes for attributable losses and wastewater. |
| disclosure | Record the supplier and owner roles, lot and fee linkage, boundary meters, storage and release cutoffs, excluded stages and responsibility for each residual destination. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_ownership` | materials, finished product and fee | Require title and custody evidence from intake through the manufacturer's first accepted bulk release. Match signed commercial terms, material delivery and issue records, batch identity, gate acceptance and the separately identified fee. Track other ingredients and their actual owners separately. | `unsd-cpc3-notes`, `viscofill-toll-blending`, `palmetto-toll-sauce` |
| `boundary_operations` | plant conversion | Include lot receipt, necessary in-plant staging, actual blending and transfer into a returnable bulk vessel, and acceptance. Include attributable shared utilities, starts, stops and cleaning. Stop at the first accepted bulk gate. Exclude retail fill, consumer use and external transport. | `viscofill-toll-blending`, `epa-specialty-food-effluent` |
| `boundary_residuals` | dressing losses and wash water | Follow rejected product, samples, retained residues, and rinse or cleaning effluent to their documented fates. Distinguish material exits to a treatment provider from measured final emissions. Where streams are combined before transfer, reconcile ledgers and book the combined transfer once. | `epa-specialty-food-effluent`, `jrc-fdm-bref-2019` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `blend_release` | Batch blending and accepted bulk release | `required` | Every in-scope batch and associated receipt or release | Intake, physical transformation, release and custody transfer | 1 kg reference flow |
| `line_cleaning` | Attributable line and vessel cleaning | `required` | Cleaning serving the declared cohort | Cleaning utility and wastewater accounting | 1 kg reference flow |

### Process: Batch blending and accepted bulk release (`blend_release`)

#### Inputs

##### Product flows

###### Edible olive oil (`olive_oil`)

Received from the owner as a manufactured physical input. Match the lot issued to blending, account for unconsumed stock and leave oil production upstream.

- Selected flow: Edible olive oil
- Flow property / unit: Mass / kg
- Amount rule: Net lot-linked input mass per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `viscofill-toll-blending`, `epa-specialty-food-effluent`

###### Red wine vinegar (`red_wine_vinegar`)

Use the owner's traceable prepared vinegar lot. Preserve the receipt and issue balance and the separate actual identity of each other ingredient added by the owner or processor.

- Selected flow: Red wine vinegar
- Flow property / unit: Mass / kg
- Amount rule: Net lot-linked input mass per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `viscofill-toll-blending`, `epa-specialty-food-effluent`

###### Low-voltage electricity (`blend_electricity`)

Capture actual line and bulk handoff electricity, including assigned startup and downtime. Use this row only for verified low-voltage alternating current delivered to the site. Represent another verified voltage as its own supply exchange.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Energy / kWh
- Amount rule: Metered attributable electricity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `collect_blend_load`
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Product flows

###### Bulk oil-and-vinegar dressing toll blending service (`dressing_blending_service`)

Quantify the qualifying conversion service by the accepted net mass of the finished batch. Use this service as the sole quantitative reference.

- Selected flow: Bulk oil-and-vinegar dressing toll blending service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes`, `viscofill-toll-blending`
- Range: Exact service normalization
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: kg
  - Basis: per 1 kg reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `unsd-cpc3-notes`, `viscofill-toll-blending`

###### Bulk olive oil and red wine vinegar dressing (`bulk_dressing_return`)

Record the actual bulk product returned to the owner, separately from the fee-based service. Reconcile the net amount and batch identity to the accepted release.

- Selected flow: Bulk olive oil and red wine vinegar dressing
- Flow property / unit: Mass / kg
- Amount rule: Accepted physical return of 1 kg net dressing per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-notes`, `viscofill-toll-blending`
- Range: Exact net custody-return identity
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: kg
  - Basis: per 1 kg reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `unsd-cpc3-notes`, `viscofill-toll-blending`

##### Waste flows

###### Discarded oil-and-vinegar dressing (`discarded_dressing`)

Record segregated rejected dressing sent for treatment or disposal. Track accepted rework internally and record any residual actually returned to the owner or any sampled quantity as distinct mass dispositions.

- Selected flow: Discarded oil-and-vinegar dressing
- Flow property / unit: Mass / kg
- Amount rule: Net discarded dressing per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-specialty-food-effluent`, `jrc-fdm-bref-2019`

### Process: Attributable line and vessel cleaning (`line_cleaning`)

#### Inputs

##### Product flows

###### Treated municipal supply water (`cleaning_supply_water`)

Use this row for municipal water taken for the assigned cleaning cycles. Keep it separate from any water incorporated in the dressing and identify another actual source separately.

- Selected flow: Treated municipal supply water
- Flow property / unit: Volume / m3
- Amount rule: Metered cleaning water per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Low-voltage electricity (`cleaning_electricity`)

Account for the low-voltage draw serving scoped cleaning cycles. Reconcile its meter share with the blending electricity, and record any separately supplied cleaning heat and each actual cleaning agent in its own exchange.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Energy / kWh
- Amount rule: Metered attributable cleaning electricity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `collect_clean_energy`
- Sources: `jrc-fdm-bref-2019`

##### Waste flows

###### Oil-and-vinegar dressing first-rinse wastewater (`dressing_first_rinse`)

Use when the first rinse is segregated and crosses a treatment boundary separately. Retain its actual volume and separately supported dressing content for the material balance.

- Selected flow: Oil-and-vinegar dressing first-rinse wastewater
- Flow property / unit: Volume / m3
- Amount rule: Measured segregated wastewater per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-specialty-food-effluent`, `jrc-fdm-bref-2019`

###### Dressing line cleaning wastewater (`cleaning_wastewater`)

Model the actual transfer volume to the identified treatment route. Include the first rinse in this one wastewater transfer when commingled, keeping source records for both streams. Direct environmental discharge needs separate verified elementary exchanges.

- Selected flow: Dressing line cleaning wastewater
- Flow property / unit: Volume / m3
- Amount rule: Measured cleaning wastewater per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-specialty-food-effluent`, `jrc-fdm-bref-2019`

Add one distinct exchange for each other recipe input and each verified additional utility, consumable or direct release. Keep container count and lifecycle responsibility separate from net food mass. If in-scope provisioning consumes a reusable vessel's service life, document its verified actual reuse allocation and link that burden once. The cited sources establish commercial scope and types of activity and loss. They provide no comparable measurements for this exact route. Use actual records for amounts, yield and emissions.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct_first` | shared blending and cleaning loads | Subdivide utility and cleaning records by line or cycle first. Allocate remaining shared electricity by measured draw and recorded operating time at comparable load, and cleaning water by metered cycle volume or another demonstrated physical driver. Reconcile all shares to site totals and document unresolved material loads. | `jrc-fdm-bref-2019` |
| `allocation_owner_transfer` | one service and its corresponding dressing | Assign all attributable conversion loads, including start, failure, rework and treatment within the matched cohort, to the one service reference. The finished dressing is an owner's custody return with the same release mass. Give neither transfer nor asset return a second product allocation or credit. Use the fee to identify the service, without using its value as a facility allocation driver. | `unsd-cpc3-notes`, `viscofill-toll-blending` |
| `allocation_residual_fates` | residual or separate marketed output | Assign handling and actual treatment for each attributable residual. Record any owner-directed return separately and name its responsible party. If the processor intentionally produces another marketed output and cannot subdivide its loads, review scope and allocation before applying this PCR. | `unsd-cpc3-notes`, `epa-specialty-food-effluent`, `jrc-fdm-bref-2019` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_title_lots` | `blend_release` | Title and contract route | Executed contract, invoice and custody ledger | Owner, provider, title clauses, fee line, excluded charges, incoming lot, actual batch consumption link, vessel ID, gate and acceptance event | Match commercial and physical evidence. Check ownership of inputs and output through gate, actual incorporation and any separate delivery or packing fees. | Document and lot identifiers | Each contract term, service invoice and batch | Same covered receipt and release cohort, including stock carried across the period | Declared blending site and corresponding owner acceptance | Retain each evidence link per reference flow and leave unverified ownership or physical substitution cases outside coverage. | Executed contract, invoice line, receiving and issued-lot records, batch records and signed or authenticated acceptance |
| `collect_bulk_mass` | `blend_release` | Ingredient, release and residual mass | Scale, stock and release ledger | Input and output lot, issued mass, accepted gross weight, measured tare, meter and scale ID, acceptance status, samples, rework, returns, rejection, residual mass, opening and closing stocks | Verify matched before and after scales and tare. Tie receipts and issues to net accepted release and dispositions. Keep material identity, owner and observation or estimate separate. | kg net material | Each input lot, batch, vessel and material disposition | Same reporting cohort as utilities and cleaning, with recorded opening and closing stocks | Covered line, staging and release at the declared site | Aggregate compatible lot weights and normalize per 1 kg reference flow. Count a released vessel or net accepted lot once. | Calibrated weighing record and matched acceptance, stock and disposition ledgers |
| `collect_blend_load` | `blend_release` | Blending and release utility use | Utility readings and activity log | Site and line IDs, meter boundaries, readings and units, process times, measured operating load, reporting window, shared load driver | Link site readings to covered runs including failed operations. Remove double-counted cleaning shares and document supply voltage or actual applicable utility type. | kWh for electricity with original metered units retained | Each run or compatible shift and meter interval | Same production cohort, including attributable idling and changeovers | Covered line and attributed part of shared services at the blending site | per 1 kg reference flow | Meter calibration, line and meter crosswalk, duty and allocation record |
| `collect_clean_energy` | `line_cleaning` | Cleaning electricity | Matched meter and cycle record | Cycle ID, covered batch IDs, meter and reading interval, voltage, actual run load, allocation driver | Assign cycle-specific logged electricity and reconcile to blending electricity and total site reading. | kWh | Each cycle or reconciled utility interval | Same production cohort, with allocated changeover cycles | Covered cleaning operations at the declared site | per 1 kg reference flow | Calibrated meter and linked cycle allocation |
| `collect_cleaning_fates` | `line_cleaning` | Cleaning inputs, waste and discharge | Cleaning, transfer and treatment records | Cycle ID, associated batches, water and other input readings, energy, actual cleaning material identity, first-rinse segregation, wastewater volume, treatment location and transfer or measured final discharge | Match metered quantities and treatment evidence to cycle. Trace separated and commingled streams and quantify dressing carryover only when supported. | m3 water and effluent, kWh electricity, kg product carryover and cleaning material, and original units | Each cycle, offsite transfer and measured environmental discharge | Same reporting cohort as production with delayed treatment cross-referenced | Covered production line, in-gate vessel cleaning and their documented receiving treatment systems | Express each independently measured or assigned exchange per 1 kg reference flow. Reconcile any combined effluent. | Meter and cycle evidence, destination record, and discharge measurements where an elementary flow is asserted |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_net_mass` | `dressing_blending_service`, `bulk_dressing_return` | Sum gross release weights less matching measured tare over distinct accepted vessels from the same cohort. Use only first accepted mass and reconcile the same net total to both service and product custody transfer. | accepted vessel and lot IDs; calibrated gross readings; matching tare; signed acceptance | Cohort net accepted dressing mass in kg | `unsd-cpc3-notes`, `viscofill-toll-blending` |
| `cohort_intensity` | all inventory rows | Divide the attributable cohort total for each physical exchange by the cohort's measured kg of accepted dressing. Preserve the numerator's original physical unit and report it per 1 kg reference flow. A zero or unverified net accepted mass precludes an intensity. | exchange total; accepted dressing mass; site and lot scope | Exchange intensity per kg net accepted dressing | `unsd-cpc3-notes`, `jrc-fdm-bref-2019` |
| `lot_mass_closure` | ingredient, released material and losses | Reconcile opening to closing ingredient stock using receipts, returns and issue records. Reconcile opening work in progress plus actual materials issued against closing work in progress, accepted output, returns, samples, measured rejects, and identified losses including measured product carried into rinse. Count internal rework only through net stock movements or final disposition. Report unexplained differences and do not assign them to discharge. Report physical release yield as accepted dressing kg divided by the total actual net mass available to complete the same production cohort, including all incorporated ingredients and adjusting for opening and closing work in progress. Show rejected and discarded masses separately. | incoming and issued net mass; opening and closing stock; accepted mass; rejects, samples, returns and attributable losses | Ingredient and process mass closures with unexplained differences | `viscofill-toll-blending`, `epa-specialty-food-effluent` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_owned_batch` | scope and release | Trace principal physical inputs through use in the accepted batch. Verify complete product title and separately priced conversion, even if auxiliary ingredients are processor supplied. Reject substituted or credit-only lots. | Signed terms, lot transfer and issue record, batch report, invoice and matched first acceptance |
| `quality_cohort` | reference and inventory | Use one declared site, grade, gate and batch cohort for all numerators and denominator. State measurement uncertainty, time-window reconciliation and missing or excluded amounts. | Calibrated scales, meters, lot windows and stock reconciliation |
| `quality_residual_destination` | treatment and release | Verify custody or treatment destination and the measurement point for reported discharge. Distinguish missing observations from documented zero or non-applicability. | Waste transfer, treatment receipts and monitoring records traceable to the covered activity |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | service attribution | Require identifiable owner-supplied lots, completed manufacturing, actual fee and continuous output title. Reject own-account production, substitutable credits, and mass or fees from a second service that cannot be isolated. | `unsd-cpc3-notes`, `viscofill-toll-blending`, `palmetto-toll-sauce` |
| `validate_reference` | release denominator | Require one service output, signed lot-linked first bulk acceptance, positive measured net mass, matching tare and no double counting of returned product or rework. Investigate material mass differences against documented measurement uncertainty. | `unsd-cpc3-notes`, `viscofill-toll-blending`, `epa-specialty-food-effluent` |
| `validate_inventory` | site exchanges and treatment | Verify covered meter shares, distinct ingredients, attributable line cleaning, documented fates and unit compatibility. Preserve unresolved flow identities and material data gaps. Require additional site evidence before a completeness claim. | `jrc-fdm-bref-2019`, `epa-specialty-food-effluent` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific conversion service for bulk oil-and-vinegar dressing with matched custody transfers |
| downstream_use | Link once to the owner's dressing life-cycle inventory using the matched accepted lot and net mass |
| allowed_use | Comparison of documented same-boundary service cohorts with aligned product state and acceptance basis |
| excluded_use | Retail dressing footprint, standard recipe, food quality or safety assessment, activity data for any other sauce, or a sector default |
| required_metadata | Owner and provider roles, site, matched reporting period, release state, input grade and source, accepted and rejected mass, utility basis, treatment routes and any data identity gap |
| required_quality_disclosure | Report coverage, tare and instrument uncertainty, unresolved mass and utility differences, data gaps, and the lot identity and physical-link controls used |
| update_trigger | Reassess on a change in ownership or fee basis, required bulk release condition, processing scope, ingredient identities, utility supply, or treatment route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-notes` | `official_guidance` | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | CPC 3.0 explanatory notes, pp. 473–475, service fee, ownership, and relevant food manufacturing service boundaries |
| `unsd-cpc3-sauces` | `official_guidance` | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/23995 | Contextual goods category for the resulting mixed condiment |
| `unsd-isic4-other-food` | `official_guidance` | https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1079 | Sauce and condiment manufacturing activity boundary |
| `viscofill-toll-blending` | `literature` | https://viscofill.eu/en/services/mixing-and-blending/ | First-party documented liquid dressing toll offer with physical customer inputs, continuing owner title, separate fee and optional finished bulk return |
| `palmetto-toll-sauce` | `literature` | https://palmettocanning.com/services/ | First-party toll processing and filling service using physical ingredients and packaging supplied by the customer. |
| `annies-chelten-manufacture-2011` | `literature` | https://www.sec.gov/Archives/edgar/data/1431897/000119312512104829/d261388dex1017.htm | Filed agreement for actual outsourced olive oil and red wine vinaigrette and plant release documentation. Its commercial and packaging terms do not establish this PCR's title and bulk gate. |
| `epa-specialty-food-effluent` | `literature` | https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=9101F008.TXT | US EPA plant survey, Appendix A plants I and J, documents dressing mixing separately from bottling and differentiated process and cleaning wastewater. No route-specific factor adopted. |
| `jrc-fdm-bref-2019` | `handbook` | https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC118627_FDM_Bref_2019_published.pdf | Food, Drink and Milk Industries BREF, section 2.2, contextual water, energy and wastewater inventory and treatment evidence |
