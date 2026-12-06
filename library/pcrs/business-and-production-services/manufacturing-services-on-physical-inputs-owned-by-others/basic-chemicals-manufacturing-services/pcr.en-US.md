---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.basic-chemicals-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll conversion of customer-owned natural gas to industrial hydrogen

## 1. Scope and Applicability

This PCR covers a fee-based industrial conversion service at one named site. The customer supplies and retains title to the natural gas feed and holds title to the resulting industrial hydrogen throughout. The operator performs conversion, onsite verification and the first customer handoff under a service agreement. Use this PCR only where the contract, meter records and acceptance evidence establish that relationship. Keep the service output and the physical customer-owned hydrogen transfer distinct.

The UNSD manufacturing-services note bases classification on customer-owned physical inputs and output and a service fee. The industrial hydrogen commodity is a basic inorganic chemical. This PCR covers the subset of fee-based basic-chemical manufacturing that converts natural gas into separately accepted gaseous industrial hydrogen. Exclude merchant hydrogen sales, hydrogen from other feedstocks or routes, natural gas extraction, standalone gas distribution or storage, petroleum refining and fuel manufacturing, fertilizer manufacturing and other chemical conversion services. A separately accepted synthesis gas stream from the same operations can affect shared-burden accounting. A site with synthesis gas as its only accepted output is outside this PCR. [unsd-cpc3-notes; unsd-cpc3-hydrogen]

Air Products' April 2024 SEC correspondence describes a separate 15-year tolling agreement for the Qashqadaryo facility. Uzbekneftegaz supplies and owns natural gas and utilities and retains ownership of the hydrogen and synthesis gas. Air Products operates the facility and receives a monthly fee even in periods when the customer does not require output. Legal title to the facility under the separate investment agreement is distinct from title to the stock and gases. A separate US refinery transaction supports the general plausibility of the title and metering requirements. Its 2015 agreement states that the applicable refinery owner retains title to feedstock and products and specifies separate feed and hydrogen delivery measurements in Exhibit F. Its 2017 amendment identifies HollyFrontier El Dorado Refining LLC as the El Dorado refinery owner and Holly Energy Partners-Operating, L.P. as the operator, and documents customer-supplied natural gas, hydrogen output and the toll fee. Each contract establishes facts only for its own transaction. Actual handoff acceptance, quantities, shared loads and residual fates require records from the modeled site. [air-products-ung-tolling-2024; holly-refinery-tolling-2015; holly-refinery-amendment-2017]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.basic-chemicals-manufacturing-services |
| classification_refs | CPC 3.0 88421, narrower coverage, as declared in the manifest. The returned industrial hydrogen is a good in CPC 3.0 34210. |
| covered_products | Fee-based conversion of customer-owned natural gas to separately accepted customer-owned gaseous industrial hydrogen. |
| excluded_products | Merchant industrial gas production, other hydrogen routes, synthesis-gas-only deliveries, fertilizer and other chemical manufacture, petroleum refining, and independent storage, distribution, liquefaction and downstream use. |
| representative_product | Conversion of one customer's natural gas at one identified site with traceable first transfer and acceptance of a specified grade of industrial hydrogen. |
| production_route | Documented natural-gas receipt and custody, onsite industrial conversion, attributable support and rework, then first metered and quality-accepted transfer to the customer. |
| market_state | Completed conversion service for gaseous industrial hydrogen under a separate service fee. The customer retains title to the physically transferred hydrogen. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Convert customer-owned natural gas on a fee basis to an agreed grade of industrial hydrogen and complete the verified first transfer back to customer custody. |
| How much | Service for 1 kg of unique net accepted industrial hydrogen at the defined handoff. |
| How well | Meet the documented customer specification and revision for gaseous hydrogen, with traceable quantity and quality records and a customer acceptance or authorized release event. |
| How long or cycle | One matched set of metered transfer intervals and acceptance events at one site for one contract and grade. Follow material and attributable burdens carried across interval or month boundaries to the same cohort. |
| reference_flow_link | hydrogen_conversion_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll conversion service for accepted industrial hydrogen |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | site and conversion route; contract and fee basis; customer title to feed and outputs; intake and first transfer points; nominated grade and specification revision; meter identifier with original unit and recorded quantity basis; matched acceptance and quality record; cohort start and end with time zone; role and destination of other streams; allocation evidence and limitations |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_hydrogen_mass | hydrogen_conversion_service; hydrogen_customer_transfer | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Determine net accepted stream mass from traceable transfer and quality records for the declared grade. Use a validated direct mass record or convert the reported standardized volume using the verified density that matches the same gas stream, reported reference conditions and composition basis. Declare the original units, reference conditions, timestamp, source and conversion uncertainty. The basis is the mass of the accepted specification stream, including impurities allowed by the specification. |
| cohort_basis | all inventory rows | Declared row property | row unit | Normalize the hydrogen-attributed quantity once by the positive sum of unique net accepted hydrogen mass for the matched cohort. Preserve actual numerator units. |
| electrical_energy | imported_electricity | Energy | kWh | Preserve interval meter energy and coverage. Where a downstream schema requires megajoules, convert 1 kWh to 3.6 MJ once. Report the actual source, location and period. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified customer-owned natural gas at the metered facility intake under a verified conversion-service order. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | The contracted natural-gas-to-industrial-hydrogen subset of CPC 3.0 88421. |
| recursive_input_rule | Keep internal recirculation and rework in a linked stock ledger. Bring prior-period material and its associated burden forward once. Record any external conversion service as a separate identified input and avoid recursive linkage to this same site and cohort. |
| upstream_dataset_requirement | Keep intake mass visible. In a combined hydrogen product system link upstream customer natural-gas production and delivery once alongside the toll conversion. Link utility supply upstream once to the consumer of that utility, including when supplied by the customer. Apply direct site emissions in the conversion service once. |
| disclosure | State the site, meter points, ownership and fee, technical route category, grade, acceptance timing, stock and rework coverage, utility and emissions perimeter, shared-output treatment and residual destinations. |

