---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.oven-furnace-and-furnace-burner-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract final assembly of customer-owned industrial furnace pilot burners

## 1. Scope and Applicability

Apply this PCR to the separately paid dry factory final assembly of one new, complete pilot burner assembly dedicated to the main burner of a named conventional civilian industrial furnace, for example a metals heat-treatment furnace or ceramics kiln. The customer already owns the principal physical components on receipt and retains title to them and the completed assembly through handback. Require a prior order identifying the dedicated article, its required finished state, owner-supplied scope and separate assembly fee. The gate is the first contract-authorized acceptance and physical handback of the complete article at the contractor's factory. Retain the signed acceptance and linked custody handback. Use the later timestamp when those events occur separately and account for attributable handling between them.

The UNSD CPC 3.0 Division 88 note (p. 473) identifies an outsourced manufacturing portion using inputs owned by others, an output outside the service provider's ownership and a service fee. The oven, furnace and furnace burner service subclass (p. 483) invokes that note. ISIC Rev. 4 class 2815 corroborates furnace burner manufacture. For the physical handback, CPC 3.0 goods subclass 43430 covers dedicated auxiliary parts of the goods in 43410 and 43420 (p. 225). Apply that goods family only when the order establishes the returned assembly as an identifiable auxiliary part solely for the named industrial furnace main burner. This is a narrower manufacturing service scope within the cited CPC subclass. A standalone valve service and domestic appliance manufacture have separate service entries (88763 and 88757). Commercial food-heating equipment in 44515 and specified domestic stove parts in 44832 are different goods families; the inclusion of certain bakery oven parts in 43430 gives no basis to include their assembly in this PCR. [unsd-cpc3-2025; unsd-isic4-2815]

BASO's 2022 catalog page and its Value Added Assemblies section offer completed custom assemblies using customer-furnished items and illustrate a pilot burner assembly. The offer also includes supplier-furnished and mixed options. Honeywell Kromschröder separately documents completed pilot assemblies in industrial furnace applications, including a pilot integrated into a main furnace burner. Honeywell Hauck separately identifies a finished factory-assembled industrial pilot unit. These sources establish the offer and physical product family. Evidence for individual jobs comes from the actual order, title, billing and handback records. [baso-offer; baso-catalog; honeywell-zmi; honeywell-ipg]

Exclude standalone gas valves, controls and igniters; universal pilots without the documented furnace dedication; domestic appliance, water-heater and commercial cooking-appliance parts; own-account goods sales; incomplete kits and packing-only jobs; component manufacture and fabrication; complete main burner and whole-furnace manufacture; remanufacture, repair and replacement of an installed unit; independent testing, field installation, commissioning and use. This route covers retrospective environmental accounting for dry final assembly and documentary acceptance at the factory. Live fuel, firing, pressurized testing and functional operation are outside the route. [unsd-cpc3-2025; unsd-isic4-2815; baso-offer; honeywell-zmi]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.oven-furnace-and-furnace-burner-manufacturing-services |
| classification_refs | CPC 3.0 Oven, furnace and furnace burner manufacturing services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Separate contract dry factory final assembly service through first accepted physical handback of a new dedicated industrial furnace pilot burner assembly made from its owner's principal components. |
| excluded_products | Goods sales, generic appliance pilots, standalone controls or valves, kits, main burners, whole furnaces, repairs, independent tests and field services. |
| representative_product | Final assembly service for one customer-owned pilot burner assembly dedicated to a named conventional industrial metals heat-treatment furnace main burner. |
| production_route | Documented owner-component receipt, onsite dry final assembly, documentary conformance checks, rework if applicable, and first accepted physical handback. |
| market_state | Completed and separately billable service with a new complete customer-owned assembly physically handed back at the factory. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete contract dry final assembly and first accepted factory handback of an owner-supplied industrial furnace pilot burner assembly. |
| How much | One service for one uniquely identified complete accepted assembly handed back once. |
| How well | Match the article, revision and declared industrial furnace dedication to the order and final conformance disposition. Retain contract-authorized acceptance and evidence of physical handback. This gate records article completeness and custody. [baso-catalog; honeywell-zmi] |
| How long or cycle | One receipt-to-first-accepted-handback history, including attributable pre-gate rework and the interval between acceptance and physical handback if separate. |
| reference_flow_link | pilot_assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract final assembly service for a first-accepted customer-owned industrial furnace pilot burner assembly |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Contractor site and period; original order and distinct assembly fee evidence; owner title and custody chain; article family and revision; named industrial furnace and main burner dedication; declaration of dry route; traceable first acceptance and handback; matched stock and rejection disposition; metering and net mass coverage |

