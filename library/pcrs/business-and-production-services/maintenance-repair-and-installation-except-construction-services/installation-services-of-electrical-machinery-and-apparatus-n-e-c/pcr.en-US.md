---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-electrical-machinery-and-apparatus-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Physical installation of an owner-furnished electric motor for an existing stationary pump

## 1. Scope and Applicability

Apply to a separately identifiable paid onsite service to place and fit one already delivered, standard electric motor at a prepared interface on one existing stationary pump in a nonhazardous location. The customer furnishes the motor and retains title throughout. Cover attributable crew and handling travel, onsite custody and unpacking, physical placement and fit-up, verification of the installed condition, any documented check needed solely for the first physical handoff, and attributable closeout. Match the same motor and pump at the start and end.

UNSD explicitly includes installation of electric motors within the wider electrical machinery installation subclass. Deer Run Community Development District's public packet records a customer-supplied motor installation as part of a billed irrigation job (Power & Pumps invoice 7166995, paid under check 001928 on November 7, 2023). The charge covered a bundle with other work. ABB's dedicated motor installation and commissioning offering documents a commercial field-service role and reporting at completion. Gibbons records actual motor fit-up and equipment handback at Anglian Water's Witham site in a broader blower repair job with supplier-sourced equipment. Together these sources support the activity and handoff boundary. Eligibility for this narrower route requires records for the actual job that establish customer title, the independently agreed physical installation scope and its fee or agreed charge breakdown, and first authorized physical acceptance of the same motor at the prepared pump interface. The published records supply no complete qualifying job file, standalone Deer Run motor installation price or usable foreground quantities.

