---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.bicycles-and-invalid-carriage-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fee-based assembly of new adult pedal bicycles from customer-owned parts

## 1. Scope and Applicability

This PCR covers a separately charged workshop service that first turns a customer's new, previously manufactured frame and physically separate principal components into one complete conventional adult pedal bicycle with two wheels. The same customer owns the frame, all principal physical inputs and the completed bicycle throughout. The provider holds them in custody to perform the work. Identify the actual drivetrain, braking, wheel and frame/fork configuration, and distinguish mechanical from electronic shifting where their resources differ. Pedal propulsion is unassisted in both configurations. [unsd-cpc3-2025, unsd-cpc3-cycle-goods, unsd-isic4-3092]

The UNSD explanatory notes put manufacture on physical inputs owned by others in Division 88 and value the output by the service fee. The bicycle-manufacturing subclass refers to that Division 88 note. ISIC Rev. 4 class 3092 confirms manufacture of non-motorized bicycles. The complete unpowered bicycle is a physical good in a separate CPC subclass, and its parts also have a distinct goods subclass. This PCR covers a narrower service within the manufacturing-service subclass. It excludes provider-owned bicycle sales, provider manufacture of the frame or principal components, unpacking or final setup of an already assembled bicycle, and repair, restoration or component replacement on a bicycle already put into service. It also excludes donor-bike rebuilds, separately contracted wheel building, powered or power-assisted cycles, disability carriages, and child, tandem and cargo cycles. [unsd-cpc3-2025, unsd-cpc3-cycle-goods, unsd-isic4-3092]

Laneway Cyclery and LABikeWrench independently offer complete frame-up work for an identifiable labour charge on a customer's own frame and components. Bike Clinique describes quotation, compatibility review, workshop checks and handover. Surrey Bike Repair documents an actual complete build from a bare frameset, with electronic shifting and no propulsion motor described. These sources establish the commercial route and gate context. Establish continuing title, fee settlement and first acceptance from the specific job documents. The modelling requirements govern environmental records. Assembly settings, technical service procedures and operating instructions remain outside this PCR. [laneway-builds, labikewrench-builds, bikeclinique-builds, surrey-builds]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.bicycles-and-invalid-carriage-manufacturing-services |
| classification_refs | CPC 3.0 Bicycles and invalid carriage manufacturing services, narrower scope. The manifest records the classification reference. |
| covered_products | Fee-based complete assembly of a new conventional adult pedal bicycle from the owner's previously finished frame and separate new principal components. |
| excluded_products | Own-account finished cycle or parts sales, frame fabrication, final setup of an already assembled bicycle, repair and upgrades, donor-bike rebuilds, separately commissioned wheel building, powered cycles, disability carriages, and child, tandem and cargo cycles. |
| representative_product | Workshop assembly of a conventional adult unassisted pedal bicycle from new customer-owned parts to first authorized acceptance. |
| production_route | Documented intake and compatibility review, complete workshop assembly, checks and attributable pre-release correction, then first approved workshop handback or release into the owner's custody. |
| market_state | First accepted complete unpowered bicycle at the workshop gate with an itemized settled service fee and continuous customer title. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete fee-based workshop assembly of a new conventional adult pedal bicycle from the customer's previously finished frame and separate principal parts. |
| How much | One workshop service for one uniquely identified bicycle first accepted complete. |
| How well | Conform to the agreed unpowered build specification. Record the authorized workshop review of identity, completeness, fit, compatibility and functional check results, closure of pre-release exceptions and customer or authorized recipient acceptance. |
| How long or cycle | From documented intake of separate parts into workshop custody through the first accepted workshop release. Include attributable pre-release rework and recorded checks. Fee settlement qualifies retrospective counting. There is no in-use duration. |
| reference_flow_link | bicycle_assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-based assembly service for an accepted new adult pedal bicycle |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | order and bicycle IDs, separately settled fee and continuous owner title, workshop and reporting period, documented separate intake and new component condition, declared frame and principal component configuration, unassisted propulsion, authorized acceptance and custody record, treatment of exceptions and work in progress, observed residual destinations and measurement coverage |

