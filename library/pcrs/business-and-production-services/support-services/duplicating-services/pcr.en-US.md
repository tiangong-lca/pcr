---
pcr_id: pcr.business-and-production-services.support-services.duplicating-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Commercial photocopying of existing paper documents

## 1. Scope and Applicability

This PCR covers one job in which a commercial copy shop receives existing paper documents from a client, reproduces them as physical paper copies at a specified site and hands over the agreed deliverable with documented client acceptance. Copying includes capturing the originals on the copier, setting up the run, reproducing the specified sides, arranging sheets into the requested order and checking the completed copies. An internal digital image used only to drive the paper-to-paper reproduction is part of the job.

CPC 3.0 subclass 85932, Duplicating services, includes photocopying, blueprinting and other forms of duplication outside printing. This PCR covers its narrower physical photocopying service. Exclude blueprinting, printing from a client-supplied digital file or producing a new printed edition, standalone scanning or OCR, creating or editing content, transcription, archival indexing and numbering, standalone binding and tabbing, mailing, courier service and client transport. If services are sold together, use this PCR only when records separate the copying deliverable and its resources. [Source: `unsd-cpc3-duplicating`]

A U.S. Comptroller General decision records a government field office giving a commercial shop existing mixed-format files for photocopying. The vendor returned the first copy to the field office for the client's own numbering and indexing and subsequently completed additional copies. The decision concerns disputed procurement and payment. The case substantiates the physical document transfer and copying activity. Two federal court records separately document paid commercial photocopying with itemized binder and tab charges, and paper copies delivered to specified recipients with separately identifiable assembly requirements. Those records establish service separation and do not identify the source medium of each job. None provides a technical acceptance log, verified material quantities or factors for a foreground dataset. [Sources: `gao-blm-photocopying`, `usdc-commercial-copy-receipt`, `usdc-paper-copy-delivery`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.duplicating-services |
| classification_refs | CPC 3.0 85932, Duplicating services. This PCR covers the narrower paper-original to paper-copy service. |
| covered_products | Independently identifiable commercial photocopying jobs on existing client-supplied paper originals delivered as accepted paper copies |
| excluded_products | Blueprinting, digital-file printing, independently delivered digitization or OCR, content creation or editing, archival indexing or numbering, separate binding or tabbing, mailing, courier service and client transport |
| representative_product | One accepted job delivering ordered and legible paper copies of an existing client-supplied set, including a mixed-size set if its specifications and material use can be reconciled |
| production_route | Receive physical originals and copy specification → set up and photocopy → check or redo → hand over accepted copies at the provider gate and reconcile custody of originals |
| market_state | Completed external photocopying service with an agreed specification and identifiable acceptance at the defined handover gate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the agreed paper reproductions of an existing client-supplied paper document set |
| How much | One completed and accepted job, with the complete number of sets, physical sheets and reproduced sides agreed for that job |
| How well | Reconcile set count, sheet order, size, stock, simplex or duplex layout and colour mode to the order. Check legibility, completeness and reproduction scale or cropping where specified. Link traceable client acceptance to the checked handover. |
| How long or cycle | From receipt of the originals and the job specification through handover and recorded acceptance. Link any later corrective run that resolves a rejection to the original job. |
| reference_flow_link | `accepted_copy_job` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commercial photocopying job |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous job key, copy site and period, paper original route, number of sets, sheet counts and reproduced side counts by size and stock, stock basis weight, simplex or duplex and colour mode, any reproduction scale or cropping requirements, rework and waste disposition, checked handover and client acceptance |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `job_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Record one eligible output for the unique completed job from cp_job. Replacement runs and separate pickup events under the same job add zero outputs. |
| `copy_counts` | accepted_copy_job, copy_paper, copy_paper_waste | Physical sheet count and reproduced side count | sheet, reproduced side | A sheet is one physical piece of paper. A reproduced side is one side carrying the copied image. Retain blank reverse sides, blank separators, test sheets, rejected sheets and accepted copied sheets in separate count fields where used. Count both reproduced sides of a duplex copied sheet if both carry the copied image. Reconcile machine counter definitions, including large-format or colour clicks, before using them. |
| `copy_stock_mass` | copy_paper, copy_paper_waste | Mass | kg | Record actual sheet dimensions and basis weight by stock. Use measured mass or convert reconciled counts by stock using recorded sheet area in m² and basis weight in g/m², then divide by 1000 to obtain kg. Weigh cut, torn, mixed or otherwise nonstandard scrap when counts and original sheet area cannot represent it. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | At the provider gate, receive existing physical paper originals and a copy order defining the expected paper deliverable |
| starting_condition_role | foreground_start |
| product_classification_scope | Provider-side physical reproduction and accepted handover of copies of client-supplied paper originals |
| recursive_input_rule | Treat the original documents as client-owned material already in existence. Track custody and return without charging the production of the original paper or content to the copy service. Identify resources actually added in the current job, including setup and corrective runs. |
| upstream_dataset_requirement | Match included paper, power, consumables, equipment use and waste treatment to the supplier, technology, region and activity period. Reconcile service bundles and separately recorded exchanges so each burden is included once. |
| disclosure | Report provider gate, input medium, copy technology, order specifications, handover and acceptance, material and energy coverage, spoilage and treatment, shared-resource drivers and exclusions. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_copying` | Include receiving and checking the existing paper originals, setup, incidental image capture, reproduction, ordering the copies to the agreed sequence, inspection, repeat work and handover at the provider's copy site. Exclude independently identifiable document preparation, newly printed editions, binding or tabbing, mailing and onward transport. Exclude the original documents’ prior production and the later use or disposal of the originals or accepted copies. | `unsd-cpc3-duplicating` `gao-blm-photocopying` `usdc-paper-copy-delivery` |
| `boundary_resources` | Include the actual upstream supply of job-attributable paper, electricity and consumables, plus material equipment and facility shares and treatment of wastes generated by the copy job. If someone other than the provider supplies copy stock, record the actual material once and identify which inventory carries its upstream production. Distinguish the returned original from paper consumed and waste generated by reproduction. | `ghgp-product-standard` |
| `boundary_handover` | Match the checked physical delivery and any later acceptance confirmation to the same order. Partial handovers and defective runs stay linked to that order. Keep cancelled or wholly rejected jobs in the record with zero eligible output. For a representative cohort, include attributable unsuccessful work of comparable closed jobs and disclose cohort criteria. | `gao-blm-photocopying` `usdc-paper-copy-delivery` `ghgp-product-standard` |

