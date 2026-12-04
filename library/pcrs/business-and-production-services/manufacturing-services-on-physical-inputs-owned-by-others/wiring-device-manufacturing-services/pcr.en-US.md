---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wiring-device-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll assembly of new passive electrical wiring junction boxes

Qualify the new article, the paid factory service and the chain of title on the same order before counting a service item.

## 1. Scope and Applicability

Apply this PCR to the first workshop assembly of a new, complete, standalone passive junction box for interconnecting field conductors in ordinary electrical wiring, rated at no more than 1,000 V. At the gate the enclosure and lid are present, the specified passive terminals are fitted, the box meets the order’s as-built acceptance criteria and is ready to receive field conductors later. The customer provides and already owns the fresh principal enclosure, its lid and all principal terminals, and retains title through assembly and in the completed box through first handback. The assembler may provide documented ancillary parts and consumables. Establish the separate paid conversion and link physical handback to first factory acceptance for the same order, revision and cohort. Fee settlement can follow the physical gate.

UNSD CPC 3.0 subclass 88755 and the Division 88 note support the service classification. ISIC Rev. 4 class 2733 explicitly includes electrical wiring junction boxes and excludes electronic component-type connectors. This PCR covers the narrower complete-assembly route. Exclude empty or generic enclosures, standalone part production or finishing, incomplete kits, switch or socket manufacture, electronic connectors, instrument electronics, switching or protective apparatus, cabinets and control or distribution assemblies, own-account sales, engineering, field installation, retrofit, repair and downstream use. For the physical custody article, apply CPC 3.0 46212 only when the recorded article makes electrical circuit connections and its rating is within the declared limit, consistent with HS 85.36. Classification of the custody article is separate from the purchased service. (`unsd-cpc3-wiring-service-2025`, `unsd-isic4-wiring-devices`, `unsd-cpc3-connection-apparatus`, `wco-hs2022-ch85`)

The Enclosure Company quotes work on a customer-supplied enclosure, confirms acceptance of free-issue parts and describes complete pre-wired junction boxes ready for field cables, with agreed pre-dispatch checks. Pro Panel Build independently offers a quotation, free-issued hardware, workshop checks and delivery documentation, with orders starting at one junction box. These offers establish route feasibility. They leave the title, paid fee, gate event and quantities for any actual order unverified. (`enclosure-company-assembly`, `pro-panel-build-workflow`)

Nux’s issuer filing reports separately priced junction-box processing in 2018 and identifies the contractor’s procurement of auxiliary materials. It leaves exact construction, principal-part and output title, and release unverified. V&T’s issuer filing reports one fee line grouping enclosures and junction boxes and describes contractual deductions for excess material loss. The grouped line leaves the exact article and same-order title and gate unverified. Neither filing supplies attributable inventory quantities or transferable environmental ranges. (`nux-outsourcing-prospectus`, `vandt-outsourcing-prospectus`)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wiring-device-manufacturing-services |
| classification_refs | CPC 3.0 88755, narrower first fee-paid factory assembly of a complete passive electrical wiring junction box |
| covered_products | First factory assembly service on customer-owned prepared enclosure, lid and principal terminals to deliver a new standalone passive box rated at no more than 1,000 V |
| excluded_products | Empty or generic enclosures, incomplete kits, own-account sales, electronic components, instrument electronics, cabinets, switching, protection and distribution equipment, installation and repair |
| representative_product | New box with a specified enclosure and lid and fitted passive wiring terminals, accepted against the order’s parts list and ready to receive field conductors |
| production_route | Custody receipt, assembly, any pre-release correction, factory inspection, first accepted physical handback |
| market_state | Separately paid factory service and handback of the complete customer-owned article |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First accepted factory assembly of one new customer-owned passive wiring junction box |
| How much | 1 item of completed assembly service |
| How well | The identified box revision is complete and ready to receive field conductors later, with documented passage of agreed completeness, workmanship and applicable factory checks. |
| How long or cycle | One factory service cycle from custody receipt to first accepted physical handback in the matched cohort |
| reference_flow_link | `junction_box_assembly_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll assembly service for a new passive electrical wiring junction box |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | customer and assembler and contract reference, title to the issued parts and completed box through handback, separate assembly fee and payment evidence, site and period, shared order and cohort identifiers, article purpose and voltage rating, enclosure and lid identities, terminal identity and count by part revision, drawing and bill of materials revision, factory checks and acceptance record, first release and custody transfer evidence, correction and residual responsibilities |

One unique accepted and handed-back box supports one service item. Record the physical box separately in the owner’s custody ledger. Mass, terminations, hours, invoices and repeat checks generate no additional service count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_first_handback` | service output and physical custody handback | Number of items | item | Count unique complete boxes with both first acceptance and physical handback using a serial or controlled non-overlapping lot quantity. Include a corrected box once on its qualifying handback. |
| `reconcile_parts_and_mass` | parts and material fates | Number of items or Mass by exchange | item, kg | Count by physical piece and part revision. Record number of terminal positions as a qualifier. Measure net mass after tare by calibrated weighing or use a traceable sample of the same revision with its coverage and uncertainty. |
| `convert_electricity` | electricity | Energy | kWh, MJ | Preserve the meter interval and original unit. Use 1 kWh = 3.6 MJ when reporting the same energy in MJ. Reconcile nested meters before summing. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Recorded receipt of new, identified customer-owned enclosure, lid and terminal stock into assembly-site custody against the qualifying order and parts list |
| starting_condition_role | Physical entry of prepared principal parts and start of tracked site activity |
| product_classification_scope | Fee-paid first factory assembly of a complete customer-owned passive electrical wiring junction box within the scoped voltage limit, at the factory handback gate |
| recursive_input_rule | Match issue, quarantine, reissue and correction to source lots. Cancel movements internal to the site and retain actual external transfers. |
| upstream_dataset_requirement | Link actual site utilities, provider-sourced in-scope ancillaries and attributable treatment once. The customer product system links principal part manufacture, separately supplied transport and downstream stages, and adds the service once for the matched order. |
| disclosure | Record contractual title and fee, site, configuration and cohort, gate, utility and stock boundaries, measurements and allocation, packaging ownership and fate, corrections, residuals and gaps. |