The reference unit counts a delivered service. The accepted bicycle is a distinct physical custody transfer with its own measured net mass.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | bicycle_assembly_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one first accepted workshop output per unique order and bicycle ID after settlement of the separately stated build fee has been verified. A deposit, invoice alone, workshop check without acceptance, later pickup or repeat check cannot count as a separate service. |
| net_mass | Physical goods, consumables and residues | Mass | kg | Measure net as-received or as-transferred mass and relevant tare using a suitable scale. Keep the material state, packaged weight if measured, and the asset count separate. Preserve native counts only as reconciliation evidence and use no nominal mass to convert counts to kilograms. |
| energy_units | grid_electricity_in | Energy | kWh, MJ | Use metered energy over documented intervals. When needed, convert 1 kWh to 3.6 MJ once, preserving the original reading and boundary. |
| matched_units | All attributable inventory rows | Declared row property | row unit | Sum each applicable numerator on its own measured basis for the same release cohort, then divide by the positive qualified service count. Never substitute labour charges, time on the bench or bicycle mass for that count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One work order receives its owner's separate, new finished frame and required new principal components, with identities and condition checked against the accepted specification. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | A narrower fee-based complete-build service on customer-owned physical inputs. The completed adult pedal bicycle remains customer property. |
| recursive_input_rule | Record internal moves, repeated checks, reissues and corrective work under the original job or documented recipient job. Transfer associated burdens once. New component manufacture and separate wheel building are upstream of eligible intake. |
| upstream_dataset_requirement | In a combined bicycle model link upstream owner components and their actual losses once using the custody ledger, then add the workshop service. Treat the owner inputs and bicycle return rows as a physical custody schedule in the fee dataset. Attach their upstream production only in the linked bicycle model. Within the service model include the upstream burden of operator inputs it actually consumes and the waste treatment assigned to the service once. |
| disclosure | Declare the start and release evidence, owner and fee, configuration and site, work period and attribution rules, utilities and measurement gaps, returns, rejected work and observed waste routes. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_intake_title | bicycle_assembly | Match a signed contract or equivalent order and title evidence to received part IDs and a distinct build charge. Include activities from documented intake such as verification, staging and unpacking for the build. Reject already assembled intake and provider ownership of principal parts or the resulting bicycle. | unsd-cpc3-2025, laneway-builds, labikewrench-builds |
| b_first_release | bicycle_assembly_service | Include shop integration of the supplied components, attributable utility use, consumed supplies, recorded checks and required pre-release correction. A responsible mechanic must record conformity against the agreed revision and close any holds. Use the first complete and approved output with a timestamp, documented acceptance by the owner or authorized recipient, and documented handback or availability for collection at the workshop. Conditional delivery without qualifying acceptance remains a hold. Subsequent use, free tune-ups and separately ordered fitting, shipping, repair or delivery lie outside. | labikewrench-builds, bikeclinique-builds, surrey-builds |
| b_waste_custody | bicycle_assembly | Keep the completed bicycle, unused or rejected owner parts, reusable packaging and residuals distinct. Record removal, storage, return, recovery or disposal through the first verified disposition. Include attributable handling and assigned treatment once. Track stored items and undocumented outlets as open. Inventory observed utilities, purchased supplies, wastewater and elementary emissions separately by actual flow if relevant. | unsd-cpc3-2025, ghg-protocol-product-2011 |
| b_assembly_fluids | bicycle_assembly | Include independently documented first-use hydraulic fill or bleed and tubeless setup within the accepted owner-parts job when performed. Distinguish mechanical brakes, assemblies already filled at receipt and tube-equipped wheels. Describe each actual configuration and separately issued fluid from the work records. Exclude subsequent maintenance and replacement. | labikewrench-builds, shimano-brake-oil, sram-hydraulic-brake-fluids, schwalbe-tubeless-latex |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| bicycle_assembly | Customer-owned bicycle assembly and first workshop acceptance | required | At one declared workshop with attributable intake, assembly, check, rework, release and residual records for the matched cohort. | foreground | bicycle_assembly_service |

### Process: Customer-owned bicycle assembly and first workshop acceptance (`bicycle_assembly`)

The individual cards establish a minimum inventory structure. Add the remaining actual parts individually by verified component identity and split optional consumed supplies, water, waste and emissions by observed material, supply and receiving compartment. For example, a documented brake-fluid input requires its own formulation-specific exchange and any spent fluid requires a separate waste exchange with the recorded destination. The custody ledger tracks owner stocks, unused returns and failed assemblies independently of exchange identity. Keep directly emitted contaminants separate from collected liquids or solids. Document an evidenced absence or disclose missing evidence. Public workshop descriptions provide no transferable quantities, emission factors, yields or numerical screening ranges for this route.

