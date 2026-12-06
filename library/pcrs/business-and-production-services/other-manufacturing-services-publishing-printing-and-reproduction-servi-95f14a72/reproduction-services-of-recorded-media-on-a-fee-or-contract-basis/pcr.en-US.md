---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.reproduction-services-of-recorded-media-on-a-fee-or-contract-basis
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract duplication of non-executable data onto CD-R

## 1. Scope and Applicability

Use this PCR when a customer commissions a fixed-site provider to make copies of a supplied, already approved non-executable data master for a fee. The customer or its rights holder retains ownership and usage rights in the intangible content. The provider has documented permission limited to fulfilling the order. The provider supplies premanufactured write-once multi-speed CD-R blanks of one documented type and stock specification per cohort. The delivered copy contains the same approved data and can be read on the contractually designated reader configuration. The service starts when the authorized master and production specification are accepted and ends at documented acceptance and physical handover at the site. The customer receives the physical copy under the service contract. The intangible rights remain with the original rights holder (`unsd-cpc3-recorded-media-2025`, `ecma-cdr-multispeed-2010`).

CPC 3.0 group 891 covers outsourcing with provision of intangible inputs and retained rights. Subclass 89123 includes reproduction from software and data masters on multiple types of media and separates audio and video production. This PCR covers a narrower data duplication route. Exclude executable or bootable masters, other recording media, audio and video content, content or software creation and editing, publishing (89110), standalone printing, labelling or prepress (89121 and 89122 as applicable), own-account recorded media production and retail, blank-medium manufacturing, off-site shipment after handover, and downstream use and end of life. Pressed CD-ROM replication is a separate physical route. Use ECMA-394 for the documented multi-speed CD-R type. If the agreed file layout uses ISO 9660, use the relevant ECMA-119 volume and file provisions as layout evidence and declare the edition and applicable interchange level. ECMA-119's CD-ROM conformance claim requires ECMA-130 physical conformity. File-layout evidence alone establishes neither that claim nor pressed-disc equivalence (`unsd-cpc3-recorded-media-2025`, `unsd-isic4-recorded-media`, `ecma-cdr-multispeed-2010`, `ecma-cdrom-1996`, `ecma-cdrom-file-2025`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.reproduction-services-of-recorded-media-on-a-fee-or-contract-basis |
| classification_refs | CPC 3.0 `89123`, narrower scope limited to the customer-authorized data duplication route in section 1 (`unsd-cpc3-recorded-media-2025`) |
| covered_products | Fee-based duplication of one customer-authorized non-executable data master onto premanufactured multi-speed CD-R blanks of one documented type and specification per cohort |
| excluded_products | Pressed replication, alternate media, executable and bootable masters, audio and video content, content creation, publishing, standalone printing or labelling, blank media manufacture, own-account production and retail, off-site shipment and subsequent use or disposal |
| representative_product | One uniquely identified, readable, content-matched recorded CD-R accepted and handed over under the contract |
| production_route | Rights and master intake, blank issue, recording, independent read-back and content comparison, on-site handover and residual reconciliation |
| market_state | Completed fee-based duplication service at documented acceptance and customer handover |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed contract duplication of an authorized non-executable data master onto one documented type of premanufactured CD-R |
| How much | 1 verified CD-R copy accepted and physically handed over |
| How well | The designated reader reads the actual recorded disc, and the read-back file set, sizes and contents match the approved master manifest. Meet the contracted layout, capacity and acceptance requirements where applicable. |
| How long or cycle | One completed duplication cycle within a closed order or traceable sublot, from authorized master intake through handover, including attributable failed attempts and repeat checks. |
| reference_flow_link | `completed_cdr_duplication_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract duplication service for an accepted non-executable data CD-R |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | fee order and authorization reference; retained content rights; site and cohort with observation dates; approved master version and content identity reference; payload byte count and declared file layout; blank CD-R type with supplier specification and nominal capacity and lot; designated reader and copy validation evidence; accepted count and handover record; stock and reject fates; energy meter and allocation scope |

Each unique released disc represents one service item. Record the customer's receipt of the disc in the handover and physical balance records as fulfillment of the same service. A separately sold recorded medium would be a different output. Payload bytes, nominal disc capacity, an attempted write, and an invoiced order are insufficient proxies for accepted service quantity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_unique_accepted_copies` | completed service | Number of items | Item(s) | Count distinct CD-Rs with a matching record for passing read-back, final acceptance and physical handover. Use per-disc identifiers or auditable nonoverlapping sublot counts with one-to-one verification evidence. Rechecks count once. Exclude failures, retained proofs, pending units and unhanded stock. |
| `close_disc_counts` | CD-R stock and fates | Number of items | Item(s) | Use one disc per item and reconcile the cohort by blank type and lot. Distinguish clean unused stock from physical rejects and from accepted copies. A partial write is a used disc. A reread or repeated verification of the same disc consumes no additional blank. |
| `measure_job_electricity` | reception workstation, recorder, reader and attributable support | Energy | kWh, MJ | Integrate measured kWh over the matched activity intervals for all attributable stages, including setup, failed recording, rechecks and essential shared support. Convert using 1 kWh = 3.6 MJ when reporting in MJ. Retain source readings and units. A device rating or advertised recording speed does not quantify consumption. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A fee order with documented authorization, an approved versioned non-executable master manifest and one specification of premanufactured CD-R blank available at the site |
| starting_condition_role | The master and permission are service prerequisites. Blank discs enter as supplied product inputs. |
| product_classification_scope | Contract data duplication through documented acceptance and physical handoff at the service site |
| recursive_input_rule | Keep staged content, work in progress, retries and internal custody movements within the same foreground order. Count actual external disc and waste exchanges once. |
| upstream_dataset_requirement | Link purchased blank CD-R production, electricity supply and attributable packaging once. Apply the declared study treatment to documented residual routing, and distinguish upstream blank production from on-site recording. |
| disclosure | State site, cohort and meter coverage, stock cutoffs, roles and rights, master identity and declared format, blank specification and lot, check and acceptance evidence, packaging, residual responsibilities and material gaps. Keep restricted content out of published datasets. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_order_rights` | master intake and release | Verify the customer's authorization and the rights holder's retained rights using the order record. Restrict the covered activity to the commissioned duplication and documented handover within the authorized scope. Keep content origination, editing, publishing, distribution rights, access circumvention and copying outside the authorization outside the route. | `unsd-cpc3-recorded-media-2025`, `unsd-isic4-recorded-media` |
| `boundary_cdr_operations` | site operations | Include authorized master intake and staging, blank issue, setup, recording, full read-back checks, rework and failed attempts, attributable packing, handling and residual segregation up to the handover gate. Segregate pressed CD-ROM, blank-disc production, unrelated activity and later customer use. | `ecma-cdr-multispeed-2010`, `ecma-cdrom-1996` |
| `boundary_residual_custody` | releases and rejects | Maintain separate records for accepted copies, readable copies pending handover, never-recorded stock, unrecorded damage, and fully or partly recorded rejects or proof discs. Record actual authorized recipient or treatment evidence and timing for each exit. Keep retained or unsettled units in custody stock and disclose their planned fate separately from observed treatment. | `ecma-cdr-multispeed-2010`, `eu-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `cdr_record_verify` | Authorized intake, CD-R recording and read-back | required | Every covered order | Master and order intake, blank stock, site electricity, read-back and attempt dispositions | 1 Item(s) reference flow |
| `cdr_handover` | Physical handover and residual routing | required | Every covered order | Accepted service count, packing and separate residual exits | 1 Item(s) reference flow |