## 6. Process Inventory Structure

Use one foreground process with receiving, setup, copying, quality check, corrective work and handover recorded as phases. The copies are the physical deliverable embodied in the reference service. Use the delivery and paper balance to record their quantities without assigning the paper a separate saleable co-product. Track originals in a custody record. Split stock grades, toner colours and actual waste routes where they correspond to distinct exchanges. Record material items beyond the named cards as individual exchanges, such as an ink cartridge if that is the actual printing mechanism within the copier, a replacement drum, a cleaning agent or an evidenced direct release to air. Distinguish demonstrably absent exchanges from unmeasured ones.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| document_copying | Reproduce and hand over existing paper documents | required | One closed paper-to-paper copy order with a checked physical deliverable and client acceptance | foreground_production | per reference flow |

### Process: Reproduce and hand over existing paper documents (`document_copying`)

#### Inputs

##### Product flows

###### Blank copier paper feed (`copy_paper`)

Record the actual blank copier paper fed into the job, including test and defective output. Use one stock identity per exchange and preserve size and basis weight in the paper balance.

- Selected flow: Blank cut-sheet copier paper
- Flow property / unit: Mass / kg
- Amount rule: Blank paper mass consumed per reference flow from cp_paper.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghgp-product-standard`

###### Copier and site electricity (`copy_electricity`)

Capture run, setup, job-attributable standby and any material shared site electric load using matched records.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured and attributed electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product-standard`

###### Black toner supplied in cartridges (`black_toner`)

Use this row when the copier uses black dry toner. Match the unit to the cartridge inventory and apportion partial consumption. Declare whether the shell and manufacture are within that inventory.

- Selected flow: Black dry toner cartridge
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed cartridge fraction per reference flow from cp_toner.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_toner`
- Sources: `ghgp-product-standard`

###### Cyan toner supplied in cartridges (`cyan_toner`)

Record cyan cartridges when the copier uses cyan dry toner.

- Selected flow: Cyan dry toner cartridge
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed cartridge fraction per reference flow from cp_toner.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_toner`
- Sources: `ghgp-product-standard`

