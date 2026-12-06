---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.furniture-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract manufacture of a hardwood dining table from customer-owned lumber

## 1. Scope and Applicability

Use this PCR for a separately paid fixed-workshop service that makes one new, finished, freestanding, non-upholstered solid hardwood table for indoor dining. The customer supplies identifiable, compatible hardwood lumber already milled and dry enough for the job. The customer retains title to the principal structural lumber and the table through the first accepted complete handback. Establish title and the manufacturing fee from the actual order, terms, invoice and payment evidence, and link them to accepted stock intake, the table identifier and documented custody return to the same customer or its authorized recipient. Separately identify incidental shop-supplied glue, hardware and finish when used. A provider-supplied principal structural wood component makes the order ineligible. Possession, a commission label, customer drawings, or a percentage of a selling price alone cannot establish eligibility.

The UNSD CPC 3.0 explanatory note for Division 88 (p. 473) requires another unit to own the physical inputs and the provider to have no title to the manufactured output. Its subclass 88901 (p. 485) applies that rule to furniture. ISIC Rev. 4 class 3100 corroborates furniture making, including its finishing. CPC 3.0 goods subclass 38141 provides product context for other wooden furniture such as this non-office, non-kitchen and non-bedroom dining table. The scope is narrower than 88901 and the goods class does not determine the service relationship (`unsd-cpc3-furniture-service`, `unsd-isic4-furniture`, `unsd-cpc3-wood-furniture`).

The Peach State Sawyer Services case documents a newly made farm table from red oak boards previously milled from the client's family timber. It gives no case-specific fee, legal title terms or formal acceptance record. Valhalla separately describes building with customers' previously milled dry, stable wood and charging for finish milling. The Heartpine portfolio illustrates distinct first-build projects from family wood. Its Phil project starts with a finished table and falls outside this scope. Tablemaker's workshop-time quote breakdown supports process coverage only. Each dataset must establish the qualifying facts for its own order (`peach-red-oak-table`, `valhalla-client-lumber`, `heartpine-family-builds`, `tablemaker-workshop-pricing`).

