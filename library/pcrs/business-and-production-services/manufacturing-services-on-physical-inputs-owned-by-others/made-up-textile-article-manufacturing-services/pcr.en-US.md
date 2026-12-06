---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.made-up-textile-article-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract fabrication of lined stationary two-finger Euro-pleat curtain panels

## 1. Scope and Applicability

Apply this PCR to paid fabrication, at one workroom, of a new stationary interior curtain panel with a lined, sewn two-finger Euro-pleat heading. The customer supplies finished woven face fabric and retains title to the principal fabric and finished panel. Confirm the fee for fabrication and identify who supplies and owns the lining, thread and each accessory. Christy's identifies panel construction from customer fabric and a charge including lining and labour, separately from panel shortening. Window Wares describes a customer-material workflow and inspection, and RM COCO documents order acceptance and custody of customer material. Use the actual contract to prove title and fee for the modelled job.

Begin when the workroom accepts custody of the specified face fabric and has an approved work order. End at first documented conforming workshop release, when the approved panel is available for owner collection. Model the reference as the fabrication service and reconcile physical handback separately. The UNSD service subclass covers a wider group of made-up textile articles. Its Division 88 title and fee criteria support this particular service route, and its goods class for curtains supports the article boundary. Keep own-account curtain sales, fabric weaving or finishing, apparel, operable blinds, valances, alteration of existing curtains, separate design or site measuring, transport outside the gate, installation and subsequent use outside this foreground.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.made-up-textile-article-manufacturing-services |
| classification_refs | See manifest classification reference and canonical mapping for category and decision context. |
| covered_products | Fee-based fabrication of new lined stationary two-finger Euro-pleat interior curtain panels from customer-owned finished woven face fabric. |
| excluded_products | Own-account curtain goods, other heading designs, unlined panels, operable blinds, valances, apparel, fabric formation or finishing, existing-curtain alteration, field measuring, separately commissioned design or installation. |
| representative_product | One fully sewn and pressed lined stationary interior panel with a two-finger Euro-pleat heading and documented dimensional and workmanship acceptance. |
| production_route | Workroom custody and stock control, layout and matching, cutting, seaming and lining, two-finger pleating and finishing, pressing and authorized release. |
| market_state | Accepted fabrication service at workroom release. Customer-owned panel available for handback. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fabricate a new lined stationary interior curtain panel from customer-owned finished woven face fabric at an identified workroom. |
| How much | One qualifying panel at its first accepted workshop release. |
| How well | Meets the approved finished width and drop using the agreed measurement convention, two-finger Euro-pleat count and spacing, lining and attachment specification, hem, seam, face direction and pattern matching where applicable. |
| How long or cycle | One completed fabrication cycle from documented custody receipt to first authorized workshop release, including pre-release rework. |
| reference_flow_link | `curtain_fabrication_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract fabrication service for a lined stationary two-finger Euro-pleat curtain panel |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | workroom and cohort interval; fee and retained title; work order and unique panel line or ID; finished width and drop with measurement points and agreed tolerances; sewn two-finger Euro-pleat heading and stationary use; face-fabric composition and construction with finish and lot; lining specification and supplying party; thread and accessory specification and ownership; face and pattern direction plus match and alignment requirements or documented absence of pattern; dated measured final acceptance and approver; pressing route and residual fates with custody handback reconciliation |

Relate every counted service item to one distinct conforming physical panel. Record the separately identified panel, its disposition and any time between release and physical collection. A pair, fabric width, work-order line quantity, replacement cut or invoice does not by itself establish the count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_panels` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each qualifying panel at its first valid recorded workshop release. Join the order line, panel ID, acceptance result and dated release authorization. Reconcile voided records, holds and recuts before counting. Count panels individually even when one order specifies a pair. |
| `cohort_basis` | all inventory rows | Number of items | item | Normalize measured and attributable cohort exchanges by the same positive accepted count. Keep measured fabric mass, pattern repeat, cut width, and electricity as numerator evidence in their original units. |
| `fabric_net_mass` | face fabric, lining and their residuals | Mass | kg | Use net calibrated weights with tare and measurement condition recorded. If measuring homogeneous fabric by dimensions, multiply actual measured length and corresponding width in m by lot-measured areal mass in g/m² and divide by 1000. Align usable versus gross width with weighing and account for selvage and unusable defects. Weight irregular offcuts directly. |
| `electricity_meter_basis` | electricity supply | Energy | kWh | Read attributable consumption in kWh on the declared metering boundary. Use the physical conversion 1 kWh = 3.6 MJ when the linked dataset uses MJ. Retain original readings and scope. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Workroom acceptance of traceable customer-owned finished woven face fabric that is ready for layout, with approved work order and declared material sources. |
| starting_condition_role | Workroom custody receipt and intake checks start the foreground. |
| product_classification_scope | Fee-based fabrication on customer-owned physical inputs through first accepted workshop release of the finished customer-owned panel. |
| recursive_input_rule | Keep cut parts, work in process, sewing, rework and internal movement within the named workroom. Declared outside services must be assessed against the single-workroom eligibility criterion. Keep custody material separate from the fabrication service and avoid a link back to that service as an input. |
| upstream_dataset_requirement | Link operator-supplied material, actual utility and in-scope treatment at their applicable upstream boundaries. Record customer material custody and measured amounts consumed, lost and returned. Link upstream production of customer textiles exactly once in the integrated assessment, including attributed cutting loss and failed work. |
| disclosure | Declare owner, material sources, workroom, cohort and cutoff, inclusion at the workshop gate, each burden linkage, records for physical handback and treatment, gaps and allocation. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `eligible_owner_and_fee` | contract and work order | Require a contract showing customer title to the supplied face fabric and resulting panel through release and a fabrication fee identifiable separately from own-account curtain goods. Confirm title and supplying party for separately recorded inputs. | `unsd-cpc-3-2025`, `christys-workroom-services`, `rm-coco-workroom-terms` |
| `workroom_operations` | foreground and gate | Include checking incoming lot, face side and direction, layout for the required match, cutting, sewing seams and hems, lining, forming the declared heading, pressing, final measurement and inspection, and authorization to release. Include attributable setup, shared loads, recuts, pre-release rework and in-scope residue handling. Close service at first conforming release before later packing for dispatch, delivery or installation. Reconcile later material handback using the same panel identifier. | `window-wares-workroom`, `window-wares-com-form`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `custody_and_burden_links` | physical inputs, panel and residuals | Keep gross custody receipts, net material usage and physical outputs traceable by order and lot. Record ownership and physically established reuse, return, transfer or waste destination. In the integrated textile model account for customer material production and treatment once at the declared nodes. A fabrication fee indicates commercial scope and provides no inventory quantity or allocation basis. | `unsd-cpc-3-2025`, `window-wares-com-form`, `rm-coco-workroom-terms` |
| `scope_exclusions` | related activities and goods | Exclude own-account sale, unlined or other heading routes, blinds, valances, apparel, primary textile production and finishing, and existing-panel alteration. Distinguish independently ordered design, field measuring, packing for dispatch, offsite transport, installation and use from workroom fabrication. | `unsd-cpc-3-2025`, `unsd-cpc-curtain-goods`, `christys-workroom-services`, `window-wares-euro-pleat-spec` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `curtain_workroom_fabrication` | Workroom custody, cutting, sewing, pressing and first release | `required` | Identified workroom, eligible customer-owned fabric and an approved lined stationary two-finger Euro-pleat panel order | Foreground service with operation-level evidence reconciled to the workroom cohort | 1 item of the eligible fabrication service |