### Contract, site and gate

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_cohort` | site service and inventory | Identify assembly site, configuration and revision. Use linked orders and explicit opening and closing cutoffs for the same cohort across service delivery, custody and resource attribution. | `ilcd-lca-guide-2010` |
| `boundary_title_and_payment` | order admission | Verify continuous customer title to the customer-supplied principal enclosure, lid and terminals from before receipt and to the completed box through physical handback. Match the separately contracted and paid conversion charge to the order and released units. Procurement nomination, buyer-owned tooling and a bundled goods price cannot establish eligibility. | `unsd-cpc3-wiring-service-2025`, `nux-outsourcing-prospectus`, `vandt-outsourcing-prospectus` |
| `boundary_factory_stage` | site operations | Include attributable receipt, storage, picking, factory assembly and handling, pre-release inspection and testing, correction or part replacement, gate packaging and residual handling. Include linked treatment where attributable and disclose its boundary. Exclude upstream part manufacture, field electrical work, use and separate outbound delivery. | `enclosure-company-assembly`, `pro-panel-build-workflow`, `ilcd-lca-guide-2010` |
| `boundary_acceptance_and_transfer` | factory handback | Close at physical transfer of the complete accepted article to the customer or authorised custodian at the declared factory gate. Join the first acceptance record to a signed or controlled transfer receipt. A later acknowledgement can evidence that same physical event. Subsequent transport, repeat billing and later service visits produce no additional count. | `unsd-cpc3-wiring-service-2025`, `enclosure-company-assembly`, `pro-panel-build-workflow` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `box_custody` | Receipt and stock custody | required | Each qualifying cohort | Title, lot and stock evidence | 1 item reference flow |
| `box_assembly` | Workshop assembly and support | required | Each qualifying cohort | Activity, metering and ancillary use | 1 item reference flow |
| `box_release` | First acceptance, handback and residuals | required | Each qualifying cohort | Reference count, transfers and fates | 1 item reference flow |

The three work stages share one consolidated site inventory and denominator. Cancel internal transfers. Record additional material exchanges individually by actual specification, medium and receiving compartment or destination. Examples include a separately issued cable gland, purchased heat, a specific cleaning input, measured refrigerant leakage, process water or a specific elementary emission when present. Document verified absence, evidenced immateriality, allocated quantity, and unknown data separately. The available evidence supplies no site-independent energy, material loss or packaging range.

### Process: Receipt and stock custody (`box_custody`)

#### Inputs

##### Product flows

###### Prepared junction box body (`enclosure_body_in`)

Count each customer-issued enclosure body by part, revision and lot. For a single incoming assembly with captive or bundled lid, record the one incoming assembly once and identify the included lid in the custody and parts records.

- Selected flow: Prepared junction box body
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `enclosure-company-assembly`

###### Separate junction box lid (`separate_lid_in`)

Record when the fresh customer-owned lid is a separately issued component. Match it to the enclosure revision.

- Selected flow: Separate junction box lid
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `enclosure-company-assembly`

###### Passive wiring terminal block (`terminal_block_in`)

Record each physical block issued by the customer where the eligible design has blocks. Compare the issued part and revision with its fitted role. List a separately issued terminal of another type in its own exchange.

- Selected flow: Passive wiring terminal block
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `enclosure-company-assembly`

### Process: Workshop assembly and support (`box_assembly`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity_in`)

