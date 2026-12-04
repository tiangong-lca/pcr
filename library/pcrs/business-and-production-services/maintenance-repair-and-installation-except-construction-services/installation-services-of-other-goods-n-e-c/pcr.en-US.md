---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-other-goods-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Residential add-on installation of a non-networked soundbar

## 1. Scope and Applicability

Apply this PCR to a separately fee-identifiable add-on performed by an installation provider at a prepared dwelling. The installer fits one identified, previously acquired, customer-owned powered soundbar to a compatible prepared support, uses the existing local audio source and power provision, observes authorized local playback, and obtains the first documented customer or delegate acceptance. The device is a single enclosure used for household playback without network setup or reliance on a networked audio system. The work order must identify the physical fitting, existing support and separately charged service even when a different main job shares the order or visit. Customer title to the soundbar remains continuous.

The UNSD includes home-theatre systems and consumer electronics in residual goods installation. Its separate communications and audiovisual equipment class includes broadcast transmitters, telephone sets and video or sound recording apparatus. Household playback defines this method's narrower product function. Office machinery installation, motor or other electrical machinery installation, appliance or equipment repair, professional recording and broadcast equipment, and networked setups each require their own applicable scope. Building work, wall reinforcement, new wiring or outlets, in-wall work, host TV installation, other speakers, retail sale, equipment delivery and ordinary use are outside this installation inventory.