### Customer custody and handoff

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_title_and_gate | toll_hydrogen_conversion | Verify the written service and title terms for the feed and outputs. Include custody, onsite conversion, attributable auxiliary activities and first accepted hydrogen transfer. Treat later storage, delivery and customer use as downstream. A plant title transfer, fee invoice or capacity reservation cannot establish completed conversion volume. | unsd-cpc3-notes; air-products-ung-tolling-2024; holly-refinery-tolling-2015 |
| b_rework_and_rejects | toll_hydrogen_conversion | Include attributable inspection, holds, facility recirculation and authorized rework. Count the first documented qualifying transfer once. Use a return or reversal record to correct any canceled acceptance. Track rejected material by disposition, including confirmed customer returns and documented waste or receiving-compartment releases. | holly-refinery-tolling-2015; ec-environmental-footprint-2021 |
| b_operational_perimeter | toll_hydrogen_conversion | Include metered operational utilities and attributable direct releases from the active line and service-related idle or start and stop intervals as supported by site records. Document any separately metered customer or refinery operations, unrelated product trains and site infrastructure excluded from this operational foreground. If a material shared load with an out-of-scope train remains unresolved, the operational record is incomplete. | air-products-ung-tolling-2024; epa-hydrogen-monitoring-2024; ec-environmental-footprint-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_hydrogen_conversion | Toll conversion and accepted industrial hydrogen handoff | required | One site, contract, route and grade with linked intake, stock, utilities, release and residual records. | foreground | hydrogen_conversion_service |

### Process: Toll conversion and accepted industrial hydrogen handoff (`toll_hydrogen_conversion`)

Use one operational process with separate exchanges for feed, energy, physical transfers, waste and elementary releases. The rows below describe tracked flows for the defined route. Add each actual material, utility or release using its own measured identity and destination. Where a conditional flow is absent, retain the evidence of absence. Keep product, waste, elementary flow and payment records distinct.

#### Inputs

##### Product flows

###### Customer-owned natural gas feed (`feed_natural_gas`)

Identify the customer stock and its metered receipt at the named intake.