Exclude motor manufacture, purchase, rental and delivery to staging, upstream preparation of the mount or pump, removal or disposal of any previous motor, rewinding, motor or pump repair, and turn-key pump or plant installation. Building works, circuit installation, control changes, hazardous-area applications, installation of other machinery, standalone testing or commissioning, and routine pump operation belong outside this service. This PCR accounts retrospectively for environmental exchanges using actual job records. Use the agreed project acceptance record for the installed condition and its timing.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-electrical-machinery-and-apparatus-n-e-c |
| classification_refs | The official CPC subclass in the manifest expressly includes installation of electric motors. The paid prepared-interface route for a single owner-furnished motor on an existing stationary pump is a narrower subset. See the canonical mapping for the classification acceptance decision. |
| covered_products | Separately contracted physical fit-up and first accepted handoff of one customer-owned electric motor already at site for an existing stationary pump. |
| excluded_products | Equipment sales, rental and freight, removed equipment, motor or pump repair, machinery or building installation, circuit work, control changes, standalone commissioning, and operation. |
| representative_product | One paid physical installation service with a uniquely identifiable customer motor accepted at the designated prepared pump interface. |
| production_route | Confirm staging, title and readiness, record placement and physical fit-up, document the installed condition and first acceptance, and reconcile closeout. |
| market_state | Onsite service accepted by the owner or authorized recipient. Title to the motor remains with the customer. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Onsite physical installation of a customer-furnished motor on a prepared interface of an existing stationary pump. |
| How much | One accepted installation of one uniquely identified motor at one designated pump. |
| How well | The job record identifies the prepared pump interface, same motor and documented installed condition. The customer or its authorized recipient signs or electronically records the first physical handoff as accepted, with evidence of any local check required for that handoff. |
| How long or cycle | One authorized job from first attributable mobilization through first accepted physical handoff, including attributable attempts and closeout. Record actual times and dates. |
| reference_flow_link | `accepted_motor_installation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Physical installation service for an owner-furnished stationary pump motor |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | physical scope and charge evidence, site geography and nonhazardous setting, pump asset and prepared interface, motor model and serial or stable asset tag, customer title and site custody, work order and attempt IDs, installed condition and any integral local check record, first acceptance date and authorized recipient, closed cohort, allocation and residual fate coverage |

The count token `item` denotes the native count unit Item(s). A repeat visit, check, rework attempt or duplicate handoff entry contributes no further service item. Record the qualifiers in dataset metadata or an auditable linked ledger.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted_motor_installation | reference flow | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Match the authorized work order, pump asset and motor identity at staging and handoff. Count the first accepted physical handoff for each eligible job once. Record cancelled and failed attempts with no additional output. |
| reconcile_attributable_electricity | travel charging and onsite service electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain the recorded kWh, supply source, meter and intervals. Remove overlaps and non-job loads and convert once using 1 kWh = 3.6 MJ for an MJ exchange. |
| reconcile_net_material | actual installed material and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Report traceable net mass by material and fate, deducting tare when weighed. Reconcile issue, installed amount, reuse or return and residual transfer. Motor mass is asset metadata if recorded. |
| use_matched_closed_cohort | inventory totals and service output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Use the same closed eligible work-order cohort for all amounts and accepted service count. Record work in progress separately until closure and require a positive accepted count before normalization. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A separately authorized paid physical installation, one already delivered customer-owned motor in site staging and an existing stationary pump with a prepared interface. Start logging service burdens at first attributable mobilization, including later unsuccessful attendance. |
| starting_condition_role | Record the motor's identity, ownership, delivery and custody and the customer's confirmation of a ready interface and nonhazardous setting. These records establish the service starting state. |
| product_classification_scope | Paid onsite physical installation of one owner-furnished standard electric motor for an existing stationary pump through the first authorized physical acceptance. |
| recursive_input_rule | Treat repeat visits and rework as attempts against a job. For separately outsourced in-scope operations use attributable foreground activities or a verified supplier dataset with the same scope and reconcile overlap. |
| upstream_dataset_requirement | Link actual utility supply, attributable travel, handling or rental services, added installation materials and responsible waste treatment once. Carry the furnished motor, inbound motor delivery, pre-existing site and pump, and outside work in their respective systems. |
| disclosure | Declare starting state, owner and custody, scope and fee evidence, job and first acceptance, supplier coverage, all cohort and allocation decisions, material and waste destinations, and any missing or excluded activities. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| confirm_ready_scope_and_title | eligibility and custody | Require an authorized installation order or an agreed identifiable suborder and associated fee evidence. Verify the customer's continuing title, site delivery before physical work, a prepared pump interface and nonhazardous setting. A bundled payment alone cannot establish the narrow scope or fee. Resolve asset substitutions and determine the actual included job before counting. | unsd-cpc3-motor-2025, deer-run-paid-irrigation-2024, abb-motor-installation-2018 |
| preserve_first_physical_handoff | onsite scope and gate | Account for attributable handling, physical fit-up and recorded integral local verification needed for first acceptance only. Identify the same motor and pump on the job log and signed or electronically authorized handoff. Include attributable return travel and waste handling after the gate. | abb-motor-installation-2018, gibbons-witham-handback-2026, ghgp-product-standard-2011 |
| separate_adjacent_operations | shared orders and site | Isolate removal of old equipment, repair, equipment supply, construction, new circuits, control work, standalone tests or commissioning and scheduled pump operation. Attribute pre-handoff electricity using a distinct metered interval or justified incremental estimate. Hold shared totals with unresolved coverage. | deer-run-paid-irrigation-2024, gibbons-witham-handback-2026, ghgp-product-standard-2011 |
| trace_material_routing | ownership and waste | Track the owner motor as a custody movement and verify retained ownership at acceptance. Track added materials and packaging separately by origin and fate. Include actual packaging and consumable waste caused or handled by the job and link documented transport and treatment once. Retained or reusable packaging and temporary lifting aids remain in custody or return records until a waste transfer is demonstrated. | ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| motor_mobilization | Installation travel and mobilization | conditional | The order has attributable crew, tool or handling trips, returns or repeats. | Distinguish own fuel or charging from purchased transport and reconcile transport coverage. | Attributable travel resources per reference flow |
| motor_installation | Onsite motor handling, fit-up and acceptance | required | An authorized prepared-interface job enters the closed cohort. | Record service resources and determine the accepted output. | `accepted_motor_installation` |
| motor_closeout | Installation closeout and residual transfer | conditional | The job generates materials requiring disposition or return. | Reconcile amounts and document waste custody and fate. | Attributable residuals per reference flow |

### Process: Installation travel and mobilization (`motor_mobilization`)

#### Inputs

##### Product flows

###### Motor gasoline (`road_gasoline`)

Use separately inventoried gasoline only for an actual attributable contractor trip and verified supplied grade and blend. Preserve the observed phase and visit boundary.

- Selected flow: Motor gasoline
- Flow property / unit: Volume / L
- Amount rule: Attributable actual litres burned plus documented attributable unburned losses before normalization.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`, `ipcc-mobile-combustion-2006`

###### Road diesel (`road_diesel`)

Use separately inventoried road diesel only for an actual attributable contractor trip and its verified supplied grade and blend. Preserve the observed phase and visit boundary.