Best Buy documents an add-on service line and offers broader bundled soundbar work. Just Push Play independently itemizes soundbar fitting with a customer-supplied mount, and TVRight describes physical fitting and testing at an existing TV. These offerings establish separate service and activity evidence. Use the actual order and task records to establish the qualifying component and separate its burdens from any wider bundle.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-other-goods-n-e-c |
| classification_refs | See the manifest reference and canonical mapping for this narrower household electronics installation scope. |
| covered_products | Fee-identifiable add-on physical installation, local check and first accepted handoff of one customer-owned powered non-networked soundbar at a prepared dwelling |
| excluded_products | Retail goods and distribution, main TV installation, multiple-device systems, communications, broadcast or recording equipment, office and electrical machinery, repair, network or building work, regular use |
| representative_product | On-site fitting of one existing household playback soundbar using a prepared support and existing power and local audio provision |
| production_route | Work order and scope confirmation, authorized access, ordinary fitting, bounded local playback verification, acceptance, handoff and residual reconciliation |
| market_state | First accepted installation service for the same identified soundbar under continuous customer ownership |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one paid add-on physical installation of a household playback soundbar. |
| How much | One completed and accepted add-on for one identified soundbar at one dwelling. |
| How well | Recorded fitting at the agreed prepared position, successful authorized local sound output check and documented first acceptance for the same device. |
| How long or cycle | From attributable work order preparation or dispatch through first acceptance, including linked pre-acceptance attempts and residual closure. |
| reference_flow_link | `accepted_soundbar_installation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted residential add-on soundbar installation service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | actual provider and any subcontractor; dwelling class and region and period; stable work order and device identifier; evidence of pre-existing customer title and separately charged add-on; prepared support and soundbar compatibility; existing power and local audio source; adjacent job and resource split; local check result and date and first acceptance; linked attempts and material disposition |

In the inventory `item` denotes one accepted installation. Keep the customer goods receipt and handback as paired physical custody records when custody changes. A provider granted access without a custody transfer records the same identity and site handback in the ledger only. The goods and the main job each sit outside the service result.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | Accepted add-on service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count unique accepted work order, dwelling and device combinations once after reconciling successor or duplicate job records. Count only positive first acceptances with passing check evidence. |
| `energy_window` | Verification and allocated tool electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | Record original meter values and units plus attributable start and stop. Retain the meter's resolution and any baseline deduction. Convert kWh to MJ only where required using 3.6 MJ per kWh. An unresolved amount remains a gap. |
| `dispatch_basis` | Installer mobilization | Vehicle distance and carrier quantities | km and original carrier units | Keep the distance by vehicle and segment plus the measured fuel or delivered charging energy. Use distance to apportion a documented carrier total only where matched to the same vehicle and operating interval. Never substitute straight-line distance or labour hours for missing transport activity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A dated and separately itemized add-on for one qualifying soundbar already owned by the customer, at a dwelling with compatible prepared support, an existing local sound source and power provision |
| starting_condition_role | Customer asset placed under limited installation custody or made available for authorized on-site access, with ownership and condition documented |
| product_classification_scope | Household playback equipment physical fitting and first accepted local check for this fee-based add-on through handback at the dwelling |
| recursive_input_rule | Link actual subcontracted work or transport once if modelled as a purchased service. If the supplying activity is modelled explicitly, use its exchanges and omit the equivalent purchased-service burden. Use separate devices or service records for other jobs. |
| upstream_dataset_requirement | Link the actual provider or customer supplies newly consumed or installed for this order, active electricity, transport supply and delivered residual treatment once. Assign prior acquisition and support manufacture to the underlying goods system. |
| disclosure | Identify the performing provider, residence and period using non-sensitive keys, custody, actual route, itemized fee and main job, direct and shared supplies, retry closure, residual fate, provider-data coverage and exclusions. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_qualify` | Entry and handback | Require a separately charged physical fitting line or a linked charge and executed task record that unambiguously identify the add-on. Confirm prior ownership, prepared support, the same device and successful local sound output at first acceptance. Require distinct activity records where the charge covers broader work. | `unsd-cpc3-2025`, `best-buy-soundbar-addon`, `best-buy-addon-booking`, `just-push-play-install-sheet`, `tvright-soundbar-install` |
| `boundary_include` | Delivered activities | Include attributable job preparation, provider and subcontractor mobilization, on-site fitting, actual new mounting consumables, attributable tool and check energy, pre-acceptance rework and service-generated residual handling. Document the compatible existing mounting position and the role of every customer or provider supply. Include measurable dispatch or staging shared with other jobs only for its evidenced service share. Record other attributable administrative energy or equipment burdens when significant under the study scope, with evidence for the selected modelling treatment. | `best-buy-soundbar-bundle`, `just-push-play-install-sheet`, `tvright-soundbar-install`, `ghg-product-standard-2011` |
| `boundary_separate` | Main job, owner assets and out-of-scope work | Remove the TV job, device manufacture and distribution, pre-existing owner assets, ordinary listening, later repair, network or software setup, other audio devices, wall reinforcement, construction, and new or concealed building wiring from the add-on boundary. If disjoint scope and attributable material use cannot be verified, leave the whole order ineligible. | `unsd-cpc3-2025`, `best-buy-soundbar-bundle`, `ghg-product-standard-2011` |
| `boundary_fates` | Transfer and residuals | Maintain separate records for goods temporarily held, installed new material, reusable tools or unused returns, and each job-generated waste. Record actual waste owner, carrier, receiving facility and treatment. If the household takes custody, retain its handoff and use the evidenced downstream route, disclosing any unverified fate. Attribute direct emissions only where the model includes the activity generating them. | `best-buy-soundbar-bundle`, `ghg-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `installation_handoff` | Confirm scope, fit, verify and hand back | `required` | In-scope order with prepared provision, qualifying fitting and first accepted playback check. Include attributable pre-acceptance attempts and residuals. | Model the delivered installation and site exchanges. | 1 item reference flow |
| `installer_dispatch` | Attributable installer mobilization | `conditional` | An installer or subcontractor uses motorized access, including an attributable shared dispatch or return. Record evidenced zero motorized activity if applicable. | Model visit, failed dispatch and return burdens in the same cohort. | 1 item reference flow |

The rows below identify specific exchanges when observed. Add a separate atomic exchange for each actual material, energy carrier, waste or direct emission that differs from those listed. If third-party installation or travel is represented by an applicable purchased service dataset, specify its physical unit and included activities. Record each checked absence or unresolved quantity. Provider offers give no supported environmental quantity range for this narrow boundary. Metered or traceable job-level records determine quantities.

### Process: Confirm scope, fit, verify and hand back (`installation_handoff`)

#### Inputs

##### Product flows

###### Soundbar received into temporary custody (`owner_soundbar_receipt`)

Record the same identified customer-owned non-networked soundbar when the installer takes physical custody at the dwelling. Use an access record when custody remains with the customer.

- Selected flow: Customer-owned powered non-networked soundbar
- Flow property / unit: Number of items / item
- Amount rule: Count actual device custody receipts deduplicated by work order and device.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `best-buy-soundbar-bundle`, `tvright-soundbar-install`

###### New mounting screw (`new_mounting_screw`)

Include a newly consumed zinc-plated steel screw only if its identity and use are documented for this fitting. Include newly consumed stock supplied by either party, with its owner and issue recorded. Keep pre-existing fitted hardware that is only reused in the asset ledger. Record returned unused material before computing net issues.

- Selected flow: Zinc-plated steel mounting screw
- Flow property / unit: Mass / kg
- Amount rule: Measure issued mass minus unused returned mass, using actual tare or a verified batch-specific count-to-mass conversion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `just-push-play-install-sheet`, `ghg-product-standard-2011`

###### Local check electricity (`verification_electricity`)

Record residential low-voltage electricity actually drawn for the authorized bounded playback check, including attributable existing source draw. Isolate unrelated resident use and subsequent use.

- Selected flow: Low-voltage grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum measured check-window electricity with documented meter resolution and attributable baseline, including failed checks for the same cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `tvright-soundbar-install`, `ghg-product-standard-2011`

###### Installation tool electricity (`tool_electricity`)

Track distinct low-voltage supply for installation tools. For pooled charging, reconcile the measured input to the documented tools, job duty and all jobs drawing on that charge.

- Selected flow: Low-voltage grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum measured installation tool draw or the supported job share of measured tool charging consumption.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Product flows

###### Accepted installation (`accepted_soundbar_installation`)

Count the first accepted job after confirming the same identified soundbar, completed fit, successful local check and handoff.

- Selected flow: Accepted residential add-on soundbar installation service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-2025`, `best-buy-soundbar-addon`, `tvright-soundbar-install`