#### Inputs

##### Product flows

###### Finished bare adult bicycle frame (`finished_bare_frame_in`)

Match the frame ID and net intake mass to the owner's receipt and confirm that no complete bicycle is received.

- Selected flow: Finished bare adult bicycle frame
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Finished bicycle fork (`finished_fork_in`)

Record net incoming mass when the fork is received as a distinct part. A fork already in the declared measured frame assembly belongs to that intake identity only.

- Selected flow: Finished bicycle fork
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Assembled front bicycle wheel (`front_wheel_in`)

Record the net incoming front wheel assembly and disclose whether its measured mass includes a fitted tyre. Include any separately received tyre on its own row.

- Selected flow: Assembled front bicycle wheel
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Assembled rear bicycle wheel (`rear_wheel_in`)

Record the net incoming rear wheel assembly with its component boundary. Keep separate components out of the assembly mass if reported independently.

- Selected flow: Assembled rear bicycle wheel
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Bicycle crankset (`crankset_in`)

Record the owner's crankset and measured net mass distinct from the other drivetrain constituents. Add each separately received part under its own identity.

- Selected flow: Bicycle crankset
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Front bicycle brake assembly (`front_brake_assembly_in`)

Record the received complete front brake assembly. If the site receives its constituents separately, disaggregate at intake and avoid overlapping the constituent masses.

- Selected flow: Front bicycle brake assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Rear bicycle brake assembly (`rear_brake_assembly_in`)

Record the received complete rear brake assembly with its effective assembly boundary, or record separately received parts individually.

- Selected flow: Rear bicycle brake assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Bicycle drive chain (`chain_in`)

Record the identified new drive chain with net intake mass, separately from the crankset and any trimmed chain pieces.

- Selected flow: Bicycle drive chain
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Bicycle handlebar (`handlebar_in`)

Record the actual handlebar net mass at intake, separately from any independently inventoried cockpit component.

- Selected flow: Bicycle handlebar
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Bicycle saddle (`saddle_in`)

Record the owner's individual saddle separately from an individually received seatpost.

- Selected flow: Bicycle saddle
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Left bicycle pedal (`left_pedal_in`)

Record the separate left pedal based on actual intake. Match the identifier and measured quantity to the works order.

- Selected flow: Left bicycle pedal
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Right bicycle pedal (`right_pedal_in`)

Record the separate right pedal based on actual intake. Match the identifier and measured quantity to the works order.

- Selected flow: Right bicycle pedal
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Steel bicycle brake inner cable (`steel_brake_cable_in`)

Use only for a physically separate steel inner cable issued at the site. If it arrived already within a measured brake assembly, retain the assembly's documented component boundary and avoid counting twice.

- Selected flow: Steel bicycle brake inner cable
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: laneway-builds, labikewrench-builds, surrey-builds

###### Customer's incoming corrugated fibreboard box (`owner_corrugated_box_in`)

Weigh the owner's empty incoming box as a custody quantity separately from any newly purchased workshop packaging. Record its actual return, internal reuse or waste fate.

- Selected flow: Customer's incoming corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Grid electricity (`grid_electricity_in`)

Record when the shop draws from the grid. Document the actual supply region and reconcile exclusive and shared measured use, including attributable lighting and electrical check or auxiliary loads.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Lithium-soap lubricating grease (`assembly_grease_in`)

Use only when supplier documentation verifies this product identity. Determine net use by job from actual issues or container mass change after subtracting usable returns. A different grease requires a distinct flow.

- Selected flow: Lithium-soap lubricating grease
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Corrugated fibreboard box (`corrugated_box_in`)

Record new workshop boxes actually issued and consumed for in-boundary work. Exclude new packaging used solely for downstream dispatch. Internal reuse is a movement event with no new purchase.

- Selected flow: New corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Mineral oil bicycle hydraulic brake fluid (`brake_fluid_mineral_in`)

Use only for documented first fill, bleed or attributable pre-release correction using mineral oil issued for the actual new bicycle brake system. Verify the supplied product and brake model with the job record. Keep fluid already contained in the incoming brake assembly in its custody mass.