Exclude merchant manufacture and sale of provider-owned tables, provider-owned reclaimed principal lumber, veneered/composite or untraceably mixed principal stock, unfinished parts, seating, upholstery, workshop or office furniture, kitchen or bedroom furniture, carved wall joinery, fitted construction and standalone furniture installation. Exclude repair, refinishing and reconfiguration of existing finished furniture (furniture repair is CPC 87240). Exclude forestry, log conversion, primary milling or drying, and standalone planing or other wood preparation (wood manufacturing service context in CPC 88311). A distinct installation of completed loose furniture is outside this manufacturing gate even if the same customer orders it (`unsd-cpc3-furniture-service`, `unsd-isic4-furniture`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.furniture-manufacturing-services |
| classification_refs | CPC 3.0 `88901`, narrower subset defined in section 1 (`unsd-cpc3-furniture-service`) |
| covered_products | Separately charged workshop manufacture of one new, complete indoor solid hardwood dining table on traceable customer-owned prepared lumber |
| excluded_products | Own-account goods, existing furniture repair or alteration, log and lumber preparation, standalone parts or installation, fixed joinery and the other products excluded in section 1 |
| representative_product | First accepted unupholstered freestanding indoor hardwood dining table, ready to use at the workshop gate |
| production_route | Custody receipt of dry previously milled hardwood → manufacture and finish to job specification → documented first complete acceptance and handback |
| market_state | Completed separately paid manufacturing service with same-owner physical return |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Separately paid workshop service making a new finished dining table from the customer's hardwood lumber |
| How much | Service associated with one uniquely accepted complete table |
| How well | Complete tabletop and base or legs, agreed wood and dimensions, assembly and stability, and surface/finish meeting the order's acceptance criteria. Preserve the actual inspection and signoff. |
| How long or cycle | One job cycle from compliant dry stock receipt to first accepted complete workshop handback, including attributable pre-acceptance rework |
| reference_flow_link | `accepted_table_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract manufacture service for one accepted solid hardwood dining table |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | workshop and gate; job and unique table identifier; legal input and output title with separately paid fee evidence; lumber lot and verified hardwood species or compatible identified lots; as-received moisture method and basis; finished dimensions and materials; specified finish or agreed bare final surface; first acceptance and custody recipient with dates; reporting cohort and records coverage |

Count the service only on the first documented complete acceptance with handback at the workshop gate. Keep the tangible table in a separate custody exchange. A table mass, board mass, floor area, invoice, repeat inspection or partial shipment supplies no additional service count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_table` | accepted_table_service | Number of items | item | Count each uniquely identified qualifying table once on first accepted complete handback. Keep every contributing order, work-in-process change and rework event matched to the same article and count basis. |
| `weigh_table_and_wood` | stock, physical table and wood residuals | Mass | kg | Record net conditioned table mass at handback without packaging. Measure and track installed hardware and nonwood finish or adhesive solids separately. For wood mass, measure at the observed conditioned state, then use representative dry-basis moisture by matching lot and stage to express the oven-dry equivalent. Document method, species correction where applicable, scale tare, sampling and uncertainty. Do not infer missing wood mass or moisture by assuming a standard table weight or an equilibrium value (`usda-wood-moisture`). |
| `meter_workshop_energy` | grid_electricity_in | Energy | kWh, MJ | Keep attributable metered electricity in kWh, supply region, voltage and meter interval. Convert using 1 kWh = 3.6 MJ only when the selected inventory dataset requires it. Reconcile parent and submeter readings to prevent duplication. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified customer-owned hardwood lumber that has already been milled and dried, with its job suitability verified and documented on workshop receipt |
| starting_condition_role | Physical custody input for contracted manufacture |
| product_classification_scope | Fee-based manufacture of a complete freestanding indoor dining table from qualifying customer stock through first accepted handback |
| recursive_input_rule | Keep same-job work in process, replacement stock from a verified customer lot and pre-acceptance rework attached to the original job. Reconcile returned and reissued stock by lot without adding another service. |
| upstream_dataset_requirement | Keep stock procurement, timber processing and owner logistics outside the operator's service inventory. For a complete article study connect matching stock supply and logistics once on the customer side, and connect operator purchases and evidenced waste treatment once. |
| disclosure | Record title, fee, gate, scope of releases and workshop loads, cohort, lumber and finished table specifications, stock change, fate and uncertainty. Report upstream coverage separately and identify gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_job_custody` | order, stock and completed table | Verify title to the principal lumber and resulting table, the separate manufacturing charge and the acceptance and handback evidence for the same order. Keep physical movements visible without implying a purchase or sale by the provider. | `unsd-cpc3-furniture-service`; `valhalla-client-lumber`; `peach-red-oak-table` |
| `boundary_workshop_events` | workshop operations and releases | Cover intake, sizing of ready stock, woodworking, assembly, sanding, applicable finishing and in-gate curing, inspection, required pre-acceptance rework, job-attributable extraction and cleanup, segregation, and the first accepted workshop handback. Track operator packaging consumed at the gate if present. Exclude delivery beyond that gate, installation, use, after-sales work and table end of life. | `tablemaker-workshop-pricing`; `epa-wood-furniture-coatings`; `unsd-isic4-furniture` |
| `boundary_release_coverage` | residues and direct releases | Retain distinct site evidence of wood residues, coating inputs and outputs, and each supported direct elementary release. Record actual custody, coverage, composition and receiving compartment or destination. Document unmeasured release coverage and unresolved fate with its potential significance. | `epa-wood-furniture-coatings`; `usda-wood-moisture` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `hardwood_receipt` | Prepared hardwood receipt | required | Every qualifying job | Title, specification, lot receipt, stock and unused lumber return | 1 item reference flow |
| `table_workshop` | Workshop manufacture and finish | required | Every qualifying job, finishing materials only when used | Sizing, assembly, finishing, shop loads and collected residuals | 1 item reference flow |
| `table_release` | Complete table acceptance and handback | required | One first accepted handback for each counted table | Evidence of completed service and separately identified table return | 1 item reference flow |

The cards identify individual inventory exchanges. Add each other evidenced input or output separately, such as an observed hardware item, abrasive, packaging component, separately supplied energy carrier, wastewater stream or identified chemical or particulate release to its receiving compartment. Use section 8 for the site ledgers. Prove absence for inapplicable exchanges and disclose unmeasured occurrence as incomplete. Captured dust is a physical stream. Airborne emissions require independent amount and compartment evidence. Keep untreated and finish-contaminated residues separate when the site records distinguish them.

### Process: Prepared hardwood receipt (`hardwood_receipt`)

#### Inputs

##### Product flows

###### Prepared dry hardwood lumber (`hardwood_lumber_in`)

Record tared mass and observed moisture at intake for each marked, previously milled compatible customer lot, including any identified supplemental batch that enters the order.

- Selected flow: Prepared dry hardwood lumber
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `valhalla-client-lumber`

#### Outputs

##### Product flows

###### Unused dry hardwood lumber returned (`unused_lumber_return`)

When returned unused, weigh the intact stock by lot, record its observed moisture, and match the owner's signed receipt. Stock remaining in the workshop at cutoff remains in stock, with no recorded return yet.

- Selected flow: Unused dry hardwood lumber returned
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `valhalla-client-lumber`

### Process: Workshop manufacture and finish (`table_workshop`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity_in`)