- Selected flow: Natural gas feedstock
- Flow property / unit: Mass / kg
- Amount rule: Trace metered customer gas assigned to chemical conversion, including attributable feed-side losses on that branch, with verified intake, stock and actual disposition records. Where one upstream meter serves both feed and firing, split it with matched measured branch activity. Retain each share once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: air-products-ung-tolling-2024; holly-refinery-tolling-2015

###### Attributable natural gas fuel (`fuel_natural_gas`)

Use this energy-input row only when natural gas crosses the operational boundary for fuel use.

- Selected flow: Natural gas fuel
- Flow property / unit: Mass / kg
- Amount rule: Record net natural gas entering for fuel use, including evidenced attributable in-gate losses and excluding returns, retransfers and unused stock. Reconcile actual fuel burned and concurrent combustion coverage separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-hydrogen-monitoring-2024

###### Imported electricity (`imported_electricity`)

This row records electricity delivered from outside the modeled operational perimeter.

- Selected flow: Imported electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable site meter electricity from the declared source and period. Distinguish imports from onsite generation and reconcile shared metered loads.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-environmental-footprint-2021

###### Imported steam (`imported_steam`)

Use this row only where a steam supplier delivers steam into the defined foreground.

- Selected flow: Imported process steam
- Flow property / unit: Energy / MJ
- Amount rule: Where recorded at the boundary, use the supplier or site heat meter energy on the declared delivery and return basis. Track any condensate return separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-environmental-footprint-2021

###### Supplied process water (`process_water`)

Identify the water source and receiving meter for this material crossing the operator's boundary.

- Selected flow: Supplied process water
- Flow property / unit: Mass / kg
- Amount rule: Where supplied across the boundary, use measured water intake attributable to the service, keeping recirculated water internal.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-environmental-footprint-2021

#### Outputs

##### Product flows

###### Accepted conversion service (`hydrogen_conversion_service`)

The reference represents the contracted and completed conversion work, measured by unique net accepted industrial hydrogen at the verified handoff. Keep the service output outside the physical mass reconciliation.

- Selected flow: Toll conversion service for accepted industrial hydrogen
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: air-products-ung-tolling-2024; unsd-cpc3-notes

###### Accepted customer material transfer (`hydrogen_customer_transfer`)

The physical output ledger identifies the customer-owned gas at the same qualifying handoff.

- Selected flow: Accepted gaseous industrial hydrogen
- Flow property / unit: Mass / kg
- Amount rule: Record the net accepted physical gas transfer corresponding to the same service cohort, one kg per reference flow. Keep it distinct from the service and post the paired transfer only once in the linked material model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: air-products-ung-tolling-2024; holly-refinery-tolling-2015; unsd-cpc3-hydrogen

###### Separately accepted customer synthesis gas (`syngas_customer_transfer`)

This contextual row establishes an independently delivered stream for any justified shared-burden analysis.

- Selected flow: Accepted customer-owned synthesis gas
- Flow property / unit: Mass / kg
- Amount rule: Where a distinct accepted stream from the same foreground is measured, retain its pre-allocation quantity and separate handoff and specification evidence. Match the cohort and report the measured mass per reference flow as reconciliation context only.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: air-products-ung-tolling-2024; ec-environmental-footprint-2021

###### Customer return of off-spec hydrogen stream (`offspec_hydrogen_return`)

Identify the receiving customer and authorized return disposition for an off-specification transfer.

- Selected flow: Off-specification hydrogen gas returned as customer material
- Flow property / unit: Mass / kg
- Amount rule: Record only a documented off-specification transfer to customer custody. Keep it outside the service denominator. Reversal of a prior acceptance must point to the original event.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: holly-refinery-tolling-2015

##### Waste flows

###### Wastewater transferred to treatment (`treatment_wastewater`)

Identify the wastewater outflow and receiving treatment facility for a documented offsite handoff.

- Selected flow: Industrial process wastewater to treatment
- Flow property / unit: Mass / kg
- Amount rule: Where wastewater leaves the foreground for treatment, use the measured transferred mass and identify the receiving treatment process. Use a separate flow for any documented direct environmental discharge.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-environmental-footprint-2021

