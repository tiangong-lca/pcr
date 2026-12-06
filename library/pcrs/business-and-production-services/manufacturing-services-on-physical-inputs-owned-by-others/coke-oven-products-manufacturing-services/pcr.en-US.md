---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.coke-oven-products-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll conversion of customer-owned coking coal to dry-quenched metallurgical coke

## 1. Scope and Applicability

Use this PCR for retrospective inventory of a paid conversion service at an existing coke works. A customer supplies and retains title to identified cleaned coking coal and owns the resulting metallurgical coke. The gate begins at documented receipt into the processor's custody and ends at the first documented customer acceptance and custody release for one declared grade of dry-quenched metallurgical coke. Verify the purchase and inventory title for the feed, the contract's finished-material title, and a separately billed conversion service using records for the same customer and cohort. An invoice component tied to tonnes or a pass-through of coal cost alone is insufficient. [unsd-cpc3-notes-2025, antai-coke-toll-2024, antai-coke-continuation-2024]

The Antai disclosures document a commercial dry-quench conversion route, customer-owned feed and coke, and a distinct conversion charge. They distinguish the customer's separate resale of raw coke-oven gas to a processor, even where the asset or buyer is in the same enterprise. The annual report distinguishes actual processing revenue and tonnes from own-account sales. SunCoke's Vitória disclosure illustrates separate operating and technology charges and a separate steam boundary. Its public account alone cannot establish the feed and finished-coke title for a specific contract or substitute for the applicable site's process records. The JRC coke-oven chapter informs inventory compartment and control coverage. These public sources supply no transferable values for yields, moisture, utilities, emissions, or co-output shares for this gate. [antai-coke-toll-2024, antai-coke-continuation-2024, antai-annual-2024, suncoke-s1-2011, jrc-iron-steel-2013]

The route is a subset of CPC 3.0 subclass 88411 under Division 88. Exclude production for the processor's own sales, coke purchased for resale or as replacement, coal mining and washing, stand-alone logistics or coal mixing, wet-quenched coke, independent processing of gas after handoff, electricity generation after the recovered-energy gate, later cargo transport and downstream ironmaking. Exclude separately licensed technology and stand-alone maintenance or energy service contracts. [unsd-cpc3-notes-2025, antai-coke-toll-2024, suncoke-s1-2011, jrc-iron-steel-2013]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.coke-oven-products-manufacturing-services |
| classification_refs | CPC 3.0 subclass 88411, narrower |
| covered_products | Paid conversion of customer-owned cleaned coking coal to one contracted grade of dry-quenched metallurgical coke, in customer ownership. |
| excluded_products | Own-account coke, other coke routes, raw gas processing after transfer, downstream power generation or ironmaking, and stand-alone licences, coal handling, or transport. |
| representative_product | One mass-based service evidenced by first accepted release of the customer's specified metallurgical coke. |
| production_route | Existing coke-oven conversion, dry quench, grading and acceptance, with documented gas and recovered-energy interfaces. |
| market_state | Billed manufacturing service through first accepted release at the coke works. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted conversion of identifiable customer coking coal to the agreed grade of dry-quenched metallurgical coke. |
| How much | Service evidenced by 1 kg net accepted coke on its recorded as-released moisture basis. |
| How well | Meet one agreed coke grade and acceptance specification, with recorded size class, moisture result and agreed quality checks and disposition. |
| How long or cycle | One linked customer campaign from weighed custody receipts through first accepted release, with traced stock and open lots carried to the matching campaign. |
| reference_flow_link | toll_cokemaking_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll cokemaking service for customer-owned coking coal |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer and contract identifier; documented title to feed and accepted coke; separately billed service; site and dry-quench route; feed lot and campaign join; accepted coke grade and measured quality; unique gate acceptance and net kg on as-released moisture basis; cohort stock and rework status; gas and recovered-energy interfaces and destinations; inventory partition and data coverage |

