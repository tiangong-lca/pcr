---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.cement-lime-and-plaster-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll finish grinding of Portland clinker to bulk cement

## 1. Scope and Applicability

Use this PCR for a separately charged dry finish-grinding order on an existing grinding line operated by a different legal unit from the customer. The customer continuously owns the already formed Portland clinker, work in progress and resulting cement. The contractor receives the identified clinker, meters approved calcium sulfate and any permitted minor inputs, grinds and classifies the material, and delivers a single declared conforming bulk cement grade at the grinder's agreed gate. Capture the supplier and stage of title transfer for any contractor-supplied minor inputs. Require the executed order, evidence of a separate conversion charge, and a documented first acceptance and release. [unsd-cpc3-2025, acc-ambuja-msa-2026, bdo-acc-ambuja-2026, jrc-clm-bref-2013]

The UNSD notes for this cement, lime and plaster manufacturing services subclass refer to Division 88, which distinguishes outsourced manufacturing on another unit's physical inputs and an output owned by that unit from goods production for sale. ISIC Rev. 4 class 2394 includes hydraulic cement manufacturing. This route is narrower than the service subclass. Ambuja's 2018 exchange filing reports toll grinding at certain plants as part of aggregate related-party activity. Separately, the published ACC–Ambuja Master Supply Agreement text dated 1 April 2026 sets out terms for a per-tonne grinding charge and delivery at the manufacturing plant. The public text leaves the party and witness signature fields blank. A signed counterpart and subsequent performance require separate evidence. The BDO opinion on the proposed arrangement describes clinker supplied by the principal, return of finished output and conversion-only revenue. These sources support the transaction form and gate. Each studied order supplies its own grade, mass, and settlement evidence. The filings provide no isolated realized fee for the declared route. The ICMAI audit guidance independently describes clinker sent out for job-work grinding and explains why throughput varies by grade and grinding unit. [unsd-cpc3-2025, unsd-isic4-2394, ambuja-annual-2018, acc-ambuja-msa-2026, bdo-acc-ambuja-2026, icmai-cement-audit-2020]

Exclude limestone extraction, raw meal production, clinker burning and calcination, lime or plaster manufacture, separate additive drying or pregrinding, wet grinding, cement from separately commissioned blending, materially different binder routes, and merchant clinker or cement sales. Concrete, mortar and articles of concrete, cement or plaster have separate product scopes. Exclude stand-alone storage, off-site carriage, and separately contracted bagging or packaging. Include bulk loading only through the stipulated weighing and first accepted handoff at the grinder. [unsd-cpc3-2025, unsd-isic4-2394, acc-ambuja-msa-2026, jrc-clm-bref-2013]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.cement-lime-and-plaster-manufacturing-services |
| classification_refs | CPC 3.0 Cement, lime and plaster manufacturing services, narrower. See manifest and unsd-cpc3-2025. |
| covered_products | Separately charged dry finish grinding of customer-owned Portland clinker to one declared bulk hydraulic cement grade. |
| excluded_products | Clinker production, lime or plaster, other cement routes, concrete, mortar and articles, merchant cement and separately contracted support services as delimited in section 1. |
| representative_product | One contractor site and grinding line, one declared cement grade and specification revision, and traceable customer-owned lots and releases under an executed toll order. |
| production_route | Receive already formed clinker, meter calcium sulfate and specified minor inputs, grind and classify, segregate in silos, inspect and release weighed bulk cement. |
| market_state | First accepted conforming bulk cement release to the owner or authorized recipient at the grinding gate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted Portland clinker finish-grinding service, evidenced by first accepted bulk cement release. |
| How much | Service for 1 kg of measured net conforming bulk cement at first accepted release at the grinder gate. |
| How well | Meet the declared grade and specification revision, with actual results for all required compositional and performance criteria. Retain applicable fineness or residue, sulfate, setting and strength criteria with methods, sampling, any specified test ages, results, and acceptance disposition. |
| How long or cycle | From identified custody receipt to first conforming acceptance and verified gate release, including order-linked pre-release rework and its actual loads. Record the service cycle and separate reporting period. |
| reference_flow_link | finish_grinding_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll finish-grinding service for accepted bulk cement |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer and processor roles; executed order and separate conversion charge; retained clinker and cement title and custody; title and transfer stage of any contractor-supplied minor input; site and line and period; clinker and addition identity and lot; declared grade and specification revision; required quality and sampling and acceptance evidence; documented gate and unique release ID; gross and tare and net and mass condition; stock and rework and loss attribution; utility measurement and residual fates; upstream clinker linkage |