Record the matched measured load of machines and attributable support, extraction, curing, cleanup and pre-acceptance rework for electrically powered operations, with region and supply voltage.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `tablemaker-workshop-pricing`

###### Polyvinyl acetate wood glue (`pva_wood_glue_in`)

Use this card only when a verified PVAc wood adhesive is dispensed for this order. Record the specific supply product, amount issued and returned, nonwood retained mass and attributable spent material or releases.

- Selected flow: Polyvinyl acetate wood glue
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-wood-furniture-coatings`

###### Waterborne polyurethane furniture finish (`waterborne_pu_finish_in`)

Use this card only when the actual identified finish is a matched waterborne polyurethane product. Preserve net usage, batch and formulation evidence, cured nonwood fraction, residue and independently documented releases, if present.

- Selected flow: Waterborne polyurethane furniture finish
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-wood-furniture-coatings`

###### Separately issued paper-backed sanding abrasive (`paper_backed_sanding_abrasive_in`)

Apply where paper-backed abrasive is actually issued for preparation of this table's bare hardwood or sanding an evidenced coating layer. Record its actual backing, mineral or supplied designation, form, lot and grit. Record actual alternative stock forms separately when used. A tool kit or tool body supplies no second independently issued abrasive.

- Selected flow: Paper-backed furniture sanding abrasive
- Flow property / unit: Mass / kg
- Amount rule: Net attributable issued mass corrected for closing stock and usable returns, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_table_sanding_and_outlets`
- Sources: `epa-wood-furniture-coatings`; `epa-wood-furniture-profile`

#### Outputs

##### Product flows

###### Uncoated hardwood offcut returned to owner (`hardwood_offcut_owner_return`)

For an offcut actually handed back as usable material, record lot, net weight, moisture and owner receipt. Keep it distinct from unused lumber and assign any later use to the documented recipient.

- Selected flow: Uncoated hardwood offcut returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-wood-moisture`

###### Uncoated hardwood offcut supplied for material reuse (`hardwood_offcut_reuse_out`)

Record a separate transferred quantity only with a documented material specification, recipient and verified beneficial use under a product classification. If recovered as waste, use the eligible waste stream and documented waste treatment instead.

- Selected flow: Uncoated hardwood offcut supplied for material reuse
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-wood-moisture`

##### Waste flows

###### Uncoated hardwood offcut waste (`hardwood_offcut_waste`)

Use for weighed trim or offcuts classified as waste, with the actual receiving treatment documented. A recovery route may still be a waste treatment. Avoid presumed disposal methods.

- Selected flow: Uncoated hardwood offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-wood-moisture`