The electricity card consolidates attributable electrical loads from intake through handover once. Internal order records include the master, intermediate content and custody checks. They establish applicability and traceability. Add separate atomic exchanges for other demonstrated material inputs or releases and identify their actual substances or articles and receiving compartments where relevant. Use observed zero only when the cohort evidence supports absence.

### Process: Authorized intake, CD-R recording and read-back (`cdr_record_verify`)

#### Inputs

##### Product flows

###### Premanufactured CD-R blank (`cdr_blank_input`)

Record the one documented multi-speed CD-R blank type by stock code and supplier lot. Net consumption includes blanks embodied in accepted copies and attributable spent or damaged blanks. Reconcile stock returned unused or carried over.

- Selected flow: Blank write-once multi-speed CD-R disc
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable net consumption per reference flow after stock reconciliation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ecma-cdr-multispeed-2010`

###### Site electricity (`cdr_site_electricity`)

Measure low-voltage electricity for the declared site supply. Include the attributable share used for intake, recording, read-back, rejected attempts, repeat checks, handover and essential support.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered electricity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

### Process: Physical handover and residual routing (`cdr_handover`)

#### Inputs

##### Product flows

###### Paper CD sleeve (`cdr_paper_sleeve`)

Record paper sleeves only where supplied for the same covered handover. Reconcile issued sleeves and unused returns. Describe any other actual packaging articles separately.

- Selected flow: Paper CD sleeve
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured net sleeve mass per reference flow when used.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

#### Outputs

##### Product flows

###### Completed CD-R duplication service (`completed_cdr_duplication_service`)

Count only readable content-matched discs with documented final acceptance and physical handover. Track the physical disc in the matched custody record.

- Selected flow: Contract duplication service for an accepted non-executable data CD-R
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-recorded-media-2025`, `ecma-cdr-multispeed-2010`