Record dedicated assembly and test electricity and attributable lighting, ventilation or compressed-air generation from evidenced site shares. Treat internally generated compressed air as an internal utility and reconcile meters to prevent duplicate electricity.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ilcd-lca-guide-2010`

###### Steel mounting screw (`steel_fastener_in`)

Record actual separately supplied steel screws used at the factory when evidenced, including attributable replacement and trial use.

- Selected flow: Steel mounting screw
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `enclosure-company-assembly`

###### Polyamide-bodied cable gland assembly (`polyamide_cable_gland_in`)

Use an actually independently issued article with documented matching material and configuration. Count it as supplied, including components of the same supplied article. Prefitted owner parts stay in the incoming body BOM.

- Selected flow: Polyamide-bodied cable gland assembly
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable new use, including rework and separately confirmed scrap, divided by first accepted box count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nvent-junction-box-gland`; `enclosure-company-assembly`

###### Polyamide 6 cable-entry blanking plug (`pa6_blanking_plug_in`)

Use an actually independently issued article with documented matching material and configuration. Count it as supplied, including components of the same supplied article. Prefitted owner parts stay in the incoming body BOM.

- Selected flow: Polyamide 6 cable-entry blanking plug
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable new use, including rework and separately confirmed scrap, divided by first accepted box count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `te-pa6-round-plug`; `enclosure-company-assembly`

###### Steel terminal mounting rail (`steel_terminal_rail_in`)

Record separately sourced steel rail only when used. Use the actual net quantity for the matched order and reconcile cutoffs against outflows.

- Selected flow: Steel terminal mounting rail
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `enclosure-company-assembly`

###### Insulated copper link wire (`wire_link_in`)

Record actual separately issued insulated copper link wire for an applicable configuration. Preserve manufacturer specification and measure attributable net mass, including attributable cutoffs.

- Selected flow: Insulated copper link wire
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `enclosure-company-assembly`

### Process: First acceptance, handback and residuals (`box_release`)

#### Inputs

##### Product flows

###### Corrugated fibreboard shipping box (`corrugated_box_in`)

Count new or independently sourced boxes evidenced at gate packing and trace their subsequent transfer. Record inbound packing already in custody without duplicating it as a newly purchased input.

- Selected flow: Corrugated fibreboard shipping box
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `pro-panel-build-workflow`

###### Reusable polypropylene transit crate (`reuse_crate_in`)

If an identified polypropylene crate is used at this gate, record individually tracked use, owner, actual movement and use-cycle evidence. Link any justified share of its manufacturing burden once.

- Selected flow: Reusable polypropylene transit crate
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ilcd-lca-guide-2010`

#### Outputs

##### Product flows

###### Toll assembly service for a new passive electrical wiring junction box (`junction_box_assembly_service_out`)

This primary output is the completed first accepted workshop assembly service with physical handback and separately documented payment for the same order.

- Selected flow: Toll assembly service for a new passive electrical wiring junction box
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-wiring-service-2025`
- Range: Defined reference count
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Source rule (`source_rule`)
  - Sources: `unsd-cpc3-wiring-service-2025`

###### Accepted passive electrical wiring junction box (`accepted_box_custody_out`)

Record the associated physical box that actually returns to the customer or authorised custodian. Match its completion and count to the same gate record and maintain continuous title.

- Selected flow: Accepted passive electrical wiring junction box
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `enclosure-company-assembly`
- Range: One physical box per qualifying service
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Source rule (`source_rule`)
  - Sources: `unsd-cpc3-wiring-service-2025`

