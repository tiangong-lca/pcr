---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-garments-and-household-textiles
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Workshop repair of a single open seam on a woven cotton garment

## 1. Scope and Applicability

Model an electric workshop sewing machine closing one contiguous opening in one original straight, single-row, two-ply seam of a customer-owned used garment. Both plies at the seam are woven 100% cotton. The opening results from thread failure. The fabric and seam allowances must be sound through the opening and into both adjoining anchor sections. The workshop restores the original seam line using a straight 301 lockstitch with the same spun polyester sewing thread specification for the needle and bobbin. It aligns both plies, overlaps sound original stitching at both ends, secures the new stitches and trims loose thread. Verify the original thread composition from garment or component specifications or equivalent evidence if removed thread is to be modeled as polyester. Record other verified original fibre compositions as separate residuals and keep unidentified thread separate in the waste records. [Sources: `patagonia-open-seam`, `coats-thread-measurement`]

The eligible intake opening is 10–100 mm inclusive, measured along the original seam line without tension. This band defines the jobs grouped by this PCR. It is a modelling convention rather than a supplier limit, durability threshold or measured population range. Record actual open and resewn lengths separately. Exclude holes or torn fabric, unreliable or frayed anchor sections, multiple openings, stretch fabric, multi-row seams, hand stitching, patching, component replacement, household textiles and tasks that alter fit or decoration. Exclude work on protective garments. [Source for the straight-seam repair method: `patagonia-open-seam`]

