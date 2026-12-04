---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-other-transport-equipment
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Mobile repair of a weather-exclusion hatch on a nonpressurized covered rail hopper

## 1. Scope and Applicability

This PCR covers one separately identifiable, paid repair of one exterior weather-exclusion hatch-cover assembly on an existing nonpressurized covered freight rail hopper. The car is received empty, in ordinary nonhazardous dry-bulk service, at a declared authorized worksite served by a mobile repair provider. The fleet owner or its authorized custodian commissions the work and retains or receives back custody of the same car under a documented release. Railcar title stays with the owner. Covered work restores the original weather-exclusion function through repair of the existing cover or seal, or replacement with an equivalent component as part of the repair. The first authorized same-car release following a passed, assembly-specific weather-exclusion inspection closes the service gate.

The UNSD CPC 3.0 notes explicitly include repair of railway rolling stock in subclass 87149. This PCR covers one narrower service within that subclass. The Kansas federal court record describes paid bundled gate, hatch-cover and cleaning work by a lessor's mobile crew on existing leased grain-service covered hopper cars returned for repair, after the planned independent shop did no work. It documents inadequate itemization in a separate round of work. American Railcar Repair separately offers mobile hopper-car hatch cover repair. Cypress Rail's planning submission identifies weather hatch-cover repairs among actual covered railcar work examples. The SEC-filed ACF/ARI agreement independently documents third-party railcar repair contracts, fees, and material records. These sources support the service definition. They cover different transactions and do not provide a joined foreground case for one qualifying field event. A qualifying foreground dataset requires its own joined evidence for the authorized field site, settled fee, work scope, title and custody, and first authorized release. [Sources: `unsd-cpc3-87149`, `ksd-grain-hopper-repairs-2017`, `arr-mobile-hopper-hatches`, `cypress-covered-hatch-work-2025`, `sec-acf-ari-repair-2015`]

Exclude fixed-depot repair, loaded cars, pressure-differential and hazardous-service fleets, separate inspections or cleaning, cargo handling, interior or outlet-gate work, pressure systems, brake and running-gear work, structural fabrication, rebuilds or conversions, railcar sale or lease, new manufacture, and infrastructure or transport operation. A multi-task visit qualifies only for a separately evidenced hatch work line, with its own identifiable result and segregable burdens. The inventory records observed work and environmental exchanges rather than establishing repair procedures or railworthiness.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-other-transport-equipment |
| classification_refs | CPC 3.0 87149, narrower |
| covered_products | Paid mobile field repair of one exterior weather-exclusion hatch-cover assembly on an existing, empty, nonpressurized covered hopper in nonhazardous dry-bulk service |
| excluded_products | Fixed-depot repair, stand-alone inspection or cleaning, cargo and interior work, pressure, brake and running-gear work, structural fabrication, new manufacture, rebuild or conversion, railcar lease or sale, infrastructure and transport operations |
| representative_product | One accepted repair of the identified weather-exclusion hatch cover or seal on the same covered dry-bulk hopper |
| production_route | Authorized field intake and scope confirmation → documented assembly repair and attributable rework → accepted inspection and same-car release, with separate residual custody |
| market_state | Completed separately identifiable paid service with first documented release at the authorized worksite |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore the original weather-exclusion function of one identified exterior hatch-cover assembly on one existing qualifying covered rail hopper |
| How much | One accepted paid repair service for one assembly on one identified car |
| How well | Record the passing result of the applicable assembly-specific weather-exclusion inspection, the responsible verifier and the first authorized release of the same car. A closeout invoice alone is insufficient. |
| How long or cycle | One job from documented handoff into field repair custody to first authorized same-car release, including related attempts and re-inspections before that gate. Retain separate traceability of the resulting residues to their first documented transfer. |
| reference_flow_link | `accepted_hatch_repair` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted mobile field weather-exclusion hatch repair service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | stable car key and hatch assembly key, existing empty covered hopper condition and ordinary nonhazardous dry-bulk service, nonpressurized declaration, owner or authorized custodian and authorized worksite identifiers, joined order and evidence tying a settled fee to the work line, repair and component scope, intake and first authorized same-car release, inspection result and verifier, rework status, measurement period and shared-resource basis, component and residue destinations |