Declare the qualifiers in process or dataset metadata or equivalent evidence. Use the sum of actual first accepted net bulk cement masses Q for the matched cohort.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use positive measured net mass at first accepted release. Subtract recorded actual tare from the paired calibrated gross weighing, or use an equivalently calibrated direct net measurement. Record the as-released bulk condition, weighing records, original units and the conversion of 1 t = 1,000 kg. |
| mass_basis | material reconciliation | Mass | kg | Reconcile materials on one documented mass basis. Record moisture or added water where relevant and use measured evidence for any basis conversion needed only for reconciliation. Preserve the measured as-released mass as Q. |
| utility_units | matched site meters | Energy and volume | kWh, MJ, m3 | Preserve original units, time windows and meter boundaries. Convert 1 kWh = 3.6 MJ where needed. Match any volumetric fuel reading and conversion to its recorded conditions. |
| cohort_basis | all inventory rows | Declared exchange property | Declared exchange unit | Divide each attributable exchange quantity by Q once. Match feed, in-process material, accepted cement, utilities and residuals to the same order cohort. Preserve the material transfer and reference service as distinct exchanges. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Grinder custody receipt of lot-identified, already formed Portland clinker continuously owned by the customer. Record received calcium sulfate and approved minor inputs by actual identity, origin and ownership. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Fee-based grinding and finishing of customer-owned clinker into one conforming bulk cement grade are a narrower case of cement, lime and plaster manufacturing services. |
| recursive_input_rule | Track feeds and resulting cement in the custody ledger, counting each external crossing once. Circulating material, dust recirculation and regrinding stay internal until a documented external release. Model manufacture of clinker and separately contracted operations in linked stages. |
| upstream_dataset_requirement | Link upstream production of contractor-supplied utilities and consumables and treatment of documented outgoing wastes when required. For the combined cement system, link the actual attributable upstream customer clinker and other customer-supplied materials once, including material assigned to measured losses. |
| disclosure | Report title, consideration, site, line, gate, grade, cohort, stock and rework, meters and shared-load attribution, emissions, each residue destination and upstream data links. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_route | finish_grind_line | Include receipt and internal handling, input metering, dry finish grinding and classification, silo hold, necessary cleaning and changeovers, dust collection, acceptance testing and gate weighing and release. Include attributable power and evidenced ancillary utility use across these stages and pre-release rework. | acc-ambuja-msa-2026, jrc-clm-bref-2013 |
| b_gate | finish_grinding_service | Close at the documented first accepted bulk release at the grinder gate. Link the accept decision and weighing to the same physical release. Exclude later moves, repeat acceptance, rejected or held quantities, and release to a different grade from this grade's denominator. | acc-ambuja-msa-2026, bdo-acc-ambuja-2026 |
| b_title | custody and linked cement system | Hold customer clinker, WIP and cement in a distinct material account. Capture actual ownership and supply of calcium sulfate and each minor input. Combine the service with the customer's linked material inputs once when modelling cement, keeping merchant sales, off-site transport and separately commissioned operations outside the service. | unsd-cpc3-2025, acc-ambuja-msa-2026, bdo-acc-ambuja-2026 |
| b_dust | capture and direct releases | Record collected dust by mutually exclusive inventory, return, reuse or waste fate and account separately for actual post-control air releases. Keep upstream clinker kiln and calcination releases in the linked clinker model. Track grinding and mineral-handling dust separately from combustion exhaust. The method assigns no default calcination release or carbonation uptake to grinding. | jrc-clm-bref-2013 |
| b_diesel | finish_grind_line | Include emissions from diesel actually burned during in-scope handling, including receipt, internal movements and bulk loading through first accepted release. Track any actual stationary diesel unit serving an included operation separately. For each included activity and interval, link a fuel-supply-only dataset and model direct exhaust in the foreground, or link an operation-provider dataset containing the same fuel supply and exhaust. Use one representation for that activity and interval. Exclude off-site carriage and keep kiln operation and clinker calcination upstream. | jrc-clm-bref-2013, ipcc-mobile-combustion-2006, ipcc-stationary-combustion-2006 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| finish_grind_line | Integrated dry finish grinding and first bulk release | required | One qualifying grinding line and declared cement grade. Keep stage-linked records from custody intake through gate release. | foreground | finish_grinding_service |

### Process: Integrated dry finish grinding and first bulk release (`finish_grind_line`)

The cards describe specific exchanges where applicable. Add one separately named exchange for each additional contract-approved additive, actual utility, residue or independently supported release. A substance that is aggregated for measurement must have a stated basis. Metered tonnes, material and time may be recorded by stage, with internal transfers retained in site ledgers.

#### Inputs

##### Product flows

###### Customer-owned Portland cement clinker (`clinker_receipt`)