The UNSD notes for CPC 3.0 subclass 87230 include repair of used textile garments. Closing a failed seam on a used woven cotton garment is one such repair. The workshop, damage and stitching conditions limit the proposed relation to `narrower`. The CPC structure places coin-operated laundry, dry-cleaning and other textile cleaning in 97110, 97120 and 97130, and standalone pressing in 97140. Exclude those operations, new garment manufacture, resale and replacement. On bundled tickets, separate the covered repair from other activities. [Sources: `unsd-cpc3-87230`, `unsd-cpc3-structure`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-garments-and-household-textiles |
| classification_refs | CPC 3.0 87230 (narrower) |
| covered_products | Completed workshop closure of a single 10–100 mm straight seam opening caused by stitch failure between two sound plies of a used woven cotton garment, using a straight 301 lockstitch |
| excluded_products | Fabric damage, other seam types or materials, multiple openings, protective garments, household textiles, hand stitching, patching, component replacement, decorative or fit alteration, cleaning, pressing, manufacture, resale and garment replacement |
| representative_product | One accepted workshop repair of a single straight side seam on a customer-owned used woven cotton shirt |
| production_route | Receive and screen → measure and align → machine-restitch and trim → inspect and hand back the same garment |
| market_state | Completed workshop repair service at handoff to the customer or the customer's authorized recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore continuity and alignment of one existing straight seam of one used woven cotton garment by workshop machine restitching. |
| How much | One accepted repair of one original seam opening measuring 10–100 mm at intake. |
| How well | The inspection confirms both plies are secured continuously along the original line, overlapping sound stitching at both ends, with secured ends and no gaps, missed stitches, visible new fabric damage or distortion. |
| How long or cycle | One service episode from intake through documented handoff, including any rework within that episode. Record elapsed time from site records. Handoff inspection establishes immediate condition only. |
| reference_flow_link | accepted_repair |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted workshop repair of one open seam on a woven cotton garment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | site and cohort observation dates; anonymized order and garment identifiers; qualifying garment and fibre evidence; seam location and construction; thread failure and sound-fabric intake check; open length and resewn length in mm; machine stitch type and needle and bobbin thread specification; acceptance checks and handoff; inclusion of rework and failed jobs; bundled task segregation and any shared meter allocation; residual destinations and coverage gaps |

A foreground data package must report those qualifiers in traceable process metadata or supporting records. The count represents a service episode. Native export as `Item(s)` retains the same count. The customer retains the garment throughout the episode and the custody record links the same garment at intake and return.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one documented acceptance and handoff per qualifying original job. Link every repeat ticket and correction of the original defect to that job until disposition. Normalize to the positive accepted count of the matched cohort. |
| `seam_lengths` | intake and stitching evidence | Length | mm | At intake measure the opening along the relaxed original seam line between the last intact stitches. Record the finished length between the outermost repair stitches, including both overlaps. Record cumulative stitched path length, including reverse stitching and repeat passes, separately when estimating consumption from measured samples. |
| `net_thread_mass` | new_polyester_thread, discarded_polyester_thread | Mass | kg | Use tared mass or measured thread metres and lot-matched linear density in tex. Maintain separate records for new thread retained, new thread discarded or lost, and removed original thread. Treat any unweighable portion or unresolved fibre identity as an evidence gap. |
| `metered_energy` | workshop_electricity | Energy | kWh | Use metered kWh or the attributable share of an independently reconciled metered total. Machine run time and bench occupancy are activity measures. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer's used garment arrives at the workshop with an eligible open seam, sound woven cotton plies and sound anchor sections. |
| starting_condition_role | foreground_start |
| product_classification_scope | Single-seam electric machine repair of a qualifying used woven cotton garment. |
| recursive_input_rule | Identify the covered repair line on a bundled order. The declared route is performed at the enrolled workshop. A subcontracted repair requires a separate provider-specific scope and the same operations may only be counted once. |
| upstream_dataset_requirement | Link actual electricity and new thread supply, material inputs and inbound logistics where applicable. Document packaging already included in supplier datasets. Link waste transport and treatment to each verified receiving route when extending beyond the collection boundary. |
| disclosure | Declare the site, cohort dates and follow-up through disposition, fabric and thread evidence, shared meter and stock boundaries, support energy, excluded infrastructure and incomplete background links. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `intake_to_handoff` | seam_repair | Include qualified job intake, inspection, mapping of the opening, loose-thread removal, alignment, setup, machine stitching, repairs to the original work, trimming, final checks and return of the same garment. Include attributable cleanup at the workshop. | patagonia-open-seam |
| `garment_custody` | seam_repair | Match intake and handoff by order and garment ID. Ownership stays with the customer. Represent garment receipt and return in custody records. Keep original garment production, use before arrival, customer travel or shipping, and care, wear and end of life after handoff outside the workshop service. | unsd-cpc3-87230 |
| `incremental_inputs` | seam_repair | Include actual new thread, attributable electricity including setup, standby, lighting and cleanup, and attributable consumable use and supply packaging. The operational profile excludes fixed workshop and equipment capital. Record the scope of any separately modelled capital. | ghgp-product-allocation |
| `residual_handover` | seam_repair | Include on-site segregation and storage through handoff to the first receiving party. Model downstream collection, transport and treatment through specific provider links where the study includes them. Track each residual separately. If a site uses other inputs or produces other material waste streams or direct emissions in the covered task, add one exchange per evidenced flow and disclose any unresolved quantity or identity. | ghgp-product-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| seam_repair | Workshop seam repair and garment handoff | required | Enrolled in-house task on one qualifying opening, followed through final disposition | foreground_production | per reference flow |

### Process: Workshop seam repair and garment handoff (`seam_repair`)

#### Inputs

##### Product flows

###### Spun polyester sewing thread (`new_polyester_thread`)

Use the documented same thread specification for needle and bobbin. Count consumption during regular stitching, setup, failed attempts and rework. The new thread may be supplied by either party.

- Selected flow: Spun polyester sewing thread
- Flow property / unit: Mass / kg
- Amount rule: Net consumed thread mass, including new thread left in the garment and attributable trim, trial, breakage and unpicked thread.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `coats-thread-measurement`

###### Workshop electricity (`workshop_electricity`)

Measure dedicated sewing loads and any evidenced share of remaining support loads. Identify the actual supply by region and voltage.

- Selected flow: Low-voltage workshop electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable direct metered electricity plus the defensibly apportioned remainder of the shared meter load.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Steel sewing-machine needle (`steel_needle`)

Attribute needles consumed over recorded use intervals, including accountable breakage. Reusable needles in service at period close remain in stock.

- Selected flow: Steel sewing-machine needle
- Flow property / unit: Mass / kg
- Amount rule: Attributable net needle consumption from recorded issues, use intervals and verified needle mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Paperboard sewing-thread tube (`paperboard_tube`)

Account for paperboard tubes where they accompany the thread used, using thread drawn from each tube to attribute use. Check supplier dataset coverage before adding tube supply separately.

- Selected flow: Paperboard sewing-thread tube
- Flow property / unit: Mass / kg
- Amount rule: Attributable net tube mass where relevant to the thread supplied and absent from its provider inventory.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### JUKI New Defrix Oil No. 1 sewing-machine lubricant (`new_defrix_no1_lubricant`)

Use for an actual net operating issue of this named lubricant to a documented machine servicing the covered electric lockstitch work. Match the product receipt, label, machine support record and relevant use interval. Keep on-hand usable stock, returns and any initial fill already accounted for with equipment capital separate.

- Selected flow: JUKI New Defrix Oil No. 1 sewing-machine lubricant
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg of the named operating lubricant divided by the accepted repair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `juki-lockstitch-lubricant`

#### Outputs

##### Product flows

###### Accepted seam repair (`accepted_repair`)

Close the service only when the same garment passes the final check and is handed to the customer or authorized recipient.

- Selected flow: Accepted workshop repair of one open seam on a woven cotton garment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `patagonia-open-seam`

##### Waste flows

###### Discarded polyester sewing thread (`discarded_polyester_thread`)

Capture new trims, broken thread, trial thread and rejected stitches, and add original thread only where polyester composition and the same receiving stream are verified. Keep origins separate in site records. Other verified original fibre compositions require separate atomic exchanges. Collect and document unidentified original thread separately by observed stream and disclose its unresolved composition.

- Selected flow: Discarded polyester sewing thread
- Flow property / unit: Mass / kg
- Amount rule: Attributable net discarded polyester thread from job collection or a segregated cohort balance.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `coats-thread-measurement`

###### Discarded steel sewing-machine needle (`discarded_steel_needle`)

Use separate sharps collection. Record whole needles and recovered fragments together for each needle disposition. Record missing fragments as a discrepancy.

- Selected flow: Discarded steel sewing-machine needle
- Flow property / unit: Mass / kg
- Amount rule: Attributable net mass of worn needles and recovered broken pieces routed to the applicable receiver.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded paperboard sewing-thread tube (`discarded_paperboard_tube`)

Record discarded tubes when applicable even where tube supply is included in the upstream thread dataset. Track returned tubes through the reuse ledger.

- Selected flow: Discarded paperboard sewing-thread tube
- Flow property / unit: Mass / kg
- Amount rule: Attributable discarded tube mass reconciled to net stock and collection records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Separately collected spent JUKI New Defrix Oil No. 1 lubricant (`discarded_defrix_no1_lubricant`)

Record only independently identified used oil actually transferred as waste following operation of the documented machine. Preserve service-interval evidence, tared mass, grade or product traceability, contamination and receiving route. Mixed or unidentified oil retains its actual distinct identity. Keep reusable or held oil under its actual custody.

- Selected flow: Separately collected spent JUKI New Defrix Oil No. 1 lubricant
- Flow property / unit: Mass / kg
- Amount rule: Attributable segregated spent oil net mass actually received as waste divided by the accepted repair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `juki-lockstitch-lubricant`; `ghgp-product-allocation`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_subdivision` | seam_repair | Assign job-specific issues, power and residuals directly. Split unrelated alterations, other repairs and cleaning from bundled orders by work-order line and measured activity. Attach setup, repeated passes, replacements, abandoned eligible attempts and related wastes to the same cohort. The garment is in customer custody and the accepted seam repair is the sole product output. | ghgp-product-allocation |
| `shared_physical_drivers` | workshop_electricity, steel_needle, paperboard_tube | Partition metered load first. For remaining shared machine electricity use recorded duty and measured load by operating mode. For stable shared bench lighting use area-time served with comparable load per area. Attribute needle consumption to comparable recorded usage over its service interval and tube use to thread drawn from that tube. Include all relevant users in each driver denominator, reconcile to measured totals and mark unsupported shares incomplete. | ghgp-product-allocation |
| `residual_treatment` | discarded_polyester_thread, discarded_steel_needle, discarded_paperboard_tube | Account for actual waste collection and treatment. This waste-output profile assigns workshop burdens to the repair service. A recovered material or scrap sale gives no avoided-production credit in this profile. Omit avoided garment manufacture, garment replacement and lifetime-extension credits from the service inventory. | ghgp-product-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Maintain these records as a site evidence ledger. Verify the exact flow identity before binding an exchange-level collection protocol.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| job_ledger | seam_repair | Accepted service output and cohort membership | Intake, production and handoff ledger | Pseudonymous order and garment IDs, intake time, fibre evidence, seam type, eligible opening and condition, trial and repeat-pass events, actual resewn length, final status, inspector and handoff date | Use a mm ruler or tape on the relaxed seam. Record reopens under the original episode. | item, mm | At intake, during trials and repeat passes, and at disposition | Enrol comparable jobs by intake window and follow each through disposition, including jobs that close later. | Declared workshop and eligible intake cohort | Deduplicate original episodes. Retain eligible jobs declined after in-scope intake or abandoned after attempts with their attributable effort. Keep out-of-scope orders separate. | Linked intake and fibre evidence, inspection and handoff records |
| thread_ledger | seam_repair | New thread consumption and waste origin | Needle and bobbin stock and trials ledger | SKU, lot, tex, spool and bobbin tare, opening and closing net stock, issues, returns, refill and stock transfers, job consumption, waste origins, cumulative stitched length and extra tails, trial use and breakage recorded separately | Where balance resolution is insufficient, measure pulled needle and bobbin lengths separately from representative sewn samples of the same machine setup, thread, stitch density and fabric plies. | kg, m, tex | At stock movements and checks, and during matched sampling where needed | Cover all enrolled attempts and related setup. | Declared workshop and matching machine setup, thread, stitch density and fabric plies | Treat winding within the declared system as a stock transfer. | Reconcile sampled consumption to later stock checks. |
| power_ledger | seam_repair | Machine and workshop support electricity | Meter and activity ledger | Meter and circuit boundaries, interval readings, loads by machine mode, timings, served bench area and occupancy where used, all shared users and actual grid supply | Record interval readings for direct and shared loads with the corresponding activity observations. | kWh | By metered interval when the cohort has relevant activity | Cover actual activity periods of the cohort, including later rework. | Declared workshop circuits and all users served by each shared load | Remove directly measured kWh from each enclosing shared total. | Verify metering and reconcile allocated and excluded activity to each metered interval. |
| supply_ledger | seam_repair | Consumables and supply packaging | Needle and tube stock ledger | Needle material, issue and retirement, use interval, measured mass, relevant task shares, tube material and mass, thread use by tube and supplier inventory coverage | Track needle issues and retirement, measure needle and tube mass and trace thread use by tube. If a named sewing-machine lubricant is actually issued for the covered work, record exact product, weighed issue or matched density, asset, support interval, usable reservoir and store stock, returns, shared users and linked coverage. Establish the portion attributable to this cohort. | kg | At needle issue and retirement and as thread use is recorded by tube | Recorded needle use intervals and actual tube use for the cohort, including stock carry-over | Declared workshop stock and its users | Include all users of shared stock when attributing use. | Verify tare, stock carry-over and tube supply coverage. |
| waste_ledger | seam_repair | Residual generation and handover | Segregation, stock and receiving ledger | Original and new thread recorded separately, fibre evidence, sharps and paperboard as distinct streams, tare and net mass, opening and closing stocks, receipts, transfers, returns and treatment destination | Segregate by stream and record net mass and custody movements. For independently identified lubricant residues record the tared net amount, held, returned or actually received waste, contaminant and classification evidence, and first receiver. In-scope housekeeping records distinguish material captured on wipes or lint from a separately identified direct release with a supported receiving compartment. | kg | At stock checks and recorded receipts, transfers and returns | Account for any collection period extending beyond job handoff. | Declared workshop residual streams and their receivers | Match the cohort's contribution by direct segregation or measured share. | Reconcile stocks and transfers to receiving records. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_completed_repairs` | all inventory rows | Divide each matched attributable exchange total by the positive count of unique, finally accepted and handed-back repairs. Retain intake and attempt burdens of eligible jobs that never qualify as accepted output. If open cases or unmatched records prevent closure, report incomplete coverage. Apply normalization once. | job_ledger; matched exchange records | exchange amount per reference flow | ghgp-product-allocation |
| `thread_method` | new_polyester_thread, discarded_polyester_thread | Prefer cohort-specific net weighing. For matched samples, divide extracted needle and bobbin lengths by sampled stitch-line length to obtain separate ratios. Apply both to corresponding cumulative sewn lengths and add measured non-stitch consumption not captured in the samples. Convert metres to kg by multiplying by lot-specific tex and dividing by 1,000,000. Check new consumption against thread retained on all garments, new discards and documented losses. Record removed original thread independently. Published illustrative ratios and loss percentages cannot replace site measurements. | thread_ledger; job_ledger; waste_ledger | matched new and discarded thread totals in kg before normalization | coats-thread-measurement |
| `power_reconciliation` | workshop_electricity | For each shared interval add direct cohort kWh to residual shared kWh multiplied by the cohort's physically justified driver share among all users served by that shared load, including out-of-scope jobs. Sum across applicable intervals and normalize once. Document unexplained residuals and test sensitivity to alternative supported physical drivers when the share is material. | power_ledger; job_ledger | matched cohort electricity in kWh before normalization | ghgp-product-allocation |
| `reconcile_operating_lubricant` | new_defrix_no1_lubricant, discarded_defrix_no1_lubricant | For each machine or validated pool over the same accounting interval, reconcile opening usable oil plus documented additions against closing usable oil, unused returns, transfers to other pools and actual operating use. Verify the supported operating balance and record unexplained differences separately. Separate equipment initial fills already included elsewhere, recovered oil recirculating in the same stock and one-time supplier coverage. Attribute dedicated use directly. For shared equipment allocate the matched supply using an observed causal driver over all users served by that interval, such as measured sewing activity where comparable. Preserve a separate measured first-discard amount, its actual recipient and inventory of held or returned material. Stock difference, surface residue or lint alone establishes no emitted amount. Disclose missing balance or fate evidence. | supply_ledger; waste_ledger; job_ledger; matched lubricant stock, actual machine-use driver and receiving evidence | Attributable lubricant input and measured discard, in kg before normalization | juki-lockstitch-lubricant; ghgp-product-allocation |
| `waste_stock_balance` | discarded_polyester_thread, discarded_steel_needle, discarded_paperboard_tube, discarded_defrix_no1_lubricant | By physical stream, reconcile cohort generation to transfers out plus closing stock less opening stock, adjusting for documented returns, internal stream transfers and noncohort additions without counting the same material twice. Attribute shared residuals from measured contributions. Report unknown destination separately from unknown mass. | waste_ledger; supply_ledger; job_ledger | matched cohort residual mass by stream in kg before normalization | ghgp-product-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligible | accepted_repair | Keep a site trace from material and damage at intake through alignment, visual and gentle handling checks and documented handoff. Show cohort opening lengths and the distribution of garment classes and fabric weights where known. Separate materially different strata. | job_ledger, intake photos or equivalent record, material labels or specifications and signed or digitally closed acceptance |
| dq_measurement | seam_repair | Record sample selection, limits of resolution and calibration, uncertainty and actual representativeness of each driver. Disclose any unavailable quantitative range for materials, energy, rework and waste. A value below detection or a missing record requires an explicit coverage decision. Claim zero only with evidence of absence. | cohort records, meter checks, supplier specifications, calibration and waste receipts |
| dq_providers | seam_repair | Verify atomic flow identities, supplier scope and destination links before claiming complete dataset coverage. Keep missing identities, providers, measurements and unknown thread composition explicit. | provider data, waste custody and identity records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_output` | accepted_repair | Check one eligible original straight opening, the 10–100 mm intake measurement, both sound cotton plies, specified machine route, intact overlaps, continuous secured stitches without visible distortion, and same-garment handoff. Require exactly 1 item of service output per reference flow. | unsd-cpc3-87230; patagonia-open-seam |
| `validate_cohort_and_energy` | seam_repair | Match attempts, eligible intake-only jobs and rework to the intake cohort, deduplicate accepts, require a positive closed denominator and reconcile coverage across every relevant power and stock interval. Reject duplicated electricity or allocations missing the other users of the same shared resource. | ghgp-product-allocation |
| `validate_thread_and_residuals` | seam_repair | Reconcile thread retained and discarded, segregate removed original thread with unknown composition, check the tex conversion and actual packaging scope, and reconcile each waste path to a receiving record or an explicit gap. Check that new thread mass is neither duplicated nor netted against removed original thread. | coats-thread-measurement; ghgp-product-allocation |
| `validate_actual_machine_support` | Machine support supplies and witnessed fates | Check the actual machine, lubricant identity, use interval and reconciled shares across all users before posting an amount. Verify any separate discard at the actual receiver and keep supplier-covered operation, maintenance stock and any independently evidenced direct release distinct. Retain unresolved quantities or receiving paths. | juki-lockstitch-lubricant; ghgp-product-allocation |
| `validate_claims` | seam_repair | Report gaps in quantity, identity, provider or treatment as incomplete, with their consequences for reuse. Treat the acceptance check as evidence at handoff only. A durability claim or avoided-production estimate needs a separate supported study beyond this foreground profile. | patagonia-open-seam; ghgp-product-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground unit process representing a declared workshop and matched repair cohort |
| downstream_use | Use as a service input to an apparel maintenance scenario when the defect, repair route and acceptance conditions match. Apply a separately evidenced repair frequency in that study. |
| allowed_use | Site and period specific inventory per accepted single-seam repair, with matched providers and declared limitations |
| excluded_use | Average for all CPC 87230 services, durability or service-life guarantee, garment footprint, repairability rating, garment replacement proxy or avoided impacts claim |
| required_metadata | Reference qualifiers, accepted and attempted job counts, observation and closure dates, thread composition and method, kWh supply and attribution, provider and receiving scope, limitations and gaps |
| required_quality_disclosure | Intake-length band and observed distribution, cohort coverage and failures, sampling and meter precision, physical allocation sensitivity, missing identities, unavailable quantitative ranges and unknown destinations |
| update_trigger | Changed eligibility band, garments or seam type, thread or stitching configuration, throughput or job mix, shared meter drivers, supply or treatment, or new evidence about quantities and coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87230 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 470, subclass 87230. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Inclusion of repair of used textile garments and authority for the narrower classification relation |
| unsd-cpc3-structure | dataset | United Nations Statistics Division, CPC Version 3.0 Structure, 30 June 2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv | Official leaf and separate washing, cleaning and pressing subclasses |
| patagonia-open-seam | handbook | Patagonia and iFixit, Brittany McCrigler, How to Repair a Torn Seam in your Patagonia Clothing, guide 19464, steps 1–9. https://documents.cdn.ifixit.com/pdf/ifixit/guide_19464_en.pdf | Primary procedure for straight machine-restitching on the original seam line, overlap, securing and inspecting stitches |
| coats-thread-measurement | method_factor | Coats Group, Thread Consumption Guide, accessed 29 November 2026. https://www.coats.com/en/info-hub/thread-consumption-guide/ | Type 301 lockstitch, measured consumption method and dependence on thickness, stitch density and plies |
| ghgp-product-allocation | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapter 9, accessed 29 November 2026. https://ghgprotocol.org/product-standard | Subdivision and causal physical allocation principles. Used as method evidence for this foreground profile. |
| juki-lockstitch-lubricant | handbook | [JUKI DDL-8700-7 Instruction Manual, Specifications, PDF p. 43](https://juki.com/pub/media/wysiwyg/products/DDL-8700-7_SC920C_M92_manual.pdf#page=43) | Identifies JUKI New Defrix Oil No. 1 as one lubricant specified for compatible machines. Record actual supported use at the workshop. |
