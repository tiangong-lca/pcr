---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.motor-vehicle-part-and-accessory-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll assembly of new passive motor vehicle interior trim covers

## 1. Scope and Applicability

Use this PCR for retrospective LCA of paid, off-vehicle, mechanical assembly of a new passive hard interior trim cover module dedicated to a civil motor vehicle. A qualifying module is an independently identified, complete, installation-ready body accessory, such as a passive console trim cover with a separately fitted mounting retainer. The customer already owns the prepared cover shell and all principal pieces, including the retainer, before issue and retains title to them and the assembled article through its first factory release and custody handoff. The provider performs the assembly at an identified shop against an existing customer specification and charges a separately identifiable assembly fee. Establish all of these facts for the same order and configuration from its contract, bill of materials, custody records, release records and fee document before using this method.

CPC 3.0 subclass 88813, read with the Division 88 note, covers outsourced manufacture of motor vehicle parts or accessories on other units' physical inputs for a fee, with output owned outside the service provider. This method selects the narrower route where physical joining delivers a complete model-specific body accessory. ISIC Rev. 4 class 2930 includes motor vehicle body parts and accessories. Document the vehicle fitment and purpose of the finished accessory and distinguish assembly from general plastics conversion. Exclude separate molding, painting or other production of incoming parts, generic molded articles, own-account goods sales, stock resale, mere packing or sequencing, complete consoles and cockpits, instrument clusters, restraints, load-bearing and safety systems, motor or powered controls, software, calibration, technical design, retrofit, repair, vehicle installation and use, and separately supplied logistics (`unsd-cpc3-motor-vehicle-parts-services-2025`, `unsd-isic4-motor-vehicle-parts`).

CpK's Port Hope facility report documents inspection, assembly, packaging and shipment readiness for finished top covers. It describes the retainers under a separate foam-product route. The exact fitted-retainer configuration in this PCR's example and any matching customer title or fee arrangement remain unverified. CpK's assembly service describes fit and finish checks, hard-trim shipments and the capability to handle consigned inventory (`cpk-port-hope-process-2019`, `cpk-interior-assembly`).