The service is the sole quantitative reference. The corresponding accepted coke documents a physical custody transfer and is retained as a separate exchange in the material ledger. Its mass does not create a second reference or a second unit of service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_coke | toll_cokemaking_service, customer_accepted_coke | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated gate or traceable integrated net weighing for the unique first acceptance of the declared grade, with observed tare where applicable and matched moisture sampling. |
| record_moisture_basis | Feed, accepted coke and coke-bearing stocks and residuals | Mass fraction | kg/kg | Keep as-weighed quantities and material-specific moisture results. Convert to dry mass for solids reconciliation only. Keep the reference on the recorded as-released moisture basis. |
| align_meter_units | Electricity, fuel, gas, steam and heat | Energy, mass or volume | kWh, MJ, kg or m3 | Preserve original carrier units and metering conditions. State wet or dry gas volume and reference state, and use a matched composition or direct heat measurement for conversions. Distinguish steam mass from useful heat. |
| reconcile_release_load | Air pollutant and water release | Mass | kg | Match reported mass to the correct release, or integrate matched concentration, flow and time on a consistent measurement basis. Record pollutant identity, air or water compartment, test coverage and reporting limit. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified customer-owned cleaned coking coal in weighed lots received at the coke works into processor custody. |
| starting_condition_role | Customer-owned technosphere material recorded in the service's material and carbon ledgers. |
| product_classification_scope | A paid, customer-title retained subset of CPC 3.0 88411, distinct from coke goods sales and from technical licensing, external gas processing, electricity generation and ironmaking. |
| recursive_input_rule | Enter physical coal once from the customer's account. Record retained materials circulated or reworked within the gate as internal transfers. Where the study links coke goods, attach the source coal burden at one explicitly named node only. |
| upstream_dataset_requirement | Use representative background datasets for operator-supplied exchanges and linked waste treatment. For a linked coke goods model document upstream coal and delivery up to receipt and verify that those burdens are represented once, outside the conversion-only result. |
| disclosure | Declare custody points, service billing, grade and moisture basis, metering perimeter, coverage period, stock reconciliation, separately purchased outputs, split of joint burdens and actual residual destinations. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| custody_gate | Conversion cohort | Include custody storage and movement, conversion, dry quenching, grading and screening, relevant equipment and environmental control loads, attributable retries and first accepted release. Include in-scope materials and services for maintenance and waste handling from actual records. Disclose the treatment of long-lived equipment infrastructure and any defensible material exclusion in the study's own reporting scope. End at accepted customer custody before downstream haul, gas upgrading and power generation. | unsd-cpc3-notes-2025, antai-coke-toll-2024, jrc-iron-steel-2013 |
| customer_title | Feed, coke and fee | Pair title and custody records with campaign, first acceptance and billed conversion. Separate customer cohorts, operator-owned coal and coke, material purchases, separate licences and gas purchases even when parties net payments. Exclude wet-quenched lots from the eligible cohort and reconcile transition and remaining burdens to their own lots. | unsd-cpc3-notes-2025, antai-coke-toll-2024, antai-coke-continuation-2024, antai-annual-2024 |
| gas_heat_interface | Registered material and energy crossings | Register raw gas on transfer of custody at the measured interface before external gas processing, including a documented on-site sale that crosses the modelled custody boundary. Include only in-gate recovery equipment loads. Register useful exported steam or heat at the measured interface before end use. Internal gas use and heat reuse remain internal with their associated on-site emissions. | antai-coke-toll-2024, antai-coke-continuation-2024, suncoke-s1-2011, jrc-iron-steel-2013 |
| released_transfers | Controls, rejects and residuals | Place direct releases at the actual control or discharge outlet. Record wastewater sent for outside treatment as a technosphere transfer and link treatment once. Track captured dust, off-grade coke, screened fractions, unfinished stock and unused returned feed to their documented destinations. Keep recovered residues out of elementary air emissions. | antai-coke-toll-2024, jrc-iron-steel-2013 |
| comparison_gate | Comparative or counterfactual inventory | For an alternative or baseline retain its own site, route, period, feed and output scope, equal accepted grade and moisture basis, first-release gate, shared-treatment and energy interfaces, and underpinning weighed, metered or reported records. Attach upstream coal, freight and downstream fate consistently on both sides, with each burden once. Report the boundary reconciliation and the support and uncertainty for each input replaced. Omit numerical comparisons if equivalent records are unavailable, and retain the observed stand-alone result separately. | unsd-cpc3-notes-2025, jrc-iron-steel-2013 |

