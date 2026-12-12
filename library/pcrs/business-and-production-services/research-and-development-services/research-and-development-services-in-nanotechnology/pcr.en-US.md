---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-nanotechnology
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in nanotechnology

## 1. Scope and Applicability

This PCR covers externally commissioned, original interlaboratory research on how reproducibly a nanoscale dimensional reference represents step height. The commission must name an external recipient, define an unresolved measurement question and an agreed comparison scope, and provide an empirical comparison involving at least two distinct laboratories. The scope must satisfy the research criteria of novelty, creativity, uncertainty, systematic investigation and transferability or reproducibility. A negative or inconclusive scientific result may qualify when the package fulfils the agreed scope and the recipient accepts the documented evidence and limitations. See `unsd-cpc3-81133` and `oecd-frascati-2015`.

In the NIST National Advanced Manufacturing Testbed case, NIST coordinated a working group that included instrument suppliers and a device manufacturer to assess whether nanoscale step-height specimens could serve as useful dimensional references. The five laboratory contributors in Table I were Veeco Metrology, Texas Instruments, NIST Precision Engineering Division, Park Scientific and Topometrix. Each contributor tested its own assigned specimen and NIST received and analysed 36 topographic images across the five contributors. Because instruments retained their independent customary calibrations, the report focused on reproducibility and qualified conclusions about absolute agreement. Treat within-laboratory variability and evidence of agreement between laboratories as separate findings. The later author publication describes an actual comparison with equipment suppliers and device manufacturers and reports results. These publications support the research method and participant roles. They do not establish commercial terms, a distinct named accepting recipient, service acceptance or a foreground inventory. See `nist-namt-2002` and `nist-step-height-2004`.

In a separate contracted programme, the EURAMET SIB61 final report identifies PTB as coordinator and records complementary measurements by DFM, NPL, CMI and VTT on crystalline step-height references and a delivered measurement uncertainty assessment. This corroborates externally organised research and documented results. Programme-level reporting does not establish separate acceptance or resource quantities for the covered work. Screen a larger research award by its evidenced package and attributable activity. See `euramet-sib61-2017`.

The primary question must concern a nanoscale feature of the reference and the reproducibility of an empirical comparison. Use a separate scope for macroscopic measurement research such as the continuous-force comparison under CPC 3.0 81119, experiments on materials or non-nanoscale devices, routine calibration or conformity testing, instrument design or manufacture, primary specimen manufacture for sale, and other downstream production. The research may use already available reference specimens and measuring instruments as inputs. Do not extend the scope to industrial biotechnology, biological specimens or unrelated work within a larger award. See `unsd-cpc3-81133`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-nanotechnology |
| classification_refs | CPC 3.0 81133, narrower scope within nanometrology R&D |
| covered_products | Externally commissioned original interlaboratory reproducibility research on nanoscale step-height dimensional references |
| excluded_products | Routine calibration and conformity tests, macroscopic measurement research, instrument engineering, material R&D, specimen or device manufacture, unrelated or biological research, and own-account R&D originals |
| representative_product | Accepted nanoscale step-height comparison research package |
| production_route | Define the unresolved comparison and assign responsibilities → collect comparable independent laboratory results → assess reproducibility and uncertainty → review, deliver and reconcile the inventory |
| market_state | Final version accepted by the named external recipient with traceable coverage and limitations |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | A versioned research package delivering original comparative evidence on reproducibility of a nanoscale step-height reference |
| How much | One accepted package for one independently scoped comparison commission |
| How well | Agreed laboratory and reference coverage, traceable observations, a recheckable analysis, uncertainty and deviations, and documented recipient acceptance |
| How long or cycle | One authorisation-to-acceptance project cycle with attributable inventory closeout |
| reference_flow_link | accepted_comparison_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted nanoscale step-height comparison research package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Commission identifier and authorised scope; provider and independent laboratory roles and named external recipient; unresolved research question and intended reference; feature scale and measurand and units and uncertainty convention; laboratory participation and observation coverage; evidence access and deviations and limits; package version and acceptance and inventory cutoff |