- Selected flow: Road diesel
- Flow property / unit: Volume / L
- Amount rule: Attributable actual litres burned plus documented attributable unburned losses before normalization.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`, `ipcc-mobile-combustion-2006`

###### Grid electricity at an electric service vehicle charging point (`road_charge`)

Installer-operated electric vehicle charged from the grid for attributable service legs.

- Selected flow: Grid electricity at an electric service vehicle charging point
- Flow property / unit: Energy / MJ
- Amount rule: Attribute metered charging electricity to the leg, using one documented meter perimeter for charging losses.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Purchased road transport by a service van (`purchased_van_trip`)

Purchased van legs with a verified transport inventory per vehicle distance. Use the supplier record to identify fuel and direct releases already covered.

- Selected flow: Purchased road transport by a service van
- Flow property / unit: Length / km
- Amount rule: Attribute evidenced vehicle distance by leg. If the purchased service dataset uses a different basis, use measured inputs for that basis and disclose the mapping.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air from road travel (`road_co2`)

Report measured or compatibly calculated fossil CO2 from actual attributable combustion. Match fuel grade and verified fossil carbon share for the burned fuel. Report verified biogenic CO2 separately and disclose an unresolved split with any supported total.

- Selected flow: Fossil carbon dioxide to air from road travel
- Flow property / unit: Mass / kg
- Amount rule: Use compatible carbon dioxide factors with their documented activity unit and fossil fraction. Preserve the vehicle and fuel basis.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Methane to air from road travel (`road_ch4`)

Direct methane from attributable road combustion not covered by a linked dataset.

- Selected flow: Methane to air from road travel
- Flow property / unit: Mass / kg
- Amount rule: Pair vehicle- and fuel-specific methane factors with the activity basis they require.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Nitrous oxide to air from road travel (`road_n2o`)

Direct nitrous oxide from attributable road combustion not covered by a linked dataset.

- Selected flow: Nitrous oxide to air from road travel
- Flow property / unit: Mass / kg
- Amount rule: Pair vehicle- and fuel-specific nitrous oxide factors with the activity basis they require.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Biogenic carbon dioxide from road tailpipe to air (`road_biogenic_co2`)

Use the documented biogenic carbon content of the actual burned fuel blend, such as bioethanol in gasoline or biodiesel in diesel, or a compatible origin-resolved measurement. Keep the fossil share separate.

- Selected flow: Biogenic carbon dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Carbon monoxide from road tailpipe to air (`road_carbon_monoxide`)

Use measured or calculated CO mass matched to the attributable vehicle and operating phases.

- Selected flow: Carbon monoxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Nitrogen oxides from road tailpipe to air (`road_nox`)

Match the supported mass convention, such as mass as NO2, to the actual factor, result and selected flow. Use an aggregate or identified constituents only once for their common coverage.

- Selected flow: Nitrogen oxides from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Primary road tailpipe particulate matter ≤ 2.5 µm to air (`road_exhaust_pm25`)

Use a compatible primary exhaust PM2.5 mass and size cut. Separate brake and tyre wear and resuspended dust. Do not add overlapping particulate size fractions or totals.

- Selected flow: Primary road tailpipe particulate matter ≤ 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Sulfur dioxide from road tailpipe to air (`road_sulfur_dioxide`)

Use measured SO2 mass or a compatible source-specific estimate. For a fuel sulfur balance verify sulfur content in actual burned fuel, the emitted gaseous share and S-to-SO2 basis. Exclude sulfur counted as particulate sulfate.

- Selected flow: Sulfur dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-road-fuel-sulfur`

### Process: Onsite motor handling, fit-up and acceptance (`motor_installation`)

#### Inputs

##### Product flows

###### Grid electricity for onsite powered handling and fit-up (`site_handling_grid`)

Separate attributable grid loads for handling or physical fit-up.

- Selected flow: Grid electricity for onsite powered handling and fit-up
- Flow property / unit: Energy / MJ
- Amount rule: Use a distinct metered interval or evidenced incremental share. Reconcile shared meter edges with the acceptance-check load.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Grid electricity for the integral physical acceptance check (`site_check_grid`)

Documented site grid load consumed exclusively for a local check integral to physical handoff.

- Selected flow: Grid electricity for the integral physical acceptance check
- Flow property / unit: Energy / MJ
- Amount rule: Use only the distinct attributable check energy in the recorded pre-handoff interval.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `abb-motor-installation-2018`, `ghgp-product-standard-2011`