- Selected flow: Mineral oil bicycle hydraulic brake fluid
- Flow property / unit: Mass / kg
- Amount rule: Stock-adjusted supplied product mass attributable to the accepted cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assembly_fluids`
- Sources: `shimano-brake-oil`; `labikewrench-builds`

###### DOT 4 bicycle hydraulic brake fluid (`brake_fluid_dot4_in`)

Use only for documented first fill, bleed or attributable pre-release correction using DOT 4 fluid issued for the actual new bicycle brake system. Verify the supplied product and brake model with the job record. Keep fluid already contained in the incoming brake assembly in its custody mass.

- Selected flow: DOT 4 bicycle hydraulic brake fluid
- Flow property / unit: Mass / kg
- Amount rule: Stock-adjusted supplied product mass attributable to the accepted cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assembly_fluids`
- Sources: `sram-hydraulic-brake-fluids`; `labikewrench-builds`

###### DOT 5.1 bicycle hydraulic brake fluid (`brake_fluid_dot51_in`)

Use only for documented first fill, bleed or attributable pre-release correction using DOT 5.1 fluid issued for the actual new bicycle brake system. Verify the supplied product and brake model with the job record. Keep fluid already contained in the incoming brake assembly in its custody mass.

- Selected flow: DOT 5.1 bicycle hydraulic brake fluid
- Flow property / unit: Mass / kg
- Amount rule: Stock-adjusted supplied product mass attributable to the accepted cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assembly_fluids`
- Sources: `sram-hydraulic-brake-fluids`; `labikewrench-builds`

###### Natural latex-based tubeless bicycle tire sealant (`tubeless_natural_latex_sealant_in`)

Record actual added sealant only where the new tire is set up tubeless in the qualifying job and the product is confirmed as natural latex-based. Include separately evidenced attributable setup and rework. Identify other formulations individually and keep sealant already in incoming wheels separate.

- Selected flow: Natural latex-based tubeless bicycle tire sealant
- Flow property / unit: Mass / kg
- Amount rule: Stock-adjusted supplied sealant mass attributable to the accepted cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assembly_fluids`
- Sources: `schwalbe-tubeless-latex`; `labikewrench-builds`

#### Outputs

##### Product flows

###### Fee-based assembly service for an accepted new adult pedal bicycle (`bicycle_assembly_service`)

Count only the separately settled build service at the first qualifying workshop acceptance of one unique bicycle from customer-owned parts.

- Selected flow: Fee-based assembly service for an accepted new adult pedal bicycle
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, laneway-builds, labikewrench-builds

###### Accepted conventional adult pedal bicycle (`accepted_bicycle_transfer`)

Weigh the complete physical bicycle without transport packaging or unrelated accessories at the recorded handback. Keep it as owner custody evidence, with no second service count, allocation or additional product burden linked inside the fee inventory.

- Selected flow: Accepted conventional adult pedal bicycle
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, unsd-cpc3-cycle-goods

###### Unused finished bicycle fork (`unused_fork_return`)

When returned unused, record the identified owner's fork, net mass and signed return. Record different unused items on distinct rows and document rejected parts by their actual material and disposition.

- Selected flow: Unused finished bicycle fork
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

##### Waste flows

###### Discarded corrugated fibreboard box (`corrugated_box_waste`)

Weigh segregated discarded boxes after removing any unrelated material. Match net mass and lot to the recorded recipient and actual recovery or disposal route. Keep any boxes held for reuse or return in the custody balance.

- Selected flow: Discarded corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Discarded steel bicycle brake-cable offcut (`steel_brake_cable_offcut`)

Use only if the declared configuration generates this identified steel offcut. Record net mass and actual recipient. Separate any different material, and do not infer generation for other brake configurations.

- Selected flow: Discarded steel bicycle brake-cable offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Spent mineral oil bicycle hydraulic brake fluid (`spent_brake_fluid_mineral`)

Use only for separately managed mineral oil collected from first assembly, brake bleeding or documented attributable rework. Track any drained incoming prefill as part of the incoming component balance. Record the actual handoff and any contamination. A documented combined waste is one exchange, with its constituents tracked in the ledger.