Link the project, accepted version, and agreed deliverables in the dataset metadata. Use the native count unit Item(s) with conversion factor 1. The accepted version, annexes, supporting records and in-scope revisions together count as one item. Include the resources used by failed comparisons in the attributable inventory. The number of laboratories, images, specimens or individual reports and the magnitude of the step height are different measures and do not determine the service quantity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | Reference product | Number of items | Item(s) | Count 1 Item(s) when cp_acceptance links the scoped commission, accepted version and evidence of recipient acceptance. |
| inventory_basis | All inventory rows | Accepted package count | Item(s) | Record each exchange per reference flow, defined as one accepted research package for both activity stages. Keep each exchange's own numerator unit. |
| electricity_energy | laboratory_grid_electricity; analysis_grid_electricity | Energy | MJ | Preserve site and meter intervals. Convert attributable delivered electricity using 1 kWh = 3.6 MJ. |
| comparison_length | Research results | Length and associated uncertainty | declared length unit | Retain original units and convert comparable lengths and associated uncertainties together. Record the uncertainty convention and coverage factor where available. Keep dimensional results, image count and measurement variability in the research evidence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorised request for a defined nanoscale step-height reproducibility comparison with a named external recipient, known laboratory roles and agreed reference and evidence coverage |
| starting_condition_role | Starting point of attributable foreground research, linked to upstream supply and treatment inventories |
| product_classification_scope | CPC 3.0 81133, limited to externally commissioned empirical interlaboratory research on nanoscale step-height references |
| recursive_input_rule | For separately purchased in-scope research or laboratory contributions, use the matching supplier inventory or its attributable physical activities. Reconcile supplier participation records with the project ledger before aggregating. |
| upstream_dataset_requirement | Match actual electricity at each site, laboratory instrument and specimen supply, analysis equipment, separately procured services, transport and actual treatment route where relevant. |
| disclosure | Report lab and supplier coverage, meter and asset attribution, excluded activities, unknown quantities, downtime or repeated work included, and the difference between scientific reproducibility and inventory uncertainty. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_comparison | Authorisation through attributable closeout | Include scope definition, reference distribution and return where attributable, actual participating laboratories' data acquisition, retries within scope, reconciliation, uncertainty analysis, review, delivery and directly attributable closeout. Retain activity attributable to failed or excluded observations under the accepted scope. | nist-namt-2002; euramet-sib61-2017; ghgp-product-standard-2011 |
| boundary_resources | Research resources and supplier coverage | Include the attributable supply of specimens, instrument and compute assets, purchased laboratory or computing services and actual electricity and material exchanges, plus any project-caused waste collection and treatment. Use either attributable underlying resources or a matched supplier result for a given activity. | ghgp-product-standard-2011 |
| boundary_downstream | Research package and downstream use | Stop the service at evidenced handoff and acceptance. Include directly attributable inventory closeout, such as actual return or disposition. Exclude later calibration, instrument or product manufacture, subsequent operational use, and any anticipated savings from using the research. | nist-namt-2002; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| compare_laboratories | Coordinate and perform laboratory comparison | required | Every eligible commission | Assign references and evidence scope, record actual participating sites and reconcile comparison observations | per reference flow |
| assess_and_deliver | Analyse, review and deliver the research package | required | Every eligible commission | Reconcile results, uncertainty, review, acceptance, and project-attributable closeout | per reference flow |

Both stages use one accepted research package as the common reference flow. Screen both stages for actual additional electricity supplies, packaging, specimen transport, laboratory consumables, separately purchased computation or laboratory contributions and project-caused waste. Add each material exchange separately in its actual direction and unit. Retain site and supplier coverage. A meter or supplier boundary may cover more than one stage. Reconcile it across stages and account for the underlying physical activity once. Document unknown amounts, evidenced absences and declared exclusions separately. Returned or retained equipment and specimens have a documented disposition and do not imply waste generation.

### Process: Coordinate and perform laboratory comparison (`compare_laboratories`)

#### Inputs

##### Product flows

###### Delivered grid electricity for comparison laboratories (`laboratory_grid_electricity`)