###### Diesel for mobile onsite handling equipment (`site_lift_diesel`)

Use the separately inventoried fuel for actual included diesel-powered mobile handling with documented make/class, operation and supplier coverage. Reconcile matching net issues, verified burn and documented attributable unburned losses. Keep unused returns and carried stock out of supply.

- Selected flow: Diesel for mobile onsite handling equipment
- Flow property / unit: Volume / L
- Amount rule: Attributable actual litres burned plus documented attributable unburned losses before normalization.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`, `ghgp-product-standard-2011`

###### Purchased mobile material lift rental service (`site_lift_service`)

The job uses a hired mobile lift with documented included equipment, energy and operator scope.

- Selected flow: Purchased mobile material lift rental service
- Flow property / unit: Time / h
- Amount rule: Attribute documented use hours for a matching rental dataset and account for supplier-included burdens only once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `gibbons-witham-handback-2026`, `ghgp-product-standard-2011`

###### Steel mounting bolt (`site_steel_bolt`)

The service supplies or consumes new steel mounting bolts for the job.

- Selected flow: Steel mounting bolt
- Flow property / unit: Mass / kg
- Amount rule: Use net issue after returns, including bolts consumed in rework. Reconcile installed stock and discarded pieces separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Steel mounting shim (`site_steel_shim`)

New steel shims are expended within the recorded physical fit-up scope.

- Selected flow: Steel mounting shim
- Flow property / unit: Mass / kg
- Amount rule: Use attributable net issued mass and record installed, returned and discarded shares.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Physical installation service for an owner-furnished stationary pump motor (`accepted_motor_installation`)

First authorized physical acceptance tied to the same motor and pump as the eligible work order.

- Selected flow: Physical installation service for an owner-furnished stationary pump motor
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `abb-motor-installation-2018`, `gibbons-witham-handback-2026`

##### Elementary flows

###### Fossil carbon dioxide to air from mobile handling equipment (`site_co2`)

Use an actual origin-resolved exhaust measurement or the verified fossil share of documented burned fuel and matching off-road factor. Keep supported biogenic emissions separate. Preserve a supported total and disclose missing origin evidence.

- Selected flow: Fossil carbon dioxide to air from mobile handling equipment
- Flow property / unit: Mass / kg
- Amount rule: Use an off-road factor on its matching fuel basis for uncovered direct carbon dioxide.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Methane to air from mobile handling equipment (`site_ch4`)

Direct methane from separately attributed onsite mobile combustion not covered by a linked dataset.

- Selected flow: Methane to air from mobile handling equipment
- Flow property / unit: Mass / kg
- Amount rule: Use an applicable off-road methane factor and its matched activity basis.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Nitrous oxide to air from mobile handling equipment (`site_n2o`)

Direct nitrous oxide from separately attributed onsite mobile combustion not covered by a linked dataset.

- Selected flow: Nitrous oxide to air from mobile handling equipment
- Flow property / unit: Mass / kg
- Amount rule: Use an applicable off-road nitrous oxide factor and its matched activity basis.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Carbon monoxide from diesel combustion to air (`site_diesel_co_air`)

Record direct exhaust CO by applicable source duty and interval. Use an actual measurement or a factor compatible with the equipment and the documented activity basis.

- Selected flow: Carbon monoxide from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the positive accepted installation count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves-nonroad`

###### Nitrogen oxides from diesel combustion to air (`site_diesel_nox_air`)

Record direct exhaust NOx using the mass convention supported by the observation or factor, such as NO2-equivalent mass. Confirm the convention of the selected flow. Keep the covered NOx aggregate and its components mutually exclusive.

- Selected flow: Nitrogen oxides from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the positive accepted installation count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves-nonroad`

###### Primary diesel exhaust particulate matter ≤ 2.5 µm to air (`site_diesel_exhaust_pm25_air`)

Use the PM2.5 exhaust mass on a size-cut basis compatible with the measurement or factor. Keep non-exhaust dust separate and avoid adding the same particulate mass via another size fraction or total.

- Selected flow: Primary diesel exhaust particulate matter ≤ 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the positive accepted installation count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves-nonroad`

###### Sulfur dioxide from diesel combustion to air (`site_diesel_so2_air`)

Use a matched exhaust measurement, a compatible SO2 factor, or a fuel-sulfur balance with an evidenced gaseous sulfur fraction and conversion from S to SO2. For factor or balance estimates verify the actual fuel sulfur basis and separate any sulfur retained or already represented in particulate matter.