Record the actual lot, specification, supplier and owner for each material. The conditional rows apply when their actual exchange and destination are evidenced. Distinct materials, utilities, packaging discarded on intake, and additional measured or attributable waste and elementary releases require separate identified exchanges where present. Use one supply flow per actual source and prevent overlapping meter loads. If electric steam pressing is used, measure water, electricity, returns and actual discharge or vapor where relevant, and keep internal generated steam and recirculation within the boundary. If the workroom uses a different press energy source, identify it and verify its own measurement and direct releases as appropriate. Report observed absence, unmeasured quantity and unresolved identity distinctly. Section 8 specifies independently maintained site records.

### Process: Workroom custody, cutting, sewing, pressing and first release (`curtain_workroom_fabrication`)

#### Inputs

##### Product flows

###### Finished woven drapery face fabric (`woven_face_fabric`)

Identify the customer-owned fabric by roll, lot and actual fibre composition and weave. Record physical receipts assigned to the cohort, its opening and closing stock, and net consumption including pattern matching, selvage, recuts and rejected work. Keep usable returns in the physical account. Link upstream production for the actually used or lost quantity at the declared node.

- Selected flow: Finished woven drapery face fabric
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `window-wares-com-form`, `rm-coco-workroom-terms`

###### Woven curtain lining fabric (`woven_lining`)

