---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.refined-petroleum-products-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll processing of customer-owned refinery residue by integrated vacuum distillation and delayed coking

## 1. Scope and Applicability

This PCR covers a paid industrial service at one existing integrated vacuum distillation and delayed coking gate. The customer supplies atmospheric distillation residue from one declared heavy sour crude-derived feed grade. The operator takes custody while the customer retains title to the feed and resulting products. A qualifying service cohort joins measured feed processing, the processing fee, and customer acceptance of separately identified and measured refinery hydrocarbon streams and fuel-grade petroleum coke at their first agreed custody transfers. The outputs may enter other units on the same site after acceptance. The functional unit describes the conversion service and uses feed mass to measure its extent. [unsd-cpc3-notes-2025; sweeny-signed-toll-2017; jrc-ref-bref-2015]

The October 2017 SEC filing documents the existing Merey Sweeny paid processing service, and the signed agreement distinguishes custody from title. The 2019 Form 10-K reports historical processing revenues from that facility. ConocoPhillips' 2002 Form 10-K separately documents earlier coker operation and affiliate processing fees. These sources support the existence and commercial boundary of the integrated service. Site records must independently establish the actual feed grade, measurements, acceptance and attributable exchanges for the cohort being modelled. [sweeny-filing-2017; sweeny-signed-toll-2017; psxp-10k-2019; conocophillips-10k-2002]

This is a narrower part of CPC 3.0 subclass 88412. Exclude processor-owned manufacture and sale of petroleum goods, coal coke oven manufacturing services under 88411, stand-alone vacuum distillation or coking service, external slop or slurry as a separate feed, fluid coking, coke calcining, upstream crude extraction and atmospheric distillation, independent storage and transport, and subsequent hydrotreating, blending or combustion. This is a retrospective environmental inventory and custody accounting method. [unsd-cpc3-notes-2025; jrc-ref-bref-2015]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.refined-petroleum-products-manufacturing-services |
| classification_refs | CPC 3.0 subclass 88412, narrower |
| covered_products | Paid integrated vacuum distillation and delayed coking of one customer-owned atmospheric residue feed grade from heavy sour crude. |
| excluded_products | Petroleum goods made on own account, coal coke oven services, other separately bounded refining services and later logistics or use. |
| representative_product | Completed toll service measured by the net incoming residue processed in the matched cohort with accepted custody transfers. |
| production_route | Custody receipt, integrated vacuum distillation and delayed coking, attributable environmental controls and first customer acceptance. |
| market_state | The processor invoices the conversion service. Physical co-outputs are recorded under the customer's title in its custody account. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted integrated conversion of one declared grade of customer-owned atmospheric refinery residue, with customer-accepted physical output transfers. |
| How much | Service for 1 kg of measured net residue processed on the as-metered feed basis in a closed, accepted cohort. |
| How well | Confirm the contracted feed grade and each named hydrocarbon and petroleum coke acceptance specification using traceable lab and custody records. |
| How long or cycle | One matched reporting cohort from feed custody receipt to first accepted transfer of the cohort outputs, reconciled across reporting-period boundaries where needed. |
| reference_flow_link | integrated_toll_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Integrated refinery residue toll processing service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | site and integrated gate; matched cohort and reporting period; toll order and settlement; continuous customer title and custody points; declared heavy sour crude-derived atmospheric residue grade; net measured processed feed mass and as-metered basis; measurement basis for feed water content and for density and sulphur; named hydrocarbon and fuel-grade petroleum coke specifications and first accepted custody transfers; opening and closing stocks and rework; utility and treatment boundaries; emission and residual destinations; scope of any downstream burden allocation |