##### Waste flows

###### Unrecorded CD-R waste (`cdr_unrecorded_waste`)

Record damaged or unusable blanks confirmed unrecorded and transferred as waste. Track clean unused blanks returned to available stock separately as inventory movements.

- Selected flow: Discarded unrecorded CD-R disc
- Flow property / unit: Number of items / Item(s)
- Amount rule: Documented discarded unrecorded CD-R count per reference flow, with actual routing.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ecma-cdr-multispeed-2010`, `eu-pef-method-2021`

###### Recorded CD-R waste (`cdr_recorded_waste`)

Record failed, partly written, rejected or proof discs that contain recorded data and are transferred as waste. Document the actual authorized route or custody pending transfer.

- Selected flow: Discarded recorded CD-R disc
- Flow property / unit: Number of items / Item(s)
- Amount rule: Documented discarded recorded CD-R count per reference flow, with actual routing.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ecma-cdr-multispeed-2010`, `eu-pef-method-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_measured_load` | direct and shared electricity | Subdivide by job and measured equipment or circuit whenever practicable. Allocate indivisible electricity only using an observed causal driver, such as measured equipment-occupied minutes for comparable load states, retaining the full shared interval, all covered and unrelated activities, the driver total and the remaining unexplained amount. Disclose any material unresolved share and sensitivity. Prevent parent-meter and submeter overlap. | `eu-pef-method-2021` |
| `allocate_failed_attempts` | failed runs, repeated checks, proof copies and packaging | Attribute failures, setup and approved same-order repeat work to the commissioning cohort even when they yield no released copy. A failed written CD-R consumes a blank and replacement uses another. The same disc read twice still represents a single physical disc. Treat routine residuals through their evidenced fate. The physical handover associated with the fee completes the reference service and supplies no separate co-product credit. | `ecma-cdr-multispeed-2010`, `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cdr_order` | `cdr_record_verify` | Order authorization and master identity | Signed order and controlled intake record | order, authorized customer and rights holder, permitted copy count and recipient, master version, payload bytes, data layout, approved manifest reference and reader specification | Compare the approved manifest and order at receipt. Record the audit reference under controlled access. | order | every order and approved revision | intake through matched handover | specific service site and order | Preserve one authorized version and specification per matched cohort | signed authorization and traceable version history |
| `cp_cdr_disc` | `cdr_record_verify` | Blank stock and copy verification | Stock, attempt and read-back log | lot, type, stock code, opening and closing balances, issues, reversals, disc identifier, recording attempt, reader/configuration, test time, read-back result, manifest match and latest state | Track each physical disc through stock, attempts and verification. Read all agreed content back from the actual recorded copy and compare the file set, sizes and content digests with the approved manifest. | Item(s) | each issue, attempt, read-back and stock movement | opening cut through closing cut | specific order, site and disc type | Reconcile unique physical discs at the cohort level and normalize consumptions by accepted handover count | stock movement history, supplier technical specification and linked read-back results |
| `cp_cdr_power` | `cdr_record_verify` | Direct and shared electricity | Meter readings and equipment activity log | meter IDs and hierarchy, accuracy, timestamps, running and idle states, job and apparatus IDs, kWh, reading gaps and measured allocation drivers | Meter the workstation, recorder and reader circuit or validated equivalent power logger over matched intervals. Reconcile electrical support loads and prevent overlaps between directly metered and shared energy. | kWh | each matched interval | all attributable operation including setup, failures and handover support | recorded site meter boundary | Sum direct and allocated shared kWh and divide by accepted handover count | traceable meter data, mapping of devices and uncertainty assessment |
| `cp_cdr_release` | `cdr_handover` | Acceptances and actual exit fates | Signed handover and residual ledger | date, order, sublot or disc ID, read-back status, accepted count, held and reject count, recorded status, authorized recipient, residual custody or transfer and sleeve quantity | Match release to read-back records and close dispositions against the stock ledger. Retain measured sleeve mass where used and evidence of actual waste transfers. | Item(s), kg for sleeve mass | each handover or disposition change | cohort closure with unresolved fates identified | service site gate | Count unique handed-over and accepted copies once. Keep residual exits and held stock distinct. | acceptance evidence, stock reconciliation, scales and treatment receipt when available |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_cdr_order` | service denominator and attributable exchanges | N is the unique number of passing copies accepted and physically handed over in the matched cohort. Require N greater than zero. Divide each matched attributable exchange total by N. Finalize the cohort after all attributable attempts and exits are settled. If an auditable sublot closes while other copies remain on hold, carry their separately identified blank and energy burdens forward and disclose the split. Failed orders with no accepted output provide failure evidence without a per-copy result. | cohort acceptance, stock, meter and disposition totals | attributable electricity, material inputs and residuals per reference flow | `eu-pef-method-2021` |
| `reconcile_cdr_cohort` | disc balance per blank specification | Opening custody plus receipts must equal closing custody plus accepted handovers, actual waste exits, unused external returns and any other evidenced physical exit. Include unsent recorded stock in custody. Count a disc only once in its physical state at each cutoff, distinguish internal returns from external exits, and attribute only cohort consumption and losses. Record and resolve discrepancies before issuing the coverage result. | disc IDs, stock ledger, signed handover and exit evidence | signed count balance and net blank consumption | `ecma-cdr-multispeed-2010`, `eu-pef-method-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_cdr_rights_identity` | customer authorization and read-back | Require separate proof of right to copy, master identity and successful read-back of the actual media. Verify the complete agreed file set, sizes and content digests. SHA-256 under FIPS 180-4 is one evidence method for byte equality. Keep the raw master, payload and restricted logs in authorized custody and expose traceable audit references only. | controlled approval, approved master manifest, reader configuration and matched per-copy read-back and releases (`nist-secure-hash-2015`) |
| `dq_cdr_energy_fate` | amount coverage and receipt evidence | Report observation windows, coverage and meter uncertainty, direct and allocated energy, material capture, observed residual fates, and gaps. Any observed interval for energy, rejects or consumption must identify the meter and stock boundary, copy denominator, payload, batch size, medium and device configuration. Such intervals apply to the measured cohort. The cited sources supply no transferable energy, yield, waste or packaging ranges. | metering evidence, allocation reconciliation and matched material ledger (`eu-pef-method-2021`) |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_cdr_scope` | applicability and claimed route | Require a matching fee order and authorization, retained intangible rights, approved non-executable master, premanufactured multi-speed CD-R specification, and a named handover point. Treat other media, press replication and separately ordered production, publishing or labelling as out of scope. Check the actual configured file layout where contractually specified. | `unsd-cpc3-recorded-media-2025`, `ecma-cdr-multispeed-2010`, `ecma-cdrom-1996`, `ecma-cdrom-file-2025` |
| `validate_cdr_output` | accepted output | Require greater than zero accepted copies and trace each count to actual read-back of the designated content and accepted handover. Check the agreed complete file set and content comparison, verify identity against the specific master version, and exclude pending, rejected and duplicate observations. A recording-success flag or matching file names alone is insufficient. | `ecma-cdr-multispeed-2010`, `nist-secure-hash-2015` |
| `validate_cdr_balance` | accountable quantities | Verify count reconciliation on a matched physical cohort, one blank embodied per accepted copy, separately tracked used and unused disc fates, and consistent kWh and packaging quantities. Quantify shared energy on the same cohort and check that child meters, repeat reads and stock returns do not inflate totals. Missing authorization, a material unresolved balance, unverified release or materially incomplete energy coverage prevents a complete foreground result. | `ecma-cdr-multispeed-2010`, `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific foreground service process quantified per verified, accepted and handed-over CD-R |
| downstream_use | Service activity for a study with a compatible CD-R route, cohort and handover boundary |
| allowed_use | Link a documented service order to matching background supplies and evidenced residual treatment within the declared study scope |
| excluded_use | Pressed CD-ROM or other media equivalence, general recording benchmarks, assurance of publication rights, lifetime claims, retail or downstream media-use modelling |
| required_metadata | Reference qualifiers, order and cohort identifiers, stock and acceptance dates, meter coverage, actual sources of supply and outlet routing, and versioned authorized evidence references |
| required_quality_disclosure | Observation coverage, exclusions, allocation drivers, held or missing quantities, any uncertainty intervals with their conditions, and evidence-access limitations |
| update_trigger | Changed master class or payload configuration, blank type, reader or acceptance criteria, allocation driver, order size regime, outlet routing or gate |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-recorded-media-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 485–486, group 891 and subclass 89123](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Retained intangible rights, fee-based master duplication scope and exclusions |
| unsd-isic4-recorded-media | official_guidance | [UNSD, ISIC Rev. 4 class 1820, Reproduction of recorded media](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1820) | Independent activity cross-check for reproduction from existing data masters and separation from publishing and creation |
| ecma-cdr-multispeed-2010 | standard | [Ecma International, ECMA-394, 1st edition, December 2010, Chapter I §§ 1.1–1.2](https://ecma-international.org/publications-and-standards/standards/ecma-394/) | Physical write-once multi-speed CD-R and supported data recording scope |
| ecma-cdrom-1996 | standard | [Ecma International, ECMA-130, 2nd edition, June 1996](https://ecma-international.org/publications-and-standards/standards/ecma-130/) | Physical CD-ROM scope for distinguishing the separate read-only pressed route |
| ecma-cdrom-file-2025 | standard | [Ecma International, ECMA-119, 6th edition, December 2025, §§ 1–2](https://ecma-international.org/publications-and-standards/standards/ecma-119/) | Conditional file-layout evidence and scope of a formal CD-ROM conformity claim |
| nist-secure-hash-2015 | standard | [NIST, FIPS 180-4, Secure Hash Standard, August 2015](https://doi.org/10.6028/NIST.FIPS.180-4) | SHA-256 content-integrity evidence for full read-back comparison |
| eu-pef-method-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, §§ 3.2.1, 4.4.2, 4.5–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Declared reference basis, electricity subdivision, physical allocation and data-quality framework |
