---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.services-related-to-printing
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract prepress and colour proofing for sheet-fed offset printing

## 1. Scope and Applicability

This PCR covers fee or contract preparation of a customer's existing electronic layout for a declared CMYK sheet-fed offset printing condition. The provider receives the electronic layout and a production brief, prepares a press-ready PDF/X file, produces one physical contract colour proof on an off-press aqueous inkjet proofer, and releases the accepted file and corresponding proof together as one service. The customer owns or controls the input rights and authorizes processing for the order. The provider acquires no ownership or retained usage rights. The contract covers one agreed proof form and one final accepted proof sheet. Declare the layout specification and pages represented on the form.

The UNSD explanatory notes distinguish outsourced processing of intangible inputs in Group 891 and include electronic data preparation, composition and combining text and images to make a reproducible original under Services related to printing. The proof is the agreed colour reference for that original. This is one route within that subclass. The ISO/TC 130 workflow separates file preparation and proofing from printing. ISO 12647-7 specifies proofing from digital data to simulate a defined printing condition. Fogra documents proof control strip measurement and the accompanying status information. [Sources: `unsd-cpc3-89122`, `iso-tc130-print-guidelines-2024`, `iso-12647-7-2016`, `fogra-contract-proof-creation`]

Exclude separately contracted publishing, editorial content origination or rights exploitation, production printing, recorded-media reproduction, standalone photo printing, plate making, binding and finishing, proof-only and screen-proof services, validation prints, and jobs requiring multiple distinct proof forms or multiple final accepted proof copies. CPC 3.0 classifies contract publishing, production printing and recorded-media reproduction separately as 89110, 89121 and 89123. Merchant sales of printed goods, run paper and ink, distribution, final use and disposal of printed goods, and the customer's use and disposal of the accepted proof are outside this foreground gate. The tangible proof accompanies the service as acceptance evidence. Model its production resources in this service and retain the proof handoff record.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.services-related-to-printing |
| classification_refs | CPC 3.0 89122 (narrower) |
| covered_products | Contract preparation of a customer's existing layout to an accepted press-ready PDF/X file and matching off-press physical colour contract proof for a declared CMYK sheet-fed offset condition |
| excluded_products | Publishing, production printing, recorded-media reproduction, plate making, finishing, standalone photo printing, merchant printed goods, file-only, soft-proof and proof-only services, and multiple final proof form or accepted-copy jobs |
| representative_product | One accepted service job with a uniquely identified PDF/X revision and its corresponding accepted hard-copy contract proof sheet |
| production_route | Electronic layout intake and rights check → file preparation and recorded preflight → off-press inkjet contract proof and measured colour check → release of matched accepted file and proof |
| market_state | Completed contract prepress service at the documented customer or authorized printer handoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Prepare one customer layout for one declared CMYK sheet-fed offset condition and deliver the qualifying file and colour proof together |
| How much | One unique completed and accepted prepress job with one final PDF/X file and one accepted physical proof sheet of the agreed proof form |
| How well | The final file passes the agreed preflight profile, including the job's specified page geometry, bleed, font embedding and colour output intent checks where applicable. The matching proof simulates the declared printing condition and passes the recorded ISO 12647-7 criteria under the specified measurement condition. Retain the measured Fogra MediaWedge CMYK V3.0 evaluation or equivalent documented control-strip evidence for the applied test. |
| How long or cycle | One job cycle from electronic intake to acceptance and handoff, including attributable revisions and repeat proofs. Track site residuals through first documented transfer or reconciled closing stock. |
| reference_flow_link | `accepted_prepress_job` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted contract prepress service for sheet-fed offset printing |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Site and reporting period, unique job and contract key, processing authority and rights disposition, final file revision or checksum and PDF/X conformance, agreed preflight profile and release record, declared sheet-fed offset condition and characterization or ICC output profile, page count and finish size, proof form and net proof dimensions, proofer and proof substrate, proof revision and measured control-strip result with measurement condition, acceptance date and authorized recipient |