## 6. Process Inventory Structure

Use one foreground service process with auditable stage, custody and meter ledgers. Add an individual exchange for every material in-scope carrier, auxiliary, residue or pollutant observed. Example pollutant rows identify distinct quantities. Match actual monitoring coverage and elementary compartments, and use additional specific rows if another measured substance or size fraction applies. A missing reading is a data gap. Demonstrate physical absence of conditional exchanges from the actual boundary. Missing quantities cannot be replaced by contract settlement amounts, facility averages or literature rates.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_cokemaking | Customer-owned coal conversion and accepted coke release | required | Matched paid dry-quench cohort and first accepted release of one metallurgical coke grade | foreground_production | per 1 kg reference flow |

### Process: Customer-owned coal conversion and accepted coke release (`toll_cokemaking`)

#### Inputs

##### Product flows

###### Customer-owned cleaned coking coal (`customer_coking_coal`)

Weigh the identified customer lot into custody. Retain its origin, received moisture, carbon characterization, and any separately returned amount.

- Selected flow: Customer-owned cleaned coking coal
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: antai-coke-toll-2024

###### Purchased grid electricity (`purchased_electricity`)

Use matched electricity readings for in-gate conversion, dry quench, internal handling and controls, including justified shares of common meters.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

###### Purchased natural gas (`purchased_natural_gas`)

Use net attributable purchased natural gas, including evidenced in-gate losses, after applicable returns, transfers and unconsumed stock. Convert to MJ on a matched reference state and calorific basis. Reconcile actual burn independently and trace internal reused coke-oven gas within the system.

- Selected flow: Purchased natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

###### Supplied process water (`supplied_process_water`)

Include externally supplied metered water used by the eligible gate, without recounting internal recirculation. Distinguish any separately measured water supply class.

- Selected flow: Supplied process water
- Flow property / unit: Volume / m3
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

#### Outputs

##### Product flows

###### Toll cokemaking service for customer-owned coking coal (`toll_cokemaking_service`)

This is the sole quantitative reference, backed by the matching fee and first accepted net mass of the contracted coke grade.

- Selected flow: Toll cokemaking service for customer-owned coking coal
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: unsd-cpc3-notes-2025, antai-coke-toll-2024

###### Customer's dry-quenched metallurgical coke (`customer_accepted_coke`)

Record the physical custody return of the first accepted coke of the nominated grade, matched to the service event. Carry this material quantity separately in the physical ledger without adding another reference.

- Selected flow: Customer's dry-quenched metallurgical coke
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: antai-coke-toll-2024, antai-annual-2024

###### Returned customer-owned cleaned coking coal (`returned_unused_coal`)

Record unprocessed feed returned to the customer using actual return weight and measured moisture. Link it to the matching receipt and disposition.

- Selected flow: Returned customer-owned cleaned coking coal
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: antai-coke-toll-2024

###### Raw coke-oven gas (`raw_coke_oven_gas`)

Record metered net custody transfer before separate gas processing. Confirm covered time, report gas measurement state, and retain independent energy or carbon support for the co-output ledger. A commercial balance derived by coal minus coke cannot replace a measured quantity.

- Selected flow: Raw coke-oven gas
- Flow property / unit: Volume / m3
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: antai-coke-toll-2024, antai-coke-continuation-2024, jrc-iron-steel-2013

###### Exported recovered steam (`exported_recovered_steam`)

Report the useful energy of independently metered steam supplied before downstream use. Preserve the match to delivery and return state records and retain transported mass in the water ledger.

- Selected flow: Exported recovered steam
- Flow property / unit: Energy / MJ
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: suncoke-s1-2011, jrc-iron-steel-2013

###### Exported recovered heat in hot water (`exported_recovered_hot_water`)

If the site has an independent hot-water circuit, record net measured useful heat exported at that interface. Demonstrate it is not heat already counted in the gas or steam ledger.

