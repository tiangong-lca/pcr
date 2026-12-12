---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-technology
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Comparative research on nonliving biotechnology for paper preservation

## 1. Scope and Applicability

This PCR covers commissioned original research comparing the compatibility and preservation performance of a treatment on inert paper specimens. Its scope is the application of an existing commercial nonliving biotechnology input in a documented application without genetic modification. The supplier must answer a defined research question, substantiate a comparison of treated specimens against relevant controls or alternative treatment groups, and hand off a versioned analysis with findings, uncertainty and applicability limits for acceptance by a designated recipient. The paper specimens are the subject of the comparison. The research result is the output.

The U.S. Library of Congress evaluated paper strengthening in its 2002–2005 preservation pilot. The Conservation Division and the Preservation Research and Testing Division jointly studied specimens treated by the commercial specialist Zentrum für Bucherhaltung (ZFB). Library Services supported the program. The project account establishes the use of a nonliving input on inert paper and reports actual comparison with untreated controls. The FY2003 report distinguishes the completed comparative testing and issuance of the research result for vendor implementation from the subsequent treatment of collection materials. The FY2002 award concerns paper treatment services. The project account records completion in 2005 and presentation of results in 2007. These records support the application and distinguish the research and treatment roles. The historical lot provenance, signed acceptance of a specific version and research-specific quantities require separate records.