Declare the qualifiers in dataset metadata or an equivalent linked record. Preserve the actual mass and moisture basis of each stream. The declared service amount has no independent goods mass in the physical material balance.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| processed_feed_mass | integrated_toll_service, customer_atmospheric_residue | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Integrate a calibrated net feed meter at entry to the integrated gate's conversion operations. Reconcile receipts, pre-process stock movements and unprocessed returns, excluding internal recycle and duplicate meter events. Count only feed matched to the accepted cohort. Preserve actual water content on the as-metered basis without applying a dry-feed correction to the service denominator. |
| product_mass_basis | Physical output, stock and transfer records | Mass | kg | Use calibrated net custody measurements and traceable tare or paired density and volume at matching measurement conditions. Retain product moisture, temperature and density bases where applicable. Keep observed as-transferred and derived dry masses separately, and convert using matched measured water mass fractions. |
| energy_water_basis | Site and shared utilities | Energy, mass or volume | kWh, MJ, kg or m3 | Keep delivered electrical energy, fuel lower heating value, net steam energy and water quantities separate. Convert kWh to MJ at 3.6 MJ/kWh if needed for reporting. Use measured steam and return conditions and mass to calculate net heat when the boundary includes condensate return. |
| pollutant_mass_basis | Direct emissions and water transferred for treatment | Pollutant mass | kg | Integrate consistent flow and concentration over the same interval and declared wet or dry and reference conditions. Keep species, receiving compartment, sampling coverage and detection status explicit. Retain measured, calculated and substituted intervals separately. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified customer-owned atmospheric residue of one declared grade received at the integrated vacuum and delayed coking service gate. |
| starting_condition_role | Customer-owned material input measured in the physical ledger, with its upstream production carried separately in a linked goods study. |
| product_classification_scope | Narrower than CPC 3.0 88412 and distinct from coal coke oven services and from refinery goods. CPC groups 333 and 335 describe goods, including applicable petroleum oils and petroleum coke. |
| recursive_input_rule | Trace opening and closing stocks, in-gate vacuum residue, recycle, rework and recovered energy within the integrated gate. Link customer feed production once when constructing a downstream goods model, and identify exchanges already captured in utility or treatment providers. |
| upstream_dataset_requirement | Link representative suppliers for delivered electricity, steam, fuel, water and attributable treatment. Keep customer feed production and prior transport traceable separately from the service. |
| disclosure | Describe custody and meter positions, stock basis, included operations and control interfaces, shared facilities, allocation, treatment and receiving destinations, reporting period and unresolved gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| integrated_gate | Customer-owned feed through first accepted physical transfer | Include custody receipt and in-gate storage, integrated conversion, in-gate handling and controls, and first accepted measured transfers. Include any attributable handling and pollution control even when a shared or customer-operated facility supplies it. Subdivide records for direct attribution only where meter and stream boundaries establish the split. Keep the service reference at the integrated gate. | unsd-cpc3-notes-2025, sweeny-signed-toll-2017, jrc-ref-bref-2015 |
| title_and_close | Matched custody and fee cohort | Link the paid service, incoming customer account, measured processed mass and product-specific acceptance. Segregate processor-owned material and unrelated customers or grades. Reconcile opening and closing stock and carry unfinished material and its burden forward once. A commercial quantity deemed delivered under a contract may corroborate settlement. Physical measurements establish each released mass. | unsd-cpc3-notes-2025, sweeny-signed-toll-2017 |
| water_and_control | Shared or delegated control, wastewater and waste | Include in-gate control and storage burdens. Record sour water handed to a separate treatment operator and waste transport or treatment as attributable technosphere links. Record actual releases at the final included outlet and assign treatment releases through the linked treatment inventory where that provider owns the outlet. De-duplicate shared utility, flare, treatment and vendor inventories using meter and event coverage. | jrc-ref-bref-2015 |
| subsequent_chain | Beyond first accepted transfer | Exclude prior crude production and atmospheric distillation, later hydrotreating and blending, product dispatch and use, and independent commercial activities. Preserve traceable physical output and feed interfaces for a downstream model without assigning those outside burdens to the stand-alone service. | unsd-cpc3-notes-2025, sweeny-signed-toll-2017, jrc-ref-bref-2015 |

## 6. Process Inventory Structure