Record the qualifiers in dataset metadata or linked controlled records. Keep customer artwork and identities in authorized files and use stable pseudonymous keys in shared inventory. Pages, proof area, file size and eventual print run quantity describe the job or a measured driver. The released job is the counted service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_completed` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one unique job only after both the press-ready file and the matching proof pass and are released. Deduplicate revision tickets, replacement files, proof attempts and repeated transmissions under that job. |
| `electricity_basis` | studio_electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | Retain measured kWh by nonoverlapping device and site interval. If the linked provider dataset requires MJ, multiply kWh by 3.6 and retain the raw reading and conversion. |
| `proof_mass_basis` | coated_proof_paper, rejected_proof_paper, proof_paper_offcuts | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh net mass or use the actual consumed area in m² times verified substrate grammage in g/m² divided by 1,000 for unprinted stock. Retain counts, area and mass separately. Tare rejects and weigh printed residuals as generated. |
| `ink_mass_basis` | proof_ink_cyan, proof_ink_magenta, proof_ink_yellow, proof_ink_black, liquid_inkjet_waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use net ink or waste mass. Convert g to kg by dividing by 1,000. Convert a documented volume only with a measured or supplier-verified density for that material. Retain consumed ink and discharged waste as distinct observations. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The provider receives an identified customer electronic layout with the brief, documented processing authority, one planned proof form and the intended sheet-fed offset condition. |
| starting_condition_role | foreground_start |
| product_classification_scope | Contract preparation and acceptance of one matched press-ready digital file and off-press contract proof |
| recursive_input_rule | Declare any subcontracted constituent proof or file-preparation activity at its actual gate. Link its compatible inventory once and remove duplicate foreground burdens. Fully brokered jobs or unverifiable gates fall outside this site dataset. |
| upstream_dataset_requirement | Link actual electricity, proof paper, ink and other foreground supplies to their compatible provider records. Link attributable downstream residual transport and treatment once where modelled beyond the declared site gate. Record missing identities, providers or routes as coverage gaps. |
| disclosure | Declare customer input rights, service site and release window, job configuration and printing condition, file-to-proof release gate, included utilities and supplies, stock and waste treatment, shared load drivers, and separate capital or transport modules when modelled. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `job_gate` | `offset_prepress` | Include intake review, file preparation and correction, preflight, raster processing for the proof, proof setup, printing and measurement, necessary retries and controlled delivery of the accepted version pair. End at documented file and proof handoff. Exclude carrier transport after handoff, downstream plate exposure, press make-ready and the production run. | unsd-cpc3-89122, iso-tc130-print-guidelines-2024, iso-12647-7-2016 |
| `rights_and_handoff` | `accepted_prepress_job` | Establish authority for the submitted file and absence of retained provider usage rights. Link the customer layout and revision history as custody and specification records. Customer content creation and pre-existing file burdens lie upstream of this gate. Attribute proof materials and labour-related device operation to the covered service. | unsd-cpc3-89122, iso-tc130-print-guidelines-2024, ghg-product-inventory |
| `operating_loads` | `offset_prepress` | Account for attributable workstation, display, local job-processing and proof-device electricity, measurement-device loads and evidence-backed shares of setup, calibration and standby. Trace other material foreground resources separately. Declare separate capital scenarios when applicable. | fogra-contract-proof-creation, ghg-product-inventory |
| `residual_gate` | `rejected_proof_paper`, `proof_paper_offcuts`, `liquid_inkjet_waste` | Include on-site segregation and storage. Reconcile first transfers or substantiated closing stock to the job or pool. Verify the receiving route before linking handling and treatment and keep observed direct environmental releases as separate supported elementary exchanges. | ghg-product-inventory |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| offset_prepress | Contract offset prepress, off-press proof and release | required | Identified electronic layout, authorized processing, intended CMYK sheet-fed offset condition and matched file and physical proof acceptance | foreground_production | per reference flow |

### Process: Contract offset prepress, off-press proof and release (`offset_prepress`)

#### Inputs

##### Product flows

###### Attributable studio electricity (`studio_electricity`)

Meter workstation, display, local job processing, proofing and colour measurement. Keep directly measured device subtotals and any supported share of setup, calibration or standby in the site ledger.

- Selected flow: Low-voltage studio grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum attributable device and residual pool electricity once for the provider, including linked repeat work.
- Value mode: Calculated from foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Coated inkjet proof paper (`coated_proof_paper`)

Identify the actual paper grade and batch approved for the proofing system and declared condition. Keep the downstream press substrate specification distinct from the proof paper consumed here.

- Selected flow: Coated inkjet contract proof paper
- Flow property / unit: Mass / kg
- Amount rule: Use net proof stock consumed for accepted, trial, calibration and repeated sheets attributable to the cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iso-12647-7-2016`, `fogra-contract-proof-creation`