Use the lining type actually sewn into this panel and reconcile installed and wasted quantities to net issues. Separate receipts and upstream burden links for customer-supplied versus operator-supplied lining, even when the lining is included in the service charge.

- Selected flow: Woven curtain lining fabric
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `christys-workroom-services`, `window-wares-euro-pleat-spec`

###### Polyester sewing thread (`polyester_thread`)

Use only for verified polyester thread. Record lot, supplying party, net spool issue and return excluding spool tare, and sewing and rework consumption. Enter a separately identified exchange for a different thread composition.

- Selected flow: Polyester sewing thread
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `window-wares-euro-pleat-spec`

###### Woven cotton buckram heading stiffener (`cotton_buckram`)

Use where the bill of materials specifies this construction and composition. Track net issue by owner and lot, including replacements and actual cutting loss. Record different stiffener materials as separate exchanges.

- Selected flow: Woven cotton buckram heading stiffener
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `window-wares-euro-pleat-spec`

###### Stainless steel drapery pin (`stainless_pin`)

Record each verified stainless steel pin attached in the workshop before release, and record replacements, losses and returns. Link counted inputs to a compatible flow or document a lot-specific net mass per pin for a mass-based supplier flow. Exclude separate site hardware.

- Selected flow: Stainless steel drapery pin
- Flow property / unit: Number of items / item
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `window-wares-euro-pleat-spec`

###### Steel curtain hem weight (`steel_hem_weight`)

Use this row only when a steel weight is documented and fitted during fabrication. Record the net mass, count, ownership and replacements. Use a separate identified row for any other actual weight material.

- Selected flow: Steel curtain hem weight
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `window-wares-euro-pleat-spec`

###### Low-voltage electricity (`low_voltage_electricity`)

Where supplied at low voltage, account for the measured or supported attributable cutting, sewing, electric pressing and support electricity. Separate direct loads and the shared portion and reconcile both to nonoverlapping supply meter readings.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `window-wares-workroom`, `window-wares-euro-pleat-spec`

###### Potable tap water (`pressing_tap_water`)

Use only if potable tap water is supplied to an electric steam press. Track actual make-up water and reconcile verified retained water, returns or discharges. Trace other water sources as distinct supplies.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms`

#### Outputs

##### Product flows

###### Contract fabrication service for a lined stationary two-finger Euro-pleat curtain panel (`curtain_fabrication_service`)

Each eligible panel yields one service item at its first valid authorized workshop release. Record panel ID, conformity and release date before handback.

- Selected flow: Contract fabrication service for a lined stationary two-finger Euro-pleat curtain panel
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `window-wares-workroom`, `window-wares-euro-pleat-spec`

###### Accepted lined stationary two-finger Euro-pleat curtain panel (`accepted_panel_custody`)

Record the qualifying physical quantity made available at release. Reconcile later owner or delegate pickup and any held stock without moving this exchange to the pickup date. Reconcile unique ID, condition, count and net sewn panel mass excluding packaging. Preserve the customer's title in the material record.

- Selected flow: Accepted lined stationary two-finger Euro-pleat curtain panel
- Flow property / unit: Number of items / item
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-curtain-goods`, `rm-coco-workroom-terms`

###### Reusable woven drapery face fabric returned to owner (`usable_face_fabric_return`)

Record the net mass of usable remnants and uncut lengths returned to the owner by lot. Record remnants used in the same cohort as internal stock reduction when issued, and material held for a later job as carryover until actually used or returned.

- Selected flow: Reusable woven drapery face fabric returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `window-wares-com-form`, `rm-coco-workroom-terms`

###### Reusable woven curtain lining returned to supplying owner (`usable_lining_return`)

Record lining physically transferred back to its supplying owner by lot and net mass where evidenced. Keep untouched lining stock retained by the workroom as stock.

- Selected flow: Reusable woven curtain lining returned to supplying owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `christys-workroom-services`, `rm-coco-workroom-terms`

###### Unaccepted lined stationary two-finger Euro-pleat curtain panel (`rejected_panel_custody`)

Record an unaccepted panel physically returned as an article under the owner's instructions and record its associated material mass. Keep its status and linked disposition explicit and exclude it from accepted service count.