Retain stage and shared-system ledgers under one integrated service process. Apply one cohort denominator to all exchanges. The rows below are atomic patterns. Add any other materially relevant documented stream or pollutant as its own exchange. Document a conditional row's absence through the gate register, monitoring or transfer records. Missing evidence remains a gap. Public sources provide environmental context and no transferable site-specific inventory ranges for this scope.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| integrated_residue_tolling | Integrated refinery residue toll service | required | Verified fee, continuing title, physical feed meter and accepted outputs for one declared grade and cohort | foreground | integrated_toll_service |

### Process: Integrated refinery residue toll service (`integrated_residue_tolling`)

#### Inputs

##### Product flows

###### Customer-owned atmospheric petroleum residue (`customer_atmospheric_residue`)

Meter net incoming feed of the declared grade. Reconcile receipt, stock and conversion measurements.

- Selected flow: Customer-owned atmospheric petroleum residue
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: sweeny-signed-toll-2017, jrc-ref-bref-2015

###### Imported grid electricity (`imported_electricity`)

Attribute the measured grid import to the cohort. Keep electricity already covered by in-gate generation out of the imported amount.

- Selected flow: Imported grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Imported process steam (`imported_steam`)

Record actual delivered steam energy on the metered return boundary. Reconcile any in-gate generation separately.

- Selected flow: Imported process steam
- Flow property / unit: Energy / MJ
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Imported natural gas (`imported_natural_gas`)

Use measured net attributable natural gas supply on a matched lower heating value basis, including evidenced in-gate nonburn losses after returns, retransfers and unconsumed stock. Reconcile actual combustion independently.

- Selected flow: Imported natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Imported refinery fuel gas (`imported_refinery_fuel_gas`)

Use net attributable refinery fuel gas supplied across the gate on a matched lower heating value basis, including evidenced in-gate nonburn losses after returns, retransfers and unconsumed stock. Trace gas generated, recovered and used onsite to the original stream.

- Selected flow: Imported refinery fuel gas
- Flow property / unit: Energy / MJ
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Supplied industrial process water (`supplied_process_water`)

Meter imported make-up water once. Record internally recirculated water in the utility ledger and identify direct environmental withdrawal separately if present.

- Selected flow: Supplied industrial process water
- Flow property / unit: Volume / m3
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

#### Outputs

##### Product flows

###### Integrated refinery residue toll processing service (`integrated_toll_service`)

Represent the completed fee service by the metered net residue processed in the matched accepted cohort.

- Selected flow: Integrated refinery residue toll processing service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes-2025, sweeny-signed-toll-2017

###### Accepted vacuum gas oil (`released_vacuum_gas_oil`)

Use measured net mass of the named grade at separate acceptance before downstream treatment. Distinct accepted grades require separate rows.

- Selected flow: Accepted vacuum gas oil
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Accepted coker naphtha (`released_coker_naphtha`)

Use the separately metered net mass accepted into the customer account. Preserve the actual quality and destination.

- Selected flow: Accepted coker naphtha
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Accepted light coker gas oil (`released_light_coker_gas_oil`)

Record the net mass only where the light stream is accepted separately at the custody gate.

- Selected flow: Accepted light coker gas oil
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Accepted heavy coker gas oil (`released_heavy_coker_gas_oil`)

Record the net mass where the heavy stream is accepted separately. A separately accepted combined grade uses its own measured exchange.

- Selected flow: Accepted heavy coker gas oil
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Accepted fuel-grade petroleum coke (`released_fuel_grade_petroleum_coke`)

Use actual net weighed mass at first acceptance and identify the recipient. Preserve the release-quality and moisture basis, with any dry conversion reported separately.

- Selected flow: Accepted fuel-grade petroleum coke
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes-2025, sweeny-filing-2017, jrc-ref-bref-2015

###### Accepted exported refinery fuel gas (`released_refinery_fuel_gas`)

Record metered gas accepted by an identified recipient outside the gate for useful delivery, with composition and separate net energy in the ledger. Distinguish in-gate use, venting and flare.

- Selected flow: Accepted exported refinery fuel gas
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Exported recovered steam (`exported_recovered_steam`)

Record independently metered net steam energy delivered to an evidenced useful recipient outside the gate. Account for any linked condensate return once.