The TMD/Chrysler study documents a separate instrument-panel program with extensive consignment and some supplier-sourced parts. Payment followed OEM vehicle acceptance. Under certain customized-component contracts, Motherson procures parts from suppliers nominated by its customer and assembles them on the customer's behalf. Its audited report describes net contractual consideration equal to the maximum purchase price quoted by the customer less the cost of the purchased parts. Motherson reports that it lacks control of the assembled goods before transfer. The report leaves continuous legal title and any exact hard trim cover transaction unverified. Use the qualifying line's own order and site records to establish eligibility and inventory quantities (`toledo-chrysler-supply-chain-2009`, `motherson-assembly-revenue-2025`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.motor-vehicle-part-and-accessory-manufacturing-services |
| classification_refs | CPC 3.0 88813, narrower fee-based first assembly of an installation-ready, customer-owned passive motor vehicle interior trim cover |
| covered_products | Paid, off-vehicle mechanical assembly of a dedicated new hard trim cover module from prepared customer-owned principal parts |
| excluded_products | Goods sold on the provider's own account, generic plastic conversion or standalone finishing, incomplete kits, whole cockpit or console assemblies, powered or safety functions, engineering, alterations, repairs and vehicle installation |
| representative_product | A new passive console trim cover module consisting of an identified decorative cover and mounting retainer, with compatible mechanical fasteners as specified |
| production_route | Segregated custody receipt and issue, mechanical assembly, same-order correction as applicable, fit and finish inspection, and first factory release with custody handoff |
| market_state | Completed paid service at documented first factory release and handoff of the accepted customer-owned article |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll assembly of one new passive motor vehicle interior trim cover module |
| How much | 1 item of accepted assembly service |
| How well | Released to the identified part and drawing revisions with complete required mechanical components and documented fit, surface condition and assembly verification |
| How long or cycle | One completed factory service cycle from custody receipt to first accepted release and handoff within the matched order cohort |
| reference_flow_link | `trim_cover_assembly_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll assembly service for a new passive motor vehicle interior trim cover |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | customer and assembler roles, contract and separate assembly fee line, title at receipt and throughout work and release, vehicle fitment and component part number and drawing and bill-of-materials revisions, site and line, cohort dates and order and lot identifiers, first acceptance and handoff evidence and correction and residual responsibilities |

Record the article's count and custody handoff in the customer's material ledger. Each first accepted module represents one service item. Mass, fee, parts count, hours and rework visits do not convert to service items.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_first_release` | service output and custody handoff | Number of items | item | Count unique first accepted modules in the closed cohort using a serial or a signed non-overlapping lot count. Count a corrected then accepted module once. Exclude holds, unfinished work, rejects, replacement consignments for previously released work, and duplicate dispatch or billing records. |
| `measure_stock_and_residuals` | principal pieces, fasteners, transfers, waste and closing stock | Number of items or mass according to exchange | item, kg | Reconcile part and revision counts. When weighing, record actual calibrated net mass after tare. Use matched same-revision samples and disclose uncertainty if an individually weighed population is unavailable. Keep counts by specification and mass by actual segregated material for reconciliation. |
| `meter_line_electricity` | electricity for the assembly cell and attributable site support | Energy | kWh, MJ | Capture metered kWh and convert where needed using 1 kWh = 3.6 MJ. Identify meter hierarchy and intervals and count each physical input once, including allocated electricity for on-site compressed air only when it serves this cohort and is outside the line meter. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted receipt into the assembler's custody of identified ready-to-fit customer-owned cover shells and retainers, with order, title and lot records |
| starting_condition_role | Entry of externally owned prepared parts to the site assembly service foreground |
| product_classification_scope | First paid assembly of a finished passive dedicated trim cover at a documented factory acceptance and custody gate |
| recursive_input_rule | Trace in-shop movements including quarantine, rerouting, rework and reinspection to the source lot and cancel internal transfers in the consolidated inventory. Record actual gate transfers separately. |
| upstream_dataset_requirement | Link site utilities, assembler-owned ancillary materials and attributable treatment once. The customer's product system links input manufacture and post-handoff activities and may add this service for the matching cohort. Disclose any shared materials already linked on either side. |
| disclosure | Record actual site and dates, covered configuration, start and release events, utility metering, shared-load allocation, material reconciliation, rework, fate custody and evidence gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_ownership_and_fee` | contractual and physical gate | Verify continuous title outside the assembly provider for each principal part and the finished assembly, and link the separately identifiable work fee to the same order. Material nomination, buyer-owned tooling or net revenue alone cannot demonstrate retained title. Exclude purchase and resale and substitute batches. | `unsd-cpc3-motor-vehicle-parts-services-2025`; `motherson-assembly-revenue-2025` |
| `boundary_workshop_activity` | site foreground | Include attributed receiving, storage within the matched cohort, kitting for assembly, mechanical joining, shop handling, inspection, attributable correction before release, required gate packaging and residual handling. Keep upstream molding, generic processing, separate off-site delivery and OEM line installation outside the assembly gate. | `cpk-port-hope-process-2019`; `cpk-interior-assembly`; `unsd-isic4-motor-vehicle-parts` |
| `boundary_documented_release` | first accepted module | Close the service at accepted in-scope factory release and documented physical handoff. Link a later customer acknowledgement as evidence only if it identifies the same release lot. Do not count OEM final vehicle acceptance or an invoice as a second service or enlarge the process boundary to those events. | `cpk-port-hope-process-2019`; `toledo-chrysler-supply-chain-2009` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `trim_custody` | Customer part receipt and custody | required | Every qualifying cohort | Order, part, lot, ownership, counts and transfers | 1 item reference flow |
| `trim_assembly` | Cover joining and pre-release correction | required | Every qualifying cohort | Assembly activity, energy and ancillary parts | 1 item reference flow |
| `trim_release` | Inspection, release and residual disposition | required | Every qualifying cohort | First acceptance, custody handoff and actual site fates | 1 item reference flow |

The cards describe specific exchanges when evidenced. Split any further metal fastener, discrete packaging material, treatment-bound residue or identified elementary release by actual flow. Retain waste transport and treatment evidence where linked to the provider's residual responsibility. In-plant compressed air is an internal utility. Document verified absences and leave unresolved or unmeasured activities visible.

### Process: Customer part receipt and custody (`trim_custody`)

#### Inputs

##### Product flows

###### Prepared hard trim cover shell (`cover_shell_in`)

Record the issued customer-owned decorative shell, part and revision, lot and incoming condition. Reconcile returned, installed, held and rejected pieces to this issue.

- Selected flow: Prepared hard trim cover shell
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cpk-interior-assembly`

###### Prepared trim cover mounting retainer (`cover_retainer_in`)

Record the separately issued customer-owned retainer for the same module configuration. Match recorded custody and part identification with the bill of materials.

- Selected flow: Prepared trim cover mounting retainer
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cpk-interior-assembly`

#### Outputs

##### Product flows

###### Unused hard trim cover shell (`unused_cover_shell_return`)

Record only unused conforming shells that are actually returned under a signed custody transfer. Keep held balance in stock.

- Selected flow: Unused hard trim cover shell
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motor-vehicle-parts-services-2025`

###### Unused trim cover mounting retainer (`unused_cover_retainer_return`)

Record actual return of unused conforming retainers by part number, lot and revision. Keep the returns separate from rejects.

- Selected flow: Unused trim cover mounting retainer
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motor-vehicle-parts-services-2025`

### Process: Cover joining and pre-release correction (`trim_assembly`)

#### Inputs

##### Product flows

###### Steel trim retaining clip (`steel_retaining_clip_in`)

Where used, record one issued clip specification per exchange and reconcile installed clips, approved correction issues, unused returns and discards. Keep customer-owned clips distinguishable from purchased items.

- Selected flow: Steel trim retaining clip
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cpk-interior-assembly`

###### Grid electricity (`grid_electricity_in`)

Use attributable cell and shop support consumption for the matched orders. Record voltage, market geography and meter boundary. Reconcile compressor electricity without adding an internal air purchase.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

### Process: Inspection, release and residual disposition (`trim_release`)

#### Inputs

##### Product flows

###### Corrugated fibreboard shipping box (`corrugated_box_in`)

Record actual new boxes purchased or issued for factory handoff when used. Account separately for reusable handling equipment and other material specifications.

- Selected flow: Corrugated fibreboard shipping box
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cpk-port-hope-process-2019`

#### Outputs

##### Product flows

###### Toll assembly service for a new passive motor vehicle interior trim cover (`trim_cover_assembly_service_out`)

Release one service item per unique complete accepted trim cover. Link the count to the signed factory gate and the identifiable fee line for the same order.

- Selected flow: Toll assembly service for a new passive motor vehicle interior trim cover
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motor-vehicle-parts-services-2025`

###### Accepted passive interior trim cover module (`accepted_cover_custody_out`)

Record actual physical handoff of the customer-owned article with its released part identity. Use as a custody record or as the physical transfer in the linked customer model without a second product sale or burden.

- Selected flow: Accepted passive interior trim cover module
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cpk-port-hope-process-2019`

##### Waste flows

###### Discarded hard trim cover shell of polypropylene (`rejected_cover_shell_waste`)

Use this row only for an identified, discarded polypropylene shell measured after separation. Record actual recipient, fate and ownership of discarded material. Record other polymers separately.

- Selected flow: Discarded hard trim cover shell of polypropylene
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cpk-port-hope-process-2019`

###### Discarded steel trim retaining clip (`rejected_steel_clip_waste`)

Use measured net mass and the actual treatment receipt for separately collected unusable steel clips. Keep a transfer for reuse out of this waste exchange.

- Selected flow: Discarded steel trim retaining clip
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Discarded intact passive trim cover module (`rejected_intact_cover_waste`)

Use only if the rejected complete module actually leaves for treatment without separation. Do not additionally book its component masses as separated waste.

- Selected flow: Discarded intact passive trim cover module
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_and_shared_loads` | electricity, shared site support and multiple orders | Trace dedicated operations directly to orders. Separate unrelated production and shared meter branches. Where a shared pool remains, allocate the measured pool using evidence of load such as calibrated event readings or matched active time and measured power. Use runtime shares only for demonstrated comparable loads, reconcile against all users, and retain the unassigned fraction and its reason. Fee shares and article mass alone are unsuitable for allocating electricity. | `eu-pef-method-2021`; `cpk-interior-assembly` |
| `attribute_rework_and_residuals` | corrected parts, rejects and material fates | Keep attributable correction, repeated inspection and unreleased rejects in the cohort numerator. Use one first-release count for corrected accepted units. Distinguish material returned for use, scrap recovery, actual treatment, and unresolved destination. Retain the documented controller of each transfer. Make recovery or recycled-content claims only under the chosen whole-study rule with traceable evidence and no duplicate credit. | `eu-pef-method-2021`; `cpk-port-hope-process-2019` |
| `keep_customer_article_in_custody` | purchased service and returned customer property | Treat one accepted assembly service as the reference output. Keep customer material and the physical accepted module in a linked custody account. Use a physical transfer in the customer product model once and do not allocate a co-product burden or duplicate upstream links solely because that transfer appears in the records. | `unsd-cpc3-motor-vehicle-parts-services-2025`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title` | `trim_custody` | Contractual scope and title | Contract and custody ledger | contract reference, order, fee line, customer and assembler, title owner and dates, part revisions, component custody event | Read signed contract and retain join keys to same-order issue, invoice and gate receipts | record | Each order and title change | From before first issue to final handoff | One assembler site and one qualifying contract | Trace title and fee for every order | Signed terms, BOM, issue and return records, matching fee line |
| `cp_customer_material` | `trim_custody` | Physical materials and stock | Part movement and mass ledger | part number, owner, lot, part revision, opening, receipts, issues, installed parts, returns, rejects, closing stock, scale and tare | Reconcile custody and production by part and lot. Count or use calibrated net weights on the actual design and material | item, kg | Each movement and at opening and closing cutoffs | Same closed cohort as releases with linked stock adjustments | Identified receiving, storage and fabrication site | Balance each specification and equivalent mass where measured | Calibrated scale or count controls, custody reconciliation and source records |
| `cp_line_power` | `trim_assembly` | Site electricity and support | Meter and activity ledger | timestamps, meter and parent IDs, raw units, line and order IDs, idle and active intervals, measured power, support use | Record direct increments and derive physically justified shared fractions, conserving the measured parent load | kWh, MJ | Per shift or finer interval sufficient to separate orders | Same observation cohort and utility intervals | Matched line and identified shared branches | Sum direct use and assigned shared load per reference flow | Supplier and meter record, allocation drivers, uncertainty and unassigned share |
| `cp_rework_and_fate` | `trim_release` | Correction and residual transfers | Nonconformance and destination ledger | lot or unit ID, defect event, correction, fixture use, outcome, net mass, waste material, custody, recipient and treatment | Trace original and amended statuses. Match discarded material and unused property to distinct handoff or treatment evidence | record, kg | Each event and outgoing lot | Cohort through verified release, with traced downstream treatment evidence as applicable | One site and attributed receiving carrier or handler | Keep unique event counts and separate actual fates per reference flow | Nonconformance log, approved release, receipt or manifest, scale trace |
| `cp_first_gate_release` | `trim_release` | Reference count | First release and acceptance ledger | unique unit or signed lot, exact configuration, order, acceptance time, release status, destination, transfer and fee references | Join first accepted factory release to physical handoff, deduplicating repeat inspection, billing and transport events | item | Each released unit or non-overlapping lot | Closed cohort with matching start and end dates | Identified assembly site and factory handoff | Count unique first accepted service items | Signed or controlled electronic acceptance and custody receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_count` | `trim_cover_assembly_service_out` | N is the number of unique complete modules with first acceptance and physical handoff under the matched order cohort. Require N greater than zero. A corrected unit that first qualifies counts once. | `cp_first_gate_release`, `cp_order_title`, `cp_rework_and_fate` | Accepted service item count N | `unsd-cpc3-motor-vehicle-parts-services-2025`; `cpk-port-hope-process-2019` |
| `calc_custody_balance` | physical custody and residual balance | For each identified part specification reconcile opening plus external receipt with installed plus unused external returns plus discards plus closing and any justified other transfer. Cancel internal issue and return. Resolve corrections and swaps to source lots and report any remaining discrepancy before accepting the cohort. | `cp_customer_material`, `cp_rework_and_fate`, `cp_first_gate_release` | Reconciled material quantities and documented open differences | `cpk-interior-assembly`; `eu-pef-method-2021` |
| `calc_power_per_service` | `grid_electricity_in` | Divide attributable direct plus allocated shared kWh by the matching accepted service count N. Count shared loads once using the recorded parent-child boundary. Multiply the resulting kWh by 3.6 only when expressing the same flow in MJ. | `cp_line_power`, `cp_first_gate_release` | kWh per reference flow, or equivalent MJ per reference flow | `eu-pef-method-2021` |
| `calc_exchange_per_service` | observed ancillary materials and residual transfers | Divide the attributable quantity of each documented exchange by the same positive N. Preserve each row's unit, composition and fate, and retain failed attempts and rework in the attributable numerator. | `cp_customer_material`, `cp_rework_and_fate`, `cp_first_gate_release` | Recorded atomic exchange amounts per reference flow | `eu-pef-method-2021`; `cpk-port-hope-process-2019` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope_and_title` | all orders in the cohort | Reject applicability unless the same order substantiates a dedicated passive installable module, title to principal pieces and final article, separate fee and actual first factory release. | Contract and fee line, issued BOM and fitment, signed lot and gate evidence |
| `dq_time_and_site_match` | reference count and inventory | Align order, dates, site, line, revision, stock boundaries and metering. Keep variance, calibrated readings, allowed site tolerances and any unresolved interval explicit. | Matched ledger crosswalk, dated release records, scale and meter records |
| `dq_fates_and_gaps` | returns, residuals, support activity and missing data | Confirm each actual material and fate. Explain no-event rows, unmeasured activities, uncertainty and any background proxy. No attributable default amount is available from the public examples. | Return and waste receipts, collection log, proxy metadata and quality assessment |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_gate_and_fee` | applicability | Check one documented dedicated configuration with externally owned principal pieces and output, a separate fee linked to the order, and first release of complete modules. Missing or conflicting legal or release evidence makes the record inconclusive for this method. | `unsd-cpc3-motor-vehicle-parts-services-2025`; `unsd-isic4-motor-vehicle-parts`; `cpk-port-hope-process-2019` |
| `validate_service_denominator` | functional unit and process reference | Verify one positive numerical reference of 1 item, connected to the unique output service row. Reproduce the accepted count from the gate evidence, check the same cohort for all numerators and ensure that rejected, separately invoiced or subsequently installed parts do not generate additional service items. | `cpk-interior-assembly`; `toledo-chrysler-supply-chain-2009` |
| `validate_custody_and_meter_balance` | inventory, quality and evidence | Reconcile part lots, dispositions and any linked whole-product model, check that material and meter partitions close within documented measurement tolerances, and resolve or disclose unmatched events. Reject negative flows or unsupported credits and report material incompleteness explicitly. | `cpk-port-hope-process-2019`; `eu-pef-method-2021` |
| `validate_claims_and_native_links` | reported dataset and machine linkage | Report which checks had actual evidence and which remain incomplete. Require independently verified compatible service and exchange identities for native dataset links. Keep actual scope and quantities separate from public process examples and any safety or performance claim. | `unsd-isic4-motor-vehicle-parts`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific assembly service foreground for one first-accepted passive trim cover module at the factory gate |
| downstream_use | Link once to a matched customer product-system cohort with its separate material-production and downstream stages |
| allowed_use | Retrospective service inventory and internally consistent comparisons for equivalent cover specifications, scope and gate |
| excluded_use | Full-product footprint, provider-owned parts sales, retrofit work, whole-vehicle boundary, technical instructions, performance or safety certification, scenarios filled with external proxy counts |
| required_metadata | Legal owner and assembly fee evidence, fitment and physical definition, drawing and BOM revisions, site, intervals, release and custody records, meter boundaries, allocation and observed fates |
| required_quality_disclosure | Missing native identities, verified absences, inventory and meter gaps, quality and uncertainty, evidence limits, and treatment assumptions |
| update_trigger | Change in ownership or fee structure, fitment, module specification, assembly technology, release gate, metering, material or treatment route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-motor-vehicle-parts-services-2025` | official_guidance | [UNSD CPC Ver. 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 484](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=484) | Manufacturing service classification, ownership of physical inputs and output, and service fee |
| `unsd-isic4-motor-vehicle-parts` | official_guidance | [UNSD ISIC Rev. 4 class 2930 explanatory notes](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2930) | Activity boundary for dedicated motor vehicle parts and body accessories, generic plastics and repair exclusions |
| `cpk-port-hope-process-2019` | literature | [RWDI for CpK, 2018 NPRI/GHG report, 2019, Appendix C1, PDF p. 34, stages 4.1a and 5.1a](https://cpkip.com/wp-content/uploads/2019/07/190528-CpK-Port-Hope-NPRI-GHG-Report_2018-RWDI-1901947.pdf#page=34) | Inspection, assembly and dispatch-ready top covers, and segregation of process residues. The fitted-retainer configuration and commercial terms remain unverified. |
| `cpk-interior-assembly` | literature | [CpK Interior Products, Assembly, Assembly Footprint and Outbound Logistics](https://cpkip.com/vehicle-interior-products/sequenced-assembly/) | Direct description of assembly checks, consigned inventory capability, and trim-module shipments |
| `toledo-chrysler-supply-chain-2009` | literature | [Vonderembse and Dobrzykowski, Chrysler's Toledo Supplier Park, 2009, pp. 13–15, archived full text](https://www.jeepgladiatorforum.com/forum/attachments/autosupplychaincase10_30_09-final-pdf.88643/) | Named separate instrument-panel program showing actual consignment, parts assembly, accepted delivery and a later payment event |
| `motherson-assembly-revenue-2025` | literature | [Samvardhana Motherson Automotive Systems Group BV, Annual Report 2024–25, printed pp. 74–75](https://www.motherson.com/storage/annual-report/2024-25/SAMIL-Subsidiaries/Samvardhana_Motherson_Automotive_Systems_Group_BV_Annual_Report.pdf#page=75) | Customer-nominated parts procured and assembled by Motherson, net contractual consideration and lack of pre-transfer control in those contracts |
| `eu-pef-method-2021` | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I, Product Environmental Footprint method](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | Inventory quality, physical subdivision and allocation, and framework for end-of-life accounting |