- Selected flow: Spent mineral oil bicycle hydraulic brake fluid
- Flow property / unit: Mass / kg
- Amount rule: Verified segregated waste fluid mass transferred for the accepted cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assembly_fluids`
- Sources: `shimano-brake-oil`; `labikewrench-builds`

###### Spent DOT 4 bicycle hydraulic brake fluid (`spent_brake_fluid_dot4`)

Use only for separately managed DOT 4 fluid collected from first assembly, brake bleeding or documented attributable rework. Track any drained incoming prefill as part of the incoming component balance. Record the actual handoff and any contamination. A documented combined waste is one exchange, with its constituents tracked in the ledger.

- Selected flow: Spent DOT 4 bicycle hydraulic brake fluid
- Flow property / unit: Mass / kg
- Amount rule: Verified segregated waste fluid mass transferred for the accepted cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assembly_fluids`
- Sources: `sram-hydraulic-brake-fluids`; `labikewrench-builds`

###### Spent DOT 5.1 bicycle hydraulic brake fluid (`spent_brake_fluid_dot51`)

Use only for separately managed DOT 5.1 fluid collected from first assembly, brake bleeding or documented attributable rework. Track any drained incoming prefill as part of the incoming component balance. Record the actual handoff and any contamination. A documented combined waste is one exchange, with its constituents tracked in the ledger.