- Selected flow: Exported recovered steam
- Flow property / unit: Energy / MJ
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Returned unprocessed atmospheric petroleum residue (`returned_unprocessed_residue`)

Record weighed customer-owned residue returned before conversion. Attribute any cohort handling burdens and omit the returned mass from the processed denominator.

- Selected flow: Returned unprocessed atmospheric petroleum residue
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: sweeny-signed-toll-2017, jrc-ref-bref-2015

##### Waste flows

###### Refinery sour water transferred to treatment (`sour_water_to_treatment`)

Record metered flow at the separate treatment interface. Retain characterisation and treatment receipt, without duplicating direct water releases.

- Selected flow: Refinery sour water transferred to treatment
- Flow property / unit: Volume / m3
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Oily blowdown sludge for treatment (`oily_blowdown_sludge`)

Record the weighed treatment shipment and actual manifest. Trace evidenced in-gate reuse internally.

- Selected flow: Oily blowdown sludge for treatment
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Captured petroleum coke fines for disposal (`captured_coke_fines_waste`)

Record measured captured fines sent to disposal. Distinguish this waste from accepted petroleum coke and airborne particles.

- Selected flow: Captured petroleum coke fines for disposal
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

##### Elementary flows

###### Fossil carbon dioxide to air (`emitted_fossil_co2_air`)

Use monitored mass or independently verified site carbon accounting. Reconcile overlapping shared-source and gate reports.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Fossil methane to air (`emitted_fossil_ch4_air`)

Use methane-specific monitoring or a matched site estimate. Separate actual combustion slip from unlit discharge or leakage and reconcile coverage. Track recovered and transferred gas and the flare inlet separately.

- Selected flow: Fossil methane to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Nitrous oxide from combustion to air (`emitted_combustion_nitrous_oxide_air`)

Use compatible species measurement or an applicable factor only for evidenced in-gate furnace or flare combustion. Verify source type, actual gas and firing state.

- Selected flow: Nitrous oxide from combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the measured or calculated attributable released mass by the matched cohort's net processed feed mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement, epa-refinery-flare-ghg

###### Carbon monoxide from combustion to air (`emitted_combustion_carbon_monoxide_air`)

Include material CO from evidenced furnace or flare exhaust when the pollutant basis and actual outlet and duty are supported.

- Selected flow: Carbon monoxide from combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the measured or calculated attributable released mass by the matched cohort's net processed feed mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement, epa-ap42-industrial-flares

###### Sulfur dioxide to air (`emitted_sulfur_dioxide_air`)

Use species-specific monitoring or an evidenced site calculation of the release after control.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Nitrogen oxides as NO2 to air (`emitted_nitrogen_oxides_as_no2_air`)

Record the separately measured NOx parameter on its actual NO2-equivalent basis. Reconcile any overlapping species reports.

- Selected flow: Nitrogen oxides as NO2 to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Hydrogen sulfide to air (`emitted_hydrogen_sulfide_air`)

Record actual released mass after attributable control. Keep captured sulfide and wastewater loads separate.

- Selected flow: Hydrogen sulfide to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Filterable particulate matter to air (`emitted_filterable_particulate_air`)

Use measurements at the included outlet or source-specific estimates with a documented size basis. Reconcile overlapping fractions.

- Selected flow: Filterable particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

###### Benzene to air (`emitted_benzene_air`)

Record site-evidenced benzene mass separately. Reconcile any total organic measurement to prevent overlapping constituent counts.