Include attributable metered laboratory electricity for the comparison, including shared support loads where evidenced and material, with repeat and unused runs inside the authorised scope. Reconcile against any supplier inventory and the analysis electricity row.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Convert attributable delivered laboratory electricity recorded in cp_lab_meter from kWh to MJ, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_lab_meter`
- Sources: `ghgp-product-standard-2011`; `nist-si-energy`

###### Silicon step-height reference specimen (`step_height_specimen`)

Include an already available silicon step-height specimen where the comparison uses one. Preserve actual supply, ownership, use share and disposition. Retain separate records for each participating site's assigned specimen. Apply the evidenced share of supplying a reusable specimen. Record the full share only when the specimen is dedicated to this scope and lacks further useful service.

- Selected flow: Silicon step-height reference specimen
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use evidenced attributable specimen equivalents from cp_specimen, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_specimen`
- Sources: `nist-namt-2002`; `ghgp-product-standard-2011`

###### Atomic force microscope for dimensional observations (`comparison_microscope`)

Include the share of producing the instrument used for attributable comparison observations when modelling the instrument separately from a supplier service. Use instrument-use hours on a consistent evidenced lifetime-use basis. Instrument operating electricity stays in its own row.

- Selected flow: Atomic force microscope
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use evidenced attributable instrument equivalents from cp_instrument, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_instrument`
- Sources: `nist-step-height-2004`; `ghgp-product-standard-2011`

### Process: Analyse, review and deliver the research package (`assess_and_deliver`)

#### Inputs

##### Product flows

###### Delivered grid electricity for analysis and handoff (`analysis_grid_electricity`)

Include attributable electricity for checking, analysis, repeat computation, review and delivery at actual sites. A common meter may cover laboratory and analysis work. Reconcile using an evidenced split or record its total on one row with the other coverage disclosed. Exclude supplier electricity already included in a matched service inventory.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Convert attributable delivered analysis electricity recorded in cp_analysis_meter from kWh to MJ, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_analysis_meter`
- Sources: `ghgp-product-standard-2011`; `nist-si-energy`

###### Research analysis workstation (`analysis_workstation`)

Include the production share of an actual workstation used for research analysis. Use recorded project workload time and consistent lifetime workload time for the same asset. Reconcile workstation and vendor coverage and account for the supply of the asset separately from its electricity.