CPC 3.0 subclass 81139 includes other technology R&D, with non-genetically modified applications of biotechnology as an example. This PCR covers only comparative preservation research on the documented application, using existing inputs. Exclude development and manufacture of the biotechnology input, industrial biotechnology R&D of the kind described in 81132, biotechnology applications involving genetic modification, pulp and paper materials engineering R&D as in 81126, and paper production. Routine testing, routine conservation treatment, digitization, and interpretation of cultural heritage or historical collections as in 81222 have separate outputs. An independently ordered specimen treatment can be an input to the research service when its supplied scope is evidenced.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-technology |
| classification_refs | CPC 3.0 81139 Research and development services in other technology, narrower scope |
| covered_products | Commissioned comparative research on compatibility and preservation performance of an existing nonliving biotechnology application without genetic modification on inert paper |
| excluded_products | Industrial biotechnology development or manufacture, genetic modification, paper materials engineering and production, routine testing or conservation, digitization, and heritage interpretation |
| representative_product | One accepted versioned comparative research package with evidence of the observed preservation effects, uncertainty and applicability limits |
| production_route | Authorize study and comparison scope, attribute specimen supply and preparation, record comparative observations, review and hand off the analysis for acceptance |
| market_state | Completed and versioned research package with recorded acceptance by its designated recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply one original comparative research package on compatibility and preservation performance of a specified existing nonliving biotechnology application on inert paper |
| How much | One distinct research package accepted for an authorized comparison scope and delivery milestone |
| How well | Evidence links the eligible application, comparison groups, observed results, study limitations and quality review to the accepted version |
| How long or cycle | From the first attributable work under the research authorization through review, delivery and recorded acceptance. Record later adoption and dissemination separately. |
| reference_flow_link | `accepted_preservation_study` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted comparative paper preservation research service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Research authorization and roles of the provider and designated recipient; study and delivery milestone identifiers; aggregate inert specimen and comparison group scope; evidence of an existing nonliving commercial input and application without genetic modification; research sites and study period; observed outcomes with uncertainty and limitations; delivered version and dated acceptance evidence; scope of contractor and transport coverage and material inventory gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_package` | accepted_preservation_study | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count a distinct authorized comparison scope and accepted milestone once. Drafts, study arms, specimens, reissued files and presentations are parts or records of the same package. |
| `measure_specimen_basis` | specimen_paper, contracted_specimen_treatment | Mass or Number of items, as declared for each exchange | kg or Item(s), as declared for each exchange | Measure independent paper stock as mass. Count purchased treatment using distinct treated specimens when the supplier inventory uses the same specimen basis. Verify its size and material scope, and keep its numerator separate from the number of accepted research packages. |
| `measure_energy` | comparison_electricity, closeout_electricity | Energy | kWh | Match actual meter readings to site, time and equipment scope. Where direct metering is unavailable, use measured power with logged operating time for the same load. Separate supplier-covered electricity. |
| `measure_freight` | research_road_freight | Mass-distance | tkm | Match the transported mass and actual distance to each documented eligible road freight leg and the corresponding supply inventory. Model each other actual mode separately. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented research authorization identifying the original comparison question, eligible application, responsible supplier and designated accepting recipient |
| starting_condition_role | foreground_start |
| product_classification_scope | Comparative research design, attributable specimen preparation and observation, study analysis and verification, transfer and evidenced acceptance |
| recursive_input_rule | Link an externally supplied research-specimen treatment or other input once at its evidenced boundary. A purchased component cannot be represented by a complete research package. |
| upstream_dataset_requirement | Select technology-, period-, geography- and unit-compatible datasets for actual paper stock, transport, electricity and treatment. Verify which resources the supplier inventory includes before adding any other exchanges. |
| disclosure | Report responsible supplier and recipient, comparable study groups and acquisition routes, study and acceptance dates, work and site coverage, supplier overlaps, allocation bases, cut-offs and material gaps. Keep public metadata at aggregate scope. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_eligibility` | design_and_supply | Require original comparative work on an existing commercial nonliving biotechnology application without genetic modification on inert paper. Identify the applicable scope and evidence at research authorization. Substantiate the application separately from upstream provenance. | `unsd-cpc3-81139` `loc-paper-comparison` |
| `boundary_specimens` | design_and_supply | Include attributable research specimens and any separately supplied preparation or transport documented for the research. Segregate specimens, logistics and vendor supply associated with routine or subsequent production treatment. An existing collection or previously produced specimen enters as context unless the study requires a separately evidenced upstream input. | `loc-paper-comparison` `loc-annual-2002` `loc-annual-2003` `ghgp-product-standard` |
| `boundary_comparison` | compare_specimens | Include research-specific monitoring, measurement and quality checks for comparison groups, with attributable failed or repeated work within the authorized scope. Distinguish observed compatibility and preservation performance from inventory flows and downstream avoided-treatment claims. | `loc-paper-comparison` `loc-annual-2003` `ghgp-product-standard` |
| `boundary_delivery` | review_and_deliver | Include attributable analysis, review, preparation and delivery of the accepted version. Separate later treatment of the collection, publication or presentation outside the agreed delivery, and institutional overhead unrelated to the study. | `loc-annual-2003` `loc-paper-comparison` `ghgp-product-standard` |

## 6. Process Inventory Structure

The cards identify conditional exchanges where applicable to a study. If material, also document project-specific capital equipment, other actual transport modes, design and specimen preparation electricity, specimen packaging, consumed measurement supplies, supplier-external utilities, and waste treatment by distinct actual exchange with a compatible inventory and auditable collection basis. Link real supplier inventories once and keep supplier-covered inputs within that boundary. Costs, scientific performance readings and whole-pilot production counts provide no exchange amounts.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| design_and_supply | Study design and specimen supply | required | From authorization through documented acquisition and research-specific preparation, with purchased treatment only when actually supplied | Define eligible comparison and provide attributable test specimens | Per accepted_preservation_study |
| compare_specimens | Comparative observation and assessment | required | For research-specific comparison, including control and treated groups and qualifying repeated measurements | Establish comparable evidence on preservation and compatibility | Per accepted_preservation_study |
| review_and_deliver | Analysis review and delivery | required | Through evidenced review, handoff and acceptance of the declared version | Deliver original comparative evaluation to the accepting recipient | accepted_preservation_study |

### Process: Study design and specimen supply (`design_and_supply`)

#### Inputs

##### Product flows

###### Independently supplied specimen paper (`specimen_paper`)