One `item` is one qualifying completed service and corresponds to one native `Item(s)`. Car mass, cargo capacity, component count, field labor hours, and price characterize the activity and do not define the reference amount.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted | accepted_hatch_repair | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count once per accepted car, assembly and repair-event combination at first authorized release. Same-event repeats and inspections add no item. Use the accepted item count as the denominator. |
| component_mass | new and discarded cover, seal and fastener rows | Mass | kg | Record net mass separately by component and condition. Use tared weights or count times measured unit mass of the same part and condition. Use actual new and used masses independently. |
| metered_energy | site_grid_electricity | Energy | kWh | Use metered consumption or a justified share of metered residual consumption over the same site and period. Job duration and utility spending are supporting data. If necessary convert energy using 1 kWh = 3.6 MJ. |
| basis_alignment | all service exchanges | Recorded exchange property | Source unit and declared unit | Normalize attributable exchanges per accepted item with matched scope, cohort, site and period. Preserve original readings, normalization basis and conversions. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing, empty, nonpressurized covered rail hopper for nonhazardous dry bulk, with one identified exterior weather-exclusion hatch assembly received at an authorized field worksite under a separately charged repair order |
| starting_condition_role | foreground_start |
| product_classification_scope | Identifiable mobile field repair of one exterior weather-exclusion hatch assembly with the same car released at the authorized worksite after acceptance |
| recursive_input_rule | Use observed in-scope activity and link compatible providers for actual components, consumed supplies, energy and documented residual paths. If an outsourced in-scope service is represented by a provider dataset, remove the overlapping activities from the field-service ledger. |
| upstream_dataset_requirement | Verify actual component identity and supply basis, electricity region, period and supply boundary, consumable and packaging data, inbound supply logistics coverage and each residual transport and receiving-treatment match. |
| disclosure | Declare site and period, custody and acceptance evidence, finished and unresolved orders, allocation driver and meter reconciliation, condition and provenance of components, residual custody and treatment coverage, and exclusions for fixed worksite and mobile equipment capital and prior and subsequent railcar life stages. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| authorized_field_gate | hatch_field_repair | Include field custody intake, attributable repair and site support, retry, acceptance inspection, and first authorized handoff of the same car. Include attributable mobile service travel and mobilization as linked support using deidentified aggregate activity, actual electricity and consumables, and documented other energy and direct releases caused by the task. The vehicle's independent inbound and outbound transport, unrelated yard work, and asset, infrastructure and mobile equipment capital fall outside this profile. | arr-mobile-hopper-hatches; ghgp-product-allocation |
| custody_and_components | hatch_field_repair | Treat the customer-side railcar as a pre-existing asset in temporary repair custody. Record retained parts in the condition ledger. Include actual new components and consumables drawn for the job regardless of who furnished them. Record recovered parts returned intact as custody transfers. Part supply and ownership records do not add a whole-car input or product output. | ksd-grain-hopper-repairs-2017; sec-acf-ari-repair-2015 |
| compatible_provider | inputs and residual treatment | Match each provider by delivered component or service, geography, period, physical basis, and coverage. Document inbound packaging and freight coverage, electricity supply losses and generation boundary, and whether a residual provider already includes onward transport. Keep onsite and provider burdens disjoint and disclose unresolved provider links or material omissions. | ghgp-product-allocation |
| residual_gate | hatch_field_repair | Include the actual onsite residue segregation, holding and first documented handoff. Preserve stream, net mass, custody, receiver and fate evidence. Represent downstream collection transport and treatment as linked activities with the observed route, or mark the link or final fate unresolved. | ghgp-product-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| hatch_field_repair | Mobile field weather-exclusion hatch repair and release | required | Qualifying empty car, distinct paid work scope, identified assembly, accepted inspection and same-car release | foreground_production | per reference flow |

### Process: Mobile field weather-exclusion hatch repair and release (`hatch_field_repair`)

Review the actual energy, component, supply, waste and release ledgers together. The conditional cards below represent specific exchanges when observed. Add individually evidenced atomic rows for other actual material, energy, waste or direct emissions. Retain only redacted keys and deidentified regional or aggregated site and travel information in a shared dataset. Keep flows with materially different identity, supplier coverage or fate separate and substantiate nonoccurrence and data gaps explicitly. Generic material proxies and zero-filled unmeasured exchanges are unsuitable.

#### Inputs

##### Product flows

###### Replacement exterior weather-exclusion hatch cover (`new_hatch_cover`)

Include this part only if issued for qualifying like-for-like repair. Record the actual cover part identity and material basis, supplier, installation and any retry consumption.