- Selected flow: Desktop computer workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use evidenced attributable workstation equivalents from cp_workstation, per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workstation`
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Accepted nanoscale step-height comparison research package (`accepted_comparison_package`)

Use one scope-bearing accepted package that links the comparison report, accessible records or access arrangement, versioned analysis evidence, limitations and dated acceptance by the named recipient. A publication or announcement alone does not create the foreground output.

- Selected flow: Accepted nanoscale step-height comparison research package
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `oecd-frascati-2015`; `nist-step-height-2004`; `euramet-sib61-2017`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | Project and supplier work | Subdivide by commission, laboratory, stage, asset, and meter or workload where records allow. Reconcile common meters and separately purchased services. Attribute in-scope failed and repeated work to the accepted package. | ghgp-product-standard-2011 |
| allocation_shared | Shared instruments, specimens, analysis assets and common loads | Use a causal physical driver, such as instrument hours, specimen uses or metered workload time, with the same scope and period in numerator and denominator. Use actual project use over a supported lifetime use denominator for reusable asset production, track remaining life and test material shared-load sensitivity. Record costs as transaction evidence only. | ghgp-product-standard-2011 |
| allocation_outputs | Mixed commissions and separately supplied outputs | Subdivide separate delivery scopes and trace each independently supplied material output. Treat report, analysis and comparison records delivered together as one output. Allocate inseparable burdens by documented causal physical relationships where supported and disclose and test any justified fallback. Do not credit potential improvements in downstream calibration or manufacturing. | nist-namt-2002; ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_comparison | compare_laboratories | Research coverage and observations | Commission specification and observation register | Question; role, site and specimen identifiers; observation and version identifiers; measurand, value, unit and uncertainty; repeats, exclusions and deviations; declared comparison design | Link each included and excluded observation to laboratory, specimen and research version. Preserve qualified access to the reported analysis and document whether absolute agreement is assessable. | record | Each observation set and scope change | Authorisation through accepted version | Actual participating laboratories | per reference flow | Scope record, observation coverage matrix and provenance, uncertainty and deviation records |
| cp_lab_meter | compare_laboratories | Attributable comparison laboratory electricity | Laboratory meter and time records | Site, grid interface, meter hierarchy, interval, kWh, source and included loads; project and total equipment hours; repeats; overlapping supplier and analysis scope | Use dedicated meters or derive attributable shared load from measured totals and evidenced use. Where necessary, estimate from measured operating power and matching hours with uncertainty. Reconcile total and avoid overlap with billed supplier inventory. | kWh | Each attributable meter interval | Laboratory preparation through last comparison and attributable closeout | Actual laboratory sites and their supply interfaces | per reference flow | Linked power or meter records, operating logs, allocation denominator and overlap reconciliation |
| cp_specimen | compare_laboratories | Step-height specimen supply share | Procurement, custody and use records | Specimen identifier, type, site and supplier inventory scope; ownership, project uses, evidenced total lifetime uses, return or disposition | Join actual observed use to custody and acquisition records. Distinguish dedicated from shared supply and reconcile any supplier coverage. | specimen-use | Each use or transfer and at closeout | Comparison work and separately evidenced lifetime basis | Specimen supplier and actual laboratory custodians | per reference flow | Procurement or loan record, use log, useful life basis and disposition |
| cp_instrument | compare_laboratories | Microscope production share | Asset and use registers | Instrument identifier and site, production dataset coverage, actual project operating hours, evidenced total lifetime operating hours, ownership and supplier overlap | Join actual instrument hours to asset records. Include repeated comparison work and use comparable operating hours for the lifetime basis. Reconcile vendor service coverage. | instrument-hour | Each attributable use interval | Comparison work and separately evidenced lifetime basis | Each actual instrument and laboratory | per reference flow | Instrument activity log and asset useful life and coverage evidence |
| cp_analysis_meter | assess_and_deliver | Attributable analysis and handoff electricity | Site meter and workload records | Location, supply interface, meter hierarchy, interval and kWh; project and total workload hours; reruns; covered laboratory and supplier loads | Use attributed metering or measured power with matching use time. Compare site totals and account for overlap with comparison or purchased service electricity once. | kWh | Each attributable meter or compute interval | First analysis through attributable delivery and closeout | Actual analysis and handoff sites | per reference flow | Meter and workload records, reproducible allocation and overlap reconciliation |
| cp_workstation | assess_and_deliver | Workstation production share | Asset and workload records | Asset identity and site, ownership, project workload hours, supported lifetime workload hours and service boundary | Identify the actual workstation in the asset register and reconcile scopes. Retain the same workload-hour basis for project and lifetime use. | workstation-hour | Each attributable work interval | Analysis and handoff work and separately evidenced lifetime basis | Actual analysis site and asset owner | per reference flow | Workload log, asset record and useful life basis |
| cp_acceptance | assess_and_deliver | Accepted scoped output | Delivery and recipient acceptance records | Commission, provider and recipient; accepted version and linked files or hashes; laboratory and measurand coverage; analysis access and checks; uncertainty, deviations and limitations; acceptance date and cutoff | Review versioned handoff evidence and reproduce or independently recheck material findings to the agreed extent. Link the accepted deliverable to dated evidence from the named recipient and reconcile its inventory cutoff. | Item(s) | Each accepted package once | Authorisation through acceptance and attributable inventory closeout | Provider and named external recipient | per reference flow | Version index, reproducibility or recheck record, acceptance and closeout ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_electricity | laboratory_grid_electricity; analysis_grid_electricity | Sum attributable kWh by site and distinct meter scope. Subtract separately recorded electricity within a broader meter before allocating residual loads. Multiply by 3.6 MJ/kWh. Reconcile the stages and suppliers. | cp_lab_meter; cp_analysis_meter | MJ per reference flow by matched site supply | ghgp-product-standard-2011; nist-si-energy |
| calc_assets | step_height_specimen; comparison_microscope; analysis_workstation | For each reusable asset, apply project use divided by supported lifetime use to the matching production inventory. Use specimen uses, instrument hours or workstation hours as appropriate and match each numerator to its denominator. Apply the full attributable share for a dedicated asset only when no further useful service is evidenced. | cp_specimen; cp_instrument; cp_workstation | Attributable asset equivalents in Item(s) per reference flow, by asset type | ghgp-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_comparison | Research evidence | Establish the unresolved nanoscale comparison, observation provenance, comparable quantities and uncertainty conventions. Retain deviations, exclusions and limits on agreement and reproducibility. | Authorised scope, laboratory and observation index, uncertainty records and independent recheck |
| quality_delivery | Counted service output | Uniquely link a package and accepted version to the named external recipient, including scoped contents, date and limits. | Delivery receipt, dated recipient acceptance, package version manifest and inventory closeout |
| quality_inventory | Actual foreground resources | Verify that supplier and actual site records cover the attributable stages without overlap. Disclose uncertainty in asset utilisation and shared loads, and quantify material gaps before releasing a complete dataset. | Physical records, supplier scope and treatment statements, duplicate check, allocation and sensitivity calculations |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | Research purpose and roles | Verify that the question is original nanoscale step-height reproducibility research and that the declared laboratories actually participated in the empirical comparison. Reject routine certificates, unrelated awards and macroscopic research as the covered package. | unsd-cpc3-81133; oecd-frascati-2015; nist-namt-2002 |
| validate_output | Reference flow and evidence | Verify the one accepted version and traceable external recipient evidence. Confirm laboratory, specimen and observation coverage, the recheckable analysis and its uncertainty and deviations. Distinguish publication from recipient acceptance and scientific results from service count. | nist-namt-2002; nist-step-height-2004; euramet-sib61-2017 |
| validate_inventory | Actual resources and upstream matching | Reconcile physical records to all attributable stages, the accepted output denominator and the supplier boundary. Verify meter conversions, asset shares, scoped flow identities, actual transport and treatment routes where relevant, and any material omissions. Do not insert technical measurement results, assumed reductions or public project observations as inventory quantities. Treat unresolved material exchanges as incomplete. | ghgp-product-standard-2011; nist-si-energy |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground service process for one independently scoped and accepted research package |
| downstream_use | Input for an LCA needing the attributable burden of commissioned comparative nanometrology research |
| allowed_use | Comparable commissioned reference research after checking scale, scope, laboratory and supplier coverage and recipient evidence |
| excluded_use | Routine calibration certificate or authority on absolute accuracy, physical reference manufacturing, later user activity, other nano R&D, or downstream avoided impacts |
| required_metadata | Commission, provider, laboratory roles and sites, nominated recipient, version, acceptance and cutoff, reference and uncertainty qualifiers, asset and electricity allocation drivers, and supplier coverage |
| required_quality_disclosure | Material data gaps, supported estimates, study and inventory uncertainty, disposition, meter and supplier reconciliation, and limits on representativeness |
| update_trigger | Change to comparison scope or site and supplier coverage, accepted deliverable, meter and asset attribution or the inventory cutoff |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81133 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=406), printed p. 406, subclass 81133 | Classification of nanometrology R&D and distinction from industrial biotechnology. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), chapter 2, paragraphs 2.5–2.20 | Criteria for original qualifying research and transferable or reproducible results. |
| nist-namt-2002 | literature | [NISTIR 6850, National Advanced Manufacturing Testbed final project report, January 2002](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=821672#page=13), section 4.1.2, printed pp. 13–15, Tables I–II, and sections 5–6, p. 42 | Actual comparison participants, submitted and analysed images, specimen use and limits on the interpretation of reproducibility. |
| nist-step-height-2004 | literature | [Orji, Dixson, Fu and Vorburger, Traceable Pico-Meter Level Step Height Metrology, Wear 257(12), 2004](https://www.nist.gov/publications/traceable-pico-meter-level-step-height-metrology), author abstract | Actual industry comparison and reporting of experimental reproducibility and limitations. |
| euramet-sib61-2017 | literature | [EURAMET SIB61 CRYSTAL, Final Publishable JRP Report, V1.0, April 2017](https://www.euramet.org/download?tx_eurametfiles_download%5Baction%5D=download&tx_eurametfiles_download%5Bcontroller%5D=File&tx_eurametfiles_download%5Bfiles%5D=32305&tx_eurametfiles_download%5Bidentifier%5D=%252Fdocs%252FEMRP%252FJRP%252FJRP_Summaries_2012%252FSI_Broader_Scope_JRPs%252FSIB61_Final_Publishable_JRP_Report.pdf#page=11), cover and sections 3.5–3.6, pp. 10–11 | Programme contract identifier and coordinator, contributions from different laboratories, and reported step-height measurement uncertainty evidence. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 6–9 and 11 | Service boundary, life-cycle resource collection, allocation, supplier coverage and uncertainty. |
| nist-si-energy | official_guidance | [NIST Guide for the Use of the International System of Units, SP 811, Appendix B.9](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9), energy section | Conversion from kWh to MJ. |