Include demonstrably independent paper stock acquired and consumed for the research specimens. Reconcile any material already covered by the treatment supplier. Track stock preparation losses attributable to the study.

- Selected flow: Unprinted paper stock for research specimens
- Flow property / unit: Mass / kg
- Amount rule: Use the recorded net mass of independently supplied stock attributable to the study from cp_specimen_paper.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_specimen_paper`
- Sources: `ghgp-product-standard`

###### Separately supplied research-specimen treatment (`contracted_specimen_treatment`)

Include specialist paper treatment only for research specimens with evidenced supplier work and a compatible count-based upstream inventory. Reconcile which material, energy, logistics and repeats the service covers. Account for separately supplied repeat treatment where it falls outside the linked service.

- Selected flow: Third-party paper preservation treatment of inert research specimens
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use the count of distinct in-scope specimens actually treated within each verified supplier order from cp_specimen_treatment.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_specimen_treatment`
- Sources: `loc-paper-comparison` `loc-annual-2003` `ghgp-product-standard`

###### Research specimen road freight (`research_road_freight`)

Where actual road freight is independently attributable to specimen supply or transfer, represent the documented road legs and exclude legs already covered by a linked supplier inventory.

- Selected flow: Road freight transport of research specimens
- Flow property / unit: Mass-distance / tkm
- Amount rule: Calculate cargo tonnes times actual kilometres for each attributable road segment from cp_road_freight.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_road_freight`
- Sources: `ghgp-product-standard`

### Process: Comparative observation and assessment (`compare_specimens`)

#### Inputs

##### Product flows

###### Comparison laboratory electricity (`comparison_electricity`)

Count attributable laboratory electricity for research-specific observation and monitoring, including covered control work and attributable repeats. Reconcile common loads and contractor coverage.

- Selected flow: Grid electricity delivered to the research comparison laboratory
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered consumption or measured power times logged duration from cp_comparison_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_comparison_power`
- Sources: `loc-paper-comparison` `ghgp-product-standard`

### Process: Analysis review and delivery (`review_and_deliver`)

#### Inputs

##### Product flows

###### Analysis and delivery electricity (`closeout_electricity`)

Record separately evidenced electricity attributable to data analysis, review and preparation of the delivered version. Reconcile shared devices and exclude loads already included in the laboratory or hosted services.