- Selected flow: Replacement exterior weather-exclusion hatch cover
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (unit group `93a60a57-a4c8-11da-a746-0800200c9a66`) / kg
- Amount rule: Net mass issued minus verified unused returns and unused parts still held. Include rejected new components consumed during the event.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sec-acf-ari-repair-2015`; `arr-mobile-hopper-hatches`

###### Replacement elastomeric weather-exclusion hatch seal (`new_hatch_seal`)

Report only this actual replacement seal when used. Identify the specific part and polymer formulation or a documented material gap. Keep integral seals supplied in a cover dataset inside that component's supply boundary.

- Selected flow: Replacement elastomeric weather-exclusion hatch seal
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (unit group `93a60a57-a4c8-11da-a746-0800200c9a66`) / kg
- Amount rule: Use attributable tared mass or accepted same-part weigh-sample mass times net consumed count, including new seal consumed in retries.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `arr-mobile-hopper-hatches`; `ghgp-product-allocation`

###### Replacement steel hatch-cover fastener (`new_hatch_fastener`)

Include a separately issued steel fastener only when consumed by the eligible work. Record other actual fastener types as separate rows when they are not represented by this part or its supplier.

- Selected flow: Replacement steel hatch-cover fastener
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (unit group `93a60a57-a4c8-11da-a746-0800200c9a66`) / kg
- Amount rule: Use tared issued mass less unused returns and unused stock, or a documented same-part count and measured mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sec-acf-ari-repair-2015`; `ghgp-product-allocation`

###### Grid electricity supplied to the field worksite (`site_grid_electricity`)

Include grid electricity attributable to the task, inspection and field support when evidenced. Declare the actual region, period and delivered supply basis. Meter mobile generation separately if it occurs.

- Selected flow: Grid electricity supplied to the field worksite
- Flow property / unit: Energy `93a60a56-a3c8-11da-a746-0800200c9a66` (unit group `93a60a57-a3c8-11da-a746-0800200c9a66`) / kWh
- Amount rule: Direct metered kWh plus nonoverlapping attributed shared kWh. Reconcile with the parent meter over the same intervals.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Road travel by the mobile hatch repair service van (`service_van_travel`)

For recorded mobile hatch repair van travel, record aggregate distance using a compatible complete van operation dataset for the actual vehicle and included phases. When separate operational inputs and direct releases represent a segment, use the applicable rows below for that segment. Close the matching covered activity and dataset boundary once.

- Selected flow: Road travel by the mobile hatch repair service van
- Flow property / unit: Length `838aaa23-0117-11db-92e3-0800200c9a66` (unit group `838aaa22-0117-11db-92e3-0800200c9a66`) / km
- Amount rule: Record summed vehicle distance in km from observed aggregate work-linked use, including attributable retries and return distance. Use the same physical allocation basis across all jobs sharing this travel.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `arr-mobile-hopper-hatches`; `ghgp-product-allocation`

###### Diesel fuel for mobile repair service van travel (`van_diesel`)

Use the reconciled actual diesel grade or blend supplied for the portion of van operation modelled at the foreground. Retain supplier and physical grade records and include the supplied blend or its evidenced constituents once.

- Selected flow: Diesel fuel for mobile repair service van travel
- Flow property / unit: Volume / L
- Amount rule: Attributable litres burned plus documented attributable unburned losses, divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Motor gasoline for mobile repair service van travel (`van_petrol`)

Use the reconciled gasoline grade or blend supplied for the separately modelled portion of van operation. Verify the actual grade, supplier and contents. Account for the supplied blend or its evidenced constituents once.

- Selected flow: Motor gasoline for mobile repair service van travel
- Flow property / unit: Volume / L
- Amount rule: Attributable litres burned plus documented attributable unburned losses, divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Supply electricity for mobile repair service van charging (`van_charging_electricity`)

Use verified electricity at the charging supply point for the attributable electric duty, with charging losses included once. Match the supply to the actual grid region and voltage. Account for storage changes or unmatched charging intervals separately.

- Selected flow: Supply electricity for mobile repair service van charging
- Flow property / unit: Energy / kWh
- Amount rule: Attributable kWh at the supply-side charging boundary divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `doe-epa-ev-charging`

###### Separately accounted corrugated fibreboard hatch-cover carton (`cover_carton_supply`)

Use only for an actual corrugated carton received with the replacement cover and excluded from the linked cover supply. Verify supplier scope and attributable carton net mass with documented tare or a matched weighed carton. Keep return, staged stock and actual waste custody evidence distinct. Use the existing waste row only for documented discard.

