---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.dairy-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract HTST pasteurization of customer-owned cow milk

## 1. Scope and Applicability

Use this PCR for fee-based continuous high-temperature short-time (HTST) pasteurization of customer-owned raw cow milk. The same customer retains ownership of the milk through processing and accepts chilled, unpackaged, pasteurized whole cow milk in bulk at the provider gate. The route preserves the incoming whole-milk composition and uses indirect heat exchange, cooling and in-place cleaning.

The scope excludes farm production, raw milk purchase or resale by the provider, inbound transport, outbound distribution, retail filling and packaging, fat standardization, separation, homogenization, fortification, flavored beverages, fermentation, cheese, drying, batch pasteurization, ultra-high-temperature treatment and other animal species. Document the service contract and the lot handoff to establish applicability. The classification context is broader than this route.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.dairy-product-manufacturing-services |
| classification_refs | CPC 3.0, Dairy product manufacturing services, narrower route within the class |
| covered_products | Toll processing of customer-owned raw whole cow milk to chilled bulk pasteurized whole cow milk |
| excluded_products | Provider-owned milk manufacture, batch or sterilization routes, milk fractionation or reformulation, retail packaging and distribution |
| representative_product | Contract HTST pasteurization service measured by accepted net mass of bulk pasteurized whole cow milk |
| production_route | Bulk receipt, intake checks and temporary chilling as needed, continuous indirect HTST with heat regeneration as installed, cooling and bulk handoff, plus attributable cleaning and loss handling |
| market_state | Customer-owned, chilled, released bulk milk at the provider gate and a separately invoiced processing service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform contractual continuous HTST pasteurization and deliver the associated accepted customer-owned bulk whole cow milk at the provider gate |
| How much | Service for 1 kg net accepted bulk pasteurized whole cow milk |
| How well | Accepted handoff complies with the specified composition, cold-handoff condition and thermal-process release criteria of the applicable site control plan |
| How long or cycle | A same-scope reporting period of completed runs, including attributable startup, shutdown, cleaning and failed processing; account for opening and closing milk stocks |
| reference_flow_link | `pasteurization_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract HTST pasteurization service for customer-owned cow milk |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | input and product ownership; provider site and reporting period; bovine whole-milk state and fat and protein mass fractions; continuous HTST equipment and heat source; applicable control plan and release specification; cooling and handoff temperature criteria; accepted net mass and rejected or diverted lot disposition; treatment boundary for milk residues and effluent |

Declare these qualifiers in the foreground metadata or in linked records. The mass measures service activity. Record the corresponding milk as a physical return to its owner, and identify that return in the exchanges without creating a second quantitative reference or a co-product credit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Normalize to 1 kg net accepted bulk milk at the provider gate. Use calibrated transfer weighing or gross-minus-tare records linked to signed lot acceptance. Exclude tanker tare and unaccepted mass. |
| `volume_to_mass` | milk transfers recorded by volume | Mass | kg | Retain the original volume and temperature. Multiply volume by measured or traceably determined density for the same milk and temperature, using compatible units. |
| `composition_basis` | fat and protein results | Mass fraction | % by mass | Identify the reported protein basis consistently and retain the sampling method and represented mass for incoming and released milk. Use mass-weighted aggregation for each declared milk grade and site period. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned raw whole cow milk at the receiving connection, with lot identification and net mass |
| starting_condition_role | Customer-provided material transfer and beginning of the provider's foreground responsibility |
| product_classification_scope | Fee-based processing of others' inputs; the resulting bulk milk remains under customer ownership |
| recursive_input_rule | Model raw milk and released milk as separate physical transfer records distinct from the processing-service reference. Reconcile internal recirculation within the provider process and never add this service as its own upstream input. |
| upstream_dataset_requirement | Link the supply of purchased electricity, delivered steam, makeup water and chemicals and the attributable third-party treatment of residues. Preserve measured raw milk quantities as transfers for customer-side linkage to farm supply and inbound transport in the separate milk life cycle. |
| disclosure | Identify the receipt and bulk-handoff points and the organization responsible for each utility, residue treatment and external milk-life-cycle stage. Declare which burdens are assigned to the service and which are linked separately. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_custody` | milk and service | Check contractual ownership at receipt and bulk handoff. Keep milk production, inbound collection transport and customer-side downstream activity outside the provider service inventory. Record the underlying milk transfers so the customer can link the upstream inventory once. | `unsd-cpc-3-2025` |
| `boundary_operations` | provider line | Include receipt pumping and any short raw holding, heating and holding, starts and stoppages, electric cooling and chilled staging through release and handoff, and cleaning of the equipment used. Treat internal heat regeneration and utility recirculation within the line as internal transfers. Capture all externally supplied utility burdens once. | `jrc-fdm-bref-2019`, `codex-cxc57-milk-hygiene` |
| `boundary_waste` | runoff, residue and effluent | Keep milk-only rejects and segregated milk-rich first rinse identifiable before mixing with spent cleaning effluent. Include attributable onsite or third-party treatment with documented routing. Record direct releases only at their actual environmental discharge point and avoid repeating treatment burdens at a transfer. | `jrc-fdm-bref-2019`, `eu-fdm-bat-2019` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `bulk_htst` | Bulk receipt, continuous HTST and release | `required` | Every covered run, including attributable starts, stops and failed runs | Milk custody, heat treatment, chilling and service release | 1 kg reference flow |
| `line_cip` | Line cleaning and segregated loss handling | `required` | Cleaning cycles serving the covered runs and their resulting streams | Cleaning-in-place (CIP), liquid segregation and environmental routing | 1 kg reference flow |