Match weighed net receipt to lot and title records, then attribute the clinker entering the cohort with material stock movements.

- Selected flow: Customer-owned Portland cement clinker
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: acc-ambuja-msa-2026, bdo-acc-ambuja-2026, jrc-clm-bref-2013

###### Gypsum (calcium sulfate dihydrate) (`gypsum_input`)

Where used, retain the defined material identity, actual feed and stock evidence, and identify the owner and supplier.

- Selected flow: Gypsum (calcium sulfate dihydrate)
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-clm-bref-2013

###### Anhydrite (anhydrous calcium sulfate) (`anhydrite_input`)

Where used, retain the defined material identity and actual feed and stock evidence separately from gypsum, with its owner and supplier.

- Selected flow: Anhydrite (anhydrous calcium sulfate)
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-clm-bref-2013

###### Limestone for cement grinding (`limestone_input`)

Include only documented actual minor addition allowed by the declared grade and order. Record net feed, supplier and applicable title transfer stage.

- Selected flow: Limestone for cement grinding
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-clm-bref-2013

###### Grid electricity at the grinding site (`grid_electricity`)

Reconcile line and site meters within their actual hierarchy, then attribute recorded grinding and associated handling, separation, dust control and release loads.

- Selected flow: Grid electricity at the grinding site
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-clm-bref-2013

###### Diesel fuel for internal material handling (`site_diesel`)

For foreground handling, record the cohort’s attributable fuel supply under c_diesel_fuel and keep the burned quantity as its separate combustion basis. Apply b_diesel where a provider dataset represents the included operation.

- Selected flow: Diesel fuel for internal material handling
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: ipcc-mobile-combustion-2006, jrc-clm-bref-2013

###### Municipal make-up water (`municipal_water`)

Where used, attribute measured municipal water for the included operations. Log water retained in the material, evaporated or discharged as distinct fates when relevant.

- Selected flow: Municipal make-up water
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-clm-bref-2013

#### Outputs

##### Product flows

###### Toll finish-grinding service for accepted bulk cement (`finish_grinding_service`)

Quantify the delivered service with the weighed net mass at first accepted release. This is the sole quantitative reference.

- Selected flow: Toll finish-grinding service for accepted bulk cement
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, acc-ambuja-msa-2026, bdo-acc-ambuja-2026

###### Conforming bulk cement returned to its owner (`accepted_cement_return`)

Record the physical transfer linked to each unique accepted release with the same net mass used for the service denominator. Preserve its separate custody identity in the combined product model.

- Selected flow: Conforming bulk cement returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, bdo-acc-ambuja-2026

###### Unused Portland cement clinker returned to its owner (`unused_clinker_return`)

Record the actual weighed net amount returned with the receipt lot and release ID. Retain the handling attributable to the cohort and exclude this mass from Q.

- Selected flow: Unused Portland cement clinker returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: acc-ambuja-msa-2026, bdo-acc-ambuja-2026

###### Off-grade bulk cement returned to its owner (`off_grade_cement_return`)

Where physically relinquished to the owner outside the accepted grade, record actual mass and disposition as custody transfer. Preserve the attributable work and exclude the release from Q.

- Selected flow: Off-grade bulk cement returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: bdo-acc-ambuja-2026, jrc-clm-bref-2013

###### Captured cement grinding dust returned to its owner (`captured_dust_return`)

Where custody return is documented, weigh transferred dust and record the destination. Keep it distinct from released cement, internal recycling, waste and air emissions.

- Selected flow: Captured cement grinding dust returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-clm-bref-2013

##### Waste flows

###### Captured cement grinding dust sent to waste treatment (`captured_dust_waste`)

Use actual dispatch weight or reconciled measured container mass and the waste destination. Count only once, excluding fractions retained, reused or returned.

- Selected flow: Captured cement grinding dust sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-clm-bref-2013

###### Off-grade cement sent to waste treatment (`off_grade_cement_waste`)

Record actual measured discarded mass and destination separately from material retained for rework and material returned to the customer.

- Selected flow: Off-grade cement sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-clm-bref-2013

##### Elementary flows

###### Particulate matter from cement grinding to air (`grinding_particulate_air`)

Use matching outlet measurements or a defensible site-specific method. Retain point and diffuse-source contributions with coverage and size bases. Keep mineral dust distinct from diesel exhaust. Exclude overlapping size fractions and captured dust from emitted mass.

- Selected flow: Particulate matter from cement grinding to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-clm-bref-2013

###### Fossil carbon dioxide from on-site diesel combustion to air (`diesel_co2_fossil_air`)