- Selected flow: Exported recovered heat in hot water
- Flow property / unit: Energy / MJ
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

###### Accepted coke breeze (`marketable_coke_breeze`)

Record separated coke breeze as a co-output only with documented acceptance to a declared use. Retain its measured net mass and moisture and exclude it from the metallurgical-coke grade denominator.

- Selected flow: Accepted coke breeze
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: antai-coke-toll-2024, jrc-iron-steel-2013

###### Accepted coke nuts (`marketable_coke_nuts`)

Identify the independently accepted smaller screen fraction and its declared use and measured release. Keep its net mass out of the reference denominator.

- Selected flow: Accepted coke nuts
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: antai-coke-toll-2024, jrc-iron-steel-2013

##### Waste flows

###### Coking wastewater sent to treatment (`coking_wastewater_to_treatment`)

Identify the in-gate stream and metered volume before delivery and keep its measured constituents in the transfer record. Independently identify any in-gate direct water discharge by constituent and actual receiving water.

- Selected flow: Coking wastewater sent to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

###### Captured coke dust delivered as waste (`discarded_coke_dust`)

Track only captured coke dust declared as waste, through actual handoff and receiver records. Maintain separate records for reused, sold or emitted fractions.

- Selected flow: Captured coke dust delivered as waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: antai-coke-toll-2024, jrc-iron-steel-2013

###### Discarded off-grade metallurgical coke (`discarded_offgrade_coke`)

Weigh any permanently rejected coke sent to waste treatment and record actual disposition. Keep potentially usable fractions and internal rework apart from this waste exchange.

- Selected flow: Discarded off-grade metallurgical coke
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

##### Elementary flows

###### Fossil carbon dioxide to air (`emitted_fossil_carbon_dioxide`)

Record verified attributable direct fossil carbon dioxide at the disclosed air boundary. Reconcile combustion and other direct releases by outlet and interval. Retain carbon in coke and transferred gas in their respective carbon-ledger terms.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

###### Sulfur dioxide to air (`emitted_sulfur_dioxide`)

Report the attributable direct sulfur dioxide mass from validated monitored or reported source data for the campaign, keeping actual emission coverage.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

###### Nitrogen oxides expressed as nitrogen dioxide to air (`emitted_nitrogen_oxides`)

Use the measured reporting convention for nitrogen oxides. If reported as nitrogen dioxide equivalents, preserve this basis and avoid adding a duplicate separately reported constituent.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

###### Filterable particulate matter to air (`emitted_filterable_particulate`)

Record the measured filterable fraction at its actual outlet and its method. Keep particle-size subclasses or fugitive releases separately only when overlap has been reconciled.

- Selected flow: Filterable particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

###### Fossil methane to air (`emitted_fossil_methane`)

Record verified fossil methane from each applicable combustion outlet or independently evidenced direct gas release. Keep combustion slip and leaks or vents disjoint by source and interval.

- Selected flow: Fossil methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable release in kg by the matched cohort’s first accepted net coke kg of the specified grade.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013, epa-ap42-natural-gas-combustion-supplement

###### Combustion nitrous oxide to air (`emitted_combustion_nitrous_oxide`)

Include only an actual in-gate firing source with compatible outlet measurement or a factor matched to the fuel, equipment, firing mode and controls.

- Selected flow: Combustion nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable release in kg by the matched cohort’s first accepted net coke kg of the specified grade.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: epa-ap42-natural-gas-combustion-supplement

###### Carbon monoxide to air (`emitted_carbon_monoxide`)

Include material site-specific carbon monoxide supported by compatible outlet or firing evidence, or by an independently quantified raw-gas release and matched composition.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable release in kg by the matched cohort’s first accepted net coke kg of the specified grade.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013, epa-ap42-natural-gas-combustion-supplement

###### Hydrogen sulfide to air (`emitted_hydrogen_sulfide`)

Include a material in-gate hydrogen sulfide release only at a verified outdoor outlet or measured gas leak. Keep sulfide in recovered gas and combustion sulfur dioxide separate.

- Selected flow: Hydrogen sulfide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable release in kg by the matched cohort’s first accepted net coke kg of the specified grade.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