###### Cyan proof ink (`proof_ink_cyan`)

Identify the actual cyan ink formulation and cartridge or reservoir in the proofing system. Include attributable purge losses for this ink.

- Selected flow: Cyan aqueous inkjet proof ink
- Flow property / unit: Mass / kg
- Amount rule: Use actual net cyan ink consumption established by a verified channel counter or tare-corrected reservoir or cartridge records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Magenta proof ink (`proof_ink_magenta`)

Identify the actual magenta ink formulation and cartridge or reservoir in the proofing system. Include attributable purge losses for this ink.

- Selected flow: Magenta aqueous inkjet proof ink
- Flow property / unit: Mass / kg
- Amount rule: Use actual net magenta ink consumption established by a verified channel counter or tare-corrected reservoir or cartridge records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Yellow proof ink (`proof_ink_yellow`)

Identify the actual yellow ink formulation and cartridge or reservoir in the proofing system. Include attributable purge losses for this ink.

- Selected flow: Yellow aqueous inkjet proof ink
- Flow property / unit: Mass / kg
- Amount rule: Use actual net yellow ink consumption established by a verified channel counter or tare-corrected reservoir or cartridge records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Black proof ink (`proof_ink_black`)

Identify the actual black ink formulation and cartridge or reservoir in the proofing system. Include attributable purge losses for this ink.

- Selected flow: Black aqueous inkjet proof ink
- Flow property / unit: Mass / kg
- Amount rule: Use actual net black ink consumption established by a verified channel counter or tare-corrected reservoir or cartridge records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Deionized water for proofer maintenance (`proofer_cleaning_water`)

Use this exchange only where the device uses and the site records externally supplied deionized water. Describe each other actual cleaning formulation as a separate exchange.

- Selected flow: Deionized water
- Flow property / unit: Mass / kg
- Amount rule: Use net water issued and consumed for attributable maintenance and cleaning.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

#### Outputs

##### Product flows

###### Accepted offset prepress job (`accepted_prepress_job`)

The matched final file and physical proof leave together as a single accepted service. The customer layout remains an intangible input under documented processing authority.