Use the documented fossil carbon fraction of the fuel actually burned. Where measurement reports total CO2, establish carbon origin using fuel carbon evidence before recording this exchange.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: ipcc-mobile-combustion-2006, ipcc-stationary-combustion-2006

###### Biogenic carbon dioxide from on-site diesel combustion to air (`diesel_co2_biogenic_air`)

Include when the fuel burned contains documented biogenic carbon. Retain the emitted mass separately from fossil CO2.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: ipcc-mobile-combustion-2006, ipcc-stationary-combustion-2006

###### Methane from on-site diesel combustion to air (`diesel_ch4_air`)

Use representative exhaust measurements or a matched CH4 factor covering actual duty and exhaust conditions.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: ipcc-mobile-combustion-2006, ipcc-stationary-combustion-2006

###### Nitrous oxide from on-site diesel combustion to air (`diesel_n2o_air`)

Use representative measurements or a matched N2O factor. Include the effect of the actual aftertreatment and its operating condition where relevant.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: ipcc-mobile-combustion-2006, ipcc-stationary-combustion-2006

###### Carbon monoxide from on-site diesel combustion to air (`diesel_co_air`)

Include material CO emissions measured or estimated for the actual engine, duty and controls.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: epa-nonroad-diesel-exhaust-2021

###### Nitric oxide from on-site diesel combustion to air (`diesel_no_air`)

Include material NO emissions based on species-specific measurement or a documented compatible NOx speciation. An aggregate NOx result alone leaves this quantity unresolved.

- Selected flow: Nitric oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: epa-nonroad-diesel-exhaust-2021

###### Nitrogen dioxide from on-site diesel combustion to air (`diesel_no2_air`)

Include material NO2 emissions based on species-specific measurement or a documented compatible NOx speciation. An aggregate NOx value expressed as NO2 equivalent is a reporting basis. Require separately evidenced NO2 mass for this exchange.

- Selected flow: Nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: epa-nonroad-diesel-exhaust-2021

###### Sulfur dioxide from on-site diesel combustion to air (`diesel_so2_air`)

Include material SO2 emissions using source measurements or a method matched to measured or documented fuel sulfur and its fate in the controlled exhaust.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: epa-nonroad-diesel-exhaust-2021

###### Particulate matter with aerodynamic diameter up to 2.5 µm from on-site diesel combustion to air (`diesel_pm25_air`)

Include material combustion exhaust PM up to 2.5 µm. Record the size and sampling basis and the actual state of particulate controls.

- Selected flow: Particulate matter with aerodynamic diameter up to 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: epa-nonroad-diesel-exhaust-2021

###### Particulate matter with aerodynamic diameter above 2.5 µm and up to 10 µm from on-site diesel combustion to air (`diesel_pm25_to_10_air`)

Include this exhaust fraction when material and separately quantified or derived as PM10 minus PM2.5 for matching sources, intervals, controls and measurement bases. Report each emitted mass once.