##### Elementary flows

###### Direct fossil carbon dioxide (`fossil_co2_to_air`)

This elementary flow covers direct release to the receiving air compartment documented for the foreground.

- Selected flow: Fossil carbon dioxide emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Use matched combined-stack fossil CO₂ for covered process and combustion releases. Add only independently supported nonoverlapping components for other outlets, sources or intervals.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-hydrogen-monitoring-2024

###### Direct fossil methane (`fossil_methane_to_air`)

Record the environmental release source and the reporting coverage separately from the natural gas input ledger.

- Selected flow: Fossil methane emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Use verified attributable fossil methane from a compatible combustion outlet or from a separately supported leak or vent. Cover each source and interval once. Keep upstream supply losses in the upstream dataset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-hydrogen-monitoring-2024; ec-environmental-footprint-2021

###### Direct combustion nitrous oxide (`combustion_nitrous_oxide_to_air`)

Include only for an evidenced relevant in-gate combustion unit with a verified emitted mass or a factor compatible with actual firing fuel, equipment, mode and control.

- Selected flow: Combustion nitrous oxide emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Verify the attributable emitted mass in kg for the matched cohort and divide by A once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-hydrogen-monitoring-2024; ipcc-stationary-fuel-2006; epa-ap42-natural-gas-combustion-supplement

###### Direct combustion carbon monoxide (`combustion_carbon_monoxide_to_air`)

Include material combustion carbon monoxide where the actual in-gate source and control state support a matching measurement or factor.

- Selected flow: Combustion carbon monoxide emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Verify the attributable emitted mass in kg for the matched cohort and divide by A once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: epa-ap42-natural-gas-combustion-supplement

###### Direct hydrogen release (`hydrogen_to_air`)

Report this elementary flow for actual in-gate environmental release supported by matched measurement or a verified source estimate.

- Selected flow: Hydrogen emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Use supported hydrogen mass from the final environmental outlet or leak. Follow reused, flared, treated, returned and separately accepted gas to its actual fate, and record atmospheric residual only where evidenced.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: uk-hydrogen-vent-evidence-2026; ec-environmental-footprint-2021

## 7. Allocation and Co-product Handling

### Attribution before partitioning

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | toll_hydrogen_conversion | Assign measured exclusive hydrogen and synthesis gas operations directly from the line, interval and meter attribution. Reconcile each common source to direct assignments and its shared remainder. With hydrogen as the only useful accepted output from the in-scope process, attribute the in-scope burdens to hydrogen, including material rejects and losses. Exclude unrelated gas trains where the operational perimeter and attribution can be demonstrated. | ec-environmental-footprint-2021; air-products-ung-tolling-2024 |
| a_shared_driver | toll_hydrogen_conversion | Where distinct customer-accepted synthesis gas shares a residual burden, partition that residual only with a measured burden-specific physical driver that has a documented causal relation to the shared load for both outlets over the same cohort. Evidence may be a matched trace of attributable utility demand that reconciles to the same shared utility meter. Record the driver units, outlet totals, joint remainder, both shares, sensitivity to justified variants and any discrepancy. Keep a material remainder unresolved if the causal evidence is insufficient. Toll fees, plant value, capacity commitments and universal product mass or energy shares lack a demonstrated causal basis here. | ec-environmental-footprint-2021; air-products-ung-tolling-2024 |
| a_single_count | toll_hydrogen_conversion | Treat the service and its hydrogen transfer as linked service and material descriptions of the same operation. Assign no separate co-product share to the hydrogen transfer, rejected gas, waste, routine losses or internal gas circulation. Only a separately documented accepted synthesis gas transfer is eligible within this scope. Exclude that transfer from the hydrogen denominator and retain both attribution totals before combining with upstream data. | ec-environmental-footprint-2021; air-products-ung-tolling-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