- Selected flow: Sulfur dioxide from diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the positive accepted installation count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves-nonroad`

###### Biogenic carbon dioxide from blended diesel combustion to air (`site_diesel_biogenic_co2_air`)

If the burned fuel contains evidenced biogenic carbon, report the matching biogenic share of direct carbon dioxide. Use documented carbon content and origin or a compatible origin-resolved exhaust result. Preserve total CO2 and the origin gap where the split lacks evidence.

- Selected flow: Biogenic carbon dioxide from blended diesel combustion to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the positive accepted installation count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ipcc-mobile-combustion-2006`

### Process: Installation closeout and residual transfer (`motor_closeout`)

#### Outputs

##### Waste flows

###### Waste corrugated cardboard packaging (`waste_corrugated`)

Corrugated cardboard discarded within the service boundary under recorded custody and transfer.

- Selected flow: Waste corrugated cardboard packaging
- Flow property / unit: Mass / kg
- Amount rule: Use net accepted transfer mass and actual receiving route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Waste low-density polyethylene packaging film (`waste_ldpe`)

Discarded low-density polyethylene film of verified material, with documented destination.

- Selected flow: Waste low-density polyethylene packaging film
- Flow property / unit: Mass / kg
- Amount rule: Record net mass only for this material and receiving route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Waste steel mounting bolt (`waste_steel_bolt`)

A newly issued steel bolt is discarded during fitting or rework. Existing equipment removal remains outside the boundary.

- Selected flow: Waste steel mounting bolt
- Flow property / unit: Mass / kg
- Amount rule: Use reconciled net transfer mass and observed waste fate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Waste steel mounting shim (`waste_steel_shim`)

A newly issued steel shim is discarded as a result of the service.

- Selected flow: Waste steel mounting shim
- Flow property / unit: Mass / kg
- Amount rule: Use reconciled net transfer mass and observed waste fate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

### Additional Exchange Coverage

The cards cover exchanges only when their conditions occur. Add physically specific rows for other actual supplies, residual materials, carrier types, or releases when they are within this boundary. Use native product, waste and elementary identities only after verifying the system, unit and receiving compartment as applicable. Keep supplier scope and the actual motor, reusable handling aids, and intact returned packaging in custody records. No public job evidence supports generic numerical ranges for these exchange amounts.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_and_subdivide | shared site or bundled work | Use direct job readings and transaction quantities first. Subdivide distinct job periods, meter intervals and transport legs. Where still shared, apply a measured causal driver, such as attributable lift-use time for a recorded shared lift load or vehicle-leg distance for geometrically separable segments. For residual shared travel, use evidenced service shares on that leg and retain other served jobs in the total driver. Require the selected driver to represent the resource use, reconcile allocated and excluded shares to the original totals, and document uncertainty. Hold unresolved burden shares for review. The bundle price is evidence of payment only. | deer-run-paid-irrigation-2024, ghgp-product-standard-2011 |
| retain_failed_work | retries and closed cohort | Keep attributable attempted visits, wasted material and rework for eligible closed orders, including performed work on cancelled or unaccepted eligible orders in the defined cohort. A definitively unaccepted order has zero output. Open orders remain separate with their burdens until a consistent cohort closes. Retain causes, unused returns and lost or discarded quantities. | ghgp-product-standard-2011 |
| avoid_duplicate_transport_and_energy | supplier and own activity | Model each leg once. When purchased transport has verified tailpipe coverage, use the purchased service and omit the same direct emissions and fuel from the foreground. For separately modelled own combustion, include supply-only fuel and uncovered releases. For hired lifting, retain the documented split of equipment, energy and operator travel and supplement only missing items. Reconcile site, charger and portable equipment energy so the same fuel or kWh enters once. | ipcc-mobile-combustion-2006, ghgp-product-standard-2011 |
| preserve_single_service_output | service, owner asset and waste | Use the physical installation as the sole reference service. A placed motor remains a customer asset and any returns remain custody movements. Record generated wastes at actual transfer and treatment with any recycling convention separately disclosed. Claim no co-product or avoided production credit solely because packing or scrap was collected. | ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