- Selected flow: Particulate matter with aerodynamic diameter above 2.5 µm and up to 10 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `coll_diesel`
- Sources: epa-nonroad-diesel-exhaust-2021

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | order-specific and dedicated operations | Subdivide by line, lot and order where records allow. Assign direct consumption, emissions, start-up, cleaning and rework by measured amounts. Carry attributable loads of open lots with those lots until closure. Retain identifiable failed work and waste of the same completed order in its cohort. | icmai-cement-audit-2020, jrc-clm-bref-2013 |
| a_shared | shared utilities, abatement and handling | Reconcile parent and child meters for the same interval. Allocate the measured shared residual using an evidenced physical driver reflecting the source demand, such as matched equipment run time under comparable demand or weighed handled mass for the same handling duty. Include all users in the driver denominator. Document the driver, measurement and attribution of idle and changeover loads. Use a separately justified estimate with uncertainty and data-gap disclosure when coverage is incomplete. | icmai-cement-audit-2020, jrc-clm-bref-2013 |
| a_combustion | shared diesel sources | Assign dedicated fuel use and exhaust directly by equipment, fuel and operating interval. Allocate shared activity with metered fuel or engine work matched to load, using the comparable activity of all users. Assign idling and pre-release rework to attributable cohorts. Attribute fuel and combustion emissions consistently within each source and interval before summing the cohort shares. | ipcc-mobile-combustion-2006, jrc-clm-bref-2013 |
| a_material | accepted cement, retained stocks and residues | Keep accepted cement as a custody transfer linked to the one service. Assign same-order rework to that order and keep recovered material inside the boundary until it exits. Waste and returned unprocessed feed receive no co-product credit. If a verified recovered output has an independent beneficial use, disclose destination and quality and justify a separate multifunctionality treatment before applying any allocation or substitution. For any load shared with a different grade, document that grade separately and allocate jointly measured loads by the evidenced physical driver. | unsd-cpc3-2025, bdo-acc-ambuja-2026, jrc-clm-bref-2013 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| coll_order | finish_grind_line | trade, title and custody | signed order and settlement | roles, site, line, input and output title, minor input supplier and ownership transfer, product grade and specification revision, price line, bill ID, gate, order ID | Match executed order and separate charge evidence to intake, production and release records. | ID and charged currency | Every order and amendment | Contract and order cycle | Grinder and customer accounts | Keep conversion invoices and material or carriage amounts separate. | Executed terms, custody manifests, invoice or equivalent settlement. |
| coll_release | finish_grind_line | first accepted release | scale ticket, certificate and handoff | release ID, order and lot, splits or merges, date, gate, gross, actual tare or direct net, mass condition, method, samples, results, acceptance decision and time | Join the paired weighing or direct net reading to the actual release, traceable certificate and signed or equivalent acceptance. Track reversals and replacements. | kg with original weighing unit | Every release and correction | First acceptance and gate release within the matched cohort | Verified gate and instruments | Sum unique valid releases after reconciling corrections. Keep net material and service records linked to the same release. | Calibration, certificate, signed release and auditable correction chain. |
| coll_stock | finish_grind_line | receipt, input, work in progress and grade stock | receipt, dosing and stock ledger | owner, material and lot, feed and movement dates, net mass, opening and closing stock by state, samples, rejects, rework joins, dust generation and return IDs | Compare scale and dosing logs to inventory by lot. Track accepted, held and rejected silo stock separately. | kg with original weighing unit | Every receipt, issue, move or disposition, stock at cohort and period cutoffs | From intake through final disposition, including opening carried records | Receipt, mill, silos and dust capture | Reconcile raw, WIP and finished stocks and classify each external crossing once. Retain internal moves with linked IDs. | Scale and feed logs, calibrated stock measurements or stated method, lot genealogy and quality disposition. |
| coll_utilities | finish_grind_line | direct and shared activities | meters and operating logs | meter hierarchy, interval, start and end readings, equipment and all user IDs, outages, runtime and load, fuel issues and conditions, water readings, line changes | Read dedicated and parent meters, isolate shared residual and link loads to measured activity, stock and rework. | kWh, fuel unit, m3, h, kg | Each metering interval and attributable job or shift | Same cohort windows with prior loads carried when applicable | Included line, handling, capture, silo and release systems | Account for each metered supply once. Separate out-of-scope consumers and retain shared-user driver totals. | Meter verification, logs, reconciled energy bill and allocation worksheet. |
| coll_residual | finish_grind_line | rejects, returns and wastes | movement, weigh and disposal records | source stage, material identity, mass condition, amount, internal or external status, destination and ownership, manifest, event time | Weigh or reconcile measured stock by fate. Join recirculated dust and rework to the original lot and verify downstream destination of exported material. | kg with original weighing unit | Every transfer and fate change | Same cohort and documented delayed disposition | Mill, silos, dust collection and boundary handoff | Count external movements once by distinct fate and retain on-site recirculation internally. | Weigh tickets, segregation ledger, waste document or recipient evidence. |
| coll_air | finish_grind_line | grinding and mineral-handling dust releases | measurement and emissions records | identified outlet and diffuse source, control and operating status, time interval, concentration and compatible air volume, size fraction, coverage, measured or estimated data and uncertainty | Use representative site measurements or a documented site-specific method for the defined source. Record missing coverage. | mg/m3 and m3 on stated conditions, followed by kg | Per source test and linked operating interval | Representative of matched cohort operation, including known abnormal intervals | Grinding and mineral-handling outlets and diffuse dust sources within the grinder | Combine disjoint contributions of a defined mineral particulate metric and apply a supported cohort share. Use coll_diesel for diesel exhaust. | Test or source record, operating log, measurement coverage and uncertainty. |
| coll_diesel | finish_grind_line | diesel supply, consumption and exhaust | fuel, equipment, release and provider records | equipment ID and class, actual operator and source coverage, duty and load including idle, rated power when needed, technology and aftertreatment condition, issued fuel, opening and closing stocks, returns, transfers and spills, fuel specification, density and net calorific value as needed, carbon origin and sulfur where applicable, measured species and fractions or factor source, edition, applicability, basis and units, linked cohort share | Meter fuel burned or reconcile stock and issue records to actual fuel burned by equipment and interval. Match exhaust measurements or activity and factor to actual duty and source. Verify provider coverage against the included operation. Resolve exclusive source coverage. Apply a_combustion to nonoverlapping source intervals. Record the fate of unburned losses separately. Normalize through c_normalize. | Original fuel units and kg, MJ or TJ for energy factors, kWh for engine work, kg per species or fraction | Each equipment and duty interval and change in fuel or controls | Matched operations and cohort, including linked idling and pre-release rework | Included mobile handling engines and any actual stationary diesel source serving the included operation | per 1 kg reference flow | Meter or reconciled fuel logs, fuel carbon records, operating and control logs, test or original factor with compatibility and unit conversions, provider coverage and attribution. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_net_accepted | finish_grinding_service | For each accepted release, net mass is measured gross minus its actual paired tare or its calibrated direct net mass. Q is the sum of positive net kg across unique first accepted gate releases of that grade. Convert 1 t to 1,000 kg before summation. A cancelled release and its replacement may contribute only the surviving event. | coll_order, coll_release, matched cohort selection | Q in kg of accepted bulk cement, used once to quantify the service | acc-ambuja-msa-2026, bdo-acc-ambuja-2026 |
| c_stock_close | custody material balance | Reconcile receipts plus opening stock minus closing stock against accepted transfers, unprocessed and off-grade returns, externally dispatched dust and waste, documented direct releases of those materials, and other evidenced material transfers or moisture changes. Keep all measurements on a common reconciliation basis. Carry opening and closing amounts by material, order and state. Measure or explain the signed difference and retain it as uncertainty or a gap. Internal return, recirculation and repeat passes cancel within the boundary. | coll_stock, coll_release, coll_residual, coll_air, matched raw/WIP/silo/hold inventories | Cohort quantities by outward fate, with signed residual and explanation | jrc-clm-bref-2013 |
| c_shared_load | shared resource or activity | For the cohort add dedicated consumption to the measured shared remainder times its supported physical driver divided by the sum of comparable driver values for all users. For each interval, first subtract mutually exclusive dedicated amounts from the matched parent meter. | coll_utilities, coll_stock, inclusive shared-driver and parent-meter reconciliation | Attributable exchange quantity A_i in its original unit | icmai-cement-audit-2020, jrc-clm-bref-2013 |
| c_air | verified grinding-source particulate | Where compatible, multiply representative concentration in mg/m3 by corresponding emitted air volume in m3 and divide by 1,000,000 to obtain kg. Use agreed conditions, time and size basis, and apply the documented site attribution. Where a source uses a different evidenced method, retain its standalone calculation and uncertainty. | coll_air, coll_utilities, source coverage | Nonoverlapping attributable particulate mass in kg | jrc-clm-bref-2013 |
| c_diesel_fuel | site_diesel and other included diesel sources | Use metered fuel actually burned. When reconciling fuel use by equipment and interval, add opening stock and documented receipts and deduct closing stock, returns, transfers away, spills and other unburned losses. Investigate unclosed differences as gaps. Convert volume using documented density at matching conditions. Convert consumed mass to energy using matching net calorific value for a factor expressed on that basis. Calculate the fuel-supply amount separately as burned fuel plus documented cohort-attributable noncombustion fuel losses, counting their upstream burden once and recording the loss fate separately. Exclude remaining stock, returned fuel and quantities for other cohorts. Use only the burned amount for fuel-based exhaust activity. | coll_diesel, a_combustion | Attributable diesel fuel supply and burned mass in kg with the compatible activity basis | ipcc-mobile-combustion-2006, ipcc-stationary-combustion-2006 |
| c_diesel_air | diesel air exchanges | For each source, interval and species use representative measured emitted mass or multiply matching activity by its factor and convert to kg of that species or particle fraction. For concentration measurements, pair the concentration with matching exhaust volume on the same interval and wet or dry and reference conditions. Convert mg/m3 times m3 to kg by dividing by 1,000,000. Use fuel actually burned for fuel mass, volume or energy factors and engine work for work-based factors. Derive work from rated power, a supported load fraction and duration by duty state where needed. Match equipment class, duty, fuel, technology, controls and factor units. Use off-road guidance for mobile handling equipment and stationary GHG guidance only for an actual in-scope stationary source. For CO2 use origin-resolved measurement, origin-specific factors or a fuel carbon balance with documented carbon content and oxidation treatment. For the carbon balance multiply the mass of carbon from each origin oxidized to CO2 by 44/12. Split fossil and biogenic carbon once and disclose any full-oxidation assumption. Track CH4 and N2O as kg of each gas. Match material pollutant species and PM fractions to source and controls. Use stationary pollutant measurements or a source-matched method for an actual stationary unit. Report additional material substances through individual evidenced exchanges. Use one method per source, interval and species or fraction. Apply a_combustion and pass each attributable mass A_i to c_normalize. | coll_diesel, c_diesel_fuel, a_combustion | Attributable kg by emitted species or nonoverlapping fraction | ipcc-mobile-combustion-2006, ipcc-stationary-combustion-2006, epa-nonroad-diesel-exhaust-2021 |
| c_normalize | all inventory exchanges | Normalize A_i / Q per 1 kg reference flow once Q is positive and closed and exchanges are attributed to the same cohort. The service has a fixed reference amount of 1 kg. The conforming custody transfer has the same measured mass as Q but remains a separate record. | c_net_accepted, c_stock_close, c_shared_load, c_air, c_diesel_fuel, c_diesel_air, attributed direct records | Exchange amount per 1 kg of the delivered service | unsd-cpc3-2025, jrc-clm-bref-2013 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_class | transaction evidence | Verify continuous customer title and custody, actual toll service and separately charged processing. Identify contractor-supplied minor inputs and ownership transfer separately. | coll_order and linked receipt and handoff documentation. |
| q_gate | acceptance | Verify applicable declared grade and specification revision against the actual sampling and acceptance record. Check traceability across splits, merges, multiple tests and release corrections. | coll_release and certificate, gate record and weighing calibration. |
| q_coverage | temporal and technological coverage | Align receipt, WIP, stock, rework, qualifying output, meters and fates. Transfer the measured burdens of opened lots to their eventual cohort without duplicating prior period loads. Disclose exclusions and unresolved attribution. | coll_stock with cutoff reconciliation, coll_utilities and coll_residual. |
| q_material | mass and documented fates | Retain the reconciliation result, mass conditions, measurement uncertainty and the studied tolerance with its rationale. Investigate unexplained differences outside that tolerance before claiming complete data. A site tolerance is a quality criterion only. | Signed batch balance with scales, stock and fate proofs, basis conversions and named uncertainty. |
| q_emissions | capture and measured releases | Report measured, estimated, unavailable, and inapplicable items distinctly. Where evidence covers only part of the mill's emission sources or a fraction of particulate, disclose that coverage. Avoid adding both captured waste and its assumed uncontrolled emission or overlapping particulate fractions. | coll_air, coll_residual and explicit coverage. |
| q_diesel | diesel applicability and evidence | Record measurement, estimation, gaps and inapplicability separately by equipment, source and pollutant. Use inapplicable only with evidence that the exchange is absent. Record any unknown carbon origin, unmatched factor, missing species or size fraction, or unverified provider coverage as a specific gap. Keep aggregate NOx or hydrocarbon data as evidence until material species can be attributed and quantified individually. | coll_diesel with equipment, representative source, pollutant coverage and provider boundary evidence. |