###### Ammonia to air (`emitted_ammonia`)

Include a material in-gate ammonia release only at a verified outdoor outlet or measured gas leak. Keep ammonia in recovered gas and wastewater out of the air release.

- Selected flow: Ammonia to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified attributable release in kg by the matched cohort’s first accepted net coke kg of the specified grade.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

###### Benzene to air (`emitted_benzene`)

Where monitored or separately reported, attribute direct benzene releases to the documented site boundary and source class. Disclose any missing monitoring coverage.

- Selected flow: Benzene to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange quantity divided by net accepted coke mass for the same cohort.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: jrc-iron-steel-2013

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_attribution | Service and electricity or materials used by other operations | Subdivide using measured stage or meter activity. Attribute dedicated in-gate demand and releases directly. Use a measured, causally related driver with complete cohort coverage for a truly shared site load, and reconcile the attributed totals to the primary meter or record. Keep downstream energy generation and gas processing outside the partition. | jrc-iron-steel-2013 |
| identify_joint_outputs | Coke, screened fractions, raw gas, useful heat and steam | Establish a saleable or useful co-output with measured outlet quantity, documented acceptance or use, recognized ownership and a separate destination. Separate recovery, internal circulation, releases and disposal. Distinct useful gas and steam streams may both qualify if meters demonstrate disjoint energy. Heat reported as the useful energy of exported steam is one output. | antai-coke-toll-2024, antai-coke-continuation-2024, suncoke-s1-2011, jrc-iron-steel-2013 |
| assign_joint_burdens | Unavoidable unsegregated burdens | After direct attribution, use a documented physical relationship specific to the burden if demonstrated. Disjoint energy can support energy-related partition only when all relevant useful outputs and any return enthalpy are covered and a causal connection is justified. Preserve unallocated totals, normalized shares and sensitivity. If causal partition cannot be substantiated, report the unallocated joint inventory and disclose that a service-only result is unresolved. No substitution credit is embedded in the service inventory. | jrc-iron-steel-2013 |
| no_duplicate_custody | Service reference, accepted coke and inventory movements | Conformant coke evidences the service and represents the associated custody return. Keep it paired with the sole service reference. Internal rework and rejected lots stay in the balance with their actual burdens, but only one accepted release contributes to the denominator. Include comparable processing failures borne by the eligible cohort. | unsd-cpc3-notes-2025, antai-annual-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_title_service | toll_cokemaking | Ownership and service | Contract, material register and billed settlement | Contract, customer, owner, input lot and release IDs, fee line, related gas or goods sale invoice and settlement date | Join the signed title and billing instruments to lot records. Separate processing fee from goods, gas, energy or licence amounts, even when cash is set off. | record | Per contract and billing period | Same conversion campaign and its settlement | Processor, customer and distinct counterparties | Confirm each lot and acceptance once before it enters the eligible population. | Signed title clauses, custody register, processing invoices and corroborating settlement |
| cp_accepted_gate | toll_cokemaking | Reference mass and grade | Calibrated weighing and customer acceptance | Feed, stock, campaign and release IDs, scale ID, gross, tare, net, lot disposition, grade, moisture sample and test basis | Read traceable receipt, stock, gate and first acceptance records. Match each weight and sample to the lot and grade. | kg | Every matched receipt, stockcut and release | Opening stock, accounted campaign and closing stock until linked release | Scales at the selected coke works and nominated acceptance gate | Sum unique accepted net kg on the recorded as-released basis for qualifying lots. Carry stock and rework to the traced lots. | Calibration, sample trace, signed grade and disposition record, duplicate check |
| cp_utilities | toll_cokemaking | Resources and shared loads | Carrier meter, purchase or issue record | Meter ID, carrier, unit, boundary, timestamps, state, reading, internal reuse, applicable utility totals and driver | Use calibrated meter intervals, bills and issue records matched to the service. Document the reason and data for each split of a shared load. | kWh, MJ, kg or m3 as recorded | Meter interval and campaign close | Same campaign and attributable stock and interruption intervals | In-gate users and mapped shared meters | Subtotal independently metered amounts per carrier. Reconcile the shared remainder before normalizing to accepted coke mass. | Meter diagram, calibration, reconciliation, driver records, documented outages |
| cp_outputs | toll_cokemaking | Co-output, reject and residual disposition | Weight, transfer meter, stock and receiver record | Stream and outlet ID, time, net weight or meter reading, moisture or state, receiving actor, intended use and route, record of internal handling, steam delivery and return | Join meter, stock, disposal and purchaser records. Separate raw gas resale, exported heat or steam, internal use and residual fates. | kg, m3 or MJ on declared conditions | Every release, transfer or applicable meter interval | Matched production, storage and handoffs | Actual custody interfaces and waste reception | Keep disjoint subtotals for each stream, use, treatment, return and internal movement. | Custody sign-off, manifests, buyer acceptance, meter overlap check |
| cp_gas_fate | toll_cokemaking | Fuel and coke-oven gas disposition | Gas meters, line map, firing interlocks and samples | stream and grade, measured composition and heating value, reference state and moisture basis, purchased or recovered supply, opening and closing inventory, sale and transfer, reuse, bypass, purge, actual firing interval, unit and outlet, control and leak evidence | Reconcile physical dispositions by stream using calibrated data and unit records. Match a burner reading to evidenced active firing and its outlet only after resolving downstream nonburn paths. | kg, reference m3 or MJ on matched basis | Each firing or release mode and campaign close | Matched campaign operation and stock intervals | In-gate oven heating or auxiliary firing, gas recovery outlet and actual leak point | Reconcile supply, recovery, transfer, actual firing and nonburn fates by stream | Meter and operating records, gas specification, custody and release evidence and control state |
| cp_releases | toll_cokemaking | Environmental emissions | Reported inventory or measurement and sampling log | Pollutant, source and outlet, compartment, interval, concentration, flow, matched composition, measurement or factor basis, detection limit and actual control coverage | Retain measured or attributable reported loads and validated calculations for the site and campaign. Document uncovered sources and periods. | kg per pollutant and covered interval | Each report or sample interval and campaign close | Complete screened campaign with any uncovered intervals flagged | In-gate direct release points and independently identified wastewater handoffs | Reconcile unique mass by pollutant and compartment, including separately reported fugitive loads. | Source report, test method, instrument basis, coverage and uncertainty |
| cp_comparison | toll_cokemaking | Alternative scenario evidence | Matched baseline or alternative inventory register | Site and dates, grade and moisture, ownership, boundaries, substitutions, source documents, linked treatment and uncertainties | Join the actual alternative dataset at the same accepted gate. Verify records and separate observed values from modeled substitutions. | record | Per comparison and scenario | Each observed and comparison cohort's own declared period | Paired sites and linked boundary interfaces | Record gaps by scenario and retain basis reconciliation alongside the observed result. | Site weights, release and meter records, boundary crosswalk and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_release | all inventory rows | Sum the attributable exchange within the matched cohort and divide by total unique net accepted coke kg on the recorded as-released moisture basis. | Matched exchange amounts, first acceptance records, any justified allocated amount | Exchange quantity per 1 kg reference flow | unsd-cpc3-notes-2025 |
| dry_solids_reconciliation | Solids, stock and moisture | Multiply each as-weighed lot mass by one minus its matched wet-basis moisture mass fraction for the dry ledger. Compare each closing-minus-opening stock change and transfer with the actual event list. Record conversion of carbon and other constituents into measured non-solid streams separately from solid loss. | Feed and coke weights, lot moisture fractions, residuals, stock, measured non-solid outputs | Dry-basis solids ledger, stock adjustment and unresolved terms | jrc-iron-steel-2013 |
| carbon_reconciliation | Carbon-bearing feed, fuel, products, gas, emissions and residuals | On a documented basis, compare carbon entering plus opening stock with carbon transferred, emitted or stored at close. Add nonoverlapping release records only. For a reported carbon dioxide mass use the corresponding carbon fraction for the carbon ledger and retain the original elementary carbon dioxide mass. | Measured amounts and carbon content, stock, fuel, raw gas, emissions and residue records | Attributable carbon ledger and closure difference | jrc-iron-steel-2013 |
| gas_fate_and_firing | Purchased natural gas and recovered coke-oven gas | Reconcile purchases, recovery, sales or transfer, inventory, internal reuse, unburned discharge and actual burn by stream. Use matched burner readings for evidenced active firing intervals after resolving bypass, purge, returns and other nonburn paths. Internal reuse carries no second upstream supply burden. For actual in-gate firing, use matched outlet mass, or multiply actual burned activity by a factor compatible with gas grade, unit, firing mode, control and units. Natural gas factors apply only to supported equipment and gas. Coke-oven gas, mixed gases and other modes require matching evidence. | cp_gas_fate; cp_utilities; cp_releases; carbon_reconciliation | Actual gas consumption and disjoint in-gate combustion releases by source | jrc-iron-steel-2013, epa-ap42-natural-gas-combustion-supplement |
| gas_leak_species | Evidenced in-gate vents or leaks | Use measured species mass, matched species concentration times released gas volume in compatible conditions converted to kg, or independently verified leaked gas mass times the matching species mass fraction. Gas generation, sales and typical composition cannot establish a leak quantity. If the basis is gross, deduct evidenced recovery for the same species, source and interval before calculating atmospheric mass. An already measured net outlet has no second deduction. Reconcile overlap with other release records. Report other supported material species separately. Preserve the status and coverage of unknown or below-detection amounts. | cp_gas_fate; cp_releases; carbon_reconciliation | Attributable mass by actual released gas species | jrc-iron-steel-2013 |
| transfer_energy_reconciliation | Raw gas and exported heat or steam | Use a meter of useful energy or convert gas at its matching reference state and reported calorific basis. For a steam transfer with a return, reconcile net useful energy from measured delivery and return enthalpy amounts relative to the same baseline. Count only a separate measured heat stream and preserve both outlet identities. | Gas transfer readings and basis, steam and return readings, recorded state and direct heat metering | Disjoint measured useful energy by outlet | jrc-iron-steel-2013 |
| normalize_releases | Environmental release load | Use site-reported mass or integrate aligned concentration and discharge flow over supported intervals before the campaign normalization. Keep detection limits and coverage metadata, with unknown intervals explicit. | Actual release inventory, coverage, concentration, flow and time | Quantity per separate pollutant and release compartment | jrc-iron-steel-2013 |
| water_reconciliation | Water at the gate | Compare external water and water entering with material or any return against water leaving with coke, steam and other transfers, evaporative losses and measured stock change. Use observed periods and declare any unresolved term. Remove internal recirculation from crossing totals. | Supply and return meters, material moisture records, external liquid and steam transfers, stock and water release evidence | Water ledger and identified gaps | jrc-iron-steel-2013 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| paired_contract_records | Eligibility | Require evidence of both titles, actual conversion billing and identified lots and release records in a single linked cohort. | Signed agreement, matched custody and invoice or settlement records |
| traceable_gate_weight | Reference flow | Require positive accepted net mass and measured lot-level moisture basis for the sole grade. Reconcile duplicate or rejected records. | Verified scale, moisture report, acceptance list |
| reconciled_balances | Solid, carbon, utilities and energy | Reconcile measured totals and stock on the documented basis against uncertainty justified from actual instruments and coverage. Flag unresolved discrepancies instead of filling a gap by balancing subtraction. | Stock books, paired meters, transfer logs, reported releases and reconciliation |
| comparable_boundary | Substitutions and comparisons | Show each source, counterfactual assumption, accepted grade and moisture equivalence and the aligned boundaries. | Scenario register, observed records, signed gate and meter boundary crosswalk |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| verify_title_fee | Scope and gate | Reject a service-scope claim without documented customer ownership of both the input and coke, matched actual fee evidence, custody records and a dry-quench cohort. Separately classified flows or services require their own boundary. | unsd-cpc3-notes-2025, antai-coke-toll-2024, antai-annual-2024 |
| verify_single_denominator | Reference and normalization | Require finite positive total accepted net kg for one grade and a documented as-released basis. Check the feed, resource, pollutant, residue and acceptance records share the attributed cohort. Verify no repeat acceptance, off-grade quantity, invoice settlement mass or estimated shipment appears in the denominator. | antai-coke-continuation-2024, jrc-iron-steel-2013 |
| verify_fates_and_closure | Material, energy and emissions | Reconcile stocks, transferred gas, internal use, carbon, water, recovered energy, distinct direct pollutant releases and residual destinations. Require measured separate outlets for a claimed co-output split and prove the same heat, fuel or pollutant amount appears once. Flag unsupported output quantities, sampling gaps or unresolved material discrepancies as incomplete. | antai-coke-toll-2024, jrc-iron-steel-2013 |
| verify_claims | Dataset and comparison | Disclose actual coverage, excluded downstream stages, allocation, unknown flows, unresolved identities and data sources. Require equivalent gates and evidence before an alternative result or savings claim. A permit limit or published commercial fee cannot become a measured environmental quantity. | unsd-cpc3-notes-2025, antai-annual-2024, jrc-iron-steel-2013 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | An observed service inventory component for a documented matched coke goods study, linked to upstream customer coal and downstream processes as the study requires. |
| allowed_use | Retrospective conversion inventory or matching service on the documented grade, release moisture, route, site-period and environmental interfaces. |
| excluded_use | Own-account coke goods inventory, all coke routes, downstream steel or electricity inventories, facility operation instructions, regulatory compliance inference or unsupported comparative benefits. |
| required_metadata | Study site and period, signed ownership and settlement evidence, cohort and grade, custody and first accepted gate, reference kg and moisture, primary measurements, stock and co-output fates, linked upstream and waste interfaces. |
| required_quality_disclosure | Meter, weighing and sampling coverage, gaps and uncertainty, closure results and exclusions, co-output allocation and sensitivity, source of any replacement quantity, unresolved flows and native identity checks. |
| update_trigger | Change in principal owner or billing terms, coke grade, moisture basis, site or release gate, cooling route, gas or heat interface, metering, pollution controls, or downstream waste fate. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 478](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 input and output ownership and fee test, subclass 88411 scope. |
| antai-coke-toll-2024 | literature | [Shanxi Antai Group, Notice 2024-023, §§ I–III](https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=10203325&stockid=600408) | Customer-owned cleaned coal, dry quench, ownership of coke and raw gas, separately billed processing, and gas resale. |
| antai-coke-continuation-2024 | literature | [Shanxi Antai Group, October 2024 shareholder meeting material, proposal 1, printed pp. 1–4](https://static.cninfo.com.cn/finalpage/2024-10-26/1221522278.PDF) | Earlier realized processing and separate terms for another customer, including independent gas billing and distinction between contractual all-coke quantity and physical grade acceptance. |
| antai-annual-2024 | literature | [Shanxi Antai Group, 2024 annual report, pp. 11–12](https://www.antaigroup.com/uploads/ueditor/20250519/3340598a52fa644e21bf53c6bce7d09b.pdf) | Actual processing production and separately identified processing revenue, customer coke ownership and distinct own-account sales. |
| suncoke-s1-2011 | literature | [SunCoke Energy, SEC Form S-1, Vitória Cokemaking Facility](https://www.sec.gov/Archives/edgar/data/1514705/000119312511075244/ds1.htm) | Independent evidence for customer-supplied coal, separated operating and licensing payments and steam delivery before power generation. |
| epa-ap42-natural-gas-combustion-supplement | official_guidance | [US EPA AP-42 §1.4 Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §§1.4.2–1.4.4 and Tables 1.4-1 and 1.4-2 | Applies to actual natural gas firing only where equipment, mode and control match. Offers no coke-oven-gas or mixed-gas factor. |
| jrc-iron-steel-2013 | official_guidance | [European Commission JRC, Iron and Steel Production BREF, chapter 5, doi:10.2791/97469](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2019-11/IS_Adopted_03_2012.pdf#page=244) | Section 5.1.4.1, Table 5.1 and §5.2 distinguish gas composition, recovery and firing, dry quenching and release sources. Typical composition does not establish a leakage quantity. |