- Selected flow: Unaccepted lined stationary two-finger Euro-pleat curtain panel
- Flow property / unit: Number of items / item
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rm-coco-workroom-terms`

##### Waste flows

###### Discarded woven face-fabric offcut (`face_cutting_waste`)

Weigh separated face fabric cutting waste, including unusable pattern-match and selvage offcuts. Preserve collection identity and treatment route. Segregated recycled offcuts sent as waste remain in the evidenced waste route.

- Selected flow: Discarded woven face-fabric offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `window-wares-workroom`, `rm-coco-workroom-terms`

###### Discarded woven lining-fabric offcut (`lining_cutting_waste`)

Weigh separated lining offcuts by actual lot and fate. Keep removed lining material separate where it is genuinely sorted and document it as constituent mass only where it remains in a separately weighed discarded panel.

- Selected flow: Discarded woven lining-fabric offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `christys-workroom-services`, `rm-coco-workroom-terms`

###### Discarded sewn lined Euro-pleat curtain panel (`discarded_panel`)

Record the net weight of an assembled panel that is actually discarded. Retain its panel ID and document destination. Use any separately estimated constituent masses only to reconcile inputs, with no duplicate waste exchange.

- Selected flow: Discarded sewn lined Euro-pleat curtain panel
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by first accepted release count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rm-coco-workroom-terms`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_and_shared_attribution` | workshop resources | Assign dedicated stock and equipment readings directly to the order. For common equipment and support electricity, use a causal driver such as measured operating load multiplied by logged active time and separately justified standby time. Reconcile attributed and remaining activity to the common meter, including unrelated orders. Disclose any proxy, unassigned share and sensitivity. | `window-wares-workroom`, `window-wares-euro-pleat-spec` |
| `rework_and_failed_work` | preparation and rejected material | Assign layout tests, recuts, repair and attributable failed work to the same order or documented fabrication cohort. Use the persistent panel ID for replacement cuts and inspection events. Count at most one first valid accepted release for the qualifying panel. If the cohort has no qualifying release, retain its burden and resolve attribution before issuing a per-item result. | `window-wares-workroom`, `rm-coco-workroom-terms` |
| `retained_material_and_fates` | custody and recovered material | Record usable remnants and customer-owned panels by custody and actual destination. Their transfer creates no automatic co-product allocation or avoided-material credit. Keep intra-cohort reuse internal. Assign evidenced offsite treatment and its transport according to the declared boundary responsibility once. Separately justify and disclose any multifunctional model for an actual recovered product sold independently. | `unsd-cpc-3-2025`, `window-wares-com-form`, `rm-coco-workroom-terms` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `order_panel_release_evidence` | `curtain_workroom_fabrication` | Eligibility, acceptance and panel custody | Contract, approved work order, inspection, release and pickup records | fee, title conditions, owner and workroom, order and discrete panel IDs, placement and dimensions, measurement method and tolerances, heading and lining, fabric directions and match, individual inspection results, hold or rework history, release approval, pickup and recipient | Tie each fabric intake and approved panel specification to the first valid release. Measure finished face width and drop at the stated points and check heading, lining, edges, seams, facing and pattern alignment against the approved order. Document approval by the designated inspector and reconcile later pickup. | item, mm where specified, inspection status and event dates | Each intake, inspection, release, reversal and pickup | Approved order and linked intake through release, with later custody reconciliation recorded separately | Identified workroom and designated release point | Count first valid accepted releases by unique panel. Compare approved release quantity, held panels and handback quantity without adding any pickup to the reference count. | Signed or authenticated fee and title terms, order and change approvals, timestamped check results, approval and handback evidence |
| `fabric_trim_stock_evidence` | `curtain_workroom_fabrication` | Face fabric, lining and separately identified supplies | Receiving, stock, cutting and bill of materials ledger | owner and supplier, fibre and weave, finish, actual usable width, measured areal mass, roll and lot ID, face orientation and vertical and horizontal repeat where applicable, cut dimensions, net receipts and issues, stock opening and closing, rework and returns, trim identity and quantities, scale tare and measurement state | Match physical roll labels and work order to the layout. Weigh actual net receipts, issues, remnants and applicable supplies by material and owner. Where supported use actual measured length, width and same lot mass per area. Capture stock across the same deadlines and weigh or count each different trim. | kg, m, g/m² and item for counted accessories | Each input receipt, cut, issue, rework movement and stock close | From intake through matched stock and work-in-process cutoffs | Declared workroom receiving, cutting, sewing and stock locations | Reconcile stock start, receipts, stock end, incorporated material, verified returns and measured losses by physical material and ownership. Keep internal stock movements separate from crossing the foreground. | Roll and trim identification, calibrated measurements, approved layout, cutting records and linked stock ledger |
| `workroom_utility_evidence` | `curtain_workroom_fabrication` | Electricity and actual press resource use | Meter readings, circuit map and process duty logs | utility source and voltage, meter IDs and times, equipment and load, operating and standby intervals, pressing mode, relevant water and actual discharge or evaporation data, direct and shared amounts | Read workroom meters and where available equipment-level meters. Join cutting, sewing, pressing and rework time with measured loads and meter coverage. Identify shared loads and close them against parent supply. Track electric steam press make-up water and its actual destinations if used. | kWh, hours, m3 where measured, original supplier units | Each meter interval, attributable work event and utility stock close | Matched workshop activity, setup, standby, rework and cohort cutoff | Identified workroom, equipment circuits and documented shared support | Sum independent quantities by actual utility supply. Reconcile stage loads and shared portions with the total and keep internal recirculation out of purchased flows. | Timestamped readings, calibration or metering specification, work logs, supplier records and attribution calculation |
| `remnant_rework_fate_evidence` | `curtain_workroom_fabrication` | Recut material, retained articles, return and waste | Defect, stock, handback and waste disposition ledger | roll and panel identifiers, original failure and action, amount and specific material of recut or replacement, usable returns and carryover, net weight and destination of each sorted waste, composite rejects, recipient, dates and approval | Trace rework and each subsequent inspection to the same panel. Separate retained or returned offcuts from discarded offcuts, and sorted residues from whole-panel rejects. Use calibrated net weight and documented actual custody recipient or licensed treatment where required by the applicable jurisdiction. | item by panel disposition, kg by material and fate | Each rework, residue sorting, disposition, stock close and transfer | Same order cohort through documented release and disposition reconciliation | Identified workroom and verifiable subsequent recipients | Use one physical disposition for each quantity. Carry unresolved holds as stock at cutoff and reconcile eventual disposition where known. | Panel defect records, weights, signed handback, inventory counts and waste transfer or treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `first_release_count` | service denominator | Set N to the number of unique panel IDs whose first valid authorized conforming workshop release is in the cohort. Replace voided records with their resolved disposition and exclude holds, unaccepted rejects and repeat checks. Reconcile pair orders and identifiers after recuts. | Approved order, panel ID, pass status, dated release and disposition history | N qualifying first releases | `window-wares-workroom`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `material_balance_by_lot` | face fabric, lining and each accessory | For each material and owning party, reconcile opening stock including work in process plus actual receipts to closing stock including work in process plus material leaving in panels, usable transfers, separated waste and other verified loss. Keep component quantities in discarded assemblies for reconciliation only. Return unused material and retained stock outside net consumption. For measured uniform fabric use length in m times corresponding width in m times actual areal mass in g/m² divided by 1000 when net weighing is unavailable. Report the unexplained difference and documented uncertainty. | Identified stock and cutoff, tare and dimensions, actual lot areal mass if used, cut and rework records, weighed materials, panel components and unique dispositions | Attributed net amount and unexplained balance by material, unit and owner | `window-wares-com-form`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `normalize_to_accepted_panel` | all inventory rows | Divide each measured or supported attributable total by the same positive N. Retain the numerator unit. Reconcile same-supply submeter readings and common load portions before normalization. For custody inputs use physical quantities attributable to the release cohort with documented stock adjustment. Calculate net consumption for the upstream model separately by excluding unused custody returns. Preserve once-only upstream links and document both quantities. | Measured exchanges and unit, identified cohort attribution, N from first valid release records | Attributable exchange quantity per reference flow | `unsd-cpc-3-2025`, `window-wares-workroom`, `rm-coco-workroom-terms` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_matched_order` | scope, fabric and acceptance | Match supplier and owner, workroom and timing, material lots, approval and release record. Record the agreed fit and workmanship limits and resulting measurements. Aggregate comparable panel configurations only, or stratify by size, face fabric and lining and disclose the mix. | Approved specifications and tolerances, order and fabric tickets, panel identity, inspection and release authorization |
| `quality_balance_and_meters` | material and utility coverage | Document measuring range, tare, calibration, relevant uncertainty, meter scope, utility source and actual material disposition. Establish acceptable reconciliation tolerance from documented site uncertainty and investigate unexplained differences. Disclose gaps and assess sensitivity to material and shared-load estimates. | Original readings, specifications and calibration, stock counts, utility boundary and linked transfer evidence |
| `quality_value_limits` | applicability of numerical data | The workroom documents support process and specifications. Derive dimensions and acceptance limits from the approved order and resource and fate quantities from matched site records. No transferable pattern allowance, yardage, cut yield, electricity, rework proportion, price or inspection value is established here. | Order, measured site data and boundary comparison to technical sources |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_contract` | applicability | Require proof of the workroom, actual fabrication fee and customer title to face fabric and finished curtain. Verify that the approved new lined stationary two-finger Euro-pleat panel, intake and first release fit the defined route. Record unresolved scope evidence. | `unsd-cpc-3-2025`, `unsd-cpc-curtain-goods`, `christys-workroom-services`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `validate_one_service_item` | reference flow and acceptance | Require one service reference definition, the linked service output, eligible positive N and matching denominators. Check panel width, drop, heading, lining and matching evidence against agreed thresholds. Reconcile unique valid releases against holds, rejected pieces, recuts, re-inspections and custody to prevent duplicate service units. | `window-wares-workroom`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `validate_custody_balances` | stock, exchanges and fates | Reconcile the same cohort's measured material inputs, stock, finished panels, offcuts and actual destinations by lot and ownership. Trace count-based accessory quantities to compatible units where applied. Confirm actual utilities and reconcile nonoverlapping equipment and allocated load. Leave unsupported destinations, uncovered resources and unexplained differences explicit. | `window-wares-com-form`, `window-wares-euro-pleat-spec`, `rm-coco-workroom-terms` |
| `validate_claims_and_linkage` | database identities and downstream scope | Verify a distinct native service identity and declared count support. Independently verify physical, utility and waste exchange identities and bases. Disclose gaps in database linkage and original data coverage. Link attributable material and treatment burdens once in the integrated model. Require separate evidence for the complete product life cycle, optical or thermal performance, durability and compliance. | `unsd-cpc-3-2025`, `unsd-cpc-curtain-goods`, `window-wares-euro-pleat-spec` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for the declared workroom fabrication service after applicable evidence and review. |
| downstream_use | Link the workshop conversion once in a compatible panel study and reconcile its custody material and treatment links with the product model. |
| allowed_use | Site and time period, eligibility conditions, matching panel construction and fabric/lining specification, declared pressing supply and acceptance requirements. |
| excluded_use | Own-account curtain goods, installation and use, other headings or alteration routes, full product footprint, performance claims and comparisons without matching dimensions, construction and acceptance. |
| required_metadata | Title and fee terms, scope and gate, workroom and dates, order and construction, unique first releases, metering and allocation, stock balance, owner handback and residue destinations, locations of upstream links. |
| required_quality_disclosure | Coverage and representativeness, acceptance measurement, calibration and limits, reconciliation and uncertainty, exclusions or gaps and verified identities and compatible units. |
| update_trigger | Change in customer custody, scope, site, face fabric or lining, heading and dimensions, workroom equipment, acceptance and release practice, metering or routing of residuals. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UNSD Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | PDF pp. 473 and 476 establish ownership, fee and made-up textile article manufacturing service scope. |
| unsd-cpc-curtain-goods | official_guidance | [UNSD CPC Version 3.0, Curtains and interior blinds, class 2713](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/2713) | Class 2713 and subclass 27130 identify curtains as made-up textile goods distinct from the fabrication service. |
| window-wares-workroom | handbook | [Window Wares Custom In-House Workroom](https://windowwares.com/workroom/) | Customer-material fabrication, pattern matching, hemming, lining, heading and workroom inspection example. |
| window-wares-com-form | handbook | [Window Wares Customer's Own Material Identification Form](https://windowwares.com/wp-content/uploads/2026/05/COM-Form.pdf) | Work order, line, pattern, colour, amount, facing and direction for intake and lot traceability. |
| window-wares-euro-pleat-spec | handbook | [Window Wares 2026 Workroom Wholesale Price List](https://windowwares.com/wp-content/uploads/2026/10/Finished-Product-Price-List-8.18.26.pdf) | Printed pp. 1–2 document lined two-finger Euro-pleat construction, stationary application, height and width, lining, stiffener, thread, pinning and hemming. Its values are specific to the example. |
| christys-workroom-services | handbook | [Christy's Draperies Workroom Services](https://christysdraperies.com/workroom-services-1/) | Customer-supplied fabric and a panel construction charge covering labour and lining, with alteration offered separately. |
| rm-coco-workroom-terms | handbook | [RM COCO Custom Creations workroom reference, March 2025](https://rmcoco.com/Resources/Forms/Pricelist_Custom-Creations_March2025_2.pdf) | PDF pp. 2, 3 and 4 document workroom ordering, pattern and lot variation, customer-owned fabric intake, order acknowledgment as work order, and rework and shipment arrangements. |
