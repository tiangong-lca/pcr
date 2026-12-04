---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.printing-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Contract sheet-fed black offset printing of book interiors

## 1. Scope and Applicability

Apply to fee-or-contract wet sheet-fed offset printing in conventional black ink on both sides of customer-owned uncoated woodfree book paper. The printer receives ready imaged aluminium plates and releases accepted unbound interior press sheets. The job runs without heatset ovens or UV curing. It includes plate mounting, dampening, makeready, all printing passes, attributable reprints, normal ink setting before acceptance, inspection and job-related cleaning. The contracted service is supported by an acceptance record matched to the job and by paper and plate custody records.

CPC includes book printing in Printing services. This route covers one part of that subclass. Publishing on a fee or contract basis has its own subclass. Separately contracted composition, plate manufacture, and finishing such as binding, folding and trimming belong to Services related to printing. CPC also directs colour printing of images from film or digital media to its photographic service class. The methodology excludes those activities, web or digital printing, multicolour printing, other substrates, and transport beyond in-plant handoff. [un-cpc3-2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.printing-services |
| classification_refs | CPC Printing services, narrower reference in the manifest |
| covered_products | Accepted contract printing service for one unbound, black-printed book interior sheet |
| excluded_products | Publishing, prepress, finishing, photographic image printing, other press routes and finished books |
| representative_product | Accepted conventional sheet-fed black offset print on both faces of an uncoated book interior sheet |
| production_route | Ready plates and customer paper received, conventional wet offset printing, quality release, unbound stack handoff |
| market_state | Accepted customer-owned unbound printed sheets released at the printer's site |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform the specified two-sided black offset print on customer paper for a book interior |
| How much | One physical press sheet with both specified faces accepted, at the declared width, length and stock grammage, within the declared job size |
| How well | Demonstrate the customer-approved imposition, image completeness, fit of front and back registration, and print quality limits for density and set-off where specified |
| How long or cycle | One identified job from released stock and ready plates through accepted stack handoff and attributable cleanup; include repeats |
| reference_flow_link | `accepted_sheet` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Sheet-fed offset printing service for one accepted book interior sheet |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | site and press; job and imposition; customer stock grade and lot; sheet width and length; declared grammage; black coverage on each face and measurement method; press passes and perfector or rerun configuration; accepted job quantity and gross sheet use; acceptance and handoff record; paper/plate custody; dampening and wash products; reporting interval and utility/release attribution |

Count each accepted physical sheet once, irrespective of press passes, counters per face, or pages imposed. Use a matched specification for comparisons. A counter increment, a book page, a quotation and a billable impression have different meanings and cannot substitute for the accepted count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Reconcile physical accepted sheets from the quality release and custody issue; both faces must pass on the same sheet. Record the press-counter meaning and reconcile accepted sheets independently of pass totals. |
| `stock_basis` | stock; paper_spoil | Number of items and Mass | item; kg | Reconcile physical sheet counts before mass conversion. For estimated blank paper mass use job-lot width and length in metres, documented grammage in g/m² and separate conditioning/moisture notes. Prefer tared weighing for actual mixed or inked spoilage. |
| `coverage_basis` | reference product | Area fraction | % | Derive nominal black coverage separately for each side from the final imposition or approved raster, using the full declared press-sheet area per side as the denominator. Record the method. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted job ticket, released customer paper stock and ready imaged customer plates at the printer's stock/plate interface |
| starting_condition_role | foreground_start |
| product_classification_scope | Fee-or-contract offset book interior printing under the declared sheet-fed black route |
| recursive_input_rule | If production is outsourced, use the supplier inventory for the same accepted sheet specification after reconciling customer-supplied inputs; replace the outsourced press inventory rather than duplicating it |
| upstream_dataset_requirement | Link the attributable utility and consumable supplies and actual handling or treatment of outgoing wastes. For a complete printed-paper system, link net customer paper supply and the attributable ready-plate burden at the documented customer interface |
| disclosure | Gate, substrate title and plate custody; gross issued and net used paper; included cleanup, accepted handoff, upstream responsibility and waste treatment; disclosed shared loads and data gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `printing_gate` | Include on-press preparation, both-sided production including all loss and rework, attributable handling/inspection, cleanup, ventilation and the signed or electronically released unbound handoff. Exclude offsite prepress, separately contracted finishing and outward transport; a plate being ready is a starting condition. | un-cpc3-2025; epa-offset-1996; hse-litho-conventional-ink; hse-litho-manual-cleaning |
| `customer_materials` | Track paper and plates physically regardless of who paid. In a complete linked product model, account for the customer's paper supply once, including net stock used for spoiled sheets, and the attributable ready-plate supply once. Record custodial receipt and return without creating negative credits, and document actual return or treatment responsibility. | un-cpc3-2025; ec-pef-2021 |
| `specific_crossings` | Add an individual exchange for each other actual attributable material, utility, waste, equipment or maintenance share when relevant to the declared model scope, and each air or water release with a suitable flow identity. Include foreground waste treatment interfaces even when materials belong to the customer. Document actual absence or report unsupported quantities and identities as unresolved. | epa-offset-1996; ec-pef-2021 |
| `setoff_powder_scope` | Include actually used anti-set-off spray powder for the in-scope sheet pile and attributable setup, repeats and cleanup. Identify the supplied grade and lot. Separate material remaining on accepted sheets or spoilage, internal capture and deposits, discard transfers and actual releases to environmental air. Evidence of no powder use makes these powder exchanges inapplicable. Missing issue or fate evidence leaves coverage incomplete. | epa-offset-powder-1973; kb-sheetfed-consumables; archem-starch-1500s; ksl-calcium-carbonate-powder; epa-method-201a-2020 |

## 6. Process Inventory Structure

Inventory cards identify exchanges and rules pending exact exchange identity. The job-level ledgers in section 8 establish actual quantities for the eventual dataset.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| print_job | Contract lithographic press operation and handoff | required | Every in-scope accepted print job | foreground_production | per reference flow |

### Process: Contract lithographic press operation and handoff (`print_job`)

#### Inputs

##### Product flows

###### Unprinted book paper (`stock`)

Customer-owned stock issued to the job. Record its lot, dimensions, grammage and actual issue, unused return and closing stock. Model net use including all spoilage once at the paper-supply interface.

- Selected flow: Uncoated woodfree book paper sheets
- Flow property / unit: Number of items / item
- Amount rule: Net sheets used per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: epa-offset-1996

###### Printing plate received (`plate_in`)

Match the ready plate by job, side and plate identifier. Treat the quantity as a custody transfer. Connect its attributable production burden at the customer interface once when completing an upstream product model.

- Selected flow: Imaged aluminium offset printing plate
- Flow property / unit: Number of items / item
- Amount rule: Plate receipts per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: un-cpc3-2025

###### Pressroom electricity (`electricity`)

Include plate mounting, makeready, printing both sides, sheet handling, inspections, cleanup and attributable idle and ventilation loads. Submeter first and reconcile any shared electricity without counting electrically driven compressed air twice.

- Selected flow: Low-voltage alternating current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: ec-pef-2021

###### Conventional black offset ink (`black_ink`)

Use the actual formulated ink and supplier specification. Measure net issue after usable returns and stock change. Reconcile retained, discarded and released material when relevant.

- Selected flow: Conventional black sheet-fed offset printing ink
- Flow property / unit: Mass / kg
- Amount rule: Measured net ink mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: epa-offset-1996; hse-litho-conventional-ink

###### Dampening makeup water (`water`)

Record fresh tap water supplied to dampening. Record water for on-press cleaning separately in the activity ledger and combine only the net amount of the same supply at this process boundary. Internal recirculation is tracked for reconciliation.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Net water mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: hse-litho-conventional-ink

###### Fountain concentrate (`fountain_concentrate`)

Account for the actual single purchased concentrate by product identifier and net mass. Record water and any separate isopropanol addition on their own lines. Preserve the supplier composition evidence used for release assessment.

- Selected flow: Alcohol-free offset fountain solution concentrate
- Flow property / unit: Mass / kg
- Amount rule: Net concentrate mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: hse-litho-conventional-ink

###### Dampening isopropanol (`ipa`)

Conditional on a documented separate dose. Account for actual concentration in the feed and document whether both fountain and press-wash records contain this compound.

- Selected flow: Isopropanol
- Flow property / unit: Mass / kg
- Amount rule: Actual dosed mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: hse-litho-conventional-ink

###### Blanket wash (`press_wash`)

Use for the documented wash matching this identity. Retain the supplier formulation, density for any volume-to-mass conversion, opening and closing stock and recovery. An additional wash product requires its own exchange.

- Selected flow: Hydrotreated light petroleum distillate blanket wash
- Flow property / unit: Mass / kg
- Amount rule: Net supplied wash mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: epa-offset-1996; hse-litho-manual-cleaning

###### Manual cleaning wipe (`wipe`)

Include when clean cotton wipes enter the selected job. For reusable wipes assign actual replacement share and attributable laundering once, using the documented cleaning arrangement.

- Selected flow: Cotton press wipe
- Flow property / unit: Mass / kg
- Amount rule: Attributable dry wipe mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: epa-offset-1996; hse-litho-manual-cleaning

###### Uncoated native vegetable starch anti-set-off powder (`setoff_starch_powder`)

Use only for the documented uncoated native vegetable starch grade actually used on the job. Record its product, lot, source, grade and measured issue and stock changes.

- Selected flow: Uncoated native vegetable starch anti-set-off powder
- Flow property / unit: Mass / kg
- Amount rule: Attributable net as-supplied powder mass per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_setoff_powder`
- Sources: kb-sheetfed-consumables; archem-starch-1500s

###### Uncoated mineral calcium carbonate anti-set-off powder (`setoff_calcium_carbonate_powder`)

Use only when the job and supplier records establish an actual uncoated mineral calcium carbonate grade approved for the declared press, stock and conventional ink. Keep coated grades and other materials distinct.

- Selected flow: Uncoated mineral calcium carbonate anti-set-off powder
- Flow property / unit: Mass / kg
- Amount rule: Attributable net as-supplied powder mass per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_setoff_powder`
- Sources: ksl-calcium-carbonate-powder

#### Outputs

##### Product flows

###### Accepted printing service (`accepted_sheet`)

Both faces of this physical sheet passed job acceptance at the unbound stack handoff. Record the printed paper carrier in the custody ledger under the same handoff to preserve the paper balance.

- Selected flow: Sheet-fed offset printing service for one accepted book interior sheet
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: un-cpc3-2025

###### Printing plate returned (`plate_out`)

For the specified return route, verify the customer receives each plate, including damaged plates if accepted under the custody agreement. The plate-return transfer carries no printing output denominator.

- Selected flow: Used imaged aluminium offset printing plate
- Flow property / unit: Number of items / item
- Amount rule: Matched returned plates per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: un-cpc3-2025

##### Waste flows

###### Spoiled book paper (`paper_spoil`)

Count blank setup loss, makeready, failed second-side passes, rejected reprints and discarded samples once per physical sheet. Weigh this stream and document the actual treatment or recycling handoff. Track ink retained on spoilage in the release ledger where material.

- Selected flow: Discarded uncoated book printing paper
- Flow property / unit: Mass / kg
- Amount rule: Measured waste mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: epa-offset-1996

###### Spent blanket wash (`spent_wash`)

Measure separately collected spent wash by actual handoff or documented retained stock. Report captured solvent once and retain the assay or other evidence for individual constituent masses subtracted from air releases.

- Selected flow: Spent hydrotreated petroleum distillate blanket wash
- Flow property / unit: Mass / kg
- Amount rule: Measured separately collected wash mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: epa-offset-1996; hse-litho-manual-cleaning

###### Discarded black ink (`spent_ink`)

Use when residual ink is collected as its own waste. Ink already carried in spent wash, used wipes or waste paper is represented through those streams and their composition evidence.

- Selected flow: Waste conventional black offset ink
- Flow property / unit: Mass / kg
- Amount rule: Measured separately collected waste ink per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: epa-offset-1996

###### Discarded press wipe (`spent_wipe`)

Use when contaminated cotton wipes leave as waste. For a laundry return, record the actual laundering service and retained solvent fate with the service provider outside this waste card.

- Selected flow: Discarded solvent-contaminated cotton press wipe
- Flow property / unit: Mass / kg
- Amount rule: Actual discarded wipe waste mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: epa-offset-1996; hse-litho-manual-cleaning

###### Spent fountain solution (`spent_fountain`)

Use for spent dampening liquor leaving to separate collection or routed treatment. Record disposal pathway and measured concentration or justified component evidence. Separately identified press-wash wastewater requires its own exchange.

- Selected flow: Collected spent lithographic fountain solution
- Flow property / unit: Mass / kg
- Amount rule: Actual spent liquor mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: epa-offset-1996; hse-litho-conventional-ink

###### Discarded native vegetable starch anti-set-off powder (`spent_setoff_starch_powder`)

Use only where discarded powder is segregated and confirmed as waste native starch powder at handoff. Record capture in the stock ledger and count the waste flow at the evidenced transfer. Use a separate actual waste identity for mixed press dust or contaminated filters.

- Selected flow: Discarded native vegetable starch anti-set-off powder
- Flow property / unit: Mass / kg
- Amount rule: Attributable net waste mass transferred to the documented receiver per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_setoff_powder`
- Sources: kb-sheetfed-consumables; archem-starch-1500s

###### Discarded mineral calcium carbonate anti-set-off powder (`spent_setoff_calcium_carbonate_powder`)

Use only where discarded powder is segregated and confirmed as waste mineral calcium carbonate powder at handoff. Record capture in the stock ledger and count the waste flow at the evidenced transfer. Use a separate actual waste identity for mixed press dust or contaminated filters.

- Selected flow: Discarded mineral calcium carbonate anti-set-off powder
- Flow property / unit: Mass / kg
- Amount rule: Attributable net waste mass transferred to the documented receiver per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_setoff_powder`
- Sources: ksl-calcium-carbonate-powder

##### Elementary flows

###### Isopropanol released to air (`ipa_air`)

Include when site evidence shows this compound can leave the pressroom. Use appropriate measurement or a supported constituent balance for matched jobs. Describe the air compartment and source, including fugitive and controlled discharge as separate evidence when applicable.

- Selected flow: Isopropanol, emission to air
- Flow property / unit: Mass / kg
- Amount rule: Calculated or measured isopropanol mass per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-offset-1996; hse-litho-conventional-ink

###### Vegetable starch particles emitted to air (`setoff_starch_air`)

Apply only with evidence of starch particles attributable to the spray powder crossing to environmental air at an identified outlet or fugitive pathway. Establish the material identity and measured particle fraction. Exclude indoor-only deposition and collected dust.

- Selected flow: Vegetable starch particles emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or otherwise substantiated emitted particulate starch mass on its documented size basis per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_setoff_powder`
- Sources: epa-offset-powder-1973; kb-sheetfed-consumables; archem-starch-1500s; epa-method-201a-2020

###### Calcium carbonate particles emitted to air (`setoff_calcium_carbonate_air`)

Apply only with evidence of calcium carbonate particles attributable to the spray powder crossing to environmental air at an identified outlet or fugitive pathway. Separate powder emissions from other mineral sources such as paper dust. Exclude indoor-only deposition and collected dust.

- Selected flow: Calcium carbonate particles emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or otherwise substantiated emitted particulate calcium carbonate mass on its documented size basis per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_setoff_powder`
- Sources: epa-offset-powder-1973; ksl-calcium-carbonate-powder; epa-method-201a-2020

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `assign_job` | Subdivide by job before normalization. Assign identifiable makeready, reject/reprint stages and post-job wash to the job that caused them. Use logged press runtime by state with measured state loads for inseparable shared energy, or a documented measured driver that reflects the actual source of consumption. Treat a setup shared across jobs as a separately recorded shared event. Reconcile allocated amounts across all jobs and explicitly unassigned site use with source records. | ec-pef-2021 |
| `custody_disposition` | The accepted print service is the only reference output. Record the customer-owned printed carrier in the handoff ledger. Returned unused paper remains custody and is excluded from net paper use. Returned plates are a custody transfer. Spoil and contaminated residues remain waste at actual treatment routes; show transfer and treatment, with no recovery or avoided-production credit assigned solely because the shipment is recyclable or sold. | epa-offset-1996; ec-pef-2021 |
| `no_unqualified_pooling` | Pool jobs only if stock, sheet format, sides, imposition/coverage specification, acceptance criteria and process route are comparable and the lot-size interval and attribution method are disclosed. Use the total attributable amounts divided by the sum of accepted sheet counts, keeping failed/reprint efforts attributed to their parent jobs. An unrelated failed job with no accepted units cannot silently enter another job's denominator. | ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job | print_job | Acceptance and stock closure | Release, counter, stock and custody ledger | Job and reprint IDs; face specification; job-lot width, length and grammage; coverage by face; opening, issued, returned and closing sheets; accepted sheets; unique spoiled sheets by phase; samples; reclassifications | Match job and paper-lot IDs, trace both faces through the press logs, reconcile unique sheets, and record signed release and actual custody disposition | item and kg | Each job and reprint through closure | From first issue to final acceptance, cleanup and closing stock | Same site, press and jobs | Record job totals; per reference flow after accepted-count normalization | QA release, retained press records, tared spoil mass and explained count differences |
| cp_plates | print_job | Ready-plate receipt and return | Custody ledger | Plate ID, job, assigned face, receipt, condition, return and customer acknowledgment | Match each physical plate to the job and final receipt; disclose documented reuse shares where claiming upstream allocation | item | Each receipt and return | Through final disposition | Same job and receiving party | Record job totals; per reference flow after accepted-count normalization | Custody record and return confirmation |
| cp_power | print_job | Attributable electricity | Submeter and activity record | Meter location; grid or supply identity; start/stop readings; makeready, running, idle, cleanup and ventilation intervals; measured state loads; shared users | Collect direct meter increments and allocate shared circuits with measured relationships and reconciled totals | kWh | Each operating interval or through matched submeter logging | Same job window including attributable standby and cleanup | Same meter boundary with shared users reconciled | Record attributable job totals; per reference flow after accepted-count normalization | Meter verification, raw readings, log and allocation residuals |
| cp_materials | print_job | Consumables and waste transfers | Supply, stock, waste and treatment documents | Trade identity, lot, composition, density where needed, opening, issue, return and closing; waste mass, retained compound content, recipient and treatment | Meter or weigh actual supplies and residuals; reconcile stock movements and confirm waste custody and destination | kg | Each issue, return or waste handoff | Same reporting window with delayed offsite transfers traced back | Same site, task and treatment route | Record reconciled job totals; per reference flow after accepted-count normalization | Supplier technical data or SDS, calibrated scale, receipt and waste manifest |
| cp_setoff_powder | print_job | Anti-set-off powder supply, fates and environmental release | Lot issue and stock, press delivery, collection, residue and ventilation records | Job and pass, powder product, lot, material, surface treatment and grade, contemporaneous label or SDS, opening and closing unused stock, weighed issues and unused returns, deposit and capture stock at period boundaries, quantities going to accepted or spoiled sheets, measured disposal or recovery and receiving record, outlet or fugitive path, test method, size basis, background or co-sources, measured concentration, discharged volume and coverage | Weigh actual issues and reconcile hopper and supply stock. Link on-sheet retention, deposits, capture and downstream transfers by job and lot. Verify post-control outlet or evidenced fugitive crossing to environmental air, source attribution and measured fraction. Preserve indoor measurements for diagnostics and distinguish them from environmental release evidence. | kg of supplied powder, waste or emitted constituent on declared mass basis, with mg/m³ and m³ for compatible outlet records | Each supply and return, dispense or press interval, cleanup or transfer, and representative release interval | Both printed faces, attributable setup, reprints and cleanup, with later waste handoff traced back once | Press and delivery stack, affected storage and collectors, actual receiving party and environmental release path | per reference flow | Calibrated weighing, tagged material and job ledger, applicable supplier specification, documented custody and control, sampling and sizing basis and uncertainty |
| cp_air | print_job | Attributable air release | Measurement or constituent balance | Chemical identity; ingredients and mass fractions; opening and closing holdings; supplied mass; documented retention in accepted product, waste and recovery; destruction evidence; release compartment; meter/sample coverage | Use documented monitoring or close a constituent balance for the same job or reconciled pool; record control performance when used and quantify fugitive release where material | kg of each constituent | Each matching job or documented pool | Entire job and cleanup with any matched emissions lag | Pressroom and actual discharge points | Sum supported direct release by constituent; per reference flow after accepted-count normalization | Analysis or formulation, release evidence, treatment and capture records and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `close_stock` | stock; paper_spoil; accepted_sheet | For each paper lot on a single physical-sheet basis, N_used = N_open + N_issued − N_returned − N_close. Reconcile N_used = N_accepted + N_spoiled, with closing stock limited to unused sheets and destroyed samples assigned to spoilage and repeat passes counted only once for each distinct discarded sheet. Calculate spoilage as N_spoiled / N_used for N_used > 0. Investigate any unexplained difference rather than assigning it to accepted output. | Job release and lot ledger, reconciled count and spoil records | Net sheets used, closure residual and spoilage fraction | epa-offset-1996 |
| `paper_mass` | stock; paper_spoil | When estimating blank paper mass from count on the declared conditioning basis, use count × sheet width (m) × sheet length (m) × job-lot grammage (g/m²) ÷ 1,000. Specify the stock conditioning of the grammage and disclose that the result covers substrate only. Use actual tared waste weights for inked spoilage, with a separate record of the substrate mass if needed. | Sheet counts, lot-specific dimensions and grammage, tared weights | Paper substrate estimate and separately measured spoil mass |  |
| `normalize_job` | all inventory rows | For each non-reference exchange divide its total attributable amount by N_accepted, with N_accepted > 0 for the same job or documented comparable job pool. Sum quantities before division for a pool. Keep measured numerator units. The reference output is one accepted sheet printing service. | Job-level actual exchange totals and accepted physical sheets | Amounts per reference flow |  |
| `release_balance` | ipa_air; other site-identified constituents | Use direct release measurement spanning the job where available. For a balance, reconcile each constituent over the matched period: opening holdings plus incoming constituent mass, less closing holdings, verified retained or captured outgoing mass and verified destruction, yields the attributable air release only after other pathways are accounted for. Count each sink once. Investigate an unclosed or negative result as incomplete evidence. | Matched material and release ledgers, measured or supplied composition, verified disposition and control records | Mass of each attributable constituent emitted to the stated air compartment, with uncertainty | epa-offset-1996 |
| `close_setoff_powder` | Applied powder and separate powder fates | For each attributable lot, add opening unused stock at the job boundary and issues into that stock, then subtract unused returns and closing unused stock to determine net powder input. Keep recovered powder used internally as an internal movement. On a documented common mass basis reconcile net input and opening retained deposits or capture stock to closing deposits or capture stock, verified powder on accepted and spoiled sheets, measured waste or recovery transfers, and separately evidenced releases or other fates. Attribute each fraction once. Powder already attached to discarded sheets stays in their matched waste exchange. Record any unresolved difference without converting it to an air release. Normalize attributable quantities using N_accepted. | cp_setoff_powder, cp_materials, cp_job | Net supplied mass, separate evidenced fates and unresolved balance | epa-offset-powder-1973; kb-sheetfed-consumables; archem-starch-1500s; ksl-calcium-carbonate-powder |
| `quantify_setoff_powder_air` | Actual powder-derived particulate reaching environmental air | Use released species mass or combine representative constituent concentration with matching discharged air volume by interval. When mg/m³ and m³ have the same reference conditions, multiply them and divide by 1,000,000 to obtain kg. For other measurement or estimation methods require the actual route, representative coverage and documented attribution to the powder rather than other pressroom dust. Sum disjoint verified releases and divide by N_accepted. Report any aerodynamic size fraction only from suitable emission evidence. Product granule size, dust in indoor air, particulate collected by filters and unclosed stock differences each provide insufficient evidence of environmental release. Keep totals and overlapping size fractions from being counted together. | cp_setoff_powder, cp_air, cp_job | Supported kg of each powder-derived particulate release by source, receiving air and reported size basis per reference flow | epa-offset-powder-1973; epa-method-201a-2020 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope` | Reference | Require matched press route, qualification of each face, physical-sheet basis and traceable custody and acceptance. Mark zero-acceptance batches incomplete as standalone unit inventories and retain their activity for documented reprint attribution. | Job ticket, accepted stack record, press counters and nonconformance register |
| `dq_reconcile` | Material and electricity | Close the sheet ledger and document actual waste fate. Reconcile meter boundaries and shared driver totals. Record measurement uncertainty and retain the measured counts and masses separately. | Stock ledger, verified meters and scales, and waste transfer records |
| `dq_releases` | Air and waste | Use the actual cleaner, dampening product and ink composition. Screen other emitted constituents individually and distinguish measured data, supported estimates, documented absence and unresolved values. A combined VOC total may be retained as reconciliation evidence; species used as elementary exchanges require their own identified quantities and compartments. | Supplier formulation or SDS, monitoring, recovery, treatment and balance records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_acceptance` | Require one accepted physical sheet as the reference link, all mandatory stock, coverage, process and handoff qualifiers and a positive matched accepted-sheet count. Reject face counts, page totals, machine counter increments or orders substituted for acceptance. | un-cpc3-2025 |
| `validate_closure` | Verify nonnegative count categories, matched job/lot boundaries, the full stock equation and traceable treatment. Count one spoiled sheet once across its passes. Prevent overlap among accepted output, closing stock, blank returns and spoilage. Exclude linked customer stock and plate production already accounted for at the same upstream interface. | epa-offset-1996; ec-pef-2021 |
| `validate_power` | Require a source for direct or shared electricity and a reconciled shared-load attribution across the same site and time window. Preserve setup, standby, reprints and cleanup where attributable. | ec-pef-2021 |
| `validate_releases` | Require evidence for constituent identity, release compartment, matched period and measured or balanced mass. Keep verified recovered or externally treated material out of direct air releases. Unresolved measurement or composition evidence makes the relevant release check incomplete. | epa-offset-1996; hse-litho-conventional-ink; hse-litho-manual-cleaning |
| `validate_setoff_powder` | For actual powder use check formulation, grade, lot, matched net issue and distinct observed fates. Verify each separately identified waste against actual handoff and account for retention on sheets or in closed stock. Require outlet or fugitive boundary evidence plus constituent, quantity, applicable particle fraction and sampling coverage for air exchanges. Withhold complete release coverage if evidence is missing. A product grain specification or occupational exposure reading supplies no environmental emission factor or fraction. | epa-offset-powder-1973; kb-sheetfed-consumables; archem-starch-1500s; ksl-calcium-carbonate-powder; epa-method-201a-2020 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground printing-service unit process at the printer's unbound sheet handoff |
| downstream_use | Combine with customer paper and attributable ready-plate supplies once, then separately model subsequent finishing, distribution and product life stages as applicable |
| allowed_use | Match an accepted sheet with comparable specifications and declared lot-size interval; connect actual site and contract interfaces |
| excluded_use | Complete book, finished bound product, generic print impression, generic CPC service average, or supplier-independent emissions factor |
| required_metadata | Press and site, paper grade and grammage, format and imposition, per-face coverage, acceptance, lot and reprint relationships, electricity scope, wash and dampening identities, customer custody and linked interfaces |
| required_quality_disclosure | Stock and press-counter reconciliation, waste treatment and air source coverage, data period, common allocation driver and residuals, proxy and unresolved data |
| update_trigger | Change in press configuration, number of sides, ink or cleaner, stock specification, customer ownership interface, air control, or qualification and collection basis |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | United Nations Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, group Publishing, printing and reproduction services. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification and separation of printing from publishing, prepress, finishing and photographic image printing |
| epa-offset-1996 | official_guidance | U.S. EPA, Multimedia Compliance/Pollution Prevention Assessment Guidance for Lithographic Printing Facilities, June 1996, sections 1.6–1.7, appendix A pp. A-7 and A-26–A-30. https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10000MD.TXT | Sheet-fed lithography, press waste and cleaning pathways, constituent mass-balance approach; no example quantities adopted |
| hse-litho-conventional-ink | official_guidance | UK Health and Safety Executive, P4 Printing with conventional inks. https://www.hse.gov.uk/pubns/guidance/p4.pdf | Conventional lithography, dampening variants and chemistry evidence |
| hse-litho-manual-cleaning | official_guidance | UK Health and Safety Executive, P5 Manual cleaning of presses (conventional inks). https://www.hse.gov.uk/pubns/guidance/p5.pdf | Conditional cleaning inputs, removed residuals and exposure sources |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I section 4.5, Handling multi-functional processes. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Subdivision and causal physical allocation basis for separately measured job and shared burdens |
| epa-offset-powder-1973 | official_guidance | [U.S. EPA, APTD-1463, May 1973, §1.12, printed p. 18](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=9100522M.TXT) | Sheet-fed anti-set-off powder use on setting conventional inks and the possibility of in-plant dust. Gives no environmental release factor. |
| kb-sheetfed-consumables | handbook | [Koenig & Bauer, Consumables, PDF p. 5, printed pp. 8–9](https://www.koenig-bauer.com/assets/site/koenig-bauer/service/services-by-category/parts-consumables/product-info-consumables-sf-en.pdf#page=5) | Native vegetable starch spray powder for sheet-fed offset without dispersion coating. Product grades provide no emission size fractions. |
| archem-starch-1500s | handbook | [Archem PRS, Grade 1500S Uncoated technical data sheet, p. 1](https://archemprs.com/wp-content/uploads/2021/01/Archem-PRS-1500S.pdf#page=1) | Uncoated vegetable starch identity, lot moisture and separate product-granule reporting basis. No use or release amount per sheet. |
| ksl-calcium-carbonate-powder | handbook | [KSL Staubtechnik, K4 and K4plus product sheet, p. 1](https://www.ksl-staubtechnik.de/wp-content/uploads/2022/04/Produktbla%CC%88tter_K4K4PLUS_EN.pdf) | Regular mineral calcium carbonate anti-set-off powder and a separately surface-treated grade. Require evidence of the actual uncoated grade and compatibility with this press job. |
| epa-method-201a-2020 | official_guidance | [U.S. EPA Method 201A, 7 October 2020, §§1, 3 and 12](https://www.epa.gov/sites/production/files/2019-08/documents/method_201a_0.pdf#page=1) | Actual outlet sampling and aerodynamic size fraction reporting for filterable particulate. The method does not itself identify the powder constituent. |