### Process: Bulk receipt, continuous HTST and release (`bulk_htst`)

#### Inputs

##### Product flows

###### Raw whole cow milk (`raw_whole_cow_milk`)

Customer-owned intake at the coupling, including milk subsequently rejected within the service boundary.

- Selected flow: Raw whole cow milk
- Flow property / unit: Mass / kg
- Amount rule: Net intake from the matched custody and weighing records
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `jrc-fdm-bref-2019`

###### Low-voltage electricity (`htst_electricity`)

Capture the line power for receipt, pumping and controls, plus any attributable electric chilling through bulk handoff. Add the correct distinct supply flow when the voltage differs.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Line meter totals or reconciled shares of measured power
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

###### Delivered process steam (`htst_delivered_steam`)

Record supply where steam serves the indirect pasteurizer heating loop. Capture the supply dataset, and declare supply and condensate conditions if converting measured steam mass to net delivered heat. For another heat source, record that source with its own atomic exchanges and inventory basis.

- Selected flow: Delivered process steam
- Flow property / unit: Energy / MJ
- Amount rule: Measured or traceably calculated delivered energy
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

###### Fresh municipal water for HTST cooling makeup (`htst_cooling_water_makeup`)

Apply when fresh municipal water is actually added to the indirect chilled-water circuit. Use verified supply geography, meter and boundary for the upstream link. Internal ice-water circulation, recovered water and separate CIP water contribute no new fresh-water makeup.

- Selected flow: Treated municipal supply water
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable fresh volume m3 added to the chilled-water circuit divided by accepted bulk milk mass kg.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

###### Anhydrous ammonia for HTST refrigeration makeup (`htst_ammonia_makeup`)

Use for documented fresh R717 charged to an actual in-scope refrigeration circuit. Link the purchased grade's upstream supply once. Separate new charge from recovered charge reused internally, remaining inventory and evidenced environmental loss.

- Selected flow: Anhydrous ammonia refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable kg of new anhydrous ammonia charged divided by accepted bulk milk mass kg.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

#### Outputs

##### Product flows

###### Contract HTST pasteurization service for customer-owned cow milk (`pasteurization_service`)

This is the sole quantitative reference. The accepted net milk mass measures the quantity of service.