###### Unused junction box body (`unused_enclosure_return`)

Record a returned serviceable body by original lot. If it returns with a lid as the same original stock item, count a single assembly and identify the included lid in the ledger.

- Selected flow: Unused junction box body
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `enclosure-company-assembly`

###### Unused separate junction box lid (`unused_lid_return`)

Record only a serviceable lid issued and returned independently of a body, with the actual custody receipt.

- Selected flow: Unused separate junction box lid
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `enclosure-company-assembly`

###### Unused passive wiring terminal block (`unused_terminal_return`)

Record actual returned serviceable terminal blocks by original part and lot, with receipt. Keep an independent return of another terminal type as its own exchange.

- Selected flow: Unused passive wiring terminal block
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `enclosure-company-assembly`

###### Corrugated fibreboard shipping box (`corrugated_box_handoff`)

Where a corrugated box leaves with the product, record the actual physical transfer and its recipient. Keep utilisation and upstream burden in the aligned packaging account.

- Selected flow: Corrugated fibreboard shipping box
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `pro-panel-build-workflow`

###### Reusable polypropylene transit crate (`reuse_crate_handoff`)

Where the tracked crate leaves at the handback gate, record transfer, expected return and owner. Track actual later returns separately from the first service count.

- Selected flow: Reusable polypropylene transit crate
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ilcd-lca-guide-2010`

##### Waste flows

###### Discarded steel terminal rail offcut (`steel_rail_scrap_out`)

For segregated discarded offcuts of actual steel terminal rails, measure net steel scrap and confirm the documented destination.

- Selected flow: Discarded steel terminal rail offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ilcd-lca-guide-2010`

###### Discarded insulated copper link wire (`wire_scrap_out`)

Where this installation-ready stock is discarded after shop operations, measure net discarded insulated wire mass and identify the handler. Distinguish separated bare copper and separated insulation only if actually segregated.