###### Installed customer soundbar handback (`owner_soundbar_handback`)

Close the custody transfer by matching the same device to receipt and handback. Record a terminal unaccepted custody exit in its actual state in the custody ledger, outside the accepted-service denominator.

- Selected flow: Customer-owned installed powered non-networked soundbar
- Flow property / unit: Number of items / item
- Amount rule: Count documented at-site handbacks of the matched installed device when the provider had temporary custody.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `tvright-soundbar-install`, `ghg-product-standard-2011`

##### Waste flows

###### Discarded service packaging (`discarded_paperboard`)

Record paperboard waste from job-specific material provision when it leaves the installation foreground. Trace its destination and separate paperboard from each other actual packaging material.

- Selected flow: Discarded paperboard packaging
- Flow property / unit: Mass / kg
- Amount rule: Measure net discarded paperboard mass attributable to the add-on and tie it to the custody and destination record.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `best-buy-soundbar-bundle`, `ghg-product-standard-2011`

###### Discarded mounting screw (`discarded_mounting_screw`)

Record the job's damaged zinc-plated steel screw discarded after an attempt. Keep unused returns and any other residual material distinct.

- Selected flow: Discarded zinc-plated steel mounting screw
- Flow property / unit: Mass / kg
- Amount rule: Sum actual net discarded screw mass from evidenced in-scope attempts, linked to its actual receiving route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

### Process: Attributable installer mobilization (`installer_dispatch`)

#### Inputs

##### Product flows

###### Provider vehicle gasoline (`dispatch_gasoline`)

Use actual motor gasoline for separately modelled attributable provider travel on the recorded legs. Confirm grade and blend, stock movement, actual burn and separately documented attributable unburned loss and its fate. Count verified complete transport once for its covered scope.

- Selected flow: Automotive gasoline
- Flow property / unit: Volume / L
- Amount rule: Attributable litres burned plus documented attributable unburned losses, divided by N.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`, `ipcc-mobile-combustion-2006`

###### Provider vehicle charging (`dispatch_charging`)

Apply when the inventory models an electric dispatch vehicle charged on a documented low-voltage grid supply. Register a distinct row for a different actual supply.

- Selected flow: Low-voltage grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use measured delivered charging energy linked to the vehicle interval and attributable route legs, with shared charge reconciled.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Elementary flows

###### Direct fossil carbon dioxide from gasoline mobilization (`dispatch_fossil_co2`)

Use a compatible origin-resolved measurement or match actual burned fuel and its verified fossil carbon share to a compatible factor. Model the biogenic contribution separately where established. Disclose an unresolved split and any independently supported total.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Calculate using allocated actual fuel and a documented compatible fossil carbon dioxide emission factor. Convert to the factor's native basis with properties of the actual fuel.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`, `ghg-product-standard-2011`

###### Methane from road tailpipe to air (`dispatch_methane`)