The following evidence ledgers define how to compile the site dataset. Each ledger retains original units, interval identifiers, corrections, and source provenance.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_title_gate | toll_hydrogen_conversion | Contract and acceptance controls | Executed agreement and release authorizations | Contract revision, parties, retained title, fee basis, named points, grade, specification revision, event identifier | Join effective contract and site handoff authorizations to meter and quality events | record | Contract change and each handoff | Effective terms over the full cohort | One site and customer contract | Match effective terms and one qualifying evidence chain per transfer | Agreement extract, authority record and traceable event links |
| cp_accepted_hydrogen | toll_hydrogen_conversion | Accepted mass and reversals | Transfer meter and product acceptance ledgers | Unique event and interval IDs, meter, original reading and unit, stream basis, grade, quality record, accepted status, reversal link, time zone | Verify metering and quality status for each first handoff, convert available standardized volume to mass on the matching documented basis and reconcile corrections | kg | Each interval and acceptance or reversal | Full cohort and linked adjacent adjustments | First site-to-customer custody point | Sum unique corrected net accepted hydrogen mass for the matched cohort | Meter calibration, accepted release record and reversible calculation trace |
| cp_feed_stock | toll_hydrogen_conversion | Feed, inventory and rework | Intake and stock ledgers | Intake meter and interval, owner, material and role, opening and closing positions, recirculation or rework ID, prior-period linkage | Reconcile feed entry, material role and carryover to site transfer and disposition records | kg | Each delivery or interval and cohort boundaries | Matching cohort plus carryover intervals | Site intake and identified intermediate stock | Attribute measured net quantities to the cohort and carry prior burdens once | Meter and stock extracts, documented discrepancy and issued correction |
| cp_utility | toll_hydrogen_conversion | Attributable utilities and physical driver | Utility meters and source records | Meter and coverage, interval, carrier, original units, source and electricity location, ownership, direct or shared tag, observed driver | Compare meter extracts with utility supply statements and line records, and reconcile site totals to exclusive and shared consumption | original unit per carrier | Each meter interval | Full cohort plus applicable service-related idle intervals | In-scope equipment and documented shared sources | Attribute each carrier in its native unit to the matched cohort before dividing by hydrogen mass | Calibration, common meter reconciliation and energy source proof |
| cp_firing_and_stack | toll_hydrogen_conversion | Feed, fuel, tail gas and actual outlet coverage | Line map, meters, firing logs and outlet reports | feed and fuel branches, tail gas origin and measured composition, supply, stock and nonburn dispositions, unit and stack IDs, active firing interval, fuel grade and heating value basis, duty and controls, species-specific stack coverage, concentration and matched exhaust volume and units | Reconcile conversion feed, onsite energy and actual firing. Use burner metering for evidenced active firing intervals only after reconciling downstream bypass, purge, returns and other nonburn paths. Tag direct monitoring by species, source, outlet and interval. | kg of fuel and species, reference m3 or MJ | Each firing or outlet interval | Matched cohort with relevant start, stop and idle periods | In-gate conversion and combustion units and final outlets | Actual burned quantity per stream and disjoint measured or calculated releases | Firing logs, gas specification, metering and stack coverage evidence |
| cp_syngas | toll_hydrogen_conversion | Separately accepted synthesis gas | Product meter and acceptance record | Distinct meter point, unique interval, measured amount and basis, specification, acceptance ID, customer title and destination | Link separately recorded product transfer to the defined contract and joint interval, distinguish internal transfers and confirm acceptance | kg | Each eligible interval and transfer | Only verified coincident joint operation | Eligible synthesis gas handoff at the same facility | Preserve separately accepted output before partitioning shared burdens | Meter and acceptance extracts and documented shared-load relation |
| cp_disposition | toll_hydrogen_conversion | Rejects, residuals and direct releases | Disposition, treatment and emissions records | Stream identity, originating event, measured amount and unit, accepted or reversed status, final destination and compartment, control, vent or leak ID, species and composition, gas quantity and state, evidence method, source and outlet coverage | Reconcile rejects and transfers against stock, treatment receipts and site emissions logs. Check overlap between meters and facility reporting | original unit per stream | Per event or site reporting interval | Matching cohort and documented residual handoffs | Attributable site streams and release sources | Group by individual stream and actual disposition. Trace each event once | Waste receipt, customer return, approved emissions record or documented information gap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_accepted_total | hydrogen_conversion_service, hydrogen_customer_transfer | A is the sum of unique first accepted transfer masses in kg after approved, traceable corrections. Exclude held, rejected and duplicate amounts. A must be positive before normalization. | cp_title_gate; cp_accepted_hydrogen; cp_feed_stock | A, net accepted kg for the cohort | air-products-ung-tolling-2024; holly-refinery-tolling-2015 |
| calc_meter_mass | hydrogen_customer_transfer, syngas_customer_transfer | If a validated mass record is unavailable, multiply the recorded standard volume by the verified mass density for the same stream on matching recorded reference conditions and composition basis. Preserve original quantities and resulting mass. An undocumented conversion leaves the amount unresolved. | cp_accepted_hydrogen; cp_syngas | verified mass in kg | holly-refinery-tolling-2015 |
| calc_shared_load | toll_hydrogen_conversion | For each evidenced joint residual, hydrogen share is its measured causal driver divided by the sum of both outlets' comparable driver quantities. Hydrogen-attributed burden is the direct hydrogen amount plus that share of the joint residual. Assign the complementary share to synthesis gas and reconcile both attributed totals to the original measured quantity. | cp_utility; cp_syngas; cp_feed_stock; cp_disposition | directly assigned and shared amounts by stream before normalization | ec-environmental-footprint-2021; air-products-ung-tolling-2024 |
| calc_fuel_fate | Feed, onsite fuel, reused tail gas and imported steam | Reconcile each supply to metered use branches, stock and disposition. Convert reference volume on matched stream composition and reference state for density, or on the disclosed calorific basis for energy. Count feed to conversion separately from fuel imported into the gate, including attributable nonburn losses. Trace any tail gas actually used in onsite firing back to original feed and preserve actual supplied and burned activity. Distinguish imported steam from onsite generation. Count upstream imported steam and the actual direct emissions from onsite steam generation once each for their respective supply. | cp_feed_stock; cp_utility; cp_firing_and_stack | Reconciled material roles, actual burned activity and heat provenance | epa-hydrogen-monitoring-2024; ipcc-stationary-fuel-2006 |
| calc_combustion_outlets | Onsite firing and common process stacks | Use one representative measured CO₂ total where process and combustion are combined at the same outlet and interval. For disjoint coverage use matched measurement or a supported calculation. In a carbon balance for emitted CO₂, trace fresh feed carbon, imported fuel carbon, stock change, output, physical capture transfers and non-CO₂ losses. Convert the supported atmospheric fossil carbon emitted as CO₂ by the molecular mass ratio and count reused tail-gas carbon only once. Quantify N₂O, methane and CO separately for actual evidenced applicable firing sources, using representative species mass or actual burned activity times a species factor compatible with fuel, unit, duty and control. Match gas grade, calorific and factor basis for conversions. Natural gas factors apply only to compatible natural gas firing. For other material local pollutants, verify the species or actual reporting basis. Resolve coverage by species, even when a common stack has CO₂ monitoring. | cp_firing_and_stack; cp_disposition; calc_fuel_fate | Emitted mass reconciled by species, outlet and interval | epa-hydrogen-monitoring-2024; ipcc-stationary-fuel-2006; epa-ap42-natural-gas-combustion-supplement |
| calc_vent_species | Actual vents, leaks and post-control residuals | Use verified species mass or multiply species concentration by matched net discharged volume for the same source and interval and convert to kg. For an independently verified net gas discharge, a matching species mass fraction may be applied. Trace gas sent to treatment, reuse or custody transfer and quantify only evidenced final environmental releases. Reconcile any overlap between direct monitoring and leak estimates. Preserve detection limits, unknown amounts and uncovered periods. | cp_disposition; cp_firing_and_stack; calc_fuel_fate | Actual hydrogen and fossil methane mass by source and species | uk-hydrogen-vent-evidence-2026; epa-hydrogen-monitoring-2024 |
| calc_service_intensity | toll_hydrogen_conversion | Divide each matched, attributed amount once by A. Retain each numerator unit and link the resulting per-kg value to the service output. Preserve physical transfers and allocation context as reconciliation information. | calc_accepted_total; calc_shared_load; cp_utility; cp_disposition; calc_fuel_fate; calc_combustion_outlets; calc_vent_species | stream-specific amount per 1 kg reference flow | ec-environmental-footprint-2021 |
| calc_stock_reconciliation | toll_hydrogen_conversion | Reconcile each stream's custody and stock across the measured perimeter. Where the site has compatible measurements, reconcile opening stock plus mass inputs against closing stock plus all measured mass outputs including residuals. Keep energy-only readings in the separate utility ledger. Trace internal recirculation to its original intake and carry forward prior-period stock with its burdens. Investigate any unexplained material discrepancy on the declared balance basis. | cp_feed_stock; cp_accepted_hydrogen; cp_syngas; cp_disposition | auditable stock and disposition reconciliation | epa-hydrogen-monitoring-2024; ec-environmental-footprint-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_contract | toll_hydrogen_conversion | Confirm customer title to feed and converted outputs, service fee, route and named transfer points for the same period. | Effective agreement excerpt, order and gate records |
| dq_cohort | hydrogen_conversion_service, hydrogen_customer_transfer | Check meter coverage, time-zone alignment, quality record and unique acceptance or reversal for each qualifying transfer. Keep the numerator, inventory and positive denominator on the same service cohort. | Joined register, calibrated meter record, acceptance evidence and matched stock and correction logs |
| dq_energy | toll_hydrogen_conversion | Disclose the carrier, actual utility source and time and geographical coverage. For purchased electricity retain the metered grid or supply region and support any contractual treatment with temporally and geographically applicable evidence under the governing study method. Reconcile generation and import boundaries to avoid counting both onsite energy and its fuel upstream as separate purchased supply. | Meter boundary, supply records, factor provenance and stated study method |
| dq_attribution | toll_hydrogen_conversion | Quantify and disclose direct, shared and unresolved amounts, coverage and uncertainty. Any material unsourced amount, unexplained balance discrepancy or unsupported shared allocation leaves the package incomplete. | Attribution reconciliation, tolerance rationale and sensitivity record |
| dq_inventory | toll_hydrogen_conversion | Use one physical identity and fate per inventory exchange. Match each modeled exchange to compatible native type, compartment, property and unit when preparing a native dataset. | Ledger and native exchange verification for each modeled row |