- Selected flow: Spent DOT 5.1 bicycle hydraulic brake fluid
- Flow property / unit: Mass / kg
- Amount rule: Verified segregated waste fluid mass transferred for the accepted cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assembly_fluids`
- Sources: `sram-hydraulic-brake-fluids`; `labikewrench-builds`

###### Spent natural latex-based tubeless bicycle tire sealant (`spent_tubeless_natural_latex_sealant`)

Use only when separately collected excess or spent natural latex-based sealant from initial setup or attributable rework is actually transferred as waste. Distinguish retained sealant in wheels, usable fluid returned to stock, liquid waste and separately handled contaminated solids.

- Selected flow: Spent natural latex-based tubeless bicycle tire sealant
- Flow property / unit: Mass / kg
- Amount rule: Verified segregated waste sealant mass transferred for the accepted cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_assembly_fluids`
- Sources: `schwalbe-tubeless-latex`; `labikewrench-builds`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_shared | Workshop utilities and supplies | Identify the method and measure direct job use first. Subdivide shared supply and distribute only the remainder using observed causal demand, such as measured power by occupied state and matching bench intervals for the relevant branch. Include observed setup, shared lighting and idle only to the extent attributable. Reconcile attributed, unrelated and unresolved amounts to the same meter total. Where a material share is unresolved, disclose the gap and test supported alternatives. | ghg-protocol-product-2011 |
| a_owner_material | Accepted output, returns and waste | Attribute conversion burdens to the fee service. The physical bicycle and usable owner returns remain custody transfers and receive no co-product allocation or credit. Keep associated losses and assigned treatment in the linked product and service model once. Record actual residual fates and responsibility. No default salvage value, displacement or avoided virgin-production credit applies. If a genuine saleable co-output is demonstrated, subdivide where possible and document its separate function and the applicable allocation method before use. | unsd-cpc3-2025, ghg-protocol-product-2011 |
| a_rework | Release cohort and failures | Link retries and consumed quantities to the same original job, or trace the physical input and any carried burden to a recipient job. Jobs surviving a hold earn one first acceptance at closure. Keep open WIP outside the accepted denominator. Attribute irrecoverable failed jobs to demonstrated causal orders or to an explicit covered loss pool within the homogeneous route cohort. Report separate cancellations, out-of-scope jobs and losses without a defensible attribution, retaining their burdens as a disclosed account. | ghg-protocol-product-2011, labikewrench-builds |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | bicycle_assembly | Order qualification, owner parts and custody | Signed terms, receiving and movement ledger | Order and bicycle or frame ID, separately stated assembly fee, receipt and settlement reference, owner and in-custody party, part IDs and condition, net mass and tare, opening and closing stock and WIP, reissues and recipient | Join accepted job terms and payment evidence to receipt and part movements. Weigh physical transfers and track changes of condition, title and custody. | item, kg | Each order, receipt, movement and close | Matched intake, moves, carry-in work and closure | Declared receiving and workbench area | Summarize by order, component, owner, condition and movement. Offset internal changes without double counting. | Signed order, settlement evidence, scale record, movement reconciliation and custody confirmation |
| cp_release | bicycle_assembly | First accepted service and finished custody output | Inspection, release and acceptance register | Bicycle and order IDs, specification revision, completeness and functional check results, checker, date and time, hold and rework closure, acceptance by owner or authorized recipient, net unboxed bicycle mass | Match the responsible mechanic's signed release and the recipient's recorded acceptance to the actual first complete bicycle and payment record. Keep later repeat events traceable. | item, kg | Each approval, exception, reinspection and release | All attempted and accepted jobs linked to cohort, including earlier intake and work | Workshop release gate | Deduplicate first accepted bicycles linked to settled qualifying orders. Sum custody mass separately and retain failed or held jobs. | Signed acceptance, gate and exception logs, observed custody exit, verified scale and fee settlement evidence |
| cp_electricity | bicycle_assembly | Direct and shared electrical energy | Meter and occupancy log | Site and branch IDs, meter start and end readings, supply source, timestamp and job, operating or idle state, observed attributable load and occupied time | Use job or branch readings and measure the remainder's causal load by state and time. Remove subtractable submetered amounts before allocation and reconcile to total supply. | kWh, h | Each work and meter interval including setup and rework | Matched activities including earlier attributable intervals | Workshop and identified workshop utility branches | Total measured job use and the causally justified shares in the cohort. | Synchronized meter and job logs, calibration or verification, reconciliation and uncertainty |
| cp_consumables | bicycle_assembly | Workshop consumables and packing | Supply, material and stock ledger | Job, supplier product, stock and lot, issued and usable returned quantity, net mass and tare, opening and closing stock, package material, ownership, waste event | Verify the actual material against supplier records. Weigh or reconcile traceable stock issues and usable returns. Record actual retained and discarded fractions separately where measured. | kg | Each issue, return and inventory close | Matched activities and linked inventory changes | Workshop material stores, benches and on-site packaging | Sum actual net use by documented material and assign each lost and carried quantity once. | Traceable product and lot evidence, scale and stock records, reconciled material and residue amounts |
| cp_residue | bicycle_assembly | Returns, rejects, waste, discharge and disposition | Return, waste movement and treatment register | IDs and ownership, material, net mass and tare, container stock, separation, generation and exit date, recipient, fate, treatment evidence, measured species and compartment if applicable | Join measured quantities to actual return or receiver evidence. Review storage changes, and separate reused, returned, managed waste and directly released amounts. | item, kg | Each event and cohort close, plus evidenced emission sampling if applicable | Matched generation, storage and downstream records for exits | Benches, on-site waste points and first documented recipients | Sum by material, owner and actual fate and reconcile generation and exits without treating stored waste as recovered. | Scale and tare, waste or return receipt, receiver and treatment evidence, reconciled custody or emission records |
| cp_assembly_fluids | bicycle_assembly | First build brake fluid and tubeless sealant | Setup and stock ledger with waste disposition trace | job, wheel and brake hardware IDs, configuration, product and lot and verified formulation, existing fluid in received components where known, tare and quantities by issue, usable return, change in bench/tool hold-up, installed retention, collected residual, spills, contaminated solids, actual recipient and evidence | Distinguish fluid already contained in the received owner components from separate shop or owner supply. Weigh or reconcile traceable quantities by product and lot. For volume records use verified density at the measurement basis. Track recovery, collected residue, storage and transfer by actual fate. Record evidenced releases separately through cp_residue, with formulation and actual receiving compartment. | kg by actual formulated material or waste | each included first setup, rework, stock change, spill or transfer | matched accepted cohort, carryovers and documented subsequent fate | included workshop benches, stock and actual receiving points | per reference flow | work order, supplier formulation record, calibrated stock/waste amounts, receiver evidence and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_jobs | bicycle_assembly_service | Q is the distinct count of bicycles with a first qualifying workshop acceptance, matched work order and continuous title, and settled separate build fee. Post-release settlement confirms eligibility at the original acceptance, and never changes the gate date. Record outstanding payment separately. When Q is zero, report the event balances and any attributable or unresolved burdens with no per-reference result. | cp_custody, cp_release | Q in item and custody output register | unsd-cpc3-2025, laneway-builds, labikewrench-builds, bikeclinique-builds |
| custody_balance | Physical inputs and output dispositions | Reconcile opening stock and WIP plus external receipts to measured completed transfers, unused and rejected returns, waste and evidenced releases plus closing stock and WIP. Include recorded retained consumables and separate packaging. Track internal reissue and any cross-period movement once. Report an unexplained difference with measurement uncertainty. | cp_custody, cp_release, cp_consumables, cp_residue | Matched material totals and unexplained balance in kg | unsd-cpc3-2025, ghg-protocol-product-2011 |
| shared_electricity | grid_electricity_in | Add direct metered quantities and shared remainder times justified job demand fractions per interval. Use measured state-specific demand and matched occupancy where valid, reconcile fractions and measured supply, and preserve any unrelated or unresolved share separately. | cp_electricity, cp_custody, cp_release | Cohort electricity in kWh and unresolved share | ghg-protocol-product-2011 |
| calc_assembly_fluid_fates | Brake fluid and tubeless sealant separately by formulation | For each formulation, calculate net separately supplied use from opening usable job stock plus new issues to the job, less usable returns and closing usable job stock. Count each supply only once across jobs. Reconcile this net use plus any documented incoming prefill and inherited used fluid to fluid in accepted or separately returned components, actual waste transfers, closing residual and work-in-progress stocks, and supported release or other disposition. Track incoming prefill only on the component side; reconcile carryovers without charging their supply again. Record a mixed waste handoff once. Identify unverified paths and unresolved differences before applying normalize_exchange once. | cp_assembly_fluids, cp_custody, cp_residue, cp_release | matched supplied, retained, held, managed and released amounts by material in kg | labikewrench-builds, shimano-brake-oil, sram-hydraulic-brake-fluids, schwalbe-tubeless-latex |
| normalize_exchange | All non-reference inventory rows | For each atomic exchange total the reconciled attributable amount A_i for the selected site, route and accepted cohort. Report A_i / Q once in its actual numerator unit. Include allocated causal failures and pre-release rework once and carry open jobs to their own cohort. | accepted_jobs, custody_balance, shared_electricity, calc_assembly_fluid_fates, cp_consumables, cp_residue | Quantity of each exchange per accepted service item | unsd-cpc3-2025, ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_job | Fee, ownership and first acceptance | Join original signed job terms, separately settled fee, identified customer property, actual operating scope, responsible mechanic's release and recipient's acceptance. Investigate any unmatched stage or repeated release event. | Order and settlement evidence, custody ledger, signed check and release evidence |
| dq_measured | Materials and operating data | Document representativeness and uncertainty by site, period and configuration. Show scale verification, tare, meter coverage, sources of data by exchange, tested causal allocations and unknown balances. Record any excluded flow with a significance assessment. | Raw measurement and stock records, meter reconciliation, and allocation and uncertainty records |
| dq_rework | Cohort, unsuccessful jobs and material fates | Reconcile the actual intake, partly assembled jobs, retries and completed denominator. Use signed recipient or receiver records for disposition. Track open stock, outstanding fees and unknown fates without credit. | Job and WIP IDs, hold and rework records, stock and fate ledger, owner or treatment records |
| dq_identifiers | Native exchange data and quantities | Resolve each chosen native service or physical identity and verify its property and unit support before a definitive exchange-based result. Report unknown quantities or unsupported native links explicitly, and distinguish missing from evidenced zero. | Native identity and support records, actual supplier or receiver documents, complete inventory coverage statement |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_eligibility | Applicability and title | Confirm intake in discrete new owner parts, continuing title of the same owner, unassisted adult bicycle configuration, actual complete-build activity and settled separate fee. Exclude unproven eligibility and work on an existing complete bicycle. | unsd-cpc3-2025, unsd-cpc3-cycle-goods, unsd-isic4-3092, laneway-builds, labikewrench-builds |
| v_gate_count | bicycle_assembly_service | Reproduce the unique first acceptance count, check signer authority and closure of each hold, verify fee and custody links and test for duplicate checks, retroactive settlement and unrelated handbacks. Require positive Q, one service item and separate physical output. | unsd-cpc3-2025, bikeclinique-builds, surrey-builds |
| v_amounts | Normalized inventory | Independently reproduce sample normalized rows and reconcile meters, material custody and first disposition, actual numerator units, WIP boundary and attributable retries or losses. Flag unmatched allocations, unknown identities, unverified disposal, hidden credits and material unknown quantities as incomplete. | ghg-protocol-product-2011 |
| v_claim | Dataset limits | Reject extrapolation to whole bicycle production, safety certification, output based on fee amount or a generic labour or bicycle-weight proxy. Report measurement limits and exclude unrelated work. | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate foreground inventory for one eligible adult pedal bicycle build service, subject to verified site data and native exchange identities. |
| downstream_use | Pair one service item with the matched bicycle and link measured upstream owner materials once in the complete product model. Retain physical custody and treatment records independently. |
| allowed_use | The same customer-owned new build route, declared configuration, responsible release gate, and representative shared resources and residual handling. |
| excluded_use | Full bicycle product LCA, retail and distribution, used-bicycle repair or retrofit, powered or disability cycle, certification, and numerical defaults for unmeasured jobs. |
| required_metadata | Order, component and frame IDs, ownership and fee evidence, site, period and configuration, first acceptance and exceptions, count and numerator basis, WIP tracking, measured coverage and allocation, and waste responsibility and destination. |
| required_quality_disclosure | Evidence coverage by exchange, treatment and custody, justified attribution, uncaptured shared loads, metering and material uncertainty, incomplete balances and unresolved exchange identities. |
| update_trigger | Change in intake state, owner or fee structure, build configuration, treatment route, workshop metering and allocation, or exchange identity and evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 276, 471, 473 and 484](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Service ownership and fee in Division 88, bicycle manufacturing and repair services, unpowered bicycle and parts goods scope. |
| unsd-cpc3-cycle-goods | official_guidance | [UN Statistics Division, CPC Version 3.0, non-motorized bicycles and other cycles](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49921) | Identifies the complete bicycle as physical goods separate from the manufacturing service. |
| unsd-isic4-3092 | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 3092](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3092) | Manufacturing activity for non-motorized bicycles within a class also covering products excluded by this PCR. |
| laneway-builds | literature | [Laneway Cyclery, Custom Bike Builds, owner-supplied tier and deposit to handover](https://lanewaycyclery.au/pages/custom-builds) | Commercial complete build from parts brought in by the owner with a distinct build price. Additional fit work and follow-up are possible. |
| labikewrench-builds | literature | [LABikeWrench, Customer-Supplied Frame-Up Build](https://thelabikewrench.com/new-page-1) | Independent separately priced complete build from customer frame and components, final workshop check and separately described optional and corrective work. |
| bikeclinique-builds | literature | [Bike Clinique, Custom Bike Build London](https://bikeclinique.com/pages/custom-bike-build-london) | First-party sequence of agreement, compatibility assessment, assembly, checks and handover, with separate owner-parts and supplier-sourcing options. |
| surrey-builds | literature | [Surrey Bike Repair Co., featured completed custom carbon mountain-bike build](https://www.surreybikerepair.co.uk/specialist-services/custom-bike-builds) | Observed new frame-up assembly with electronic shifting and workshop checks, evidence of physical work and gate context. The published example does not disclose job settlement or title. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Boundary setting, representative primary data, subdivision, causal allocation and uncertainty, adapted to the workshop service inventory. |
| shimano-brake-oil | handbook | [Shimano, Dealer's Manual DM-GN0001-27, hydraulic disc brakes, pp. 78–79 and 115](https://si.shimano.com/en/pdfs/dm/GN0001/DM-GN0001.pdf#page=78) | Documents specified mineral oil brake fluid, bleeding and separately drained liquid. Covers the specified hardware only. No oil amount or later maintenance activity is transferred. |
| sram-hydraulic-brake-fluids | handbook | [SRAM, Hydraulic Road Disc Brake Hose Shortening and Bleed Manual, safety instructions and Hydraulic Brake Fluid](https://docs.sram.com/en-US/publications/2wamQedjkGP8QebD5HQiiC) | Distinguishes documented DOT 4, DOT 5.1 and mineral-oil brake systems and identifies their bleed operation. Verify product compatibility and as-supplied composition from the actual model and lot. |
| schwalbe-tubeless-latex | handbook | [Schwalbe, Tubeless FAQ, Sustainable sealing fluid and causes of poor sealing](https://www.schwalbe.com/en/technology-faq/tubeless/) | Identifies a natural latex-based tubeless sealant and distinguishes it from synthetic latex-based formulations. It does not establish the modeled setup, amount or waste. |