###### Magenta toner supplied in cartridges (`magenta_toner`)

Record magenta cartridges when the copier uses magenta dry toner.

- Selected flow: Magenta dry toner cartridge
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed cartridge fraction per reference flow from cp_toner.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_toner`
- Sources: `ghgp-product-standard`

###### Yellow toner supplied in cartridges (`yellow_toner`)

Record yellow cartridges when the copier uses yellow dry toner.

- Selected flow: Yellow dry toner cartridge
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed cartridge fraction per reference flow from cp_toner.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_toner`
- Sources: `ghgp-product-standard`

###### Copier production share (`copier_share`)

Include material machine manufacture using an evidenced operating-life basis or a reconciled period share. Account separately for actual repair and replacement exchanges and check for overlap with leased or vendor-supplied inventory.

- Selected flow: Document photocopier
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed equipment production item fraction per reference flow from cp_copier.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_copier`
- Sources: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Accepted paper photocopying job (`accepted_copy_job`)

Record one completed job against its accepted copy specification, checked handover and linked acceptance evidence. Retain counts and technical settings without exposing the originals or copied content.

- Selected flow: Accepted commercial photocopying job
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_job`
- Sources: `unsd-cpc3-duplicating` `gao-blm-photocopying` `usdc-paper-copy-delivery`

##### Waste flows

###### Copy paper spoilage (`copy_paper_waste`)

Record actual paper discarded after test runs, misfeeds, rejected copies or trimming. Reconcile its physical route, including confidential destruction followed by treatment, and split waste classes where the handling differs.