The physical assembly handback is a separate custody exchange. The service count uses native item measurement support. A compatible service product flow UUID requires confirmation.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one complete item per distinct traceable assembly when both first authorized acceptance and physical factory handback are evidenced. Deduplicate reissued records and reconcile sublots to accepted item identifiers. |
| m_mass | physical articles and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh incoming components, outgoing assemblies and residuals on a common net dry mass basis, excluding transport packaging and fixtures. Retain gross and tare where applicable, scale evidence, uncertainty and separate packaging measurements. |
| m_energy | lv_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain source electricity in kWh. Apply 1 kWh = 3.6 MJ after reconciling meters and attribution. |
| m_normalize | all attributable exchanges | Declared row property | Declared row unit per reference flow | Divide each attributable measured cohort exchange by the same positive count of unique first-accepted handbacks. Preserve kg and item separately. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | New customer-owned principal components in site custody with an eligible separately priced order, identified lots and a specified complete dedicated article. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Dry workshop final assembly of a customer-owned pilot burner dedicated to a named conventional civilian industrial furnace main burner. |
| recursive_input_rule | Track earlier manufacture of incoming parts through owner-supplied records. Keep internal custody moves and pre-gate rework within the original item history. Link any separately commissioned upstream service at its own boundary once. |
| upstream_dataset_requirement | Preserve traceable owner component production and separate transportation links for the broader study. Link actual contractor consumables, energy and external treatment to their recorded interfaces and document where each burden is accounted for. |
| disclosure | Declare the charge and title basis, named article dedication, completed state, receipt and gate locations, site and matched cohort, excluded operations, meters, net mass evidence, disposition and coverage gaps. |

| rule_id | Applies to | rule | source_ids |
| --- | --- | --- | --- |
| b_order | qualifying order | Require linked title terms, owner stock issue and receipt, order specifying the complete dedicated article and dry route, separately stated service fee and invoiced service line, authorized first acceptance and the physical factory handback. A provider sale of a finished good, mixed principal ownership or an unverified end application makes the order ineligible. | unsd-cpc3-2025; unsd-isic4-2815; baso-offer; honeywell-zmi |
| b_gate | onsite assembly | Include site receipt, custody staging, recorded dry assembly activity, attributable support and documentary conformance work, included handling and packing up to first accepted factory handback. Exclude component production, external freight, post-gate activity, field work, live operation and independent tests. | baso-catalog; honeywell-zmi; epa-lci |
| b_cohort | custody and release | Match histories by site, part family and revision, dry route and handback window. Include earlier attributable work for accepted items and terminal rejects explicitly attributable to the same closed cohort. Carry open work forward with its own burden and keep unresolved or unrelated failed jobs separate. | epa-lci |
| b_residuals | releases and disposition | Distinguish usable owner returns, stock, discarded rejects, separately collected waste and actual environmental releases. Retain the owner and receiver for each and link actual treatment once. Record an applicable unmeasured release as a gap. | epa-lci |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| pilot_final_assembly | Industrial furnace pilot burner dry final assembly and handback | required | Traceable order meeting ownership, fee, dedication, completion and factory handback gates. | foreground | pilot_assembly_service |

### Process: Industrial furnace pilot burner dry final assembly and handback (`pilot_final_assembly`)

#### Inputs

##### Product flows

###### Owner-furnished pilot burner housing (`owner_housing`)

Capture each externally received pilot burner housing with part identity, owner, lot and net mass. Use the row when the order stock list identifies this article.

- Selected flow: Industrial furnace pilot burner housing
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: baso-catalog; honeywell-zmi

###### Owner-furnished steel pilot burner tube (`owner_steel_tube`)

Record this part only when the owner issue record identifies a steel pilot burner tube. Record an actually received distinct article or material in its own row.