The ledgers below specify site evidence to collect. Formal exchange protocol bindings require verified native exchange identities.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_motor_gate | motor_installation | service identity and count | work order, billing and acceptance | job and attempt IDs, separate scope and charge terms, payment evidence, motor identifier, owner title and delivery, pump asset, ready interface, nonhazardous setting, installed condition, required local check outcome, authorized signoff and date | Reconcile purchase and billing records with asset custody, dispatch history and acceptance. Flag repeats, substitutions, rejects and unresolved items. | item | each job and attempt | first mobilization to acceptance, cancellation or closure | declared customer sites and designated pump assets | count one first accepted handoff per eligible job | matched scope, charge, title, same-asset readiness and dated authorized acceptance |
| cp_travel_log | motor_mobilization | installer and supplier travel | trip, fuel, charging and supplier records | trip and segment IDs, job and other served jobs, vehicle and carrier, fuel or electricity, consumption, distance and basis, origin and destination, inclusions, factors and activity units | Match trip logs and fuel or charger readings and carrier activity to actual order legs. Reconcile outbound, return and repeat travel and supplier coverage. Reconcile the matched fuel stock opening, deliveries, transfers and closing balance, verifying separately actual burned quantity and attributable documented unburned losses and their fates. Exclude unused returned or carried-forward fuel. Disclose unexplained differences. Match measurements or factors to actual vehicle class and model year, powertrain and fitted controls, fuel grade and blend, activity phase and local conditions. Use time, distance, starts, burned fuel or other units only where required by the applicable factor. Convert a volume or energy basis using verified fuel properties as needed. | km, L, kWh as applicable | each attributable trip and leg | attributable dispatch through return and closeout | declared legs serving the job | aggregate each separate attributable quantity and divide by accepted count | dispatch record, odometer or route record, energy or fuel evidence, supplier boundary |
| cp_site_energy | motor_installation | handling, fit-up and handoff check energy | meter, task log and equipment or hire record | meter ID and boundaries, task intervals, kWh, fuel use where applicable, operating or rental hours, equipment and supply type, other loads, supplier inclusions | Match interval readings to site work and the acceptance log. Use source-supported incremental estimation only where separately metered data are unavailable. Check the hire scope for electricity or fuel overlaps. Record the actual lift or other handler ID, measured engine use, work or duty, engine class, grade, blend, controls, actual fuel burn and returned stock and loss fate where applicable. Distinguish field electricity or operator/rental coverage. Match the short handoff check to its own measured interval without assuming routine pump operation. | kWh, L, h as applicable | each work interval and equipment use | first attributable onsite work through physical handoff and closeout | prepared pump position and attributable equipment or metering extent | sum nonoverlapping attributed quantities and divide by accepted count | readings, interval log, increment rationale and uncertainty, equipment record, hire documentation |
| cp_material_issue | motor_installation | installation materials and retained items | material issue and stock ledger | job ID, material identity and origin, net mass, installed portions, rework, returns and discards | Match issue and return records to work order and compare actual quantities with material balances. Use measured net mass or traceable item count times verified unit mass. | kg | each issue, return and rework | attributable work order period | work area and stock location | aggregate net issued amounts separately by material and divide by accepted count | traceable weighing or unit masses, issue and return balance |
| cp_residual_fate | motor_closeout | packaging and consumable residuals | closeout and transfer ledger | job ID, material, owner, gross and tare masses where measured, carried stock, returned and discarded portions, receiver, destination and treatment | Match starting custody, observed transfers and final destinations. Record unused returns and reuse alongside wastes and link the responsible treatment route. | kg | each transfer and closure | unpacking through attributable waste transfer or documented handover | worksite, custody point and receiving party | aggregate attributable net waste separately by material and fate and divide by accepted count | weigh ticket or measured material basis, dated transfer and receiver or confirmed custody return |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_completed_jobs | all inventory rows | Divide the sum of each attributable exchange for the same defined closed eligible cohort by the strictly positive count of first accepted installations in that cohort. Include attributable attempts and rework with no separate output. | cp_motor_gate, cp_travel_log, cp_site_energy, cp_material_issue, cp_residual_fate | exchange amount per reference flow | ghgp-product-standard-2011 |
| convert_net_electricity | road_charge, site_handling_grid, site_check_grid | Multiply distinct attributable kWh by 3.6 for energy in MJ. Apply only once and retain the original unit. | cp_travel_log, cp_site_energy | attributable electricity in MJ for normalization | ghgp-product-standard-2011 |
| reconcile_combustion_fuel | road_gasoline, road_diesel, site_lift_diesel | Reconcile accountable fuel by source, grade and interval from verified opening/closing stock, inflows, unused returns, transfers, actual burn and documented handling losses. For a separate supply model include attributable burn plus documented attributable unburned losses once. Keep unexplained differences and actual loss fates explicit. Sum or allocate only to the actual cohorts and each source's activity scope. | cp_travel_log; cp_site_energy | Attributed supply, actual burn and documented fate separately | ipcc-mobile-combustion-2006, epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur, epa-moves-nonroad |
| calculate_uncovered_combustion | road_co2, road_ch4, road_n2o, site_co2, site_ch4, site_n2o, road_biogenic_co2, road_carbon_monoxide, road_nox, road_exhaust_pm25, road_sulfur_dioxide, site_diesel_co_air, site_diesel_nox_air, site_diesel_exhaust_pm25_air, site_diesel_so2_air, site_diesel_biogenic_co2_air | For each actual road leg or site handling source separately sum compatible measured released mass or applicable activity multiplied by a species-specific factor over disjoint intervals. Use burn alone for fuel-based factors. Match actual road mode and phases including starts, running and idle, and match actual lift work, engine duty and controls for non-road sources. Retain original activity units, conversion basis, actual compartments and verified carbon origin. Apply a complete vehicle or handler activity dataset once when its fuel, operation and pollutant scope is verified. When modelled separately use supply-only background and the attributable foreground releases, resolving any hire or provider overlap. An unresolved species or source does not establish zero. | cp_travel_log; cp_site_energy; actual source/activity, applicable measured mass or factor and verified provider coverage | Attributable air mass in kg for each species and source before normalization | ipcc-mobile-combustion-2006, epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur, epa-moves-nonroad |
| reconcile_material_transfer | material and waste rows | Reconcile issued amounts by material to installed, returned and discarded amounts with separately documented stock changes. For weighed waste use gross minus tare. Reconcile packaging custody and fate separately from consumption. Link transfer and treatment once. | cp_material_issue, cp_residual_fate | traceable attributable net mass by material and destination | ghgp-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_service_trace | the reference product | Confirm a separable agreed paid scope, continued customer title, distinct serial or asset tag, prepared existing pump interface, nonhazardous location and signed or electronically authorized first physical acceptance for the same job and motor. | job order and charge evidence, delivery or custody record, accepted handoff and check evidence |
| dq_cohort_balance | all exchanges and the denominator | Use the same dates, sites, order population and allocation basis throughout. Tie repeat work and unsuccessful closed eligible attempts to the matched ledger, and maintain open work separately. | closed work-order register, attempt records, positive accepted count reconciliation |
| dq_energy_and_travel | attributable travel and energy | Preserve original measurements and meter boundaries. Distinguish road, onsite fuel and purchased coverage. Document any estimates and uncertainty or mark unresolved quantities when primary evidence cannot determine them. | reading and trip logs, supplier boundary records, factor record and allocation reconciliation |
| dq_custody_and_fate | owner asset, added materials and residuals | Keep custody, purchase, in-service consumption, returned material and waste physically distinct. Verify receiving party, material identity and treatment for waste, or retain the route as unresolved. | issue and custody records, weight and transfer receipts, fate record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_eligibility_gate | service applicability and acceptance | Review the evidence ledger for applicability. Return the record as out of scope or pending if it lacks a separable paid physical scope, customer title, already delivered standard motor, existing pump with prepared interface in a nonhazardous setting, or first authorized acceptance of the same motor on that pump. A repair invoice, bundled payment, unsigned checklist or operation record alone cannot qualify it. | unsd-cpc3-motor-2025, deer-run-paid-irrigation-2024, abb-motor-installation-2018, gibbons-witham-handback-2026 |
| validate_reference_and_cohort | denominator and covered jobs | Verify the counted installation is the sole reference product at 1 item. Confirm unique accepted output events, excluded duplicates and a positive accepted count, and reconcile all reported exchanges and attributable failed or cancelled work with the same closed cohort. | ghgp-product-standard-2011 |
| validate_transport_combustion_coverage | trip resources, lifting and direct releases | For each actual road and onsite combustion source check distinct fuel and service coverage, applicable direct fossil carbon dioxide, methane and nitrous oxide and other relevant releases within the intended LCI scope. Confirm factor identity and compatible unit and no double counting with a linked transport or lift dataset. Report missing pollutant or upstream coverage explicitly and withhold complete status while material gaps persist. | ipcc-mobile-combustion-2006, ghgp-product-standard-2011 |
| validate_actual_fuel_and_source_origins | Actual road and onsite handler origin, burn and provider boundaries | Reconcile fuel supply, actual burn and evidenced losses separately for road transport and site handling. Confirm an origin-resolved and source-compatible basis for each recorded species. Keep operator, rental, grid and transport boundaries disjoint. Preserve unresolved amounts and actual loss fate. | ipcc-mobile-combustion-2006, epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur, epa-moves-nonroad |
| validate_energy_and_material_fate | onsite energy, materials and waste | Confirm the job's onsite meter coverage and check interval end at physical handoff, except attributable closeout loads documented separately. Reconcile purchased energy, installed input, retained or returned owner property, and specific waste transfers without double counting. Report missing or unresolved exchange identity or custody evidence as incomplete. Distinguish evidenced absence from missing measurements and keep incomplete exchanges visible. | ghgp-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground unit process for one accepted physical installation of a furnished motor for an existing stationary pump. |
| downstream_use | Use as a distinct service contribution in a documented pump asset or facility study with matched interfaces. |
| allowed_use | Retrospective modelling of a verified paid, separately identifiable physical fit-up at a prepared site and service-only comparisons with matched boundary, geography, travel, cohorts and allocation. |
| excluded_use | Asset manufacture, motor specification or selection, repair, wiring, construction, plant installation, independently supplied commissioning, routine use, code compliance or guaranteed operating performance. |
| required_metadata | Original PCR identity, job and asset qualifiers, responsible organizations, site and dates, closure and handoff, representative activity and exclusions, native identity status, model boundary and dataset versions. |
| required_quality_disclosure | Accepted count and covered attempted jobs, activity sources and methods, travel and onsite coverage, supplier and factor coverage, basis and sensitivities, waste and leftover custody, unresolved fields and data gaps. |
| update_trigger | Reassess applicability or rebuild the foreground data when the owner supply and scope arrangement, pump interface, travel mode, sources, equipment use, collection period, waste responsibility or acceptance gate changes. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-motor-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, June 30, 2025, p. 473](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Official inclusion of electric motor installation in the broader subclass. |
| deer-run-paid-irrigation-2024 | dataset | [Deer Run CDD January 24, 2024 public accounts packet, PDF pp. 80 and 112](https://deerruncdd.com/wp-content/uploads/2024/01/deer-run-01.24.24-agenda-package.pdf) | Primary bundled invoice 7166995 with specific customer-supplied motor activity and check 001928. Supports occurrence within the paid bundle only. |
| abb-motor-installation-2018 | handbook | [ABB installation and commissioning services for motors and generators, 9AKK106352 Rev. A, 2018](https://library.e.abb.com/public/cef00ca553d84e0b9f5fed92f1055b4e/9AKK106352_SN_Installation%20and%20commissioning%20for%20motors%20and%20generators_RevA_EN_lowres.pdf) | Dedicated technical service and documentary completion practice. |
| gibbons-witham-handback-2026 | literature | [Gibbons Engineering Group, Reactive and fast response by Gibbons, August 6, 2026](https://gibbonsgroup.co.uk/case-studies/reactive-and-fast-response-by-gibbons/) | Observed motor fit-up and handback within a broader supplier-sourced repair and commissioning job. |
| ipcc-mobile-combustion-2006 | official_guidance | [2006 IPCC Guidelines, Volume 2, Chapter 3, Mobile Combustion, sections 3.2 and 3.3](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Direct combustion coverage, separate road and mobile off-road factors, and matching factor and activity units. No fixed factor is assigned here. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 7–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Accounting boundary, primary activity data, shared-resource allocation, treatment modelling and uncertainty disclosure. |
| epa-mobile-combustion-2023 | method_factor | [US EPA, Direct Emissions from Mobile Combustion Sources, December 2023, §§1–4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Fuel reconciliation, separate fossil and biogenic CO2 and separate vehicle-matched CH4 and N2O. |
| epa-moves6-road | method_factor | [US EPA, Overview of the Motor Vehicle Emission Simulator (MOVES6), §§1.1 and 3.1–3.4](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Road emissions matched to vehicle and duty. Distinguishes running, starts, idle, and non-exhaust wear. |
| epa-road-fuel-sulfur | method_factor | [US EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §9, continued in MOVES6](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf#page=112) | On-road fuel sulfur, sulfur dioxide and particulate sulfate balance for applicable sources. |
| epa-moves-nonroad | method_factor | [US EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, EPA-420-R-21-021, §§2–9 and 11](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Scope, duty and pollutant bases for actual non-road compression-ignition engines, including exhaust PM2.5 and sulfur partition. |