- Selected flow: Benzene to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated attributable exchange quantity divided by the net processed feed mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ref-bref-2015

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_service_first | Whole cohort inventory | Assign dedicated measured exchanges directly. Attribute shared refinery utility and control pools to the cohort using metered consumption or an evidenced causal physical driver with the pool, denominator, residual and reconciliation documented. Keep all attributable conversion burdens and physical transfers in the stand-alone service inventory. | eu-pef-2021-2279, jrc-ref-bref-2015 |
| classify_each_output | Hydrocarbon streams, petroleum coke, recovered energy, rework and wastes | Evidence acceptance, measured quantity, ownership, recipient and intended useful fate for each co-output. Verify customer title for the converted hydrocarbon streams and petroleum coke. Record any separately delivered and metered useful steam or gas only once. In-gate use is internal, and flaring, uncaptured releases, treatment transfers and disposal are distinct residual or emission paths. Keep all attributable attempts, including rework and rejected material, in the matched cohort ledger through acceptance, return or disposal. Record the distinct fate of rejected material and any transferred waste. Split out unrelated or untraceable cohorts and mark any residual gap. Count processed incoming mass and first accepted transfers once. | sweeny-signed-toll-2017, jrc-ref-bref-2015 |
| partition_goods_view | Separate downstream goods inventory derived from the service | Subdivide first and assign direct burdens to their evidenced recipient. For inseparable joint burdens, use a justified quantifiable physical relationship to the burden and functions, with factors summing to one across all evidenced co-functions. An energy basis requires an energy-use relationship and matched net heating values for the applicable fuels and net useful energy for any exported heat. A mass basis requires a comparable measured basis across the applicable material streams and a demonstrated causal relationship. A stream without the requisite functional basis may require a separate treatment of burdens or an unresolved allocation finding. Disclose and test materially influential choices. A fee, deeming clause or one named output alone supplies no physical allocation basis. | eu-pef-2021-2279, jrc-refinery-allocation-2017 |
| no_duplicate_burden | Combined service and downstream goods inventories | Carry the service inventory into refinery goods once. Use partitioned product results or the unpartitioned service model for the same burden pool. Document the chosen representation, provider cut and any separately assessed expansion with evidence of the displaced function. The base service inventory includes no avoided-product credit. | eu-pef-2021-2279, jrc-refinery-allocation-2017 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody_cohort | integrated_residue_tolling | fee, title and acceptance | order, settlement and custody ledger | order and customer account, fee period, receipt and transfer IDs, grades, acceptance and returns, dates and points | reconcile signed order and settled service accounts against boundary records and measured product acceptance | event and record IDs | each receipt and transfer, settlement per period | complete cohort through acceptance | declared custody gates | deduplicate by event and link both custody and billing to the cohort | signed paperwork and traceable join log |
| cp_feed_stocks | integrated_residue_tolling | measured feed mass and stock | calibrated meter and tank ledger | meter ID, totals, density, temperature, water and sulphur, opening and closing stock, unprocessed returns, recycle and carryover tags | recover calibrated net feed measurements and reconcile to custody receipts and stock | kg, m3, kg/m3, kg/kg | continuous meter and each stock boundary | matched reporting cohort | feed, stock and integrated conversion interfaces | sum once by feed measurement interval and grade, excluding internal recirculation | calibration, lab report and signed stock reconciliation |
| cp_output_fates | integrated_residue_tolling | accepted co-outputs, rework and residuals | release, weigh and destination records | unique outlet and stream, gross and tare or density and volume, quality, water basis, owner, disposition, receiver, stock and rework references | match each transfer with net physical measurement and recipient acceptance or waste manifest | kg, m3, MJ where evidenced | each transfer or integrated meter interval | matched cohort including carried stock | first customer or treatment custody boundary | tally each stream and fate separately and reconcile in-period and carried quantities | instrument check, lab certificate, acceptance and manifest |
| cp_utilities | integrated_residue_tolling | utilities and supplier boundaries | meter, source and invoice ledger | meter and supplier, delivered quantity and unit, period, lower heating value or steam and return state, pool and recipient, coverage | tie dedicated and shared metering to supplier records and trace excluded uses | kWh, MJ, kg, m3 | meter interval and invoice period | all included activities for the cohort | dedicated, shared and supplier interfaces | assign dedicated use and reconcile pool shares and losses | meter calibration, dated invoices and attribution worksheet |
| cp_furnace_flare | integrated_residue_tolling | Furnace, flare and gas fate | Calibrated branch meters, line map, furnace and flare event logs | unit and outlet, load or start/stop, flame or firing state, event interval, gas grade and composition, reference conditions and heating value, supply and fate, recovery, vents, pilot and supplemental gas, purge and assist streams, controls and monitoring coverage | Distinguish vacuum heating, delayed coking furnace, flare and other actual sources. Reconcile metering with active firing and downstream diversions. Separate pre-flare recovery, unlit discharge, active combustion and each auxiliary gas stream. Attribute shared events using evidenced source or causal activity. | kg, reference m3, MJ and kg per pollutant | Each matched meter interval, operating mode or event | Same cohort including attributable start, stop and upset events | In-gate furnaces, flare and final gas outlets | Matched supply, actual burned activity and nonburn fate by stream, role and source | Calibration, gas grade and calorific basis, flame and controls, source attribution and monitoring coverage |
| cp_environment | integrated_residue_tolling | releases, treatment and transfers | monitoring and event register | source or event ID, control, vent or outlet, species, flow, concentration, reference conditions, detection and coverage, provider match | reconcile emission monitoring and attributable event estimates with gas, wastewater and treatment interfaces | kg, m3 and concentration on declared basis | monitor interval, sample or event | matched cohort including attributable upsets | point sources, fugitive source groups, shared controls and receiving outlets | aggregate each species and compartment without duplicate source intervals | monitor QA, event basis and provider boundary audit |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference_mass | integrated_toll_service | Sum calibrated net incoming feed mass entering conversion exactly once for the accepted cohort. Reconcile against receipts plus opening pre-process stock less closing pre-process stock and unprocessed returns, with measured stock corrections and explicitly attributed losses. Use a positive processed total as the sole denominator. | cp_feed_stocks, cp_custody_cohort | verified processed feed mass in kg | sweeny-signed-toll-2017, jrc-ref-bref-2015 |
| calc_service_intensity | all inventory rows | Divide the attributable cohort exchange quantity in its native unit by the matched positive processed feed mass in kg. The service exchange per reference flow is one. Preserve measured cohort totals and factors before normalization. | cp_feed_stocks, cp_output_fates, cp_utilities, cp_environment | native exchange quantity per 1 kg reference flow | eu-pef-2021-2279 |
| calc_reconcile | Physical mass, carbon, sulphur and outlet paths | Compare inputs plus opening stock with measured accepted outputs, accounted residuals, closing stock and attributable releases on consistent bases. Run feed-material, utility-water, carbon and sulphur ledgers as applicable. Include other material inputs and oxygen or air where a total boundary calculation requires them. Avoid using total stack mass or wet effluent as a proxy for feed-derived mass. Report separate unexplained differences and measurement uncertainty. | cp_feed_stocks, cp_output_fates, cp_utilities, cp_environment | cohort reconciliation and uncertainty by ledger | sweeny-signed-toll-2017, jrc-ref-bref-2015 |
| calc_fuel_and_flare | Furnace and flare fuel and process gas | Distinguish net imported fuel from actual combustion. Use burner or flare readings for evidenced active combustion with matched gas composition after reconciling downstream bypass, unburned purge, recovery and returns. Trace pilots, supplemental fuel, process gas and nonfuel assist separately. Verify process-gas combustion at the flare tip for the actual feed and interval as well as recording pilot state. Retain recovered gas and accepted export in their actual dispositions. Use measured species release or actual combustion activity times a factor matched to gas, equipment, mode, control and units. Natural gas furnace factors require compatible natural gas firing. Use separate flare evidence matched to design, actual gas and event, recording whether its factor applies to gas routed to active combustion or combusted gas. Apply incomplete-combustion corrections once if required by the factor basis. Account for unlit discharge, leakage and unburned residual by actual final fate. | cp_furnace_flare, cp_utilities, cp_environment, calc_reconcile | Verified actual combustion, nonburn fate and direct releases by unit and event | jrc-ref-bref-2015, epa-ap42-natural-gas-combustion-supplement, epa-ap42-industrial-flares, epa-refinery-flare-ghg |
| calc_release_mass | Direct releases and treatment characterisation | Multiply matched volume and concentration using consistent conditions, or use verified mass-rate integration where available. Assign the observed species and receiving compartment. Keep transferred loads and measured releases distinct, and separate estimated intervals. Reconcile common stack or shared flare coverage by species, source, outlet and event, then add disjoint attributable mass only. For independently verified net gas discharged to air, use the matched species mass fraction to quantify unburned emissions. Preserve unresolved amounts and uncovered intervals. | cp_environment, cp_furnace_flare | kg of each emitted species or transferred pollutant | jrc-ref-bref-2015 |
| calc_joint_burdens | Shared facility pools and downstream goods view | Directly assign dedicated amounts before multiplying the residual pool by supported physical shares. Test that attributed and other recipient shares close to the observed pool. For a downstream goods view, preserve the entire assigned service total and document the separate co-function partition. | cp_feed_stocks, cp_output_fates, cp_utilities, cp_environment | attributable service burdens, optional goods partitions and sensitivity | eu-pef-2021-2279, jrc-refinery-allocation-2017 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_service_cohort | Population and reference | Retain observations for the complete grade-specific cohort, including attributable routine, start-up, shutdown and interruption burdens. Explain any coverage exclusions and bound their effect. | custody join, instrument coverage, and event register |
| dq_physical_balance | Measurements and stocks | Establish tolerances from calibrated uncertainty and record resolution. Investigate unexplained differences and report measured, estimated, missing and below-detection data separately. Never force closure with a contractual deemed quantity. | signed physical balance, calibration and lab reports |
| dq_boundary_overlap | Utilities, flaring and treatment | Audit each provider's exchange, coverage period and physical cutoff against direct inventory before aggregation. Reconcile shared pools to attributable and other customer loads. | source register, vendor scope statements and overlap check |
| dq_native_identity | Native data release | Verify the dedicated service identity and every separately linked native flow's direction, property, unit and compartment as applicable. Preserve gaps pending direct confirmation. | native identity read and conflict log |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| val_service_scope | Eligibility and qualifying cohort | Reject scope if the fee, customer title, declared grade, integrated conversion gate or actual first accepted transfers cannot be verified. Declared capacity, commercial deemed product mass, fee thresholds and stock balances alone are insufficient. | unsd-cpc3-notes-2025, sweeny-signed-toll-2017 |
| val_reference | Quantitative inventory | Verify the single product output reference and its unit and confirm that every exchange uses the same accepted cohort's measured net processed feed denominator. Flag duplicate custody events, internal recycle in the denominator and missing release or stock links. | sweeny-signed-toll-2017, eu-pef-2021-2279 |
| val_reconciliation | Cohort accounting and environmental coverage | Check stream-specific physical records, balance uncertainty, proper treatment of unprocessed returns and rejected streams, source monitoring, treatment fates and vendor boundaries. Block use as a complete transferable dataset when material unresolved differences, missing intervals or duplicate burdens remain. | jrc-ref-bref-2015, eu-pef-2021-2279 |
| val_output_allocation | Co-output disposition and partitioned goods view | Confirm recipient and accepted useful fate for every co-function. Check that direct assignment, shared-pool closure and any optional goods partition preserve the burden total. Require a documented sensitivity where the physical allocation choice materially affects results. | jrc-ref-bref-2015, eu-pef-2021-2279, jrc-refinery-allocation-2017 |
| val_data_gaps | Dataset claims and native release | Record checked requirements, gaps, skipped checks, affected streams and intended use. Missing data or native identities remain explicit and limit use. A semantic or structural check does not qualify a site dataset or imply scientific approval. | jrc-ref-bref-2015, eu-pef-2021-2279 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground gate-to-gate service dataset with one quantitative reference. After separate dataset review, it may serve as a secondary dataset for the matched service. |
| downstream_use | Link customer feed and later goods processes separately. Preserve goods transfer quantities, the site utility and treatment cutoff, and the interpretation of any product-specific partition. |
| allowed_use | Retrospective environmental studies of the stated fee service for a comparable feed grade, gate, output acceptance and site context with verified cohort evidence. |
| excluded_use | Merchant petroleum product footprints, standalone coking or distillation, coal coke services, other feed slates, refinery-wide averages, emissions compliance and operating guidance. |
| required_metadata | All Section 3 qualifiers, actual site and time coverage, source and native identity status, control and supplier cutoffs, distinct product and residual destinations and the allocation view. |
| required_quality_disclosure | Measurement coverage and uncertainty, balance residuals and dispositions, provider overlap, separate substituted or missing observations, native identity gaps and sensitivity of allocation. |
| update_trigger | Change in customer title or gate, declared feed grade, accepted product or recipient, utility and treatment providers, monitoring coverage, inventory partition or reporting-period representativeness. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), printed pp. 473 and 478, groups 333–335 | Scope of Division 88 and subclass 88412 and distinct goods treatment for petroleum oils and petroleum coke. |
| sweeny-signed-toll-2017 | literature | [Merey Sweeny and Phillips 66 Company, SEC Exhibit 10.3](https://www.sec.gov/Archives/edgar/data/1572910/000110465917061401/a17-23040_1ex10d3.htm), agreement effective 1 October 2017, recital and §§3.2, 3.4, 3.6, 6.1–6.3 | Signed integrated service, physical custody and retention of title, distinction between deemed quantities and physical reconciliation, and fees. |
| sweeny-filing-2017 | literature | [Phillips 66 Partners, October 2017 Form 8-K](https://www.sec.gov/Archives/edgar/data/1572910/000110465917061401/a17-23040_18k.htm), Item 1.01 | Reports the existing arrangement charging fees to process residue from heavy sour crude to liquid products and fuel-grade petroleum coke. |
| psxp-10k-2019 | literature | [Phillips 66 Partners 2019 Form 10-K](https://www.sec.gov/Archives/edgar/data/1572910/000157291020000007/mlp-2019123110xk.htm), 2018 vs. 2017 and Note 4 | Historical processing revenue and connection to the tolling agreement. |
| conocophillips-10k-2002 | literature | [ConocoPhillips 2002 Form 10-K](https://www.sec.gov/Archives/edgar/data/1163165/000095012903001563/h03367e10vk.txt), Sweeny refinery, investments and Note 25 | Earlier operations and affiliate processing fees. |
| jrc-ref-bref-2015 | official_guidance | [European Commission JRC, Refining of Mineral Oil and Gas BREF](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2019-11/REF_BREF_2015.pdf#page=357), §§2.7, 3.7, 3.19, 3.23–3.24 and 4.7 | Environmental inventory interfaces and fate of energy, air releases, wastewater and solids. |
| epa-ap42-natural-gas-combustion-supplement | official_guidance | [US EPA AP-42 §1.4 Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), Tables 1.4-1 and 1.4-2 | Conditional CO and N₂O evidence only for matching equipment, modes and natural gas. |
| epa-ap42-industrial-flares | official_guidance | [US EPA AP-42 §13.5 Industrial Flares](https://www.epa.gov/sites/default/files/2020-10/documents/13.5_industrial_flares.pdf), §§13.5.1–13.5.3 | Flare configuration, actual combustion conditions and incomplete combustion products. Use only applicable flare evidence. |
| epa-refinery-flare-ghg | official_guidance | [US 40 CFR §98.253(b), refinery flare greenhouse gas quantification](https://www.govinfo.gov/content/pkg/CFR-2025-title40-vol23/pdf/CFR-2025-title40-vol23-sec98-253.pdf#page=1) | Distinguishes flared gas volume, heating value or composition and species accounting. Verify actual event and factor applicability. |
| eu-pef-2021-2279 | official_guidance | [Commission Recommendation (EU) 2021/2279](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng), Annex I §4.5 | Multifunctionality hierarchy, physical allocation and model disclosures. |
| jrc-refinery-allocation-2017 | literature | [Moretti et al., refinery allocation analysis, JRC105041](https://publications.jrc.ec.europa.eu/repository/handle/JRC105041) | Evidence that refinery product allocation depends on the refined product, physical relationships and modelling choices. |