- Selected flow: Accepted contract prepress service for sheet-fed offset printing
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-89122`, `iso-tc130-print-guidelines-2024`, `iso-12647-7-2016`

##### Waste flows

###### Discarded printed proofs (`rejected_proof_paper`)

Include discarded setup, calibration, rejected and superseded printed sheets attributable to the covered route. Track retained or accepted proof sheets separately in the proof ledger.

- Selected flow: Discarded printed contract proof paper
- Flow property / unit: Mass / kg
- Amount rule: Use measured tared printed paper mass reconciled to stock, attributable generation and recipient transfer.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Unprinted proof paper offcuts (`proof_paper_offcuts`)

Record actual unprinted stock loss. Separate this from printed proof waste in the material ledger. Combine quantities only if a verified common receiving flow requires it, with the components traceable.

- Selected flow: Discarded unprinted coated proof paper offcut
- Flow property / unit: Mass / kg
- Amount rule: Use measured net offcut mass or the supported actual-area conversion for unprinted material.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Captured liquid inkjet waste (`liquid_inkjet_waste`)

Record the actual segregated liquid removed from the proofer's purge tank. Where the device instead captures waste in a pad, specify that observed solid waste separately.

- Selected flow: Waste liquid from aqueous inkjet proofer purge tank
- Flow property / unit: Mass / kg
- Amount rule: Use tared net waste liquid mass or convert measured volume using verified density. Reconcile tank stock and documented transfers.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Discarded proof ink cartridge (`empty_proof_ink_cartridge`)

Track spent cartridges sent to a waste receiver. Record reusable cartridges returned to a supplier in the custody ledger and keep residual ink in the cartridge out of the purge tank quantity.

- Selected flow: Discarded aqueous inkjet proof ink cartridge
- Flow property / unit: Mass / kg
- Amount rule: Use actual net mass of discarded cartridges with contained residual ink. Deduct container tare and separate verified returns.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

Add any other material observed exchange as an individually specified flow, including any additional actual proof ink channel, proof handoff packaging or maintenance consumable. Document a supported absence, measured zero and missing data separately. These sources establish workflow and acceptance, and the record supplies no default ranges for energy, ink, proof stock, retries or waste.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_job_revisions` | `offset_prepress` | Separate unrelated bundled work before attribution. Assign file corrections, proof failures, extra test sheets and retries preceding handoff to their parent job using the complete revision history, including both provider rework and in-scope client revisions. Trace post-release corrections for the same obligation to the original job, repeat the affected checks, obtain acceptance of the revised pair when it changes, and restate the same job if already reported. Count a new job only for a distinct contracted deliverable with its own qualifying acceptance. Keep declined, cancelled and open jobs in separate matched outcome ledgers and disclose their loads and counts with the accepted-job profile. | ghg-product-inventory, iso-tc130-print-guidelines-2024 |
| `shared_operating_pools` | `studio_electricity`, `coated_proof_paper` | Subdivide and directly measure wherever possible. Remove every separately attributed amount from its parent pool before allocating the remainder. For each device or setup pool distribute only with a documented physical driver such as load-weighted occupied time for device electricity or attributable proof-device use for shared calibration materials. Include all users in the same interval, including unsuccessful jobs and other routes. Record any separate idle or nonservice load and report an unresolved remainder where no reliable driver exists. Use no downstream press-run quantity or sales value as a default driver. | ghg-product-inventory |
| `single_service_output` | `accepted_prepress_job`, `rejected_proof_paper`, `proof_paper_offcuts`, `liquid_inkjet_waste`, `empty_proof_ink_cartridge` | Assign service burdens once to the released file-and-proof job. The proof is part of that output and the submitted layout remains a customer input. Record the quantities and destinations of residual transfers. Any recovery allocation or avoided-burden scenario uses a separately declared boundary and supporting evidence. | unsd-cpc3-89122, ghg-product-inventory |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these site ledgers to collect and audit quantities. Verify the exact exchange identity before assigning formal exchange-level collection links.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job | offset_prepress | Job, authority and release | work_order | Job and contract key, scope and rights disposition, input and final revision keys, timestamps, layout dimensions and pages, statuses, recipient and both handoff confirmations | Link intake, production brief, execution and acceptance records. Trace all revisions and identify the unique release. | Item(s) | Each job and status change | Declared release period plus complete linked job histories | Named prepress site and controlled handoff | Count unique accepted jobs and retain separate outcome counts and each matched job's full attempt history. | Contract or work order, rights record, revision crosswalk, client or authorized printer acceptance and handoff logs |
| cp_file_proof | offset_prepress | File preflight and proof verification | quality_record | Final file hash or revision, PDF/X conformance, preflight profile and result, declared print condition and characterization or ICC output profile, proof ID and represented pages, area, substrate batch, device, measured control-strip result, stated tolerances, measurement condition and sign-off | Match proof rendering to the identified approved file revision and intended condition. Retain the file preflight report, strip evaluation and final acceptance. | Item(s), m², job-defined colour test units | Each file candidate, proof attempt and release | Full attempts through qualifying release and linked later corrections if attributable | Named site, declared proof system and authorized accepting party | Link one conforming accepted file and one final accepted sheet to each qualifying job. Classify all other sheets by use, retention or disposition. | Preflight output, proof status line and instrument report, target characterization, calibrated instrument record, sign-off |
| cp_energy | offset_prepress | Device and shared-load electricity | meter_record | Job or pool key, device and mode, meter, time interval, measured kWh or measured power and duration, pool parent meter, drivers by all users, idle status | Read meters for actual device loads. Where energy is derived from measured power and observed mode duration, retain sampled loads, frequencies and any missing modes. Reconcile device subtotals against nonoverlapping site pools. | kWh, W, h, driver units | Each device run or sampled mode and every parent meter interval | Matched full job activity plus complete underlying shared-load intervals | Named workstation, job processing, proofer, measurement devices and site meter | Sum direct kWh and supported residual shares for matched eligible jobs. Preserve mode subtotals and uncovered load. | Meter and instrument checks, time logs, pool-to-device reconciliation and verified provider |
| cp_material | offset_prepress | Net proof stock, ink and maintenance materials | material_record | Attempt and job or pool key, paper grade and batch, area or sheet count, grammage, stock and tare, ink type and channel, cartridge or reservoir records, cleaner identity, counters and instrument checks | Reconcile issues, returns and stocks to device usage. Weigh or use verified channel consumption and actual area with verified grammage where permitted. Keep maintenance, calibration and rejected output linked to the job or pool. | kg, m², Item(s) | Every attempt, stock movement, batch or attributable pool interval | Actual event history plus complete material pooling windows | Named stockroom, workstations and proof equipment | Sum net material by specific identity for each matched job or supported pool share. Reconcile stock and retain proof output counts separately. | Weighing and tare records, validated per-channel counters, substrate records, supplier evidence and stock reconciliation |
| cp_residuals | offset_prepress | Physical proof and residual disposition | transfer_record | Job, proof or pool key, accepted and retained sheets, residual stream, tare and net mass, opening and closing stock, recipient, route and transfer date | Segregate observed residuals, weigh and reconcile to treatment transfer or closing stock. Record the accepted proof as part of the service handoff. | kg, Item(s) | Every proof attempt, stock movement or transfer batch | Actual generation through transfer or reconciled closing stock | Proof site and documented receiving parties | Report attributable generation by stream and destination. Reconcile stock-adjusted transfers and avoid repeated counts from later transfer records. | Scale and stock records, release record, transfer receipts and receiving treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_normalization` | all inventory rows | Divide each matched cohort exchange total by the positive number of unique accepted and released jobs once. Select jobs by release date and include their full attributable histories even across reporting boundaries. Retain unsuccessful and open jobs and their direct loads separately. Allocate shared quantities on the complete underlying pool before choosing cohort shares. | cp_job, cp_file_proof, cp_energy, cp_material, cp_residuals | Exchange quantity per reference flow | ghg-product-inventory |
| `device_electricity` | studio_electricity | Prefer metered energy. For a documented mode with measured mean power in W and observed duration in h, multiply and divide by 1,000 to obtain kWh. Subtract all separately measured electricity from its matched parent interval and add only the cohort's causal share of the remainder to the matched direct amounts. Investigate a negative residual or inconsistent intervals before reporting. | cp_job, cp_energy | Reconciled attributable electricity before normalization | ghg-product-inventory |
| `proof_stock_balance` | coated_proof_paper, rejected_proof_paper, proof_paper_offcuts | Reconcile net paper issues to accepted, retained, discarded and unused returned quantities on a consistent area or sheet basis. Account for the offcut area without counting it again in finished pieces. Preserve printed residual net mass as measured and don't infer dry paper mass from wet ink mass. | cp_file_proof, cp_material, cp_residuals | Matched consumed stock and distinct waste quantities | ghg-product-inventory |
| `material_and_residual_balance` | proof_ink_cyan, proof_ink_magenta, proof_ink_yellow, proof_ink_black, proofer_cleaning_water, liquid_inkjet_waste, empty_proof_ink_cartridge | Reconcile net ink used for proofs and purge by channel against purchases and stock movement. Reconcile discharged waste plus closing stock less opening stock after identifying outside additions. Track residual ink in discarded cartridges separately. Resolve discrepancies before assigning pool shares. | cp_job, cp_material, cp_residuals | Matched material consumption and waste generation by identity | ghg-product-inventory |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_job_integrity | accepted_prepress_job | Verify the final file revision, proof identifier, printing condition, measured proof result and documented authorized acceptance as a single release. Record each superseded or failed attempt without creating a second service unit. | Contract, preflight report, proof status line, instrument record and acceptance handoff |
| dq_matched_basis | offset_prepress | Record site, period and relevant configuration, complete job histories, nonoverlapping meter pools and supported allocation drivers. Keep comparable cohorts by intended condition and job or proof configuration where these materially affect burdens. | Timestamped ledgers, instrument checks, allocation worksheet and assessed sample coverage |
| dq_unavailable | offset_prepress | Distinguish evidence-supported absence, measured zero and unknown. Disclose missing or incompatible exchange identities, measurements, linked providers, destinations or representativeness. State and justify any included substitute data and assess its materiality. | Coverage report, source lineage, substitution and sensitivity record if applicable |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_scope` | `offset_prepress` | Confirm the outsourced electronic layout, processing authority, lack of retained usage rights, intended sheet-fed offset condition and physical off-press proof. Identify excluded printing, publishing and goods activities and verify that the foreground excludes them. | unsd-cpc3-89122, iso-tc130-print-guidelines-2024 |
| `validate_acceptance_pair` | `accepted_prepress_job` | Verify that the final pass result of the agreed preflight profile belongs to the same revision printed for the accepted proof. Compare the file output intent and proof status line against the declared condition. Verify proof material and device, the measured control strip against the declared applicable ISO 12647-7 tolerance criteria, and the authorized release. Absent pass evidence or mismatched file and proof leaves the job out of the accepted count. | iso-tc130-print-guidelines-2024, iso-12647-7-2016, fogra-contract-proof-creation |
| `validate_reconciliation` | `offset_prepress` | Check a unique positive matched accepted count, exactly one reference service per matching release, allocated shared pools without overlaps, consistent units, full rework histories and stock-adjusted residual reconciliation. Flag incomplete meter or material evidence and failed reconciliation as unresolved. | ghg-product-inventory |
| `validate_linkage_limits` | `offset_prepress` | Independently verify native reference flow identity and count-property compatibility and check provider and treatment links. Report missing factual evidence or unresolved identities as incomplete for linked dataset use. A machine check cannot establish colour conformance, rights disposition or scientific approval. | ghg-product-inventory, iso-12647-7-2016 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site- and cohort-specific gate-to-gate inventory of accepted sheet-fed offset contract prepress jobs with off-press hard-copy proof |
| downstream_use | Model a distinct prepress service input for a documented downstream printing process when the handoff and condition match. Ensure the printer dataset excludes any overlapping prepress burden. |
| allowed_use | Site analysis and linked production models for demonstrably comparable contract scope, proof form, quality criteria, printing condition and service gate |
| excluded_use | Finished printed goods, production-press make-ready and runs, publishing or rights value, standalone proof printing, automatic conversion to burden per copy, and claims of Fogra certification or product-standard conformance |
| required_metadata | Reference qualifiers, equipment and site period, proof and preflight criteria, acceptance and traceability evidence, job cohorts and revision attribution, measured loads and drivers, material identities and residual destinations |
| required_quality_disclosure | Measured and allocated shares, evidence coverage, unresolved flow or provider identities, excluded modules, failure outcomes, evidence source and representativeness, and available uncertainty information |
| update_trigger | Material change to proof or file scope, software/profile or printing condition, acceptance criteria, equipment, allocation pools, receiving treatment or measurement coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-89122 | official_guidance | UNSD Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, pp. 485–486. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Intangible input and retained-rights criterion, electronic data preparation and reproducible originals, and adjacent service boundaries |
| iso-tc130-print-guidelines-2024 | official_guidance | ISO/TC 130, Guidelines for using print production standards, version 2, January 2024, Workflows, pp. 14–19, Table 5 and Prepress stage. https://committee.iso.org/files/live/sites/tc130/files/Resources/Guidelines%20for%20using%20print%20production%20standards%20v2%20Jan%202024.pdf | Preflighted press-ready files, exchange format, intended offset condition, proofing and production-stage separation |
| iso-12647-7-2016 | standard | ISO 12647-7:2016, Process control for proofing from digital data, scope and abstract. https://committee.iso.org/standard/66426.html?browse=tc | Hard-copy digital proof simulating a specified printing condition and applicable quality criteria |
| fogra-contract-proof-creation | extension_guidance | Fogra Research Institute for Media Technologies, Contract Proof Creation, requirements and test procedure. https://fogra.org/en/certification/prepress-technology/contract-proof-creation | Proof substrate and status record, measured Fogra MediaWedge and comparison against the declared specification |
| ghg-product-inventory | standard | WRI and WBCSD Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/product-standard | Site evidence, boundary and data quality documentation, process subdivision and causal allocation |