- Selected flow: Grid electricity delivered to the research analysis site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered consumption or measured power times logged duration from cp_closeout_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closeout_power`
- Sources: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Accepted comparative study (`accepted_preservation_study`)

Record the original versioned comparative analysis accepted by the designated recipient. The output expresses a research result and its applicability, with the authorized scope and acceptance linked to the same version.

- Selected flow: Accepted comparative paper preservation research service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery`
- Sources: `unsd-cpc3-81139` `loc-annual-2003`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_work` | research and parallel treatment | Subdivide by authorized study, comparator work and subsequent treatment. Attribute dedicated direct work, transport and supplier scopes first. Include a supplier treatment exchange once and omit separately modelled resources that its inventory already covers. | `loc-annual-2002` `loc-annual-2003` `ghgp-product-standard` |
| `allocate_shared` | shared equipment, sites, and transport | Use measured common load with a documented causal driver, such as measured device use by state for electricity or documented cargo share for matched freight. Reconcile assigned and remaining quantities to the total and disclose sensitivity. Fees and funding do not provide physical allocation factors. | `ghgp-product-standard` |
| `allocate_package` | iterations, controls, and parallel outputs | Include attributable controls and iterations in the accepted package. Allocate shared study preparation to independently scoped and evidenced outputs by the attributable work and physical use of common resources. A copy, a presentation, a treated specimen and later restoration do not add package units. | `loc-paper-comparison` `loc-annual-2003` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Define the case at authorization. If modelling a representative cohort, reconcile all eligible starts, repeated work and closed attempts to the outcomes under one stated attribution boundary. Include the attributable work of unsuccessful attempts in the defined cohort and report these attempts separately with zero eligible outputs. Divide only by the positive count of distinct accepted packages in that cohort.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_specimen_paper | design_and_supply | specimen_paper | Stock and weight records | Study and stock keys, independent paper supply, net mass, attributable use, losses and overlap | Reconcile weighed or supplier-documented net stock mass to the study record and deduct shared coverage already supplied | kg | For each research stock event | Actual preparation period | In-scope facilities | per reference flow | Study link and traceable stock records |
| cp_specimen_treatment | design_and_supply | contracted_specimen_treatment | Supplier delivery and scope register | Research lot key, eligible specimen count, aggregate specimen scope, supplier inventory unit, included coverage and delivery date | Reconcile accepted in-scope specimen deliveries and verify the treatment baseline unit and covered operations | Item(s) | For each supplier research delivery | Actual supplier window | Identified supplier site and transfer boundary | per reference flow | Matched supplier record, research role and positive proof of unit compatibility |
| cp_road_freight | design_and_supply | research_road_freight | Freight activity records | Shipment key, mode and segment, cargo mass, distance, shared-use attribution and supply overlap | Match invoices and carrier activity records to study shipments and allocate compatible attributable mass-distance only | tkm | For each documented road leg | Actual research freight periods | Actual in-scope road segments | per reference flow | Mode, route and mass records and supplier reconciliation |
| cp_comparison_power | compare_specimens | comparison_electricity | Laboratory meter and equipment logs | Site and study key, measurement interval, metered consumption or measured load and logged time, control and repeat coverage, common load | Reconcile attributable equipment and monitoring to the comparison activity register and assign shared loads on physical evidence | kWh | For each matching meter period or operating state | Actual comparison and monitoring period | In-scope laboratory sites | per reference flow | Meter or measured load records, activity log and allocation denominator |
| cp_closeout_power | review_and_deliver | closeout_electricity | Analysis site meter and use logs | Site, study and load key, measured consumption or measured load and logged time, covered equipment and hosting boundary | Check scope against laboratory and supplier meters and aggregate only separate attributable consumption | kWh | For each matching meter period or operating state | Actual analysis and delivery periods | In-scope analysis and delivery sites | per reference flow | Meter or load log and overlap reconciliation |
| cp_delivery | review_and_deliver | accepted_preservation_study | Research scope, version and acceptance registers | Study and milestone key, provider and recipient, eligibility evidence, comparison and review summary, handed-off version, acceptance date and disposition | Verify the designated recipient accepted the exact version under the authorized scope and deduplicate by scope and milestone | Item(s) | For each milestone or closure | Authorization through acceptance or closure | Research provider, supplier roles and designated recipient | per reference flow | Matching original evidence of application eligibility, comparison, review and dated acceptance |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_packages` | accepted_preservation_study | Count 1 for each distinct eligible scope and milestone with documented acceptance of the delivered version. Reconcile deduplicated records before using the positive accepted count. | cp_delivery and scope, version and acceptance evidence | Accepted packages in Item(s) | `loc-annual-2003` `ghgp-product-standard` |
| `sum_electricity` | comparison_electricity, closeout_electricity | Sum attributable separately measured kWh or measured kW multiplied by matching recorded hours. Apply evidenced shares to non-overlapping common loads. | cp_comparison_power, cp_closeout_power and allocation record | Attributable kWh for each exchange and site | `ghgp-product-standard` |
| `sum_freight` | research_road_freight | Multiply documented attributable cargo mass in tonnes by actual matched road distance in kilometres for each segment, then sum compatible segments. | cp_road_freight and freight supplier coverage | Attributable tkm for road freight | `ghgp-product-standard` |
| `normalize_inventory` | all inventory rows | For each non-reference exchange and supply scope, divide its total attributable quantity by the positive count of distinct accepted work packages in the same case or closed cohort. | cp_delivery, verified exchange totals and allocation records | Each exchange quantity per accepted package | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_scope` | entire research service | Verify role separation, documented non-genetically modified application, original comparison, study groups and performance uncertainty. Record what the comparison supports and the limitations. | Research authorization, supplier scope declaration and aggregate study evidence |
| `quality_acceptance` | accepted_preservation_study | Verify the milestone, version and designated recipient acceptance independently of a publication, presentation, procurement award or later treatment. | cp_delivery and matching delivery and acceptance record |
| `quality_inventory` | all inventory rows | Report actual period, site, exchange scope, measured or estimated basis and unresolved identities or quantities. Distinguish evidenced absence from inability to quantify and keep study outcomes separate from exchange quantities. | Site and supplier records, compatible datasets, and shared-resource reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_application` | design_and_supply and compare_specimens | Require recorded eligible nonliving commercial application on inert paper without genetic modification, original comparative question, and actual comparison findings. Reject a routine treatment or testing order, a development project for the input, or a paper materials development project as the scoped research output. | `unsd-cpc3-81139` `loc-paper-comparison` `loc-annual-2003` |
| `validate_reference` | accepted_preservation_study | Require 1 Item(s) of accepted_preservation_study per distinct eligible scope and milestone and dated acceptance of the identified version. The supplier specimen numerator, presentation count and published collection treatment totals cannot determine that count. | `loc-paper-comparison` `loc-annual-2003` `ghgp-product-standard` |
| `validate_coverage` | all inventory rows | Verify resource records, unit and site compatibility, positive denominator and separation of vendor preparation from later collection work. Report material missing quantities and identities explicitly and prevent claims of complete inventory where any such gap remains. | `loc-annual-2002` `loc-annual-2003` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributable inventory for one accepted comparative inert paper preservation research package |
| downstream_use | background_dataset |
| allowed_use | Model research with comparable question, nonliving biotechnology application, specimen and comparison scope, supplier boundary and acceptance requirement |
| excluded_use | Entire other technology R&D class, treatment operations and their adoption, routine conservation, paper or process input production, heritage interpretation and use of research findings as footprint results |
| required_metadata | All reference qualifiers, specimen supply boundary, inventory coverage, downstream scope and the versioned research handoff and acceptance |
| required_quality_disclosure | Study and inventory uncertainty, attribution basis, upstream coverage, cut-offs, material unresolved quantities and flow identities, and limits on generalization |
| update_trigger | Change of eligible application, comparison route, supplier or transport scope, outcome acceptance criteria or shared-resource basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81139 | `official_guidance` | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 406–407 and 409, subclasses 81126, 81132, 81139 and 81222. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=407 | Other technology scope and separation from industrial biotechnology, materials engineering and museum studies |
| loc-paper-comparison | `literature` | U.S. Library of Congress, Paper Strengthening through Paper Splitting, Project Description, Outcomes/Findings, Support, and October 2005 and March 2007 updates. https://www.loc.gov/preservation/scientists/projects/paper_split.html | Historical performing divisions and commercial treatment role, nonliving application, untreated comparison, completion and public findings |
| loc-annual-2002 | `literature` | U.S. Library of Congress, FY2002 Annual Report, printed p. 148, PDF p. 160, contract award paragraph. https://www.loc.gov/static/portals/about/reports-and-budgets/documents/annual-reports/fy2002.pdf#page=160 | Award of the distinct commercial paper treatment service |
| loc-annual-2003 | `literature` | U.S. Library of Congress, FY2003 Annual Report, printed p. 96, PDF p. 105, paper strengthening pilot paragraph. https://www.loc.gov/static/portals/about/reports-and-budgets/documents/annual-reports/fy2003.pdf#page=105 | Completed comparative testing, vendor-treated specimens, transfer of the research result to vendor implementation and distinct production treatments |
| ghgp-product-standard | `standard` | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Attributable inventory boundaries, data collection, physical allocation and disclosure |