###### Collected uncoated hardwood dust waste (`uncoated_hardwood_dust_waste`)

Weigh collected dust from uncoated stock on a tared job-matched basis, with representative moisture and traceable transfer evidence. Segregate any coated dust and account for documented uncollected emissions separately.

- Selected flow: Collected uncoated hardwood dust waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-wood-moisture`

###### Discarded uncured waterborne polyurethane finish (`waterborne_pu_finish_waste`)

When generated and discarded, weigh same-job uncured surplus finishing material and keep the product composition and actual waste records. Track each other distinct residue, including cured contaminated dust, separately.

- Selected flow: Discarded uncured waterborne polyurethane finish
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-wood-furniture-coatings`

###### Separately discarded paper-backed abrasive (`spent_paper_backed_abrasive_waste`)

Use only for actual job-matched spent paper-backed abrasive that is separately identified, weighed and dispatched as waste. Preserve any observed retained dust as part of the transferred article. Account for separately removed captured dust on its actual stream once.

- Selected flow: Spent paper-backed furniture sanding abrasive waste
- Flow property / unit: Mass / kg
- Amount rule: Verified net separately transferred waste mass attributable to the eligible table cohort, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_table_sanding_and_outlets`
- Sources: `epa-wood-furniture-coatings`; `epa-wood-furniture-profile`

###### Captured dust from coated hardwood sanding sent to treatment (`captured_coated_hardwood_sanding_dust_waste`)

Use when actual sanding of an identified coated hardwood surface produces separately captured solids weighed and transferred as waste. Retain the coating layer, measured wood/nonwood fractions and moisture where supported. Withhold a split for common collection unless justified by actual measurement. Keep retained stock, spent abrasive and outdoor measurements distinct.

- Selected flow: Captured coated hardwood sanding dust waste
- Flow property / unit: Mass / kg
- Amount rule: Verified net separately transferred waste mass attributable to the eligible table cohort, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_table_sanding_and_outlets`
- Sources: `epa-wood-furniture-profile`; `epa-wood-furniture-coatings`; `usda-wood-moisture`

###### Separately transferred wash liquid from waterborne polyurethane finishing (`used_waterborne_finish_wash_liquid_waste`)

Use for actual separately collected and weighed liquid from eligible waterborne polyurethane application-tool cleaning, with verified wash medium, actual composition and first waste recipient. Unused original coating, internally reused liquid, a common mixed shipment and directly discharged liquid each retain the actual material and fate. No cleaner formulation or release follows from a waterborne finish label.

- Selected flow: Waste wash liquid from waterborne polyurethane finishing
- Flow property / unit: Mass / kg
- Amount rule: Verified net separately transferred waste mass attributable to the eligible table cohort, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_table_sanding_and_outlets`
- Sources: `epa-wood-furniture-coatings`

##### Elementary flows

###### Filterable PM10 from uncoated hardwood work released outdoors (`uncoated_hardwood_filterable_pm10_air`)

Use only for a measured final outdoor outlet contribution associated with actual uncoated hardwood cutting, planing or sanding for the eligible table. Identify the stock, operation, sampling fraction and controls. This is a source-specific PM10 mass. Abrasive components or other source contributions are not presumed to be wood.

- Selected flow: Filterable PM10 from uncoated hardwood machining to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable outdoor filterable PM10 mass from uncoated work, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_table_sanding_and_outlets`
- Sources: `epa-wood-furniture-profile`; `epa-method-201a`

###### Filterable PM10 from coated hardwood sanding released outdoors (`coated_hardwood_sanding_filterable_pm10_air`)

Use only for verified final outdoor filterable PM10 from an actual sanding or integral pre-acceptance correction of a coated surface. Match the coating stage, wood and abrasive identities, controls and monitoring. Measure or independently establish attributed fractions at a common outlet. A coating or wood split is an analytical result only where separately supported.