- Selected flow: Industrial furnace pilot burner steel tube
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: baso-catalog; honeywell-zmi

###### Matched low-voltage electricity (`lv_electricity`)

Apply the selected flow to attributable purchased low-voltage end-use electricity that matches the native supply definition. Use a distinct verified identity for another measured supply.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_electricity`
- Sources: epa-lci

###### New corrugated carton (`carton_input`)

Record the net mass of new corrugated cartons actually issued to the service before the factory gate. Track reused containers by custody in separate records.

- Selected flow: Corrugated cardboard carton
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: baso-catalog; epa-lci

#### Outputs

##### Product flows

###### Completed assembly service (`pilot_assembly_service`)

Record one distinct first-accepted handback per qualifying complete customer assembly. A returned reject or unused part contributes no service count.

- Selected flow: Contract final assembly service for a first-accepted customer-owned industrial furnace pilot burner assembly
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; baso-offer

###### Accepted physical pilot burner assembly (`accepted_pilot`)

Record the measured net mass of the accepted dry owner article as a separate custody handback. Transfer the linked assembly inventory once when building the owner's larger study.

- Selected flow: First-accepted dedicated industrial furnace pilot burner assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; honeywell-zmi

###### Unused owner housing returned (`returned_housing`)

Record a housing separately when returned unused to its owner. Keep other returned component identities in their own rows.

- Selected flow: Unused industrial furnace pilot burner housing
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-lci

###### Nonconforming pilot assembly returned (`returned_reject`)

When an intact rejected assembly is returned for owner disposition, record it separately as a custody return. An actual waste consignment uses the applicable waste exchange.

- Selected flow: Nonconforming industrial furnace pilot burner assembly returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-lci

###### Corrugated carton handed back (`carton_return`)

Record the corrugated carton physically handed back with the article, outside the article's net mass. Link the associated packaging burden once.

- Selected flow: Corrugated cardboard carton handed back
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: baso-catalog; epa-lci

##### Waste flows

###### Discarded whole pilot assembly (`discarded_pilot`)

Record a whole rejected assembly here only when documented as discarded. Keep separately segregated material fractions in their individual rows and record the actual receiver.

- Selected flow: Discarded industrial furnace pilot burner assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-lci

###### Discarded corrugated cardboard (`carton_waste`)

Record corrugated cardboard that leaves the site as waste, with separately verified quantity, treatment destination and any contamination information needed to select its waste flow.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-lci

For a real dataset, add one individual row for each additional recorded part, consumable, packaging material, waste or direct elementary exchange. Use the measured substance and receiving compartment for a direct release. Keep supply-chain emissions in the linked datasets. Verify absent exchanges from the activity and site records, and disclose unmeasured applicable exchanges as gaps. Published route sources provide no transferable electricity, net item mass, yield or waste ranges for this service. [epa-lci]

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | shared workshop load | Assign direct measurements first. Separate parent and subordinate meter readings into disjoint intervals and loads. Allocate only the remaining shared load with a documented physical driver that reflects measured demand, such as occupied equipment time within comparable measured load states. Include all jobs using that shared load in the driver total and reconcile allocations and unassigned load to the measured pool. Hold unexplained or unsupported portions open. | epa-lci |
| a_attempts | rework, rejects and open work | Accumulate all attributable attempts and inspections against the same article or traced sublot. Include terminal rejects only when linked to the same closed cohort and carry open jobs and their burdens into the eventual eligible cohort. Exclude an unlinked failed job from the normalized numerator and disclose its separate burden. | epa-lci |
| a_owner | physical returns and residues | Keep the billed service as sole quantitative reference. Track the owner article, usable returns and discarded items through their separate disposition. Reconcile ownership, supply and waste treatment across linked models to avoid duplicate burdens. Document independent product use evidence before assessing any multifunctionality. Disclose sales or recoveries separately from the measured inventory and leave substitution outside this inventory. | unsd-cpc3-2025; epa-lci |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | pilot_final_assembly | Eligibility and count | Order, invoice, acceptance and custody records | Order and fee line, ownership terms, site, named furnace and main burner, article and revision, customer issue lot, item or sublot ID, dry route record, acceptance signature and time, authorized recipient and custody handback time | Join each receipt and item history to the order, separate invoice line and the first acceptance and handback pair. Verify customer title and reconcile identity and released quantity. | item | Every custody and disposition event | Receipt through first accepted handback or terminal disposition, including earlier contributing periods | Contracted factory and its collection point | Count unique complete items after both gate events and use the later gate time. | Signed acceptance, custody receipt and handback, and traceable separately priced order and invoice |
| cp_owner_mass | pilot_final_assembly | Dry article mass and stock | Owner-part and workshop stock ledger | Part identity, owner, lot, accepted item ID, opening and closing stock and work, net receipt and handback masses, incorporated minor additions, unused and rejected returns, discarded item mass, gross and tare, scale and uncertainty | Trace each lot through stock, work, receipts and disposition. Measure dry unpackaged items and record added material separately. Use calibrated or verified scales and reconcile measured totals before normalization. | kg | Each receipt, stock boundary and disposition | Full matched cohort histories including opening and closing stock intervals | Contractor receiving, assembly, staging and handback points | Sum disjoint events for each exchange and reconcile component and assembly mass on the same basis. | Scale verification, tare support, observed data coverage and inventory reconciliation |
| cp_electricity | pilot_final_assembly | Attributable workshop electricity | Electricity meter and equipment records | Supply type, meter ID and hierarchy, time intervals, raw readings, work and support activities, shared-load driver values for all jobs, attributed and unassigned electricity | Align nonoverlapping meter intervals with custody and work records including repeats. Verify end-use supply and reconcile allocation to the measured parent meter. | kWh converted to MJ | Each meter interval | Full histories contributing to the same cohort and separately tagged open work | Measured site equipment and support loads | Per reference flow | Verified meters, raw readings, activity links and allocation reconciliation |
| cp_pack_disposition | pilot_final_assembly | Packaging and residual disposition | Scale, dispatch and receiver records | Item or lot, packaging type, dry net mass, reused stock, disposition, owner, receiver, destination and transfer time | Weigh each packaging and waste type separately. Link its custody, reuse or actual waste route to the cohort and avoid duplicate entry of a whole article and its separated fractions. | kg | Each issue, return or disposal | All linked site intervals through the first accepted handbacks or terminal closures | Contractor packing and authorized collection points | Sum by distinct exchange and disposition before division by Q. | Calibrated weights, receiver evidence and independently reviewed site totals |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | pilot_assembly_service | Q is the positive sum of distinct complete accepted factory handbacks in the matched cohort. Count once at the later of authorized first acceptance and physical handback. | Order and item IDs, timestamps, completeness and accepted dispositions | Cohort Q in item | unsd-cpc3-2025; baso-catalog |
| c_balance | dry physical article mass | Reconcile opening dry stock and work plus received principal components plus separately measured incorporated additions against closing stock and work, accepted handbacks, usable returns, rejected returns and discards. Treat internal transfers and reversals consistently and count each terminal movement once. Assess any difference against documented combined scale and stock uncertainty. | Cohort custody movements, calibrated net kg, stock boundary readings, residual disposition | Net kg closure and explained difference before normalization | epa-lci |
| c_energy | lv_electricity | Convert disjoint attributable meter readings using 1 kWh = 3.6 MJ after direct assignments and documented shared-load allocation reconcile to the meter. | Verified source kWh and timed physical allocation evidence | Attributable cohort MJ | epa-lci |
| c_norm | eligible cohort exchanges | Divide each attributable exchange amount by Q after stock and load reconciliation. Preserve the article's measured mass per accepted item as a reported physical attribute. | Cohort quantity by row and positive Q | Declared exchange unit per reference flow | epa-lci |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| d_title | each accepted item | Require traceable order, title, separate assembly fee, named furnace dedication, finished article state and both gate events. | Joined custody records, signed acceptance, handback acknowledgement and invoice |
| d_mass | material balance | Document scale checks, tare, stock boundaries and uncertainty. Investigate discrepancies exceeding the supported combined uncertainty and leave the measured gap visible. | Weighing records, stock reconciliation and corrections with evidence |
| d_power | electricity coverage | Disclose the share of measured and allocated electricity, any gaps, data uncertainty and whether the selected supply matches the site. | Meter verification, interval coverage and allocation reconciliation |
| d_limits | cohort representation | Record site, date, revision, work states and observed exceptions. Separate supported zeros, unavailable values, and inapplicable exchanges. | Matched cohort, exception record and site coverage review |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | contract and article | Reject absent or conflicting title, price basis, dedicated furnace identity, dry scope or evidence of complete accepted physical handback. Reject provider-owned goods and unrelated appliance, standalone valve or generic work orders. | unsd-cpc3-2025; unsd-isic4-2815; baso-offer; honeywell-zmi |
| v_count | reference flow | Require a positive deduplicated Q, a complete linked acceptance and handback for each denominator item and one item per service reference. Flag mismatched lot, gate dates or release quantities. | unsd-cpc3-2025; baso-catalog |
| v_balances | mass and electricity | Reperform the dry mass closure and meter reconciliation with the exact matching cohort, including open stock, rejected items and shared loads. Resolve unsupported differences and prevent double counting accepted items, residuals, packaging, power and linked transfers. | epa-lci |
| v_identity | inventory and evidence | Flag incorrect flow identity, missing unit evidence and unsupported zero, range or estimate. Require verified native identity and property compatibility for an exchange represented as native. Report missing evidence and incomplete required checks. | epa-lci |
| v_reuse | downstream model | Require gate and route comparability plus explicit ownership and burden linkage. Exclude operating, installation and performance estimates from this service result. | unsd-cpc3-2025; honeywell-zmi; epa-lci |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Retrospective input for the separately paid dry final assembly stage of a matching owner-owned industrial furnace pilot burner assembly. |
| allowed_use | Same article dedication, dry route, custody gate and compatible site conditions with traceable linkage of owner component production and contractor burdens. |
| excluded_use | Complete physical assembly production, other appliance pilots, full burner or furnace manufacture, repair, operation, safety performance, installation and an unqualified provider goods purchase. |
| required_metadata | Article and revision, industrial furnace dedication, title and distinct fee evidence, site and period, first gate and Q, stock and load allocation, linked waste treatment and upstream burden ownership. |
| required_quality_disclosure | Matched coverage and uncertainty for handbacks, net masses, stock, electricity, residuals and conditional exchange identities, with explicit treatment of missing evidence and excluded operations. |
| update_trigger | Changed principal title or billing basis, furnace dedication or article state, route or gate, site supply or allocation, residual fall-out or changed supporting evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, pp. 225, 236, 241, 473, 482–483](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Service ownership and fee, subclass and neighboring equipment services, and the corresponding dedicated physical parts family. |
| unsd-isic4-2815 | official_guidance | [UNSD ISIC Revision 4 class 2815, Manufacture of ovens, furnaces and furnace burners](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/en/27/2815) | Manufacturing activity and relevant equipment boundaries. |
| baso-offer | literature | [BASO Gas Products, 2022 Product Catalog and Value Added Assemblies offer](https://www.baso.com/2022-baso-product-catalog) | Actual offer for completed custom assembly and customer-supplied items as an available commercial option. |
| baso-catalog | handbook | [BASO Gas Products, 2022 Product Catalog, Value Added Assemblies, PDF p. 2](https://www.baso.com/wp-content/uploads/2022/02/BASO-CATALOG-02102022.pdf) | Physical pilot assembly example and offered assembly and packing scope. |
| honeywell-zmi | handbook | [Honeywell Kromschröder, Pilot burners ZMI, ZMIC, ed. 10.19, pp. 3–4, application examples](https://docuthek.kromschroeder.com/download.php?doc=63049&lang=en) | Dedicated integrated industrial furnace pilot assembly as an actual physical article. |
| honeywell-ipg | handbook | [Honeywell Hauck, Ignition Gas Pilots IPG](https://process.honeywell.com/us/en/products/thermal-solutions/burners-and-heat-exchangers/pilot-burners/ignition-gas-pilots-ipg) | Factory-assembled article example independent of BASO. |
| epa-lci | official_guidance | [US EPA, Life Cycle Assessment Principles and Practice, 2006, Chapter 3](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1000L86.TXT) | Inventory measurement, system tracing, physical allocation and data quality. |