- Selected flow: Contract HTST pasteurization service for customer-owned cow milk
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-2025`, `codex-cxc57-milk-hygiene`

###### Chilled bulk pasteurized whole cow milk (`bulk_pasteurized_cow_milk_return`)

Record the physical custody return of accepted milk. Reconcile its lot and net mass to the service denominator and avoid a second valuation or production credit.

- Selected flow: Chilled bulk pasteurized whole cow milk
- Flow property / unit: Mass / kg
- Amount rule: Accepted net transfer per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `codex-cxc57-milk-hygiene`

##### Waste flows

###### Discarded off-specification cow milk (`discarded_offspec_cow_milk`)

Record separately collected milk sent for disposal. Keep milk reprocessed within the site internal, and place milk returned under continued custody in its own transfer row with destination evidence.

- Selected flow: Discarded off-specification cow milk
- Flow property / unit: Mass / kg
- Amount rule: Measured net discarded milk for the scoped runs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `codex-cxc57-milk-hygiene`

##### Elementary flows

###### Ammonia to air (`refrigeration_ammonia_to_air`)

Use only for an attributable release from an ammonia system. Use leak, service and refrigerant balance records. If the line uses another refrigerant, record its specific release separately when present.

- Selected flow: Ammonia to air
- Flow property / unit: Mass / kg
- Amount rule: Documented attributable ammonia release
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

### Process: Line cleaning and segregated loss handling (`line_cip`)

#### Inputs

##### Product flows

###### Low-voltage electricity (`cip_electricity`)

Record pump and control demand separately where cleaning is submetered. Remove double counting when both operations use one meter.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Metered or allocated electricity for scoped circuits
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

###### Delivered process steam (`cip_delivered_steam`)

Record steam delivered from the utility when the cleaning loop uses steam heating. Where heat is supplied differently, identify and separately account for its actual exchange.

- Selected flow: Delivered process steam
- Flow property / unit: Energy / MJ
- Amount rule: Measured or traceably calculated delivered energy for cleaning
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

###### Treated municipal supply water (`cip_makeup_water`)

Record fresh municipal makeup intake if supplied. Use a source-specific input for any different supply. Keep recirculation, cooling loops and recovered rinse within separate internal balances.

- Selected flow: Treated municipal supply water
- Flow property / unit: Volume / m3
- Amount rule: Fresh supplied water on the recorded volume basis
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

###### Aqueous sodium hydroxide solution (`cip_sodium_hydroxide_solution`)

Include the fresh sodium hydroxide formulation when used. Document its supplied concentration and record a different chemical as its own exchange when actually used.

- Selected flow: Aqueous sodium hydroxide solution
- Flow property / unit: Mass / kg solution
- Amount rule: Net supplied solution mass added, excluding recirculation
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

###### Aqueous nitric acid solution (`cip_nitric_acid_solution`)

Include fresh nitric acid formulation only for circuits that use it. Identify other detergents or disinfectants with their own actual identities and quantities.

- Selected flow: Aqueous nitric acid solution
- Flow property / unit: Mass / kg solution
- Amount rule: Net supplied solution mass added, excluding recirculation
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

#### Outputs

##### Waste flows

###### Milk-rich first-rinse wastewater (`milk_rich_first_rinse`)

Record the first rinse as a distinct waste transfer when segregated and sent for treatment. Preserve its estimated or measured milk fraction for the milk balance.

- Selected flow: Milk-rich first-rinse wastewater
- Flow property / unit: Volume / m3
- Amount rule: Recorded segregated first-rinse volume
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

###### Spent dairy CIP wastewater (`spent_cip_effluent`)

Record discharged cleaning solution and rinse as the actual waste stream at its treatment inlet. If mixed with first rinse before treatment, retain source ledgers and model the combined waste flow once.

- Selected flow: Spent dairy CIP wastewater
- Flow property / unit: Volume / m3
- Amount rule: Volume sent to treatment matched to the receiving record
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`, `eu-fdm-bat-2019`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct_first` | shared utility and CIP equipment | Submeter or subdivide first. When a utility meter or CIP circuit serves other lines, use recorded thermal duty, measured water draw or cycle-specific pump runtime at known load, as appropriate for that utility. Reconcile allocated shares to the meter total and record why the chosen driver reflects demand. | `jrc-fdm-bref-2019`, `eu-fdm-bat-2019` |
| `allocation_service` | accepted service and physical milk return | Attribute the line's processing burdens, including failed runs and their treatment, to the accepted service of the same scope. The customer receives the milk as a custody return. Avoid a split based on milk value, a second service output, or credit for returned milk. | `unsd-cpc-3-2025`, `jrc-fdm-bref-2019` |
| `allocation_residuals` | milk loss and wastewater | Use the actual destination and treatment for every residual stream. Return of a segregation stream to the customer requires documented custody and destination. If the provider manufactures a separately marketed or intended co-product, assess a different methodology or service boundary before reusing this result. | `unsd-cpc-3-2025`, `jrc-fdm-bref-2019` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_milk_custody` | `bulk_htst` | Milk intake, custody return and service denominator | Custody and milk release ledger | Contract, source and release lot IDs, run links, receipt and handoff times, net mass or volume with density and temperature, fat and protein results, signed acceptance, reject weights and custody, opening and closing stocks | Match contract, intake and signed handoff records by lot and run. Use calibrated weighing or documented volume-to-mass conversion. | kg net milk, with original volume, density and temperature where used and fat and protein as mass fractions | Each incoming lot, run link and outgoing handoff | Same reporting period as the service inventory, with opening and closing milk stocks | Declared provider site from bulk receipt to bulk handoff | Count same-scope net accepted milk once. Reconcile incoming, held, accepted, returned, sampled and discarded milk. | Keep signed acceptance and calibrated transfer records. Identify mixed lots and retain documented reject custody. |
| `collect_thermal_release` | `bulk_htst` | Thermal processing and chilled release | Run control and lot release records | Approved site control-plan reference and applicable standard, time-temperature records and either flow or validated holding time, diversion or equivalent control, rework and release dispositions, pasteurization verification results and accepted handoff temperature | Read the run control and release records. Trace the release lot and accepted handoff temperature to the actual run. | Recorded time, temperature and flow units, plus verification result | Each processing run and linked release lot | Same reporting period as accepted service, including failed runs and deviations | Covered HTST line and chilled bulk handoff at the declared site | Match verification and release by run and lot. Retain deviations and associated loads even when the lot yields no accepted milk. | Keep meter and calibration checks. Apply the acceptance method specified for the milk and jurisdiction, such as alkaline phosphatase verification where appropriate. |
| `collect_htst_utilities` | `bulk_htst` | Process energy, chilling and refrigerant balance | Utility meter and refrigeration records | Meter start and finish values, voltage, steam supply and condensate conditions, refrigeration electricity, refrigerant balance and relevant downtime. Record circuit or meter IDs and period, fresh makeup m3, water meter balance and documented actual coolant fate. For R717, record supplier grade, stock and installed charge, new and reused additions, recovered and returned kg, and verified medium. Record total served loads and the supplier's covered stages. | Read run and reporting-period meters and the site's refrigeration records. Match each reading to the covered operation. | kWh for electricity, MJ for delivered heat and kg for refrigerant balance, retaining original readings, m3 for fresh cooling makeup | Each run and the matching reporting-period meter totals | Same reporting period as the service inventory, including attributable downtime | Covered receipt, pasteurization and chilled handoff equipment and its attributed shares of shared utilities | Separate the HTST utility totals from the CIP totals and reconcile shared shares to the measured meter totals. | Retain original meter readings, the steam and condensate conditions used for conversion and the refrigeration records. |
| `collect_cip_utilities` | `line_cip` | Cleaning energy, fresh makeup water and cleaning inputs | CIP circuit and phase logs, utility readings and chemical dosing records | Meter start and finish values, voltage, steam supply and condensate conditions, circuit and phase, metered fresh makeup and circulation, detergent identity, supplier concentration, dose, rinse phases and any measured phase endpoint | Match utility readings, phase logs and supplier concentration to the actual circuit and cycle. Keep the measured conductivity or other phase endpoint where available. | kWh for electricity, MJ for delivered heat, m3 for water and kg of supplied solution with its recorded concentration | Each CIP cycle and the matching reporting-period meter totals | Cleaning cycles attributable to the covered runs over the same reporting period, including relevant downtime | CIP equipment and circuits serving the covered line, with attributed shares of shared utilities | Separate the CIP utility totals from the HTST totals. Distinguish fresh makeup from circulation and fresh chemical additions from working solution. Reconcile shared shares to the measured meter totals. | Keep source meter readings, circuit and phase logs, supplier concentration and the recorded dose and rinse endpoint where available. |
| `collect_rejected_milk` | `bulk_htst` | Milk-only rejects and disposition | Reject, custody and disposal records | Residual mass and milk fraction, reject disposition, custody or disposal ticket and receiving treatment | Match each reject record to its weight and documented custody or disposal route. | kg and milk mass fraction | Each reject event | Same reporting period as the service inventory | Milk-only reject streams at the declared site and their documented destinations | Keep milk-only residues separate from first rinse, later CIP effluent and clean segregated water. Match the quantities to the actual destination. | Retain custody or disposal tickets and treatment evidence for the matched quantities. |
| `collect_cip_effluent` | `line_cip` | Segregated first rinse and wastewater routing | Collection, transfer and discharge monitoring records | Flow or mass by stream, milk fraction, custody or disposal ticket, receiving treatment, monitoring location and representative effluent results such as pH and chemical oxygen demand (COD) | Match first-rinse collection and measured transfer or discharge to stream and location. Keep representative monitoring results with their actual treatment or discharge route. | Recorded flow or mass units and the reported units of applicable water-quality indicators | Each first-rinse collection event, effluent transfer or monitored discharge | Same reporting period as covered cleaning and loss handling | Segregated collection points, treatment transfer or monitored discharge points for the covered line | Keep milk-rich first rinse, later CIP effluent and clean segregated water separate. For a combined outlet, reconcile contributing streams and count the measured combined discharge once. | Retain stream and location identifiers, transfer or disposal tickets and representative monitoring results. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service_intensity` | site-period service inventory | Divide each attributable exchange total by the sum of net accepted bulk milk kilograms for the same reporting boundary. Include burdens from failed runs and attributable rework in the numerator. A period with zero accepted output cannot produce a normalized dataset. | attributable exchange totals; signed accepted net milk mass | each exchange amount per 1 kg reference flow | `jrc-fdm-bref-2019`, `codex-cxc57-milk-hygiene` |
| `calc_milk_balance` | milk-only mass balance | Reconcile receipt plus opening milk stock against accepted handoff, segregated residual milk, removed samples, milk lost to first rinse and later effluent, and closing milk stock. Include only the milk fraction in diluted streams. Treat any repeat pass through the line as internal. Compare accepted mass with receipts corrected for stock change to report yield. Report unresolved discrepancy and measurement uncertainty. | net receipt and release mass; stock; residual milk fractions and sample masses | mass balance discrepancy and accepted net yield | `jrc-fdm-bref-2019` |
| `calc_cip_makeup` | cleaning chemical and water | Report fresh makeup water and each separately purchased chemical. If dosed as solution, retain delivered solution mass and concentration, and calculate active-ingredient mass separately when needed for a matching dataset. Match reported basis to the modeled product identity. | delivered solution mass and concentration; fresh water meter; CIP phases | fresh inputs by material in their recorded bases | `jrc-fdm-bref-2019`, `eu-fdm-bat-2019` |
| `reconcile_htst_cooling_makeup` | htst_cooling_water_makeup; htst_ammonia_makeup; refrigeration_ammonia_to_air | For municipal water reconcile the dedicated makeup meter and period with stock, documented exits and losses. Exclude internal ice-water and CIP water; assign discharge only to its evidenced receiver and applicable compartment. For R717, reconcile opening stores and new receipts against closing stores, returns and new assigned charge. Reconcile installed opening charge, plus new and reused charge, against closing charge, recovery and verified fates. Count measured or independently evidenced air release once. Never infer discharge from an unexplained deficit. Allocate each source by measured in-scope load over total supported load and divide the attributable quantity by the matched accepted milk mass. Exclude production, delivery or operation already represented by purchased cooling coverage. | collect_htst_utilities; collect_milk_custody | m3 fresh makeup, kg R717 makeup and kg verified ammonia emitted to air per kg accepted bulk milk | `jrc-fdm-bref-2019`, `eu-fdm-bat-2019` |
| `calc_effluent_load` | direct wastewater discharge | Multiply flow and representative concentration for the same monitoring interval, with compatible units, and sum the interval loads. Keep COD as an aggregate water-quality indicator and model only verified substance identities as constituent elementary flows. | effluent volumes, concentrations and measurement points | loads for applicable monitored discharge indicators and constituent emissions | `jrc-fdm-bref-2019`, `eu-fdm-bat-2019` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_coverage` | site-period service | Cover the reporting period and disclose gaps by operation and duration. Report calibrated measurements, shared-meter allocations and secondary estimates separately. Require compatible product, route and boundary for comparisons. | Meter calibration and coverage register, matched cleaning and run schedule, uncertainty and proxy disclosures |
| `quality_release` | accepted service | Document site-specific legal and customer specifications, verification and release records. Use COD and BAT performance metrics as contextual diagnostics only when their treatment and denominator boundaries agree. | Lot release, site control plan, meter and sampling locations, comparable diagnostic basis |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | service eligibility | Verify that the provider processes customer-owned raw whole cow milk for a fee and returns released chilled bulk milk to the owner. Confirm continuous HTST and exclude retail packaging and out-of-scope operations. | `unsd-cpc-3-2025`, `codex-cxc57-milk-hygiene` |
| `validate_reference` | one kg service denominator | Match accepted net mass, lot qualifiers and thermal verification to the reporting period. Check volume-to-mass conversions and report missing or unreconciled rejects, rework and stock change. Do not count returned milk a second time as service output. | `jrc-fdm-bref-2019`, `codex-cxc57-milk-hygiene` |
| `validate_utilities` | energy and CIP | Reconcile shared meter and CIP allocations. Check electricity and steam independently, with refrigeration losses included as applicable, and distinguish fresh makeup, recirculation and wastewater. A missing municipality or site treatment route is an evidence gap. | `jrc-fdm-bref-2019`, `eu-fdm-bat-2019` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` |
| downstream_use | Link as a gate-to-gate thermal processing service in the customer's milk life cycle on the accepted physical mass basis. |
| allowed_use | Declared continuous HTST route, whole cow milk, comparable handoff conditions, geography, energy, sanitation and treatment arrangements. |
| excluded_use | Cradle-to-gate commercial milk product footprint, UHT or batch routes, product own-manufacture, retail packaging or a food-safety approval claim. |
| required_metadata | Scope and lot ownership; route and criteria; accepted mass and period; process and utility boundaries; CIP and effluent destination; allocation drivers; raw milk linkage instructions. |
| required_quality_disclosure | Net milk balance and yield, release evidence availability, meter and sampling coverage, direct and estimated shares, omitted or unverified inventory, and treatment assumptions. |
| update_trigger | Change in input or output ownership, processing or product scope, release requirements, utilities, sanitation, or treatment arrangements. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-2025` | `official_guidance` | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 473–474, division 88 and subclass 88150 | Ownership and service-fee classification; narrower application to the specified milk processing route |
| `jrc-fdm-bref-2019` | `official_guidance` | [European Commission Joint Research Centre, Food, Drink and Milk Industries BREF (2019)](https://publications.jrc.ec.europa.eu/repository/handle/JRC118627), sections 2.3.1.2, 2.3.3.1.4, 2.3.3.2.4, 5.3 and 5.4.2.4 | Monitoring, milk loss and waste streams, fresh and recirculated cleaning inputs, continuous process and heat recovery context |
| `codex-cxc57-milk-hygiene` | `official_guidance` | [Codex Alimentarius, Code of Hygienic Practice for Milk and Milk Products, CXC 57-2004](https://www.fao.org/4/i2085e/i2085e00.pdf), in Milk and Milk Products, second edition, section 5 and annex II, appendix B | Appropriate validation and monitoring of the actual control plan and release for pasteurized milk |
| `eu-fdm-bat-2019` | `official_guidance` | [European Commission Implementing Decision (EU) 2019/2031](https://eur-lex.europa.eu/eli/dec_impl/2019/2031/oj/eng), BAT 2–5, 7–9 and 21 | Utility and discharge monitoring, water stream separation, CIP inputs, refrigerants and dairy energy context |