- Selected flow: Separately accounted corrugated fibreboard hatch-cover carton
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable net kg of the separately represented carton supply divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghgp-product-allocation`

###### Cellulose work wipe consumed on the hatch repair (`cellulose_wipe`)

Record this wipe when an actual inventory issue is tied to the covered repair. Separate other wipe material and any independently consumed cleaner.

- Selected flow: Cellulose work wipe consumed on the hatch repair
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (unit group `93a60a57-a4c8-11da-a746-0800200c9a66`) / kg
- Amount rule: Use the attributable net mass of wipe issued and consumed, excluding verified unused items.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

#### Outputs

##### Product flows

###### Accepted mobile field weather-exclusion hatch repair service (`accepted_hatch_repair`)

The accepted work line delivers one service on one existing car and assembly. The service provider has temporary work custody only if evidenced. The authorized field release belongs to the same verified event.

- Selected flow: Accepted mobile field weather-exclusion hatch repair service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` (unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`) / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ksd-grain-hopper-repairs-2017`; `arr-mobile-hopper-hatches`

##### Waste flows

###### Discarded exterior weather-exclusion hatch cover (`discarded_hatch_cover`)

Record only a cover physically classified as waste from the job. Reconcile previously installed and rejected replacement covers in separate material ledger entries. Preserve the actual cover material and its downstream destination.

- Selected flow: Discarded exterior weather-exclusion hatch cover
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (unit group `93a60a57-a4c8-11da-a746-0800200c9a66`) / kg
- Amount rule: Net mass transferred from the worksite in this stream, with separate trace for covers returned to owner custody.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded elastomeric weather-exclusion hatch seal (`discarded_hatch_seal`)

Separate this waste when physically collected as its own stream. A seal physically transferred and treated with a discarded cover remains in the measured cover stream.

- Selected flow: Discarded elastomeric weather-exclusion hatch seal
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (unit group `93a60a57-a4c8-11da-a746-0800200c9a66`) / kg
- Amount rule: Use tared segregated waste mass at transfer. Track previously installed seals and seals consumed in unsuccessful attempts in the ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded steel hatch-cover fastener (`discarded_hatch_fastener`)

Report separately when steel fasteners enter a separate waste stream. Keep intact owner returns and parts already included in the cover waste mass out of this row.

- Selected flow: Discarded steel hatch-cover fastener
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (unit group `93a60a57-a4c8-11da-a746-0800200c9a66`) / kg
- Amount rule: Net tared mass of attributable discarded steel hatch-cover fasteners with waste custody evidence.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded cellulose work wipe from hatch repair (`discarded_wipe`)

Report physically discarded wipes where generated and identify actual condition and receiving path. Keep wipes already included in a separate provider's foreground from duplicating the field ledger.

- Selected flow: Discarded cellulose work wipe from hatch repair
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (unit group `93a60a57-a4c8-11da-a746-0800200c9a66`) / kg
- Amount rule: Use attributable tared waste mass at handoff with actual contamination condition recorded.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded corrugated fibreboard carton for a replacement hatch cover (`discarded_cover_carton`)

Record only where the supplier actually uses a corrugated carton and it becomes waste from the event. Track any upstream carton production already represented by component supply.

- Selected flow: Discarded corrugated fibreboard carton for a replacement hatch cover
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (unit group `93a60a57-a4c8-11da-a746-0800200c9a66`) / kg
- Amount rule: Tared attributable discarded carton mass by documented handover, excluding any returned reusable packaging.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

##### Elementary flows

###### Fossil carbon dioxide from road tailpipe to air (`van_fossil_co2`)

Use the fossil share of the actual fuel carbon or a compatible origin-resolved measurement. Preserve supported total CO2 and disclose any unresolved origin split.

- Selected flow: Fossil carbon dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Methane from road tailpipe to air (`van_methane`)

Use a compatible measured or calculated tailpipe CH4 mass. Account for evaporative releases separately where identified and supported.

- Selected flow: Methane from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Nitrous oxide from road tailpipe to air (`van_nitrous_oxide`)

Use a compatible measured or calculated tailpipe N2O mass. Track separately from NOx.

- Selected flow: Nitrous oxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Biogenic carbon dioxide from road tailpipe to air (`van_biogenic_co2`)

Use the documented biogenic carbon content of the actual burned fuel blend, such as bioethanol in gasoline or biodiesel in diesel, or a compatible origin-resolved measurement. Keep the fossil share separate.

- Selected flow: Biogenic carbon dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Carbon monoxide from road tailpipe to air (`van_carbon_monoxide`)

Use measured or calculated CO mass matched to the attributable vehicle and operating phases.

- Selected flow: Carbon monoxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Nitrogen oxides from road tailpipe to air (`van_nox`)

Match the supported mass convention, such as mass as NO2, to the actual factor, result and selected flow. Use an aggregate or identified constituents only once for their common coverage.

- Selected flow: Nitrogen oxides from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Primary road tailpipe particulate matter ≤ 2.5 µm to air (`van_exhaust_pm25`)

Use a compatible primary exhaust PM2.5 mass and size cut. Separate brake and tyre wear and resuspended dust. Do not add overlapping particulate size fractions or totals.

- Selected flow: Primary road tailpipe particulate matter ≤ 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Sulfur dioxide from road tailpipe to air (`van_sulfur_dioxide`)

Use measured SO2 mass or a compatible source-specific estimate. For a fuel sulfur balance verify sulfur content in actual burned fuel, the emitted gaseous share and S-to-SO2 basis. Exclude sulfur counted as particulate sulfate.

- Selected flow: Sulfur dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-road-fuel-sulfur`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_first | All job burdens | Subdivide mixed work first using the paid repair line, parts transactions, and job-level energy and waste records. Assign shared residuals only through a documented physical driver for the applicable load. Preserve the complete measured pool, all supported jobs, the driver sum and the covered share. An inseparable material co-service makes the unit unsuitable for this profile. | ksd-grain-hopper-repairs-2017; ghgp-product-allocation |
| matched_cohort | Repairs, retries and job outcomes | Assign pre-release rework and replacement losses to the originating event. Follow start, open, rejected, cancelled and accepted jobs in the same intake cohort to disposition. Keep burdens from separately recorded terminal failures visible and include them in the completed cohort as attributable service losses where incurred to deliver that cohort. Declare the pool for such losses separately. Leave unresolved events open and disclose the unresolved burden or defer normalization until matched. Never count rework, open jobs, releases without a passing result, or permanent failures as accepted outputs. | ghgp-product-allocation |
| residual_no_credit | Discarded and returned components | Model evidenced discarded material as waste with its documented fate. Record intact owner returns as custody only. The gate inventory contains no avoided-production credit for retained or returned parts, marketable scrap, or claimed longer asset life. If a separate study allocates to a demonstrable co-product, specify the product, destination, chosen convention and the separated calculation. | ghgp-product-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job | hatch_field_repair | Eligibility and count ledger | Work order, itemized billing and payment records, condition and custody records | car key, assembly key, event key, payer and authority, authorized site, service class and condition, line scope, fee and settlement evidence, attempt and result, release authority and time | Join intake, contract, itemized billing and settlement evidence to inspection and release by persistent event and asset keys. Record each attempt and outcome. | item | Each intake, status change and release | Follow the defined intake cohort to disposition and disclose cutoff | One authorized field site and segregated work line | Count distinct accepted event keys once after first authorized release. Reconcile unresolved and terminal outcomes separately. | Join coverage, duplicate check, evidenced title and custody, accepted inspection and authorization |
| cp_material | hatch_field_repair | Part and consumable custody ledger | Stock issue, supplier and owner handover, install and return notes | job key, observed part and source, units issued, unused returns, installation, failed attempt, existing state, retained or removed status, net mass and fate | Reconcile job draw against install, retries, returns, in-process stock and waste recording. Measure net mass directly or from observed same-part unit mass. | kg and item retained separately | Each observed issue, removal, installation and return | Entire job to material reconciliation, including retries | Assigned repair work only | Group by specific part, supplier and condition. Preserve quantities entering, remaining installed, returned and transferred. | Tares or weighed part sample, supplier or owner documentation and unresolved differences |
| cp_energy | hatch_field_repair | Meter and residual-load ledger | Interval readings and pool activity | meter and device boundary, start and end time, meter readings and unit, site, job scope, pool total, driver evidence and records for all jobs | Reconcile submetered or dedicated loads against the parent meter. Attribute only the documented residual share. Verify supplier geography and period. | kWh | Each interval that supports reconciliation and attribution | Same site and window for meter, driver, jobs and parent-meter totals | Authorized field and load zones identified in ledger | Deduct already assigned loads first. Sum direct quantities and nonoverlapping justified shared shares. | Calibrated readings, meter crosswalk, gaps and balance of remaining load |
| cp_travel | hatch_field_repair | Mobile service logistics ledger | Aggregated provider travel and carrier evidence | observed job keys, service provider and travel mode, attribution window, quantity and unit, supported orders, empty return share, provider stages and overlap | Join deidentified aggregate travel attributable to the covered service, including repeat visits and any return leg caused by the work. Preserve a physical allocation basis for shared travel. Reconcile the matched fuel stock opening, deliveries, transfers and closing balance, verifying separately actual burned quantity and attributable documented unburned losses and their fates. Exclude unused returned or carried-forward fuel. Disclose unexplained differences. Match measurements or factors to actual vehicle class and model year, powertrain and fitted controls, fuel grade and blend, activity phase and local conditions. Use time, distance, starts, burned fuel or other units only where required by the applicable factor. Convert a volume or energy basis using verified fuel properties as needed. For on-road transport retain vehicle and duty categories for evidence, while reporting only deidentified aggregate attributed activity. | vehicle-km for a compatible distance-based provider, or actual activity units for separately inventoried transport | Each service logistics interval or provider statement | Same service cohort, including attributable retries and linked logistics | Field service supply boundary at reported regional granularity | Separate dedicated travel and allocated shared travel. Count each physical activity once, and disclose separately any logistics already in another provider. | Carrier or measured aggregate record, scope and provider crosswalk, matched positive allocation base and no duplicated vehicle operation |
| cp_fate | hatch_field_repair | Residual mass and custody ledger | Tared mass, transfer and receiver evidence | job key, stream, quantity and state, tare, owner-return or waste status, handoff date and recipient, transport and treatment coverage and destination | Trace each removed or discarded component and packaging stream through onsite holding and first transfer. Reconcile pooled transfers by stream and time if used. | kg | Each recorded generation and transfer | From job through traced handoff, retaining separately any later treatment evidence | Authorized worksite plus linked recipient record | Group by actual stream and fate. Keep intact returns, waste and open custody distinct. | Net weight and custody record, receiver and downstream trace, unresolved or pending fate |
| cp_actual_flows | hatch_field_repair | Other actual exchanges ledger | Net input receipts, onsite activity or emission records | event key, exchange and direction, actual amount and unit, identity and compartment where applicable, measurement or factor basis, observation period and coverage | Capture physically distinct observed supplies, energy and direct emissions that are not already covered by the named exchanges or a linked provider. Where on-site combustion is evidenced, record the actual power source and job duty, fuel grade, actual burn, controls, measurement or matched equipment-specific factor, and supplier coverage. Distinguish a fixed combustion source or non-road engine from the road van and record each actual substance and air compartment separately. Verify any stock loss and its fate. Include attributed fuel and released mass once, or a verified complete supplier activity for its actual coverage. Power generated on-site can support allocation without appearing as purchased grid power. | Actual exchange unit | Per attributable activity or supported pooled interval | Same cohort and observation window as the input or release | Declared field work boundary | Reconcile by separate exchange and record observed occurrence, verified absence or unresolved quantity, including inputs and releases during retries. | Observed activity or measurement records, any matching emission method and documented gaps |
| cp_provider | hatch_field_repair | Provider and overlap ledger | Provider declarations and exchange links | exchange ID, supplier identity and basis, geography and period, represented stages, allocation, duplicate stage check, data gap | Compare providers against consumption, residual links and onsite totals before linking. | Each flow's physical unit | At link creation and scope change | Cohort and documented provider period | Site to actual supply and receiving interfaces | Partition foreground and linked providers and keep unique coverage of each stage. | Provider provenance and boundary crosswalk |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_count | Reference amount and denominator | N is the count of unique qualifying car, assembly and event combinations with a passing inspection and first authorized same-car release. N must be positive before normalization. | cp_job | Cohort N in item | ksd-grain-hopper-repairs-2017 |
| net_component | Specific input and output mass | For each component type, new mass consumed equals net issued mass minus unused returns and documented unused inventory still held. Reconcile it to new material installed, discarded in attempts, or transferred. Independently reconcile pre-existing removals to intact returns, waste or open custody on measured-condition bases. | cp_material, cp_fate | Reconciled attributable mass by exchange in kg | sec-acf-ari-repair-2015; ghgp-product-allocation |
| attributed_electricity | Direct and shared field electricity | For each nonoverlapping interval, deduct direct assignments and documented other loads from the matching pool. Multiply the remaining eligible kWh by the covered driver value divided by the driver total for all jobs supported by that residual. Sum the direct covered kWh and attributed residual shares. Require positive driver totals, nonnegative residuals, and conservation of the complete meter balance. | cp_energy, cp_job | Attributed cohort electricity in kWh | ghgp-product-allocation |
| attributed_travel | Mobile service logistics | Assign dedicated aggregate travel to the causative events. For a shared aggregate quantity, multiply by the covered share of a positive, physically justified driver across all supported jobs and check the shares sum to the pool. Use one compatible transport service representation or its separate inputs and direct emissions for each disjoint activity. | cp_job, cp_travel, cp_provider | Eligible nonoverlapping mobile support by actual activity unit | arr-mobile-hopper-hatches; ghgp-product-allocation |
| account_van_road | van_diesel, van_petrol, van_charging_electricity, van_fossil_co2, van_methane, van_nitrous_oxide, van_biogenic_co2, van_carbon_monoxide, van_nox, van_exhaust_pm25, van_sulfur_dioxide | For each actual combustion segment, use compatible measured released mass or sum each disjoint supported activity × species-specific factor. Use actual burned fuel alone for fuel-based factors. Separate start, running and applicable idle coverage to avoid overlap. Record each amount by species and receiving compartment. A battery-electric leg has no fuel tailpipe, and mixed powertrains use the actual source mode. Use a complete vehicle operation dataset covering fuel and use once per covered segment, or combine supply-only data with attributed foreground use. Track material quantities and unsupported emissions as gaps. Record zero only with supporting evidence. | cp_travel, cp_provider, actual aggregate activity and supported measured emission or factor evidence | Attributable quantity before normalization by N, in declared unit for each exchange | epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur; doe-epa-ev-charging |
| normalize_matched_cohort | All actual exchanges | For each stream separately, divide the sum of disjoint cohort quantities for direct successful work, allocated shared loads, retries and attributable terminal losses by N. Keep the same scope, cohort, site and allocation windows. Link separate provider stages without adding the same physical burden twice. | cp_job, cp_material, cp_energy, cp_travel, cp_fate, cp_actual_flows, cp_provider | Physical exchange quantity per accepted item | ghgp-product-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| joined_gate_evidence | Reference flow | Match the stake in the asset, authorized field gate, paid fee, one-assembly scope, passing result and same-car authorized release at event level. Retain verifiable private keys and publish redacted evidence when appropriate. | Work-line contract, billing and settlement, intake and release sign-off, inspection-result identifier and cohort outcome ledger |
| matched_physical_sources | Site, materials and residuals | Check actual properties and units before conversion and reconcile measured site and component totals. Record applicable direct releases separately by substance and compartment using actual measurements or matched activity and documented methods. Document representativeness, variability, missing data, rework and nonoccurrence. Quantify any measured coverage shortfall and explain unresolved exposure where quantification is unavailable. | Meter crosswalk and balances, calibrated or tared readings, stock and custody records, results by known and unresolved status |
| matched_provider_sources | Background and residues | Demonstrate stage, unit, geography, period and actual fate match and review provider overlaps. Separate measured foreground from assumptions or unavailable coverage. | Provider and fate references, overlap audit, exclusions and data-gap statement |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| reject_ineligible | Eligibility and functional unit | Reject a profile claim without an eligible existing empty covered hopper, declared nonpressure and nonhazardous dry-bulk service, authorized field site, identifiable paid hatch work line, owner or authorized custodian, linked passing assembly result, and authorized release of the same car. A quote, aggregate invoice or a different car's completion cannot substantiate the gate. | unsd-cpc3-87149; ksd-grain-hopper-repairs-2017 |
| check_event_basis | Reference and all normalized rows | Verify amount 1 item, distinct accepted event keys, complete rework assignment, and numerator and denominator membership by site and period. Flag duplicates, unreconciled outcomes and zero accepted units before division. | ghgp-product-allocation |
| check_material_and_load | Exchanges and allocation | Recompute every material and energy balance, confirm nonnegative measured amounts on declared units, and compare direct and shared receipts to the measured totals. Investigate missing, conflicting or overlapping data rather than imputing zero. | ghgp-product-allocation |
| check_van_and_field_sources | Match van operation and included field supplies | Match the covered source and interval to actual route records, applicable class and factor conditions. Verify fuel supply versus burn and documented loss, origin and compatible mass conventions, as well as checked provider overlap. Disclose missing possible emissions. Check any separate cover carton supply against the component dataset and actual retained, returned or waste quantity. Establish actual field power before linking any on-site fuel and exhaust. | epa-mobile-combustion-2023; epa-moves6-road; epa-road-fuel-sulfur; doe-epa-ev-charging; ghgp-product-allocation; ipcc-stationary-combustion; ipcc-mobile-combustion |
| check_residual_and_links | Custody and providers | Verify separate discarded cover and seal streams when present, actual first recipient and any retained or returned parts, provider overlap and unresolved final fate. Report missing UUIDs, unlinked material data or gaps as unresolved and do not characterize incomplete coverage as a verified complete dataset. | ghgp-product-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Foreground-based service inventory for a compatible rolling-stock maintenance stage with documented supply and waste links |
| allowed_use | One mobile field paid nonpressurized covered hopper exterior hatch repair matching the declared car state, assembly scope, acceptance gate, location and period. |
| excluded_use | Fleet baseline, rail transport, vehicle product inventory, comparison to another intervention without scope reconciliation, certification, life-extension claim, avoided freight or manufacture. |
| required_metadata | Reference item, site and period, mobile support boundary, nonpressurized and nonhazardous dry-bulk condition, custody and acceptance basis, one-assembly job scope, outcome and rework coverage, resource allocation, linked stages and residual fate. |
| required_quality_disclosure | Measurement and provider traceability, cutoffs and excluded capital, representativeness of the accepted cohort and losses, any unresolved UUIDs, provider links, fate, and nonquantified flows. The public scope evidence provides no transferable quantity ranges for this exact unit. |
| update_trigger | Change in car or commodity eligibility, site or acceptance gate, materials, supply boundary, allocation driver or measurement support, or residual route. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87149 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, p. 468](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=468) | Inclusion of railway rolling-stock repair in subclass 87149 and the narrower boundary of this PCR |
| ksd-grain-hopper-repairs-2017 | official_guidance | [U.S. District Court, District of Kansas, Coshocton Grain v. Caldwell-Baker, Doc. 244, pp. 9 and 12–14, and pp. 50–52](https://www.govinfo.gov/content/pkg/USCOURTS-ksd-2_14-cv-02589/pdf/USCOURTS-ksd-2_14-cv-02589-3.pdf) | Actual paid mixed hatch-cover, outlet-gate and cleaning invoices for the lessor's mobile crew on existing leased grain hopper cars, and a separate example of insufficient scope itemization |
| arr-mobile-hopper-hatches | literature | [American Railcar Repair, Mobile Railcar Repair Services](https://www.americanrailcarrepair.com/) | Direct commercial evidence that mobile hopper-car service includes hatch cover repair or replacement and on-site mobilization |
| cypress-covered-hatch-work-2025 | literature | [Cypress Rail Solutions work examples, New Prague Planning Commission packet, PDF pp. 30–34](https://mccmeetingspublic.blob.core.usgovcloudapi.net/nwpraguemn-meet-bf1ec09d35bd42a5912fa5debed53ba6/ITEM-Attachment-001-4544ae5989ea46cb85e95e0f21d88cfd.pdf#page=30) | Commercial covered-hopper hatch cover work and commodity relationship, separately from proof of a qualifying release or payment |
| sec-acf-ari-repair-2015 | literature | [ACF/ARI Repair Services and Support Agreement, SEC exhibit 10.2, §§ 2–3](https://www.sec.gov/Archives/edgar/data/1344596/000134459615000032/ex-102acfrepairservicesagr.htm) | Independent commercial evidence of contracted railcar repairs, fee separation and the materials ledgers |
| ghgp-product-allocation | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attributable boundary, representative data, subdivision, physical allocation and separate treatment coverage |
| epa-mobile-combustion-2023 | method_factor | [US EPA, Direct Emissions from Mobile Combustion Sources, December 2023, §§1–4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Fuel reconciliation, separate fossil and biogenic CO2 and separate vehicle-matched CH4 and N2O. |
| epa-moves6-road | method_factor | [US EPA, Overview of the Motor Vehicle Emission Simulator (MOVES6), §§1.1 and 3.1–3.4](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Road emissions matched to vehicle and duty. Distinguishes running, starts, idle, and non-exhaust wear. |
| epa-road-fuel-sulfur | method_factor | [US EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §9, continued in MOVES6](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf#page=112) | On-road fuel sulfur, sulfur dioxide and particulate sulfate balance for applicable sources. |
| doe-epa-ev-charging | official_guidance | [U.S. DOE and EPA, Where the Energy Goes: Electric Cars, Charging Losses](https://fueleconomy.gov/feg/atv-ev.shtml) | Charging energy at the supply point includes losses that vary with the vehicle, charging equipment and observation conditions. Use actual measurements. |
| ipcc-stationary-combustion | method_factor | [IPCC 2006 Guidelines, Vol. 2, Ch. 2, §2.3](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf) | Conditional source-matched stationary fuel combustion methods where the actual installed equipment qualifies. |
| ipcc-mobile-combustion | method_factor | [IPCC 2006 Guidelines, Vol. 2, Ch. 3, section 3.3](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=32) | Nonroad mobile machinery eligibility and documented activity basis. |