- Selected flow: Discarded insulated copper link wire
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ilcd-lca-guide-2010`

###### Discarded polyamide-bodied cable gland assembly (`discarded_polyamide_cable_gland`)

Use only for separately discarded, identified fittings with verified receipt. Anything remaining in an intact discarded box stays within the whole-box waste exchange.

- Selected flow: Discarded polyamide-bodied cable gland assembly
- Flow property / unit: Number of items / item
- Amount rule: Actual verified separate fitting waste count divided by first accepted box count. Measure kg per item when needed to link treatment data.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `nvent-junction-box-gland`; `enclosure-company-assembly`

###### Discarded polyamide 6 cable-entry blanking plug (`discarded_pa6_blanking_plug`)

Use only for separately discarded, identified fittings with verified receipt. Anything remaining in an intact discarded box stays within the whole-box waste exchange.

- Selected flow: Discarded polyamide 6 cable-entry blanking plug
- Flow property / unit: Number of items / item
- Amount rule: Actual verified separate fitting waste count divided by first accepted box count. Measure kg per item when needed to link treatment data.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `te-pa6-round-plug`; `enclosure-company-assembly`

###### Discarded intact passive junction box (`discarded_box_out`)

Record net mass and documented treatment only for an intact rejected assembly discarded before first release. For dismantled rejects record separate actually discarded material exchanges and retain the full part reconciliation.

- Selected flow: Discarded intact passive junction box
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `vandt-outsourcing-prospectus`

###### Discarded corrugated fibreboard (`discarded_corrugated_out`)

If incoming or gate packaging is discarded at site, measure separately segregated corrugated material and verify its destination. Avoid counting the same item as handed back.

- Selected flow: Discarded corrugated fibreboard
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ilcd-lca-guide-2010`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_individually_and_physically` | dedicated activity and shared site resources | Trace dedicated amounts first and subdivide shared pools by meter or activity. Allocate remaining shared use with a physical driver matched to the load, such as measured power times active duration, or runtime where loads are shown comparable. Justify idle and support shares, reconcile to the measured pool across all users and disclose the unresolved share and uncertainty. Fee or box mass alone does not measure electricity demand. | `ilcd-lca-guide-2010` |
| `retain_failed_attempts` | attributable correction and replacements | Include activity, testing, consumables and wastes from attributable failures and pre-release replacements in the cohort numerator. Count a corrected or replacement box once on first qualifying handback. Resolve holds and replacement linkage by source lot. Exclude separately ordered post-release work. | `enclosure-company-assembly`, `pro-panel-build-workflow`, `ilcd-lca-guide-2010` |
| `assign_real_fates` | material outputs and treatment | Keep one service reference. Reconcile the actual box and unused parts through customer custody with no co-product burden solely for their transfer. Keep continued-use returns, recovered scrap, treatment-bound waste and unknown destination distinct. Link attributable handling and treatment once. A credit requires evidenced recovery and a compatible declared whole-study method that prevents duplicate credit. | `unsd-cpc3-wiring-service-2025`, `vandt-outsourcing-prospectus`, `ilcd-lca-guide-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title_fee` | `box_custody` | Eligibility, title and fee | Contract and settlement dossier | order, contractor, owner, part and drawing revisions, custody and title terms, fee line, invoice and settlement IDs, gate custodian | Join signed terms to material issues, final receipt and separate settled work charge | record, stated currency | Every order and amendment | Before first issue through handback and linked settlement | Customer and named workshop for each order | Qualify each order and map conversion payment to released lots | Signed title and fee terms, matched ledger or remittance |
| `cp_parts_custody` | `box_custody` | Principal parts and stock | Part and lot movement ledger | part number, revision, owner, source lot, date, count, net mass where measured, tare, opening, receipt, issue, installed, return, rejection, closing | Trace movements and reconcile against the parts list, issue and disposition records | item, kg | Each movement and both cutoffs | Matched assembly and release cohort | Site receiving, stores and shop | Balance parts and mutually exclusive fates by revision and lot | Signed receipt, stock issue, verified weights or counts, closing stock |
| `cp_utility` | `box_assembly` | Electricity and support | Meter and activity ledger | meter and parent ID, time, raw unit, supply, total and dedicated increments, test and correction times, shared users and drivers | Match actual readings to site intervals and verify driver against meter or activity records | kWh, MJ, operating time | Per separable shift or finer interval | Matched cohort and intersecting meter intervals | Site benches and shared services | Add direct use and justified shares after removing overlaps | Meter extracts, bills, calibration and driver reconciliation |
| `cp_ancillary_packaging` | `box_release` | Ancillaries and packaging | Consumption and packaging ledger | order, item or packaging material, owner, stock ID, quantity, weight, tare, reuse and cycles, packing and fate; entrance position, part and revision, actual body material, separate issue or preassembly, fitted and rework counts, serviceable returns or waste receiver | Record actual withdrawals and returns for factory assembly and gate packing. Trace reusable packaging and service cycles. | item, kg, cycle | Every issue, return and packing lot | Matched cohort and relevant reuse history | Shop and gate packing area | Keep withdrawal, transfer and reuse attribution by atomic exchange | Stock and packing records, weights, reuse log |
| `cp_correction_fate` | `box_release` | Corrections and physical fates | Nonconformance and disposition ledger | original unit or lot, attempt, action, date, replacement lot, material identity and quantity, owner, handler, destination and proof | Match corrections and substitutes to the original lot. Confirm each physical return or waste transfer against its receiving record. | record, item, kg | Every attempt, status and disposition | Receipt through handback with linked later treatment evidence when applicable | Site and documented residual handlers | Sum attributable activity and reconcile mutually exclusive fates | Correction and retest logs, adjustments, returns and waste records or documented gaps |
| `cp_other_exchanges` | `box_assembly` | Other material exchanges where present | Site material, utility and release register | time, source operation and equipment, material or substance identity, quantity and unit, measurement method, receiving compartment or treatment, allocation and uncertainty | Verify occurrence from site records. Retain calibrated readings or a documented factor with compatible activity data and specify the evidence type for each distinct exchange. | documented unit by exchange | Each event or justified measurement interval | Matched cohort and actual measurement periods | Named site operation or external handler if attributable | Sum each distinct quantity once within the assigned gate scope | Dated observations, stock or supplier records, test report or factor basis |
| `cp_release_handoff` | `box_release` | Service count and physical handback | Release and custody ledger | order, serial or controlled lot, revision, terminals and voltage rating, agreed checks and result, acceptance and transfer dates, recipient and authority, fee join key | Join first accepted release to the controlled physical receipt and deduplicate by unique box or non-overlapping lot | item | Each first release and transfer | Matched cohort to first accepted transfer | Assembly site and gate custodian | Count only unique complete accepted and handed-back items | Dated release, transfer receipt and order or lot crosswalk |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_count` | `junction_box_assembly_service_out` | N is the unique count of eligible complete boxes with first acceptance and physical handback in the matched cohort. Require N greater than zero. Count a first eligible replacement or corrected box once and retain attributable rejects in the records. | `cp_order_title_fee`, `cp_release_handoff`, `cp_correction_fate` | Eligible service count N | `unsd-cpc3-wiring-service-2025`, `enclosure-company-assembly` |
| `calc_parts_balance` | parts and stock | For each part and lot reconcile opening plus external receipts against installed-in-accepted, serviceable external returns, discards or other substantiated fates, and closing including holds. Use known constituents of intact rejects for the custody ledger only. Cancel internal movements. Resolve variance within documented measurement tolerance or mark it open. | `cp_parts_custody`, `cp_correction_fate`, `cp_release_handoff` | Reconciled part counts and measured mass | `vandt-outsourcing-prospectus`, `ilcd-lca-guide-2010` |
| `calc_entry_fittings` | polyamide_cable_gland_in; pa6_blanking_plug_in; discarded_polyamide_cable_gland; discarded_pa6_blanking_plug | Check alternate gland or plug by aperture and revision. Reconcile independent issue against inventory, unused serviceable returns, installed units and actual fates. Keep integral components in their body and intact scrap in its whole-box waste. Divide documented new use and separately received waste by the same positive accepted box count. Keep returns in custody, and use measured item mass only when a treatment record requires kg. | cp_ancillary_packaging; cp_correction_fate; calc_accepted_count | item per accepted box | `nvent-junction-box-gland`; `te-pa6-round-plug` |
| `calc_power_per_service` | `grid_electricity_in` | Multiply each net shared pool’s measured energy by the qualifying cohort’s justified driver divided by the driver sum for all measured users. Add dedicated energy and assigned shares and divide by N. Multiply kWh by 3.6 for MJ when required. | `cp_utility`, `cp_release_handoff` | kWh per reference flow or equivalent MJ per reference flow | `ilcd-lca-guide-2010` |
| `calc_exchange_per_service` | physical transfers and other atomic exchanges | Divide each attributable exchange by the same positive N. Preserve its unit, composition and destination. Include attributed failed attempts and residuals. Distinguish outward reusable-package transfers from the evidenced share of upstream packaging burden. | `cp_parts_custody`, `cp_ancillary_packaging`, `cp_correction_fate`, `cp_other_exchanges`, `cp_release_handoff` | Exchange quantity per reference flow by row | `ilcd-lca-guide-2010` |
| `calc_occurrence_status` | conditional exchanges | Confirm any absence against site and interval evidence. Distinguish a measured zero, a justified material exclusion, an estimate and a missing observation. Keep missing quantities unknown. | `cp_utility`, `cp_ancillary_packaging`, `cp_correction_fate`, `cp_other_exchanges` | Status and evidence coverage for each exchange | `ilcd-lca-guide-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_order_chain` | scope | Verify same-order article function, rating, completeness, principal and final title, separate paid fee and first accepted physical handback. | Controlled drawing and part list, signed terms, issues, payment and handoff records |
| `dq_population_and_calibration` | counts, stock and utilities | Match revisions, dates, inventory cutoffs, attributable runs and release evidence. Record scale or meter precision, uncertainty, tolerance and unexplained shares. | Gate and stock crosswalk, calibration and meter hierarchy, driver evidence |
| `dq_fates_and_completeness` | materials and other conditional exchanges | Verify owner, substance, fate and destination. Disclose omissions and unresolved quantities. The public examples supply no factory default quantities. | Weights, supplier bills, packaging records, waste or return receipts and explicit gap register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_article_and_contract` | product and order | Check complete passive standalone box function, voltage and fitted terminal specification at first acceptance, continuous customer property, separate paid fee and corresponding physical handback. An excluded article fails. Missing or conflicting title, fee and gate records leave applicability inconclusive. | `unsd-cpc3-wiring-service-2025`, `unsd-isic4-wiring-devices`, `enclosure-company-assembly` |
| `validate_reference_population` | reference count and numerators | Verify one 1 item service reference linked to the unique service row. Reproduce positive N from unique eligible boxes with release and handback. Reconcile that count to physical receipts, cohort cutoffs and numerator records. Trace failures, holds, corrections and duplicates. | `unsd-cpc3-wiring-service-2025`, `pro-panel-build-workflow`, `ilcd-lca-guide-2010` |
| `validate_inventory_and_fates` | measured exchanges | Reconcile part and ownership balances, metered and allocated shares and mutually exclusive fates. Flag unexplained variance, material omissions, negative physical amounts, incompatible credits and duplicate treatment, packaging or upstream links. Unresolved material exchanges make the inventory incomplete. | `vandt-outsourcing-prospectus`, `ilcd-lca-guide-2010` |
| `validate_native_and_claims` | exchange identities and downstream claims | Require a verified compatible native service flow and exchange identities before creating native links. Report each check performed, skipped or lacking evidence and the resulting completeness. Disclose remaining gaps and restrict claims to the measured service scope. Document the physical custody article separately. | `unsd-cpc3-connection-apparatus`, `ilcd-lca-guide-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific foreground conversion service for one new passive box at its first accepted physical handback |
| downstream_use | Secondary dataset for the measured service in the matching customer product system, or a service input to a compatible background system after checking transfer completeness |
| allowed_use | Retrospective workshop service assessment or comparison of equivalent configurations, ownership, activities and handback gates |
| excluded_use | Full article footprint, goods purchase, field installation, safety or performance certification and environmental inventory defaults for other sites |
| required_metadata | Site, configuration and rating, revisions and lots, title and fee evidence, check and custody records, cohort, measured exchanges, allocation and treatment |
| required_quality_disclosure | Meter and material uncertainty, estimates, verified absence, missing quantities or native identities, packaging allocation and fates, residual treatment and check completeness |
| update_trigger | Change in ownership, fee structure, box configuration, manufacturing route, data coverage, packaging, residual fate or physical gate |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-wiring-service-2025` | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 482](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=482) | Service classification and Division 88 title and fee rule |
| `unsd-isic4-wiring-devices` | official_guidance | [UNSD ISIC Rev. 4, class 2733](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2733) | Electrical wiring junction boxes and exclusion of electronic components |
| `unsd-cpc3-connection-apparatus` | official_guidance | [UNSD CPC 3.0, subclass 46212](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/46212) | Physical apparatus for making circuit connections within the voltage limit |
| `wco-hs2022-ch85` | official_guidance | [WCO HS 2022, chapter 85, headings 85.36–85.38](https://www.wcoomd.org/-/media/wco/public/global/pdf/topics/nomenclature/instruments-and-tools/hs-nomenclature-2022/2022/1685_2022e.pdf?la=en) | Explicit junction box example and distinction from distribution cabinets and parts |
| `enclosure-company-assembly` | literature | [The Enclosure Company, Enclosure Assembly and Wiring](https://www.enclosurecompany.com/services/assembly-wiring) | Complete workshop junction boxes, customer-supplied enclosure and parts, quotation and checks |
| `nvent-junction-box-gland` | literature | [nVent JB-82](https://www.nvent.com/sites/default/files/acquiadam/assets/Raychem-DS-DOC2210-JB82-EN.pdf#page=2) | One confirmed polyamide gland option; verify actual configuration. |
| `te-pa6-round-plug` | literature | [TE Connectivity CAT-AB0-E1620](https://www.te.com/en/product-CAT-AB0-E1620.html) | PA6 plug closes an opening without a gland. |
| `pro-panel-build-workflow` | literature | [Pro Panel Build, How We Work, steps 1–6](https://www.propanelbuild.com/how-we-work) | Single box, quote, free-issued hardware, workshop checks and delivery documentation |
| `nux-outsourcing-prospectus` | literature | [Suzhou Nux Power Technology prospectus, printed pp. 1-1-164–165](https://reportdocs.static.szse.cn/UpFiles/rasinfodisc/RAS_00017A393E87143FECF8249503E61A3F.pdf) | Historical junction-box processing fee and auxiliary purchases, with construction, title and handback unverified |
| `vandt-outsourcing-prospectus` | literature | [Shenzhen V&T Technologies prospectus, printed pp. 1-1-123–124](https://pdf.dfcfw.com/pdf/H2_AN201603090013811065_1.pdf) | Grouped enclosure and junction-box processing fee and excess material-loss deductions, with exact article and custody unverified |
| `ilcd-lca-guide-2010` | method_factor | [European Commission JRC, ILCD Handbook General Guide for LCA, first edition, sections 7.9.3 and 7.10](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | Physical subdivision, causal allocation, representative site data and quality |