This order-specific method relies on site evidence for grinding intensity, yield and dust and requires an applicable measurement or factor for each combustion source. Derive quantitative values from site records and disclose their period, grade, coverage and uncertainty. [icmai-cement-audit-2020, jrc-clm-bref-2013]

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | transaction and product | Confirm the distinct processor, retained customer clinker and cement title, a separately charged conversion, one qualifying dry grinding route, one grade, and first accepted bulk handoff at the grinder. Withhold applicability if evidence is missing or contradictory. | unsd-cpc3-2025, acc-ambuja-msa-2026, bdo-acc-ambuja-2026 |
| v_reference | reference and acceptance | Require one positive, finite kg reference supported by the measured net actual first accepted releases. Verify signed acceptance, specification, gate and release weights. Reject inclusion of rejected, duplicated, held or later reshuffled mass in Q. | acc-ambuja-msa-2026, bdo-acc-ambuja-2026 |
| v_cohort | stock, utility and process closure | Require matched stock, load and release records. Check unique allocation, mass reconciliation, rework, returns and dust fates. Treat unresolved material gaps as incomplete. A fee, site capacity or integrated cement benchmark cannot fill missing inventory. | icmai-cement-audit-2020, jrc-clm-bref-2013 |
| v_diesel | diesel supply, exhaust and provider boundaries | For actual included diesel operation verify burned fuel, separate fuel supply and loss fates, compatible activity and factor units, carbon origin, gas mass and actual controls. Check that each source and interval is represented once through foreground exhaust or the provider. Verify that exhaust fractions are disjoint and that grinding dust is tracked separately. Keep kiln and calcination emissions in the upstream clinker model. Treat unresolved material coverage as incomplete, and verify that applicable emissions use the service Q once. | ipcc-mobile-combustion-2006, ipcc-stationary-combustion-2006, epa-nonroad-diesel-exhaust-2021, jrc-clm-bref-2013 |
| v_exchange | format and downstream linkage | Verify one service reference and separate custody flows. Keep unresolved native flow identities and absent collection links explicit and verify actual compatible flow references before claiming native exchange readiness. Confirm the customer's upstream clinker inventory is linked only once in the combined cement system. | unsd-cpc3-2025, jrc-clm-bref-2013 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | A service contribution to the customer's linked clinker-to-cement system for a compatible dry finish-grinding order. |
| allowed_use | Apply to an explicitly matched route, cement specification, gate and reporting cohort after reviewing representative site evidence, data quality and applicability. |
| excluded_use | A standalone cradle-to-gate cement or clinker dataset, a merchant clinker or cement sale, a proxy for kiln fuel, calcination or carbonation, or a route including separate bagging, transport, lime, plaster or concrete manufacturing. |
| required_metadata | Order and fee and title, site and line, period and lot IDs, recipe and grade revision, quality and acceptance records, gate metrology, cohort, stocks, utilities, rework, residues, air-release coverage, applicable diesel equipment and fuel and factor evidence, exclusive provider coverage and linked upstream evidence. |
| required_quality_disclosure | Report measured and estimated coverage, compound and moisture bases, allocation with rationale, balance residuals, exclusions, uncertain or unresolved flow identities and absence of comparable default values. |
| update_trigger | Change in title, contractual scope, line, inputs, grade, cement specification, release gate, meters, residual fate, or emissions control requiring new representativeness or balances. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 479](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 retained ownership and fee basis, narrower cement manufacturing service, and article manufacture distinction. |
| unsd-isic4-2394 | official_guidance | [UNSD, ISIC Rev. 4 Class 2394](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2394) | Hydraulic cement manufacture, including Portland cement, within the cement manufacturing class. |
| ambuja-annual-2018 | literature | [Ambuja Cements Limited Annual Report 2018, p. 107 note 3, filed with BSE](https://www.bseindia.com/bseplus/AnnualReport/500425/5004251218.pdf) | Actual related-party toll grinding reported among aggregate activity at covered plants. |
| acc-ambuja-msa-2026 | literature | [ACC Limited and Ambuja Cements Limited, published Master Supply Agreement text dated 1 April 2026, clause 9.4 and Schedule II line 11](https://www.acclimited.com/-/media/Project/ACC-Limited/Investor/Shareholders-Information/Postal-Ballot/postall-ballot/MSAs_ACC-and-Ambuja.ashx) | Published terms for clinker supply by the buying company, separate toll pricing and delivery at the manufacturing plant. |
| bdo-acc-ambuja-2026 | literature | [BDO opinion on the 2026–27 ACC–Ambuja MSA, Part 2(b), p. 3](https://www.ambujacement.com/-/media/Project/AmbujaLimited/Investor/Postall-ballot-2026/postall-Ballot-2026/2-ACL_ACC_Opinion_MSA_Goods-2026-27.ashx) | Principal inputs and returned finished goods, conversion-only revenue, and pricing terms of the proposed arrangement. |
| icmai-cement-audit-2020 | official_guidance | [ICMAI, Guidance Note on Internal Audit of Cement Industry, first edition December 2020, section 9.1, p. 45](https://www.icmai.in/Home/IAASB_Publications) | Independent recognition of external clinker job-work grinding and grade- and plant-dependent throughput. |
| jrc-clm-bref-2013 | official_guidance | [European Commission JRC, Cement, Lime and Magnesium Oxide BREF, 2013, JRC83006, sections 1.2.6–1.2.7, 1.3.3.2 and 1.4.4](https://publications.jrc.ec.europa.eu/repository/handle/JRC83006) | Finish grinding, proportioning, separation, storage, utility and site dust control boundaries. |
| ipcc-mobile-combustion-2006 | official_guidance | [IPCC, 2006 Guidelines, Vol. 2, Ch. 3, §§3.3.1.1–3.3.1.3, Eqs. 3.3.1–3.3.3, Table 3.3.1 and §3.2.1.2 on blended fuel carbon origin](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=33) | Industrial off-road fuel or engine-work activity and factors, equipment applicability, and fossil and biogenic CO2 reporting. National inventory methods do not establish a site factor. |
| ipcc-stationary-combustion-2006 | official_guidance | [IPCC, 2006 Guidelines, Vol. 2, Ch. 2, §§2.3.1–2.3.3, Eqs. 2.1 and 2.3](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf#page=11) | Conditional GHG method for an actual stationary source serving an included operation, classified by fuel and technology and using fuel actually burned. |
| epa-nonroad-diesel-exhaust-2021 | official_guidance | [U.S. EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, EPA-420-R-21-021, §§4, 6–9 and 11](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Equipment and duty matching for diesel CO, aggregate NOx and PM, sulfur-based SO2, and the nested PM2.5 and PM10 metrics. This does not establish local factors or an NO and NO2 split. |