- Selected flow: Filterable PM10 from coated hardwood sanding to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable outdoor filterable PM10 mass from coated work, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_table_sanding_and_outlets`
- Sources: `epa-wood-furniture-profile`; `epa-wood-furniture-coatings`; `epa-method-201a`

Record actual PVAc adhesive residues, finish cleanup material or any named volatile release only where the actual material, receipt or discharge and receiving compartment are independently documented. Keep identities and distinct fates open where that evidence is unavailable.

### Process: Complete table acceptance and handback (`table_release`)

#### Outputs

##### Product flows

###### Contract manufacture service for one accepted solid hardwood dining table (`accepted_table_service`)

Count the service only when the complete, new table, qualifying customer title and fee, and its unique first accepted workshop handback are documented.

- Selected flow: Contract manufacture service for one accepted solid hardwood dining table
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-furniture-service`

###### Complete solid hardwood dining table handed back (`accepted_table_custody`)

Keep the owner's completed physical table separate from the service. Record its net conditioned mass without transport packaging and independently track conditioned wood, other retained materials and moisture for dry-wood reconciliation.

- Selected flow: Complete solid hardwood dining table handed back
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-wood-furniture`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_job_direct` | supplies, equipment and rework | Assign traced job quantities directly, including rejected components, replacements, repeated finishing and correction needed before acceptance. Track work in process across dates and attribute costs and physical amounts to their actual job. Retain cancelled or unaccepted orders in reconciliation with no accepted service count and no double attribution to the successful job. | `tablemaker-workshop-pricing` |
| `allocate_shared_measured` | shared machine, extraction or workshop loads | Subdivide by job and equipment meter first. For remaining shared loads within a common interval, use measured job operating time with representative observed equipment load, or measured duty time on demonstrably equivalent equipment/load, including traced setup and cleanup. Reconcile the full metered interval and separate unrelated jobs, idle/overhead and any unsupported share. Do not use sales price, fees or accepted counts alone as energy drivers. | `tablemaker-workshop-pricing` |
| `allocate_residual_fate` | owner returns, recovered wood and waste | The table and service record one job with distinct accounting roles. An owner return is a custody movement. If another residue has a verified beneficial outlet, keep the independently measured physical stream, contract and receiver evidence. Document any separately justified study-specific co-product or recycling treatment. Link evidenced waste treatment only once. Avoid inferring a physical outlet, multiplying burdens, or issuing a default recovery or avoided-production credit. | `unsd-cpc3-furniture-service`; `epa-wood-furniture-coatings` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_table_job` | `table_release` | Acceptance, title and fee ledger | Order, invoice, inspection and handback records | job ID, table ID, lot IDs, parties, site, input/output title terms, separate fee evidence, dimensions, joints and stability criteria, finish specification, acceptance result, recipient, timestamps | Reconcile the distinct fee in the invoice and payment record, the title terms, signed receipt and release, inspection and first accepted custody transfer. Preserve traceable document references. | item | Every job and each release event | Intake to first handback and reporting cutoff | One workshop and customer contracts it fulfills | Deduplicate first accepted table handbacks. Keep repeats, partials, cancellations and held jobs visible with no extra count. | Signed custody and acceptance, order/invoice/payment cross-reference and exception ledger |
| `cp_hardwood_stock` | `hardwood_receipt` | Incoming, stored, issued and returned wood ledger | Calibrated weigh record and lot history | lot ID, verified species, title, job ID, time, mass, tare, prior milling and drying, moisture sample and dry basis, instrument and calibration, opening/closing stock and work in process, return evidence | Take tared lot weights, reconcile stock movements, obtain representative moisture by lot and state. Use a wood measurement method applicable to species and conditions. | kg, dry-basis moisture fraction | Every receipt, issue, return and stock cutoff | Complete job dates plus opening/closing reconciliation | Site custody and attributable bench stock | Reconcile by lot, keep measured conditioned and oven-dry-equivalent quantities separate, assign only within matched jobs. | Scale checks, sample coverage, title and lot tags, stock count and owner receipts |
| `cp_finished_table_mass` | `table_release` | Physical article weight and wood fraction ledger | Calibrated weigh record with bill of material | job and table IDs, unwrapped net table mass, condition and time, matched wood stage samples, nonwood component and cured finish/adhesive solids masses, measurement method | Weigh the complete accepted table without packaging using a calibrated scale. Independently measure or substantiate nonwood constituents on the same article and representative wood moisture from matching material/stage. Preserve pre-finish component weights where practical. | kg, dry-basis moisture fraction | Each accepted table | At handback with matching material and finishing events | Release area and corresponding build | Preserve the physical net table mass. Express the wood fraction on the dry basis separately and record uncertainty of any nonwood disaggregation. | Scale and taring evidence, component and finish records, unique accepted table match |
| `cp_shop_energy` | `table_workshop` | Electricity and other energy ledger | Submeters, interval readings and corroborating run log | meter ID, source and voltage, start/end readings, equipment ID, observed load and runtime, job ID, setup, cleanup and unrelated/idle periods | Attribute matched job measurements first; otherwise reconcile shared readings and documented physical drivers before allocating. Record other energy purchases separately when evidenced. | kWh or MJ, with original units preserved | Each run or matched meter interval | All attributable operation intervals including rework | Relevant workshop circuits and extraction/shared support | Sum reconciled job amounts per reference flow for the accepted cohort, keeping unidentified load separate. | Calibration, meter reconciliation, load measurement and job timestamps |
| `cp_finish_and_consumables` | `table_workshop` | Materials used, retained and released | Material issue, return and residue records with chemistry evidence | job, product and batch ID, formulation and composition source, tared issue/return, amount applied, residuals, retained solids, control and release evidence | Weigh actual attributable usage and returns, separate formulation, component mass and fate. Use actual measurements or a verified composition and facility release calculation where supported; never use an unverified shop-wide default. | kg | Each material and issue, application or release event | Entire in-gate application and cleanup, including rework | Workshop stock, finishing and affected release points | Compute each exchange per reference flow, track retained nonwood mass separately and disclose any unsupported composition or release. | Tared records, supplier documentation, job match, and release evidence with uncertainty |
| `cp_table_residues` | `table_workshop` | Solid wood and coating residual and fate ledger | Segregated weights, stock records and disposition records | job, lot, type, contamination, tared amount, wood fraction, representative moisture, container, date, recipient, custody category and route | Weigh and segregate trim, offcuts and dust by lot and coating status. Match waste receipts, owner return records or recovery acceptance to the measured streams. Record material held at cutoff and unknown destination separately. | kg, dry-basis moisture fraction | Each segregated lot and transfer | From stock issue through release and disposition reconciliation | Workshop collection, holding and outbound handoff | Sum each physical stream once per reference flow by mutually exclusive custody or treatment fate. Trace subsequent records back to the matched stock. | Scale/tare, collection coverage, sample records, manifests and third-party receipts |
| `cp_table_sanding_and_outlets` | `table_workshop` | Sanding stock, capture, finishing wash and actual outdoor particulate | Stage, issue, segregation, dispatch and monitoring records | Job and table IDs, stock and layer, observed operation and sanding paper, finish and actual wash formulations, issue/return and stock, collector and controls, outlet and discharge medium, sample method, size, measured concentration or mass, flow or discharge volume, matching conditions and interval, blanks and detection limits, tared shipment, treatment | Separate actual uncoated and coated work by job and time. Match actual collection, storage and handoff and outdoor monitoring. Shared sources need documented disjoint attribution and coverage. | kg, mg/m3, compatible m3, dry-basis wood moisture where relevant | Each issue, transfer and covered measurement interval | Same eligible closed table cohort and monitored operation | Declared machining and finish cell, verified first receiver and outdoor outlet | per reference flow | Traceable supply and operation logs, capture/outlet path and closure, verified tare and receiver, source measurements |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_count_service` | accepted_table_service | Count distinct table IDs with verified separate payment, continuous customer title and first signed complete handback. For a homogeneous cohort, divide summed attributable amounts by that positive count after matching numerator, site and dates, and keep separate strata for different table specifications or routes. | `cp_table_job`; `cp_shop_energy`; `cp_hardwood_stock`; `cp_finished_table_mass`; `cp_finish_and_consumables`; `cp_table_residues`; `cp_table_sanding_and_outlets` | accepted service count and inventory per reference flow | `unsd-cpc3-furniture-service` |
| `calc_wood_dry_balance` | dry wood ledger | For each material and stage, dry wood mass = net conditioned wood mass / (1 + dry-basis moisture fraction). If the meter reports wet-basis fraction, divide that fraction by one minus itself to get the dry-basis fraction. Conditioned wood excludes actual nonwood mass such as coating, adhesive solids and hardware. Sum opening wood and received wood, subtract closing wood (including unfinished stock), net wood in the accepted table, unused wood returns, and each nonoverlapping dry wood residual or measured emitted wood fraction. Report the signed difference and propagated weighing, moisture and disaggregation uncertainty; investigate unexplained differences above that documented uncertainty. | `cp_hardwood_stock`; `cp_finished_table_mass`; `cp_table_residues`; `cp_finish_and_consumables` | dry wood reconciliation and difference, in kg | `usda-wood-moisture` |
| `calc_actual_finish` | separately identified finish and adhesive exchanges | Reconcile issued amount minus return or stock change to evidenced retained solids, spent material and any independently supported release. Document additions separately and use measured composition to keep wood, water and nonwood solids on consistent bases. Treat unsupported fractions as gaps. | `cp_finish_and_consumables`; `cp_finished_table_mass`; `cp_table_residues` | matched material and release ledger with unaccounted fraction | `epa-wood-furniture-coatings` |
| `calc_table_sanding_fates` | Abrasive, disjoint managed waste transfers and source-specific outdoor particulate | Reconcile qualifying abrasive draw as attributed opening stock and issues less closing stock and usable returns. For separate waste transfers, use directly recorded net mass or subtract matched tare once from measured gross mass. For an attributed final outlet use actual discharged filterable PM10 mass or multiply matched measured concentration by discharged air volume for the same basis and interval and convert mg to kg. Reconcile background, capture and bypass coverage without subtracting captured mass from a downstream measurement. Preserve distinct uncoated and coated source contributions only where independently supported. If evidence covers only a shared aggregate, enter it once under its verified identity and keep any unsupported material split unresolved. Keep assayed wood, coating and abrasive constituents distinct and do not add contained masses again to total PM10. Use the supported wood fraction and moisture once in the dry wood balance. Do not convert a balance residual or occupational sample to outdoor mass. Normalize each quantity once by the accepted table count. | `cp_table_sanding_and_outlets`; `cp_table_residues`; `cp_finish_and_consumables`; `cp_table_job` | Net controlled outlet and waste mass by stream, issue and retained fractions, and coverage gaps | `epa-wood-furniture-profile`; `epa-wood-furniture-coatings`; `epa-method-201a`; `usda-wood-moisture` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_order_trace` | qualifying work | Establish continuity of principal stock and finished title, the distinct charge, new complete item and release eligibility from the same real order. | Signed order/terms, lot custody, invoice/payment and release acceptance |
| `dq_matched_material` | accepted cohort and physical exchanges | Record units, formulation, tare, moisture basis, wood fraction, stock changes, separate collection and actual destinations. Quantify uncertainty and investigate unresolved closure. | Calibrated measures, representative samples, matched bill of material, reconciliation and receiving records |
| `dq_coverage` | workshop amounts and release coverage | Match quantities and positive count to the same site, route, job cohort and period. Separate measured zero, supported absence, provisional information and missing evidence; disclose material unreconciled shares. | Meter/job log and hierarchy, supported material identity, quality and coverage log |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_gate` | order and reference output | Reject out-of-scope inputs, own-account goods, existing articles, partial work and unresolved title, fee or first handback. Confirm one reference output item per actual qualifying acceptance and a distinct physical table transfer with the same IDs. | `unsd-cpc3-furniture-service`; `unsd-isic4-furniture` |
| `validate_wood_reconcile` | physical balance | Check matched units and moisture bases, net table mass, measured nonwood content, stock changes and exclusive fate records. Investigate out-of-uncertainty dry mass differences. An unexplained balance or material unmeasured pathway remains incomplete. | `usda-wood-moisture`; `epa-wood-furniture-coatings` |
| `validate_shared_and_fates` | shared loads, rework and residuals | Verify full meter reconciliation, actual pre-acceptance rework inclusion, no duplicated receipts or destinations and no credit from unspecified recovery. Preserve unsupported flow identities and unverified material amounts as gaps before dataset binding. | `tablemaker-workshop-pricing`; `epa-wood-furniture-coatings` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Workshop gate-to-gate manufacturing service per 1 accepted item |
| downstream_use | Customer's table life cycle inventory linked once to qualifying customer lumber supply and other separately modeled stages |
| allowed_use | Same workshop and equivalent job configuration, input ownership, wood and finish, operations, acceptance and reporting basis with demonstrated coverage |
| excluded_use | Sold furniture dataset, complete table life cycle, generic workshop product, kitchen and office furniture, repairs, after-sales operations or verified recovery claim |
| required_metadata | Site, dates and cohort, service fee and title trace, species and stock state, article and finish specifications, acceptance and handback, paired physical-output records, measurement and fate methods |
| required_quality_disclosure | Source and measurement coverage, uncertainty, stock and residual fate reconciliation, data generation method, missing native flow identities and material unmeasured releases. The public records supply no compatible yield, finish use, energy, waste or emission ranges for this route. |
| update_trigger | Change in stock or output title, workshop site or equipment, wood or table construction, finish family, gate, meter boundary or residue destination |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-furniture-service` | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, pp. 473 and 485](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=485) | Title, service fee, outsourced manufacture and furniture service subclass |
| `unsd-isic4-furniture` | official_guidance | [UNSD, ISIC Rev. 4 class 3100](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3100) | Furniture manufacturing and finishing, separate installation context |
| `unsd-cpc3-wood-furniture` | official_guidance | [UNSD, CPC 3.0 subclass 38141](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/38141) | Context for other wooden furniture goods |
| `peach-red-oak-table` | literature | [Peach State Sawyer Services, Customer designed Red Oak Farm Table](https://www.wescover.com/p/customer-designed-red-oak-farm-table-by-peach-s--PS1jsWZpxD) | Maker's account of a first manufactured table from the customer's family lumber |
| `valhalla-client-lumber` | literature | [Valhalla Custom Creations FAQ, customer-supplied wood](https://www.valhallacustomcreations.com/faq) | Readiness evaluation of customer stock and distinct finish-milling charge |
| `heartpine-family-builds` | literature | [Heartpine Customs furniture portfolio](https://www.heartpinecustoms.com/custom-wood-furniture) | Distinct first-build cases and a separately identified excluded existing-table project |
| `tablemaker-workshop-pricing` | literature | [Tablemaker, workshop time in bespoke pricing](https://www.tablemaker.co.uk/pricing) | Distinct quoted workshop time and operation coverage, without adopting materials ownership or prices |
| `usda-wood-moisture` | handbook | [USDA Forest Products Laboratory, Wood Handbook, Chapter 13, 2021](https://research.fs.usda.gov/treesearch/62261) | Dry-basis moisture definition, representative measurement and limits |
| `epa-wood-furniture-profile` | official_guidance | [US EPA, Profile of the Wood Furniture and Fixtures Industry](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=50000D9E.TXT) | III.A.3–4 and III.B.2–4 distinguish uncoated machining dust, finish-stage coated dust, and cleaning residues. Technical mechanism only. |
| `epa-method-201a` | official_guidance | [US EPA, Method 201A](https://www.epa.gov/sites/production/files/2019-08/documents/method_201a_0.pdf#page=1) | §§1–3 describe size-resolved filterable PM mass measured at actual stationary outlets. No workshop rate is inferred. |
| `epa-wood-furniture-coatings` | official_guidance | [US EPA, Case Studies: Low-VOC/HAP Wood Furniture Coatings](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1008WZ3.TXT) | Finishing, adhesive, cleanup and possible release evidence, without transferring regulatory limits or factors |