- Selected flow: Waste copier paper
- Flow property / unit: Mass / kg
- Amount rule: Discarded copier paper mass per reference flow from cp_paper.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghgp-product-standard`

###### Spent toner cartridges (`spent_cartridge`)

Record spent cartridges routed as waste, with the actual treatment route. If cartridges are returned for reuse instead, identify the return as a separate physical exchange and check the supplier inventory before assigning any treatment burden.

- Selected flow: Spent toner cartridge waste
- Flow property / unit: Mass / kg
- Amount rule: Measured and attributed discarded cartridge mass per reference flow from cp_cartridge_waste.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cartridge_waste`
- Sources: `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_direct` | Assign directly observed usage and spoilage to the job, including its setup, tests, misfeeds and replacement runs. Reconcile accepted paper inside the service output. Returned originals, extra outputs from failed runs and fees or credits do not create an additional reference output or co-product. | `gao-blm-photocopying` `ghgp-product-standard` |
| `allocate_shared` | Subdivide by meter, copier, consumable and time interval before allocating residual pools. Use a demonstrated physical driver for each resource. Examples include mode-specific measured copy-run demand for active electricity, occupied copier time for a time-driven pool and verified use or coverage for a cartridge of the same colour. Include all activity causing use of that pool in its positive denominator, including other jobs and failed runs. Disclose sensitivity if plausible drivers materially change the result. | `ghgp-product-standard` |
| `allocate_separate_services` | Separate binding, tabbing, mailing and transport as independent services when bundled. Record each copy input or waste pathway once across the copier lease, consumable contracts, utilities and waste management. Billing counts and charges alone give no physical allocation factor. Recovered waste does not add accepted jobs. Document the applied recycling allocation method before assigning any recycling credit. | `usdc-commercial-copy-receipt` `usdc-paper-copy-delivery` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job | document_copying | accepted_copy_job | Copy order, run ticket, custody log and acceptance record | Pseudonymous job key, site, dates, original medium, set and sheet counts, each size and stock, simplex or duplex, reproduced sides, colour, scale or cropping if specified, quality outcome, rework links, handover, client acceptance and custody closure | Reconcile the shop run tickets and checked copies against the order, handover and client confirmation for the same job. Record complete and rejected copies by run. | Item(s) | Each job and status change | Receipt through acceptance and linked rectification | Provider site and client handover interface | per reference flow | Matched order, completed ticket, quality check, handover and acceptance |
| cp_paper | document_copying | copy_paper, copy_paper_waste | Stock, machine counter, weighing and waste records | Stock, width, length, basis weight, feed and unused returns, accepted sheets including any specified blank separators, rejects, retained test or other sheets, waste mass and route, counter definitions, weighing conditions | Use matched feed and disposition counts by stock and setup. Weigh actual scrap if count conversion cannot represent it. Reconcile meter clicks to physical pieces and reproduced sides. Match waste records to the handler and route. | kg | Each run, stock change and waste pickup | Setup through acceptance and treatment handoff | Provider site and contracted waste interface | per reference flow | Stock records, count and mass balance, and waste receipt or equivalent |
| cp_electricity | document_copying | copy_electricity | Meter and machine-use records | Meter hierarchy, kWh and interval, machine configuration, active and standby time, size and mode, job and total pool drivers | Read machine or submeter by matched interval and remove subordinate load from the allocated outer meter total. Establish driver factors with measured mode loads or matched operating and time records. | kWh | Each run or matching meter interval | Included operation and standby | Copy machine and applicable site supply | per reference flow | Meter readings, driver records and reconciled pool coverage |
| cp_toner | document_copying | black_toner, cyan_toner, magenta_toner, yellow_toner | Cartridge issuance, measured use and copier counter records | Machine, cartridge identity and colour, cartridge coverage, opening and closing stock or measured depletion, run mode, image coverage metric where available, observed attributed use and total use | Match and balance consumption for each cartridge colour. Use measured depletion or a calibrated proxy tied to the actual copier and colour coverage, with a positive total for the same pool. | Item(s) | Each change and matched operating interval | Through job completion and linked rework | Each included copier and consumable pool | per reference flow | Cartridge records, measured or verified coverage and supplier scope |
| cp_copier | document_copying | copier_share | Asset, maintenance and use records | Machine type and configuration, production inventory, operating life or reconciled period share, job and total driver, service coverage, material parts replaced | Match the asset scope and document a verified lifetime usage model or reconciled production share for the period and matched usage. Check whether the supplier inventory includes replacement parts or energy before adding separate exchanges. | Item(s) | Each asset and matched use interval | Included production use and attributable repairs | Actual copy equipment | per reference flow | Asset register, production boundary and cumulative share reconciliation |
| cp_cartridge_waste | document_copying | spent_cartridge | Cartridge replacement and waste handler record | Cartridge identity, spent mass and route, change dates, relevant use interval, job and total use driver, handler receipt and return status | Weigh the discarded cartridge or use a measured matching mass and trace its final route. Use the matched consumable pool driver to attribute the spent mass. Distinguish waste from returns for reuse. | kg | Each cartridge change and treatment transfer | Attributable cartridge life and subsequent transfer | Copy site and waste handler interface | per reference flow | Weighing or matched measurement, change record and confirmed route |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `paper_balance` | copy_paper, copy_paper_waste | Per stock class, reconcile net feed, after unused returns, to accepted output, discarded paper and other documented remaining stock or retained samples. Calculate mass as the sum of eligible sheet counts × sheet area in m² × stock basis weight in g/m² ÷ 1000. Use measured mass for scrap when that conversion fails, and reconcile residual differences within an evidential tolerance. | cp_job, cp_paper | Feed and spoilage in kg per reference flow, with sheet and side counts by class | `ghgp-product-standard` |
| `attribute_copy_resources` | copy_electricity, black_toner, cyan_toner, magenta_toner, yellow_toner, copier_share, spent_cartridge | Sum direct job measurements with residual pool quantities multiplied by attributable job driver divided by the positive matched driver total for the same interval. Apply to each material or supply independently and reconcile nested and supplier-covered quantities first. | cp_electricity, cp_toner, cp_copier, cp_cartridge_waste | Attributable exchange in its recorded unit per reference flow | `ghgp-product-standard` |
| `normalize_copy_job` | all inventory rows | Sum applicable exchanges across the linked runs of the accepted job and express them per reference flow. For a declared representative cohort, sum exchanges across comparable closed jobs including traced unsuccessful work, then divide by the positive count of unique eligible accepted jobs. Use the same cohort for numerator and denominator. | cp_job, attributable quantities | Exchange quantity per reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_acceptance` | accepted_copy_job | Verify existing physical originals, complete output and agreed quality and acceptance for the same job. An invoice, run ticket, machine counter or a dispatch entry alone provides insufficient evidence. Keep anonymized evidence links and technical metadata without publishing the copied content or direct participant identifiers. | cp_job and controlled record register |
| `quality_paper_balance` | copy_paper, copy_paper_waste | Separate count and mass bases. Explain residuals, returns and mixed or damaged stock. Verify waste destinations and distinguish documented zero waste from missing evidence. | cp_paper and matched custody, weighing and treatment records |
| `quality_resource_coverage` | all inventory rows | Disclose dates, plant, stock, mode, sampling, meter coverage, consumable method, shared-resource drivers, waste route and uncertainty. Withhold unsupported amounts and disclose any unmeasured material input or output, including those arising under bundled charges. | Collection records, supplier boundary statements and allocation reconciliation |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_copy_scope` | Verify that the customer provided existing physical originals and that the provider performed a separable paper-copy job. Match the specification to the actual output and certified or traceable acceptance. Reject digital-file printing, copy work inseparable from an excluded service, and open or cancelled orders as eligible reference outputs. | `unsd-cpc3-duplicating` `gao-blm-photocopying` `usdc-paper-copy-delivery` |
| `validate_reference_job` | Verify 1 Item(s) for the unique job, with recorded acceptance and a link to accepted_copy_job. Confirm requested and delivered sets, accepted and waste sheets, reproduced sides, size, stock, order, simplex or duplex and quality evidence. Reject duplicate same-order acceptance arising from rework or staged handover. | `usdc-paper-copy-delivery` `ghgp-product-standard` |
| `validate_exchange_reconciliation` | Reconcile sheet and mass balances, meter and consumable pools and documented waste routes. Require positive matched denominators and show accurate normalization of all exchanges to the job. Verify that material exchanges have justified identities and that upstream models, provider records and treatment pathways do not double count. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Purchased commercial physical photocopying service for one completed and accepted paper-original copy job |
| downstream_use | Service input for an equivalent document copying scenario at the specified provider gate |
| allowed_use | A job with comparable set size, stock and dimensions, colour and sidedness, quality specification, copy technology and resource inventory boundary |
| excluded_use | Other duplicating or printing services, electronic file reproduction, new document preparation, binding, mailing, distribution and direct conversion to accepted sheets or reproduced sides without reconciling job mix and setup |
| required_metadata | Acceptance and handover evidence links, service and cohort definitions, site, period, count and stock classes, technical settings, measured resource coverage, repeat and rejected work, and treatment |
| required_quality_disclosure | Sheet and mass balance, supplier and meter coverage, allocation drivers, evidence quality, exclusions, incomplete quantities and unresolved exchange identities |
| update_trigger | Changes to source medium, copy process, service gate or quality, paper and consumable mix, burden allocation, meter or supplier coverage, or waste route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-duplicating | official_guidance | UN Statistics Division, [CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 458](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=458), 85932 and adjacent 85934–85939 | Classification boundary and separation of photocopying, printing, mailing and document preparation |
| gao-blm-photocopying | official_guidance | U.S. Comptroller General [B-290901, 16 December 2002, Background pp. 1–2 and Discussion pp. 3–4](https://www.gao.gov/assets/b-290901.pdf) | Original transfer, first copy returned, subsequent copying and client-side document numbering. The procurement/payment decision supplies no technical acceptance standard or foreground amounts. |
| usdc-commercial-copy-receipt | official_guidance | U.S. District Court for the Southern District of Florida, [0:02-cv-60772, DE 1481, p. 12](https://www.govinfo.gov/content/pkg/USCOURTS-flsd-0_02-cv-60772/pdf/USCOURTS-flsd-0_02-cv-60772-3.pdf#page=12) | A paid vendor receipt separately itemizes physical copy impressions, binders and tabs. Its page count and prices do not establish physical sheet count or resource factors. |
| usdc-paper-copy-delivery | official_guidance | U.S. District Court for the Southern District of Florida, [1:12-cv-24356, DE 1043, pp. 17–19, especially p. 18 n. 2](https://www.govinfo.gov/content/pkg/USCOURTS-flsd-1_12-cv-24356/pdf/USCOURTS-flsd-1_12-cv-24356-29.pdf#page=17) | Actual paper-copy handovers, documented recipient counts and colour requirements distinguish copies from separate assembly and binders. The order does not verify the input medium or provide foreground intensities. |
| ghgp-product-standard | standard | WRI and WBCSD, [GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, Chapters 6–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | General scope, boundary, primary-data quality and physical allocation principles. The job counts, mass balance and calculation rules are category-specific and provide no default factors. |