Use a compatible measured or calculated tailpipe CH4 mass. Account for evaporative releases separately where identified and supported.

- Selected flow: Methane from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Nitrous oxide from road tailpipe to air (`dispatch_nitrous_oxide`)

Use a compatible measured or calculated tailpipe N2O mass. Track separately from NOx.

- Selected flow: Nitrous oxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Biogenic carbon dioxide from road tailpipe to air (`dispatch_biogenic_co2`)

Use the documented biogenic carbon content of the actual burned fuel blend, such as bioethanol in the verified gasoline blend, or a compatible origin-resolved measurement. Keep the fossil share separate.

- Selected flow: Biogenic carbon dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Carbon monoxide from road tailpipe to air (`dispatch_carbon_monoxide`)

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

###### Nitrogen oxides from road tailpipe to air (`dispatch_nox`)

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

###### Primary road tailpipe particulate matter ≤ 2.5 µm to air (`dispatch_exhaust_pm25`)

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

###### Sulfur dioxide from road tailpipe to air (`dispatch_sulfur_dioxide`)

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

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct` | Exclusive work or visit leg | Assign documented add-on labour-linked tool use, actual materials, exclusive checks and dedicated or incremental route legs directly. Use separate task intervals, meters and materials records to subdivide a multi-service visit and record the observed complete resource total. Treat a fee as evidence of commercial scope. | `best-buy-soundbar-addon`, `best-buy-addon-booking`, `just-push-play-install-sheet`, `ghg-product-standard-2011` |
| `allocation_shared` | Shared route or tool load | For road dispatch use evidenced incremental legs against a recorded feasible route with the other jobs retained, or use an evidenced physical driver for genuinely joint legs, such as measured pickup, access and stop-related distance contributions for all beneficiaries. Use measured energy duty and active duration for genuinely shared tools. Reconcile all beneficiary shares to the observed resource pool. Equal splitting and fee fractions are unsupported. Leave inseparable material burdens unresolved if a physical driver cannot be justified. | `ghg-product-standard-2011` |
| `allocation_attempts` | Retry and failed-job closure | Track each pre-acceptance attempt, aborted travel and consumed input to the original job key. Retain attributable burdens of accepted cases and of closed unaccepted eligible jobs within the same declared order-entry cohort and comparable dispatch pool. Allocate closed failure burdens within that pool using compatible job requirements and route evidence. Keep authorized failed attempts with a documented add-on charge basis even if a final fee is cancelled. Keep open jobs and their burdens in a separate ledger pending closure. Later distinct service uses its own job. Count first acceptance only. | `ghg-product-standard-2011` |
| `allocation_handoff` | Customer asset and waste | Return the same underlying asset to the customer's goods model as a custody handback with no co-product allocation. Account for actual waste handling to the party incurring it, reconcile new inputs, installed stock, unused returns and losses, and keep recovery claims outside the core installation inventory. Assign distinct paid deliverables to their own process results. | `unsd-cpc3-2025`, `ghg-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_handoff | installation_handoff | Service identity, receipt and handback | Fee and order register with custody and signed closure | Work order and device key, prior title, charge line, adjacent jobs, household class, support and utilities, custody events, check and acceptance dates, test result, opener and closer, attempt status | Link executed work order and fee confirmation to before-and-after evidence, scope, matching device, local check log and customer or delegate acknowledgment. Record reopened and rerouted order IDs. | item | Every order, occurrence and closure | Order-entry window with follow-up to observed final disposition | Each qualifying dwelling and actual performing provider | Count unique valid first acceptances per declared cohort. Keep non-accepted exits by status and recorded custody. | Invoice line or executed schedule, field task and check logs, device match and acknowledgement |
| cp_electricity_windows | installation_handoff | Test and tool energy | Submeter or compatible tool charging records | Work order, attempt, source/voltage, meter ID and resolution, start and stop, measured total, baseline evidence, simultaneous load and charging beneficiary keys | Measure complete attributable intervals. Keep testing and tool meters or phases separate. Reconcile any subtractions or measured tool shares to original records. | kWh | Each check and attributable tool or charger interval | Dispatch through closure including earlier attempts and endpoint date | Dwelling and any measured provider or subcontractor staging point | Sum attributable energy separately by supply per reference flow. | Meter trace, time sync, sensitivity to baseline and tool allocation records |
| cp_install_materials | installation_handoff | New supplies and residuals | Material and disposition ledger | Item and material spec, provider or customer responsibility, stock issues/returns, installed and loss quantities, new or existing status, waste type and custody, destination and treatment | Reconcile actual issue and return records by item. Weigh or apply verified item-specific unit mass. Follow each residual to the receiving party and actual destination. | kg | Each material issue, fitting, stock return or residue transfer | Order-entry window and follow-up to disposition | Dwelling, provider stock and actual waste receiving parties | Retain one balance for each material and normalize verified amounts per reference flow. | Issue log, spec, mass evidence, owner records, transfer and receiving record |
| cp_dispatch_routes | installer_dispatch | Dedicated and shared visit resource | Dispatch and carrier records | All order and leg IDs, vehicle and operator, trip purpose, dispatch/return and idle timestamps, odometer or telematics, fuel or charging total and native unit, feasible baseline evidence, beneficiary weights, supplier coverage | Map actual legs and return to job records with the original route schedule and measured vehicle activity. Where available, reconstruct measured incremental legs from feasible documented dispatch without the add-on. Verify purchased service or carrier boundaries. Reconcile the matched fuel stock opening, deliveries, transfers and closing balance, verifying separately actual burned quantity and attributable documented unburned losses and their fates. Exclude unused returned or carried-forward fuel. Disclose unexplained differences. Match measurements or factors to actual vehicle class and model year, powertrain and fitted controls, fuel grade and blend, activity phase and local conditions. Use time, distance, starts, burned fuel or other units only where required by the applicable factor. Convert a volume or energy basis using verified fuel properties as needed. | km, L or kWh as applicable | Each leg, vehicle resource interval and invoice | Declared cohort from dispatch through terminal closure | Actual provider, subcontractor and servicing region | Subdivide direct legs and allocate justified joint shares, then reconcile with complete measured pools per reference flow. | Dispatch notes, odometer, charging or fuel log, and representation for all actual beneficiaries |
| cp_closure_coverage | installation_handoff | Retry and primary-data coverage | Provider and attempt reconciliation | Attempt and parent IDs, success/terminal failure/open status, reason, actual provider, dates, residual or dispatch record IDs, covered and missing resources and data source | Reconcile affirmative scope, provider logs and first accepted closeout. Trace terminal failures and deferred open jobs separately, including handbacks and shares. Mark missing primary evidence and gaps by stream. | item and each native exchange unit | Each attempt and cohort close | Fixed entry cohort followed to closure and dated cut-off | All actual performers, dwellings and dispatch pools | Segregate open and closed resources with the same beneficiary ledger as the accepted count. | Cohort tally and source-level coverage by provider, stream and dates |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference_normalization | Accepted service and attributable inventory | N = count of unique qualifying first accepted jobs. For each exchange divide summed direct plus physically attributed quantities in the matched closed cohort by N. Require N greater than zero. Track unsuccessful closed burdens and exclude held open burdens from both normalized results and acceptance count until closed. | cp_order_handoff; cp_closure_coverage; cp_electricity_windows; cp_install_materials; cp_dispatch_routes | Exchange quantity per item of accepted service | ghg-product-standard-2011 |
| calc_material_balance | Material issue, installation and discard | For each actual material reconcile issued minus unused returned to installed plus discarded and any documented other destinations. Reconcile customer asset custody by device separately. | cp_install_materials; cp_order_handoff | Net material inventory and separate custody balance | ghg-product-standard-2011 |
| calc_shared_resource | Genuinely joint activity | For one resource pool subtract uniquely attributable measured amounts, then allocate the evidenced joint remainder using each beneficiary's nonnegative causal weight divided by the positive total of weights. Require assigned amounts plus any unresolved remainder to equal the original pool. | cp_dispatch_routes; cp_electricity_windows | Conserved attribution per resource and beneficiary | ghg-product-standard-2011 |
| reconcile_dispatch_gasoline | dispatch_gasoline | Match actual gasoline supply pool to observed burns, opening and closing stock, issues, unused returns and any documented unburned attributable loss and fate. Only the separately inventoried supply includes actual burn plus documented loss. Reconcile direct and shared legs over all beneficiaries. Use the distinct evidence of the soundbar add-on if attributing joint travel. Unsupported shares, losses or quantities remain unresolved. | cp_dispatch_routes; cp_order_handoff | Matched supply and actual burn and loss in L | epa-mobile-combustion-2023 |
| calc_other_dispatch_emissions | dispatch_methane, dispatch_nitrous_oxide, dispatch_biogenic_co2, dispatch_carbon_monoxide, dispatch_nox, dispatch_exhaust_pm25, dispatch_sulfur_dioxide | For each actual combustion segment, use compatible measured released mass or sum each disjoint supported activity × species-specific factor. Use actual burned fuel alone for fuel-based factors. Separate start, running and applicable idle coverage to avoid overlap. Record each amount by species and receiving compartment. A battery-electric leg has no fuel tailpipe, and mixed powertrains use the actual source mode. Use a complete vehicle operation dataset covering fuel and use once per covered segment, or combine supply-only data with attributed foreground use. Track material quantities and unsupported emissions as gaps. Record zero only with supporting evidence. | cp_dispatch_routes; documented source, activity, compatible measured mass or factor | Attributable kg by species before normalization | epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur |
| calc_dispatch_co2 | Provider gasoline vehicle | For each attributable separately inventoried gasoline segment, use an actual origin-resolved mass or multiply actual burned fuel by its matched fossil carbon dioxide factor and verified fossil fraction when required. Document covered release and operation once. Do not substitute net supply loss for burn. | cp_dispatch_routes; documented fuel and compatible factor | Attributable fossil CO2 kg before normalization | ipcc-mobile-combustion-2006, ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order | Eligibility and reference | Bind the add-on charge and physical task to the same prior-owned device and first accepted test record. Segregate companion work using actual task data. | Executed order and invoice detail, support readiness, device ID match and acceptance |
| dq_meter | Electricity and dispatch | Use site and vehicle records with date, meter coverage, original units and resolution. If a test draw falls below quantification, disclose the detection limit and uncertainty. Do not record an unsupported zero. | Time-aligned meter windows, vehicle interval and applicable variance or uncertainties |
| dq_provider | Actual performing providers | State which periods, work orders and exchanges have primary evidence for each actual installer, subcontractor and transport provider. Report coverage for accepted and failed jobs and identify secondary and unknown portions by exchange. | Provider and job roster reconciled to dispatch, closure and exchange evidence or matched supplier documentation |
| dq_custody | Material and waste | Distinguish pre-existing owner items, temporary custody, newly consumed stock and service waste by item and fate. Report a missing receiving or downstream route as unknown. | Work-order stock ledger, handback records, waste owner, transfer and receiver evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | Fee and physical deliverable | Check the executed add-on line, device identity and continuous prior ownership, compatible prepared support, completed physical fit, existing local source and power, and matching first accepted sound output. Reject pure setup, networks, primary or bundled services with unverified disaggregation, and work requiring an excluded route. | `unsd-cpc3-2025`, `best-buy-soundbar-addon`, `just-push-play-install-sheet`, `tvright-soundbar-install` |
| `validate_reference` | Positive denominator and matched cohort | Require one service reference of 1 item and at least one eligible accepted installation in the cohort. Reconcile counts, measured resources, unique keys and dates, and verify that retry, closed failure and open-job quantities follow their recorded cohort treatment. | `ghg-product-standard-2011` |
| `validate_allocation` | Shared activity and site utilities | Validate underlying task and route records, meter intervals, causal allocation weights and the measured pool balance. Check that dedicated and shared allocations never exceed that pool and that same-provider fuel, utility or subcontractor supply is counted once. | `ghg-product-standard-2011`, `ipcc-mobile-combustion-2006` |
| `validate_custody` | Material and actual fate | Reconcile receipt to handback or actual disposition per identified device. Reconcile new stock and individual discarded material. Report unverified applicable destination, meter coverage or applicable exchange identity as unresolved. | `best-buy-soundbar-bundle`, `ghg-product-standard-2011` |
| `validate_dispatch_and_gate_measurements` | Actual add-on travel, fuel and direct release | Match the covered source and interval to actual route records, applicable class and factor conditions. Verify fuel supply versus burn and documented loss, origin and compatible mass conventions, as well as checked provider overlap. Disclose missing possible emissions. Reconcile added or shared trip attribution to actual soundbar and companion beneficiary records. Attribute measured check electricity only for the timed original-device verification. Keep observed mount inputs, tool duty and handback packaging decisions in the same job. No emissions or material losses are assigned based on bundled fees or equipment nominal values. | epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur; just-push-play-install-sheet |
| `validate_disclosure` | Limitations | State completeness by actual covered provider, cohort and exchange. Disclose any unverified identity or amount, provider proxy and shared route uncertainty. Use as a comparable narrow installation inventory only after the stated checks and study-specific review. | `ghg-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset after qualification for a comparable add-on installation route |
| downstream_use | Link once to the household soundbar life cycle or to a compatible service study. Keep prior device manufacture, main job and later use in their own applicable inventories. |
| allowed_use | Same service scope, eligible device and prepared location, regional and temporal match, equivalent gate and documented effort, custody and coverage basis |
| excluded_use | Proxy for all residual goods installations, broad home theatre, networked installations, equipment production, in-use energy, repair, building work, or safety and acoustic certification |
| required_metadata | Reference and all qualifiers, performer/supplier coverage, scope and signed closeout, allocation method, device custody, actual test and dispatch evidence, material and waste fate |
| required_quality_disclosure | Original units and measurement resolution, cohort closure, shared route uncertainty, unknown exchange identities or quantities, coverage and source scope |
| update_trigger | Change in charged scope, owner/device eligibility, prepared support or test boundary, service and provider route, vehicle supply, allocation basis or material/waste destination |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 472–473 | Installation other than construction, distinct communications and recording examples, and inclusion of residential home theatre and electronics in the residual subclass |
| best-buy-soundbar-addon | extension_guidance | [Best Buy Geek Squad, Add-On Soundbar Setup & Mounting, SKU 1277646](https://www.bestbuy.com/product/add-on-soundbar-setup-mounting/JCQ6SGTTLQ) | Retained service listing identifies a distinct physical soundbar installation add-on. |
| best-buy-addon-booking | extension_guidance | [Best Buy, TV & Home Theater Service Pricing](https://www.bestbuy.com/site/tv-home-theater-services/tv-home-theater-service-pricing/pcmcat1757013463338.c?id=pcmcat1757013463338), add-on disclosures | Companion-service booking condition for add-on charges and distinction from other audio and TV services |
| best-buy-soundbar-bundle | extension_guidance | [Best Buy Geek Squad, Soundbar Setup & Mounting, SKU 6433395](https://www.bestbuy.com/product/soundbar-setup-mounting/JCQ6HRTYLJ/sku/6433395), Features | Broader in-home offering documents physical fitting, connection to existing components, demonstration and packaging removal, as well as activities requiring disaggregation. |
| just-push-play-install-sheet | extension_guidance | [Just Push Play, TV Installation Sizes and Cost Sheet](https://www.justpushplay.us/wp-content/uploads/Just-Push-Play-TV-Installation-Cost-Sheet-2024-Final.pdf), p. 4, Additional Services | Independent provider's separately itemized soundbar mounting with customer-supplied mount, distinct from electrical outlet addition |
| tvright-soundbar-install | extension_guidance | [TVRight, Soundbar Installation](https://www.tvrightusa.com/soundbar-installation), service scope and existing-TV example | Independent provider's residential soundbar fitting with a test, including installation at an already mounted TV |
| ghg-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), 2011, chapters 7–9 | Boundary and primary-data rationale, documentation of completeness and uncertainty, process subdivision and physical allocation principles |
| ipcc-mobile-combustion-2006 | method_factor | [2006 IPCC Guidelines for National Greenhouse Gas Inventories, Volume 2, Chapter 3](https://www.ipcc-nggip.iges.or.jp/public/2006gl/vol2.html), Mobile Combustion | Basis selection for actual fuel use and direct mobile combustion emissions |
| epa-mobile-combustion-2023 | method_factor | [US EPA, Direct Emissions from Mobile Combustion Sources, December 2023, §§1–4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Fuel reconciliation, separate fossil and biogenic CO2 and separate vehicle-matched CH4 and N2O. |
| epa-moves6-road | method_factor | [US EPA, Overview of the Motor Vehicle Emission Simulator (MOVES6), §§1.1 and 3.1–3.4](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Road emissions matched to vehicle and duty. Distinguishes running, starts, idle, and non-exhaust wear. |
| epa-road-fuel-sulfur | method_factor | [US EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §9, continued in MOVES6](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf#page=112) | On-road fuel sulfur, sulfur dioxide and particulate sulfate balance for applicable sources. |