The public transactions establish applicability, ownership and metering context. Site-specific quantities, product grades, release performance, operating ranges, and typical environmental intensities are unavailable from these sources. Use the matched site records for the foreground quantities and acceptance thresholds. Label missing observations and keep them distinct from documented zero values.

## 9. Validation Rules

### Foreground dataset acceptance

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | toll_hydrogen_conversion | Treat a missing or inconsistent agreement, customer title, route or first custody gate as unresolved applicability. Exclude independently operating facilities and separately classified services. | unsd-cpc3-notes; air-products-ung-tolling-2024; holly-refinery-tolling-2015 |
| v_reference | hydrogen_conversion_service; hydrogen_customer_transfer | Require one service reference of 1 kg with the declared grade, first transfer, validated mass basis and linked customer acceptance. Reject a zero or negative denominator, duplicate acceptance, use of feed or synthesis-gas mass as a substitute, or an undocumented volume-to-mass conversion. Verify that reversing an event updates both linked descriptions. | holly-refinery-tolling-2015; air-products-ung-tolling-2024 |
| v_reconciliation | toll_hydrogen_conversion | Check same-cohort feed, gas transfers, resource and release records against their source boundaries and stock and residual ledgers. Require a justified reconciliation tolerance based on measurement coverage and uncertainty. A material unexplained variance, missing residual fate or unresolved shared quantity makes validation incomplete. | epa-hydrogen-monitoring-2024; ec-environmental-footprint-2021 |
| v_partition | toll_hydrogen_conversion | For a shared co-product burden, verify distinct synthesis gas acceptance, valid positive driver total, shares in the zero-to-one interval and conservation of the measured burden across direct and shared amounts. Compare against the recorded unpartitioned total. Check that the paired customer hydrogen transfer is excluded from the share calculation and carries no second service burden. | ec-environmental-footprint-2021; air-products-ung-tolling-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground service inventory for industrial hydrogen conversion of documented customer-owned natural gas at one site. |
| downstream_use | Link once to a customer hydrogen product system with separately identified upstream feed and downstream stages. |
| allowed_use | Site-specific inventory within the documented contract, route, grade, acceptance gate and matched period. |
| excluded_use | Commodity average or merchant hydrogen dataset, another gas or route, product-use or emissions certification, and comparisons that omit equivalent full-system boundaries. |
| required_metadata | Site and route, agreement and title, accepted grade and mass basis, transfer and time perimeter, energy source and geographical coverage, source datasets, co-product partition and waste destination. |
| required_quality_disclosure | Meter and acceptance coverage, conversion and boundary uncertainty, stock checks, direct and shared attribution, conditional absences, and unresolved exchanges or burdens. |
| update_trigger | Material change in title or contract scope, grade, handoff or measurement basis, utility sources or boundaries, shared-driver evidence, or waste destination. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF pages 473 and 478](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=478) | Division ownership and fee logic and scope of basic-chemical manufacturing services. |
| unsd-cpc3-hydrogen | official_guidance | [UNSD CPC 3.0 structure, subclass 34210](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/34210) | Identifies the physical hydrogen good separately within basic inorganic chemicals. |
| air-products-ung-tolling-2024 | literature | [Air Products and Chemicals, SEC correspondence, 8 April 2024, Key Terms of the Agreement](https://www.sec.gov/Archives/edgar/data/2969/000000296924000014/filename1.htm) | Primary evidence for UNG's title to materials and outputs, toll conversion by Air Products and the monthly fee in Qashqadaryo. |
| holly-refinery-tolling-2015 | literature | [Holly Energy Partners–Operating and applicable refinery owners, 2015 Master Tolling Agreement (Refinery Assets), `2.3 and Exhibit F](https://www.sec.gov/Archives/edgar/data/48039/000119312515364338/d36860dex102.htm) | Separate refinery transaction documenting retained material title and distinct metered feed and hydrogen delivery. |
| holly-refinery-amendment-2017 | literature | [Holly Energy Partners–Operating and applicable refinery owners, 2017 amendment, Exhibit C-1](https://www.sec.gov/Archives/edgar/data/48039/000004803917000026/amendmenttotollingagt-refi.htm) | El Dorado natural gas feed, hydrogen output and fee evidence from that separate agreement. |
| ec-environmental-footprint-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, sections 4.4 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | Evidence principles for energy provenance, separate inventory and subdivision or causal physical allocation. |
| ipcc-stationary-fuel-2006 | official_guidance | [IPCC 2006 Guidelines, Volume 2, Chapter 2 Stationary Combustion](https://archive.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf), §2.3.1 and Equation 2.3 | Actual burned fuel activity and compatible technology-specific greenhouse gas factors. |
| epa-ap42-natural-gas-combustion-supplement | official_guidance | [US EPA AP-42 §1.4 Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §§1.4.2–1.4.4 and Tables 1.4-1 and 1.4-2 | Conditional support for compatible natural gas equipment and mode only. Tail gas and mixed fuels need separate evidence. |
| uk-hydrogen-vent-evidence-2026 | official_guidance | [UK Low Carbon Hydrogen Standard, version 4](https://assets.publishing.service.gov.uk/media/69678bc53d6914d0c58d0d94/uk-low-carbon-hydrogen-standard-v4-january-2026.pdf#page=90), §10 and printed pp. 90–91 | Actual release and terminal fate for purification tail gas, vents and leaks. No regulatory threshold or generic emission amount is adopted. |
| epa-hydrogen-monitoring-2024 | official_guidance | [US EPA, Hydrogen Production, Subpart P information sheet, July 2024](https://www.epa.gov/system/files/documents/2024-07/ghgrp_subpartp_infosheet.pdf) | Pages 1–2 distinguish combined process and combustion CO₂ monitoring, process-only coverage and distinct stationary units. Inventory coverage follows actual emissions. |
