---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.refractory-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll manufacture of fired insulating firebrick

## 1. Scope and Applicability

Use this PCR for an independently identifiable processing fee for converting segregated, already-prepared clay-based refractory mineral feed into one declared grade of factory-fired insulating firebrick for civil industrial kilns or furnaces. The principal stock, work in process and resulting bricks remain in the customer's ownership throughout. Demonstrate qualified production using the order, custody trail, agreed grade and authorized release record. A manufacturer's receipt or possession of supplied materials on its own does not establish ongoing customer title or a processing fee.

The UNSD Division 88 note requires physical inputs held in another party's ownership, output outside the service provider's ownership, and valuation by service fee. The subclass refers to that note. The corresponding ISIC Rev. 4 activity includes refractory ceramic bricks as well as other refractory products. This method covers only the fired insulating brick route described here. Excluded routes include dense refractory brick, mortar and castables, fused and fibre refractories, ordinary non-refractory clay construction brick, handling of refractory metals, merchant manufacture or sale of bricks, stand-alone formulation trials, and downstream shipping, installation, lining service, repair and use. Exclude raw or incompatible feed, including mixed unidentified grades and waste-reprocessing feed, from this dataset.

RMS's sworn statement identifies actual toll production of shaped and unshaped refractories and describes a separate dispute involving rejected bricks. Coastal lists completed refractory toll projects. IntoCeramics describes processing customer-supplied ceramic materials and separately identifies refractory toll capabilities. These establish a commercial context. Use the actual order for fee, continuous title, accepted product and site inventory evidence. The Morgan product sheet illustrates civil industrial insulating grades and grade-specific properties. The EPA process description supports separating forming, drying, firing, cooling and finishing.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.refractory-product-manufacturing-services |
| classification_refs | See manifest and canonical classification mapping. |
| covered_products | Fee-based plant conversion of prepared customer-owned clay-based refractory mineral feed into one documented fired insulating firebrick grade for civil industrial kilns or furnaces. |
| excluded_products | Merchant refractory goods; dense bricks, castables, fibres and fused shapes; non-refractory construction bricks; refractory metals; formulation development; downstream lining and installation. |
| representative_product | Customer-owned bare fired insulating firebrick lot accepted at the plant under the contracted grade specification. |
| production_route | Segregated prepared-feed receipt and forming, factory drying and firing, cooling, any contracted finishing, inspection and first accepted net lot release. |
| market_state | Separately priced service delivered at release for customer collection under continuous customer title. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fee-based conversion of prepared customer-owned refractory feed to accepted fired insulating firebrick, grade declared. |
| How much | Service attributable to 1 kg net mass of bare fired and cooled brick at first accepted plant release. |
| How well | Meets the agreed grade, geometry and condition, with authorization against the applicable insulating and mechanical acceptance evidence. |
| How long or cycle | From documented custody receipt through the first authorized release of the corresponding fired and cooled lot. Record actual lot events and times. |
| reference_flow_link | `reference_product` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacturing service for fired insulating firebrick |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | plant and reporting period; paid order and continuous customer title to principal feed and work in process and finished bricks; prepared feed specification and lot identity; insulating grade and intended civil industrial application and geometry and acceptance specification; actual forming and kiln energy and any finishing route; first authorized release and calibrated net as-released mass; matched cohort and stock history; waste and residual destinations; custody movement and upstream responsibility; verification of compatible native service flow before exchange binding |

Declare each required qualifier in dataset metadata, process notes or the reference flow comment. The measured brick mass is the basis for quantifying the service. Use one reference service output and separately record the customer material movements. Before binding a native exchange, verify that the service flow supports the cited mass property and kg unit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_mass | reference_product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated scales or traceable net weighing records for the same accepted and cooled release lot. Subtract carriers and packaging using measured tare. Record as-released condition and use brick counts only to reconcile the lot. Exclude held, rejected or destructively tested bricks and do not replace mass with nominal dimensions, density or billed quantity. |
| electric_energy | forming_electricity, kiln_electricity, release_electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | Preserve raw interval kWh readings. Apply 1 kWh = 3.6 MJ once and reconcile overlapping meters. Before binding a native exchange, verify the supply geography, voltage and supported native property. If the native flow exposes only Net calorific value, require a documented and verified mapping that preserves that native property and reconciles its amount to metered electrical energy. Shared MJ units alone do not establish compatibility. |
| gas_energy | kiln_natural_gas | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | Report total delivered fuel energy on a declared net or gross basis. Retain delivered volume, metering conditions, correction and contemporaneous supplier calorific value with its basis. Multiply corrected volume by that value in consistent units. Where directly billed energy is available, reconcile on the same basis and use one total. Keep net and gross energy separate unless a documented conversion puts them on a common basis. Verify the native gas flow property and its energy basis before binding a native exchange. |
| condition_basis | prepared_feed, unused_feed_return, green_reject, fired_reject, fired_grindings, captured_mineral_dust | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Declare the condition of each weighed stream. Retain wet masses and measured moisture for like-basis stock comparisons. For stock closure, convert metered added water volume to mass using documented density on the measured basis. Reconcile added and evaporated water separately from feed transformation losses. Investigate unexplained residuals and do not treat a brick mass difference as an air emission. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified, already-prepared clay-based refractory mineral feed received in segregated customer-owned lots under a paid work order. |
| starting_condition_role | Customer material entering the foreground in the provider's custody, with upstream burdens assigned to the customer product model. |
| product_classification_scope | Refractory insulating firebrick manufactured under continuous customer title and a distinct production fee. |
| recursive_input_rule | Record the actual feed and any independently verified upstream treatment in customer-side composition. Keep permitted within-order WIP and rework as internal transfers. Never use the current service to supply itself. |
| upstream_dataset_requirement | Link compatible suppliers of provider energy, consumables, water and external treatment. Link customer feed production and inbound transport once in the customer brick product system. |
| disclosure | Record order and title, material state, lot and release gate, site and dates, provider load boundary, residual endpoints and owner responsibilities. |

### Boundary rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| custody_and_cut | fee order and lot | Start at documented receipt of identified prepared feed. Include custody handling, any in-scope conditioning, forming, drying, firing, cooling, contracted finishing, first quality release and attributable cleanup and residue handling. End production at first authorized accepted net release before downstream packing or dispatch. Retain the linked custody return or collection receipt without extending the gate. | `unsd-cpc-3-0-2025`, `intoceramics-toll`, `epa-refractory-ap42` |
| qualified_release | fired bricks | Trace feed issue, formed lot and kiln lot to the authorized release and match grade, finish, visual and dimensional checks. Use contracted insulating and mechanical criteria such as density, thermal performance and strength where required. A traceable lot result or factory-control record valid for the grade and lot may support a check. Segregate holds, failures, downgraded units and destructive samples. | `rms-sworn-statement-2024`, `morgan-jm-ifb-2025` |
| external_and_internal | foreground exchanges | Tag each feed, addition, utility, release and residual with its site, lot and basis. Keep eligible same-grade rework and interstage moves in the physical ledger and cancel them once on consolidation. Account for captured material sent to treatment and for each actual release after controls separately. Keep supplier production, direct plant releases and external treatment distinct. | `epa-refractory-ap42` |
| upstream_custody | feed and brick return | Quantify receipts and physical returns independently of the service flow. Assign customer feed and inbound transport upstream once when composing the customer brick product model. If the native service graph cannot preserve the ownership and burden distinction, retain custody legs in a linked ledger instead of adding a service inventory supplier or a market product output. | `unsd-cpc-3-0-2025` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| receipt_form | Segregated receipt and forming | required | From verified receipt of prepared feed through forming and handoff of traceable green lots. | Custody, forming and attributable cleanup | per 1 kg reference flow |
| fire_cool | Drying, firing and cooling | required | From green lot entry to correctly identified cooled fired lot. | Thermal conversion and actual releases | per 1 kg reference flow |
| finish_release | Finishing, inspection and accepted release | required | Inspect every lot and include any finishing required for the contracted grade before release. | Quality disposition, measured service and custody return | per 1 kg reference flow |

Use retrospective operating and quality records for inventory accounting. Keep formulations and machine settings outside the inventory specification. Use only the atomic exchanges that apply to the observed route. Record quantities by resource, species, medium and destination. The listed utility, release and residue rows guide collection. If the plant record establishes an additional exchange, add a separate identity-verified row or retain an open identity gap for that exchange. An absent measurement or diagnosis of source is incomplete evidence. Document a demonstrated absence separately.

### Process: Segregated receipt and forming (`receipt_form`)

#### Inputs

##### Product flows

###### Prepared clay-based refractory batch (`prepared_feed`)

Separate the physical customer receipt from materials purchased and consumed by the processor.

- Selected flow: Prepared clay-based refractory batch
- Flow property / unit: Mass / kg
- Amount rule: Measure received net mass for the segregated customer lot and record incoming condition. Maintain custody and upstream burden separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `intoceramics-toll`

###### Grid electricity for forming (`forming_electricity`)

The forming load can share a meter with stock handling and dust extraction.

- Selected flow: Grid electricity for forming
- Flow property / unit: Energy / MJ
- Amount rule: Use recorded, nonoverlapping grid loads for receiving, forming, handling and their cleanup.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

###### Mains water for forming (`conditioning_water`)

This input represents water retained in or added to the batch during conditioning.

- Selected flow: Mains water for forming
- Flow property / unit: Volume / m3
- Amount rule: Measure actual mains water added during in-scope conditioning where used. Count cleaning water separately when it has separate records and purpose.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

#### Outputs

##### Product flows

###### Unused prepared clay-based refractory batch (`unused_feed_return`)

A documented return can close an unused portion of a received lot.

- Selected flow: Unused prepared clay-based refractory batch
- Flow property / unit: Mass / kg
- Amount rule: Weigh net unused stock physically returned under customer title. Unreturned stock stays in the period closing inventory.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`

##### Waste flows

###### Discarded unfired insulating firebrick (`green_reject`)

This waste leaves before firing and may have a different water content from fired waste.

- Selected flow: Discarded unfired insulating firebrick
- Flow property / unit: Mass / kg
- Amount rule: Weigh externally discarded green material at recorded condition after deducting amounts that remain in stock or rework.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

##### Elementary flows

###### Particulate matter PM10 to air from forming (`forming_pm10`)

The source boundary is actual forming air discharge after controls where fitted.

- Selected flow: Particulate matter PM10 to air from forming
- Flow property / unit: Mass / kg
- Amount rule: Use monitored or site-validated emitted PM10 after applicable capture, by source. Do not add the same fraction to an overlapping total particulate amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

### Process: Drying, firing and cooling (`fire_cool`)

#### Inputs

##### Product flows

###### Natural gas supplied for thermal operations (`kiln_natural_gas`)

Apply the supply and firing rules in Section 8. Retain the matched kiln gas supply separately from actual fired activity and documented noncombustion losses.

- Selected flow: Natural gas supplied for thermal operations
- Flow property / unit: Energy / MJ
- Amount rule: Include gas supplied to the matched drying or firing equipment if used, from metered energy or corrected volume and supplier calorific evidence.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

###### Grid electricity for thermal operations (`kiln_electricity`)

Use the actual circuit boundaries serving the thermal equipment and auxiliaries.

- Selected flow: Grid electricity for thermal operations
- Flow property / unit: Energy / MJ
- Amount rule: Use matched electrical loads for drying, firing, cooling and emission control where grid electricity is used.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

#### Outputs

##### Waste flows

###### Captured dry mineral filter dust from ordered production (`captured_mineral_dust`)

The physical capture is a managed material stream routed outside the plant.

- Selected flow: Captured dry mineral filter dust from ordered production
- Flow property / unit: Mass / kg
- Amount rule: Weigh mechanically captured dry mineral filter dust attributable to the order and sent to external treatment. Include each contributing stage in the collection ledger without repeating the same capture.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

##### Elementary flows

###### Particulate matter PM10 to air from thermal operations (`kiln_pm10`)

Match any dryer and kiln source reports to the monitored thermal stages.

- Selected flow: Particulate matter PM10 to air from thermal operations
- Flow property / unit: Mass / kg
- Amount rule: Use measured or site-validated post-control emissions for the measured size fraction. Identify the part of the thermal equipment each record covers.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

###### Nitrogen oxides to air as NO2 equivalent (`kiln_nox`)

Report the measured category with its original analyte and convention.

- Selected flow: Nitrogen oxides to air as NO2 equivalent
- Flow property / unit: Mass / kg
- Amount rule: Use documented measured or site-calculated emitted nitrogen oxides on the reported NO2-equivalent basis; verify native compatibility with the reported basis.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

###### Carbon monoxide to air (`kiln_co`)

Combustion monitoring may identify carbon monoxide separately from other gases.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use matched emitted carbon monoxide mass where evidenced, on its own reporting basis.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

###### Fossil carbon dioxide to air (`kiln_fossil_co2`)

Keep fossil fuel carbon and independently evidenced fossil organic feed carbon traceable. Report verified mineral carbonate and biogenic feed emissions separately where present. A combined stack reading does not identify carbon origin. Retain its unassigned portion in the monitoring ledger as an unresolved amount.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use validated fossil carbon dioxide mass derived from the applicable site monitoring or site-specific measured fuel and carbon evidence. Avoid duplicating fuel and stack totals.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

###### Biogenic carbon dioxide to air (`kiln_biogenic_co2`)

The origin of carbon from any organic component requires independent production evidence.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Report only where site records establish directly released carbon dioxide attributable to biogenic feed carbon. Keep provenance of feed transformation and fossil sources distinct.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

###### Sulfur dioxide from refractory kiln operations to air (`kiln_so2`)

Include measured post-control sulfur dioxide where the actual fuel or refractory charge contributes sulfur. Where separately justified, use a site sulfur balance accounting for retention in product or captured material and other sulfur pathways. Keep fuel and feed contributions distinct without counting a covered stack total again. Do not treat all sulfur in the incoming charge as emitted sulfur dioxide.

- Selected flow: Sulfur dioxide from refractory kiln operations to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_kiln_species`
- Sources: `epa-refractory-ap42`

###### Methane from natural gas firing to air (`kiln_ch4`)

Use for substantiated methane from actual gas firing. Include burner exhaust methane during matched start-up or shutdown firing when covered by evidence. Do not include separate upstream supply losses or site purges in combustion emissions. Match measurement or factor to the fuel, device and operating state.

- Selected flow: Methane from natural gas firing to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_kiln_species`
- Sources: `epa-natural-gas-ap42`; `ipcc-stationary-combustion-2006`

###### Nitrous oxide from natural gas firing to air (`kiln_n2o`)

Use for substantiated nitrous oxide from actual gas firing. Match the test or applicable factor to installed equipment, duty and controls. A total nitrogen oxides result, including one expressed as NO2 equivalent, provides no N2O quantity.

- Selected flow: Nitrous oxide from natural gas firing to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass per 1 kg reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_kiln_species`
- Sources: `epa-natural-gas-ap42`; `ipcc-stationary-combustion-2006`

###### Hydrogen fluoride to air (`kiln_hf`)

Check feed-related fluoride findings and the measured chemical species before reporting.

- Selected flow: Hydrogen fluoride to air
- Flow property / unit: Mass / kg
- Amount rule: Apply only where source records identify emitted hydrogen fluoride. Preserve the reported species basis; a total fluoride result alone does not verify this identity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

### Process: Finishing, inspection and accepted release (`finish_release`)

#### Inputs

##### Product flows

###### Grid electricity for finishing and inspection (`release_electricity`)

Where finishing is required, measure it through the accepted gate together with other attributable inspection and handling loads.

- Selected flow: Grid electricity for finishing and inspection
- Flow property / unit: Energy / MJ
- Amount rule: Record attributable grid electricity for contracted finishing, inspection, handling and cleanup not already metered in another stage.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

#### Outputs

##### Product flows

###### Toll manufacturing service for fired insulating firebrick (`reference_product`)

The quantitative reference is the accepted service measured by the mass it delivers.

- Selected flow: Toll manufacturing service for fired insulating firebrick
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`

###### Accepted bare fired clay-based insulating firebrick (`accepted_brick_return`)

The processed bricks remain customer property at the gate and in the documented return.

- Selected flow: Accepted bare fired clay-based insulating firebrick
- Flow property / unit: Mass / kg
- Amount rule: Record the physical custody return separately and link it to the matching accepted lot. No merchant output or product credit arises from this movement.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`

##### Waste flows

###### Discarded fired insulating firebrick (`fired_reject`)

Quality failure and destructive testing create separate dispositions before authority to release.

- Selected flow: Discarded fired insulating firebrick
- Flow property / unit: Mass / kg
- Amount rule: Weigh irrecoverable fired rejects and fired test pieces actually discarded. Use documented destinations and keep held stock or customer returns separate.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `rms-sworn-statement-2024`

###### Discarded solid fired firebrick grindings (`fired_grindings`)

Only solid grindings of fired ceramic leave in this waste stream.

- Selected flow: Discarded solid fired firebrick grindings
- Flow property / unit: Mass / kg
- Amount rule: Weigh actual dry solid grindings separated in finishing and sent to treatment. Filter capture and post-control air releases are separately accounted.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

##### Elementary flows

###### Particulate matter PM10 to air from finishing (`finish_pm10`)

Use the declared discharge medium and the measured particle-size fraction.

- Selected flow: Particulate matter PM10 to air from finishing
- Flow property / unit: Mass / kg
- Amount rule: Use measured or site-validated emission mass for the declared particulate fraction from finishing after controls, where present.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-refractory-ap42`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| assign_direct | site, order and lot | Use exclusive order meters and issue records where available. Reconcile totals over the same windows as production, including start-up, standby and cleanup attributable to the order. Failed passes and repeat firing remain in the causal order or demonstrably matched cohort. | `epa-refractory-ap42`, `rms-sworn-statement-2024` |
| allocate_shared | shared dryer, kiln and support loads | Separate equipment and intervals before allocation. For each inseparable pool use a documented physical driver tied to the load, such as metered branch use or occupied kiln carrier area-time validated against equipment logs for comparable cycles. Include all co-loaded cohorts in that pool, including attempts subsequently rejected. Reconcile shares to the meter and test sensitivity where material. Unsupported or incompatible pooled production leaves inventory incomplete. | `epa-refractory-ap42` |
| resolve_residuals | rework, reject and custody return | Trace each disposition. Internal recovery within the qualified order has no external exchange. Record a customer return as a custody leg. Record documented treatment of discarded material with its actual destination and without avoided-product credits. A separate sale or recovery product requires a study-specific review of multifunctionality and falls outside this single-output profile. | `unsd-cpc-3-0-2025`, `rms-sworn-statement-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | receipt_form | Customer feed and returned stock | order_and_stock_ledger | order and fee line; title terms; feed grade and lot; moisture and condition; scale ID and net mass; receipt, issue, return and WIP IDs and times | Compare the executed order and processing invoice with custody receipts, segregated issue and return weights and opening and closing counts and weights. | kg | each movement and period cut | before intake through matching acceptance, stock carryover and custody disposition | segregated stock, forming lines and order ledger | Match movement IDs to the cohort; net out internal transfers only on consolidation. | signed ownership and fee records, scale checks and reconciled stock history |
| cp_form | receipt_form | Forming materials, utility and residues | production_meter_and_material_log | input batch and green lot IDs; potable water increments and measured mass basis; electric interval readings; green lot and reject weights; captured and released dust records; equipment and cleanup | Join work-order issue records to scales and submeters for the forming and cleanup window; preserve actual moisture and destinations of removed material. | kg, m3, kWh, MJ | each lot and meter interval | receipt and forming through green lot handoff, with cleanup attributed to the same order | forming equipment, relevant utility meters and capture points | Sum nonoverlapping resource increments by cohort; retain returns, green rejects and internal moves as distinct dispositions. | calibration, work-order joins, material ledger and discharge evidence |
| cp_kiln | fire_cool | Drying and firing energy | thermal_campaign_and_meter_log | dryer and kiln IDs; timestamps; carrier and loading links; green and fired lot IDs; electricity; gas raw and corrected volume, metering conditions, correction, supplier heating value and its net or gross basis, and directly billed energy and its basis where available; control device state; shared-load driver | Join metered values, supplier energy statements and historic equipment records to each actual lot window, including relevant start-up, standby and repeat passes. | kWh, m3, MJ, h | each run and meter interval, energy quality per supplier period | all recorded load, heating and cooling intervals and any causally attributable idle intervals | dryers, kilns and associated cooling and control loads | Resolve overlapping meters and allocate shared loads in the measured window. | meter calibration and dated supplier energy values, lot and loading records |
| cp_release | finish_release | Accepted service output, finishing resources and residuals | scale_quality_and_disposition_register | work order; cohort and grade; kiln and released lot IDs; release timestamp and authorization; inspection basis and results; gross and tare; test and reject mass; finish electricity; stock and return document | Use calibrated net lot weights following cooling and required finishing. Link signed acceptance, reject disposition and any custody return. Reconcile finish energy and distinguish destructively tested pieces. | kg, kWh, MJ | each lot, meter interval and disposition | cooled lot through first accepted release, finishing cleanup and documented residual or custody closure | finishing and inspection operation, scales and hold/release area | Use each eligible first-release net mass once; keep all failed inputs within the matched cohort. | scale and QC records, release authorization and reject/return receipts |
| cp_kiln_species | fire_cool | Kiln fuel activity and emission coverage | Burner, fuel and outlet coverage register | Asset; meter and interval; fuel state and corrected quantity; ignition, firing, low fire and shutdown logs; unused gas fates; fuel specification and origin; heating-value basis; feed lot and composition where relevant; stack source and controls; sampled species, original gas basis, concentration and volume or validated mass; factor applicability and background process boundary | Link metering to actual fuel-fired intervals and retain test, instrument and coverage records. Document fuel and feed at the same operations and assign shared quantities only with causal evidence. | kg of emitted substance, original fuel units, MJ and hours where used | By operating interval and representative monitoring window | Matched thermal campaign through startup, operation, shutdown and attributable rework | Actual dryer/kiln, defined burner, treatment and discharge points | per 1 kg reference flow | Meter and operating records, laboratory or verified source evidence, coverage and factor source readback |
| cp_emissions | fire_cool | Actual plant emissions and captured material | monitoring_and_discharge_register | source and control state; species or fraction; reporting basis; sample windows; concentration and exhaust flow or recorded emitted mass; detection limits; captured dust weight and disposition | Use plant monitoring, source tests or traceable site-specific mass calculations with documented composition and representativeness. Link the actual point, measured interval and applicable process. | kg; original instrument units retained | each monitored interval or documented source test and capture removal | matched operations, with coverage gaps and extrapolation intervals identified | relevant forming, drying, firing, cooling or finishing outlets and controls | Calculate each source separately; allocate only the matched time and load. Keep captures separate from releases and non-detects distinct from zero. | source and laboratory reports, coverage and basis checks, capture and disposal records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_release_mass | reference_product | Let A be the sum of gross mass less measured tare for unique, authorized first releases of eligible bare bricks. Use only matched events and require A > 0. | cp_release; cp_custody | A in kg as released | `morgan-jm-ifb-2025`, `rms-sworn-statement-2024` |
| calc_cohort_balance | customer material and WIP | Reconcile opening stock plus receipts and documented additions with closing stock, material released, stock returned and actual removed residues. Match state by stage and retain wet and dry diagnostics. Record evidenced evaporation and feed transformation losses separately, with uncertainty. For crossing periods, retain lot burdens in WIP and release them only with their completed cohort. A partial shipment or partial acceptance qualifies as a separate cohort only if its stock movements and causal loads can be matched independently. A closed failed order without accepted output cannot produce a normalized dataset; retain its failed-service records and causally related retry burdens. | cp_custody; cp_form; cp_kiln; cp_release; cp_emissions | reconciled stage balances and unresolved discrepancy | `epa-refractory-ap42` |
| calc_shared_pool | separately metered utility or discharge pool | Multiply the recorded pool total by the order's physical driver divided by the sum for all included orders during that interval. Direct quantities bypass pool allocation. Check shares reconcile and never count a submeter value twice. | cp_form; cp_kiln; cp_release; cp_emissions | service-attributed raw amount by flow | `epa-refractory-ap42` |
| calc_air_mass | each emitted species or fraction | Preserve validated reported mass where available. Otherwise sum measured concentration times matched exhaust volume using compatible reporting conditions and units. Use only a documented representative interval and disclose missing or estimated coverage. Track fossil fuel and feed carbon separately when reported on comparable bases. | cp_kiln; cp_emissions | emitted mass by species, source and origin | `epa-refractory-ap42` |
| calc_active_kiln_fuel | Fired activity and supply coverage | Reconcile fuel supplied to each dryer or kiln by metered interval and burner state. Use the actual fuel fired as activity for combustion factors, including attributable ignition, low fire, hot holding and shutdown only while fuel is fired. Keep unburned purges, vents and supply leaks outside the combustion activity and account for their verified fate separately. Retain original fuel volume or mass, reference conditions, measured gas composition and carbon origin, and the matching net or gross heating value if converted to energy. When separately reporting foreground burner emissions, link fuel supply to the site inlet using a dataset that excludes the same combustion. If a compatible fuel-use dataset includes the operation, document exactly which device, intervals and exchanges it covers and omit duplicate foreground amounts for those emissions. Recovered heat is internal. | cp_kiln; cp_kiln_species | Matched fuel activity and supply or use coverage by asset and interval | `epa-refractory-ap42`; `epa-natural-gas-ap42`; `ipcc-stationary-combustion-2006` |
| calc_kiln_species_coverage | Additional kiln species and outlet coverage | Prefer validated post-control emitted mass for each species at the actual outlet. Otherwise multiply representative, compatible stack concentration by exhaust volume for the same interval after aligning units, gas reference conditions and wet/dry, oxygen or dilution basis. If measurement does not cover a combustion contribution, use actual fired activity multiplied by a documented applicable species-specific factor. Match fuel and burner or kiln design, duty, control and factor basis. Use kg per matching fuel unit or kg per energy unit with consistent net or gross basis. Apply source-specific uncertainty to extrapolated operation. Treat combined-stack mass as the total for its covered species and interval. Add separately estimated burner or feed contributions only for demonstrably uncovered sources or periods. Do not infer a release from material use, an unmatched factor, an unexplained balance, or a non-detect. Disclose applicable flows with missing coverage as unresolved. | cp_emissions; cp_kiln_species | Source- and interval-matched emitted mass in kg and uncovered amounts | `epa-refractory-ap42`; `epa-natural-gas-ap42`; `ipcc-stationary-combustion-2006` |
| calc_normalize | all inventory rows | Divide each cohort-attributed external exchange by A to express it per 1 kg reference flow. The reference service is 1 kg. Custody masses can use the same denominator for disclosure while remaining separate from service-attributed exchanges. | calc_release_mass; calc_shared_pool; calc_cohort_balance; calc_air_mass | resource, emission and residual coefficients per 1 kg reference flow | `unsd-cpc-3-0-2025`, `epa-refractory-ap42` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| qa_title_cut | applicable order | Demonstrate fee and uninterrupted customer title through the physical release state. Show the agreed grade, actual receiving site and authorized release. | Executed contract, processing invoice, receipt and disposition records. |
| qa_cohort | matching and balances | Reconstruct opening and closing stock, each lot link, all passes, terminal dispositions and both elapsed and reported meter periods. Compare closure against a documented uncertainty or reconciliation tolerance and resolve material discrepancies. | Signed stock and quality ledgers, calibration and matched cohort report. |
| qa_utilities | energy and water | Preserve original meter readings and all conversions, including gas supplier basis, actual meter intervals, load drivers and inventory provider geography. | Interval exports, supplier evidence, driver records and boundary reconciliation. |
| qa_releases | emissions and treatment | Report detection limits, media, source conditions, coverage, residual classification and actual destination. Distinguish missing, non-detect and verified zero. Explain any applicable inventory gap. | Monitoring reports, layout or source log, waste transfer and treatment confirmations. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_service | scope and reference | Reject this PCR's application if the order lacks evidence of a distinct processing fee, prepared-feed segregation, continuous customer ownership, eligible fired insulating grade or the declared factory gate. Require the exact reference amount, unit and basis, and one qualified service output. | `unsd-cpc-3-0-2025`, `unsd-isic-2391`, `intoceramics-toll`, `morgan-jm-ifb-2025` |
| verify_gate_mass | accepted cohort | Check that every included release is unique and has positive, finite net mass at the declared condition. Match grade, kiln and inspection records. Require positive cohort mass A, measured tare and evidence that holds, repeats, rejects and samples are not added to the output. | `rms-sworn-statement-2024`, `morgan-jm-ifb-2025` |
| verify_kiln_source_coverage | Kiln emissions and source boundary | Check device and interval coverage, fuel fired versus separately evidenced noncombustion fates, test or factor applicability and unit conversion. Verify combined exhaust and fuel supply/use linkage without duplication. Keep unresolved origin or release coverage visible. | `epa-refractory-ap42`; `epa-natural-gas-ap42`; `ipcc-stationary-combustion-2006` |
| verify_matching | inventory and normalization | Verify the receipt-to-release and WIP joins, offsite fates, interval reconciliation, fuel basis, nonoverlapping energy, causal allocations and common denominator. Require finite nonnegative quantities in each stated direction or evidence of absence. Unresolved balance, monitoring or allocation gaps make the result incomplete. No universal yield, energy or release limits are supplied. | `epa-refractory-ap42` |
| verify_identity | exchange binding | Separately verify the qualified service flow, its property and kg compatibility and each applied exchange identity, native property and provider or receiving compartment. Disclose unresolved exchange identities and keep the affected native bindings open. Preserve separate physical custody and consumed provider resources. | `unsd-cpc-3-0-2025`, `epa-refractory-ap42` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset for a documented, comparable toll conversion service after data quality and identity checks. |
| downstream_use | Compose a compatible customer product model by linking the processing service once and adding the customer feed production and inbound transport once. |
| allowed_use | Same kind of prepared feed, civil industrial insulating brick grade, route, factory release basis and continuous customer title. |
| excluded_use | Bricks sold by a merchant manufacturer, other refractory or construction products, lining installation, operational performance and any release mass taken from holds or failed lots. |
| required_metadata | Plant, study period, feed and grade, executed contract and custody, release basis, normalization and link to customer material ledger; declare equipment and carriers at the level needed to interpret measured inventory. |
| required_quality_disclosure | Actual representativeness, utility and emission coverage, shared load choices, calibration and uncertainty, WIP and loss closure, residual destinations, source limits and outstanding identity or provider gaps. |
| update_trigger | Changes to title, order, customer feed and grade, process or energy mix, gate, metering coverage, treatment or native identity/provider. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 479, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Division 88 fee, input and output ownership conditions and refractory service subclass. |
| unsd-isic-2391 | official_guidance | UN Statistics Division, ISIC Rev. 4, manufacture of refractory products, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2391 | Industrial classification includes refractory ceramic bricks and shows why the method is narrower than the entire activity. |
| rms-sworn-statement-2024 | literature | Refractory and Metallurgical Solution, sworn statement in business rescue annexures, §§ 7.1–7.4, https://rmsolution.co.za/wp-content/uploads/2024/02/Annexures.pdf | Historic actual shaped and unshaped refractory tolling and a separate account of rejected brick. Lacks a verified insulating brick grade, stock title terms and quantitative inventory. |
| coastal-toll-projects | literature | Coastal Consulting & Products, Projects Completed, https://coastalrefractories.com/projects/ | Three completed refractory industry toll cases. No disclosed matching brick grade or title terms. |
| intoceramics-toll | literature | IntoCeramics, Toll Manufacturing Services, https://www.intoceramics.com/innovation-center/toll-manufacturing/ | Provider explicitly offers to process customer-supplied materials; verify the actual order's price and title. |
| intoceramics-refractory | literature | IntoCeramics, Industrial Ceramics & High-Temperature Materials, https://www.intoceramics.com/industries-served/industrial-ceramics-high-temperature-materials/ | Current refractory applications and ceramic toll capability, with forming, drying and firing context. |
| morgan-jm-ifb-2025 | literature | Morgan Advanced Materials, JM Insulating Firebrick Series, 1 January 2025, pp. 1–2, https://www.morgantechnicalceramics.com/media/5beap13n/jm-ifb-series_eng.pdf | Grade, industrial use, dimensions and performance evidence examples. No toll contract or transferable inventory values. |
| epa-natural-gas-ap42 | official_guidance | [US EPA, AP-42 §1.4 Natural Gas Combustion, corrected October 2026, §§1.4.1–1.4.2 and Tables 1.4-1–2](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf#page=7) | Combustion species and factor basis by source and control. Document source applicability before use. Boiler factors alone do not establish kiln values. |
| ipcc-stationary-combustion-2006 | official_guidance | [IPCC 2006 Guidelines, Volume 2, Chapter 2, §§2.3.1–2.3.3](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf#page=11) | Supports fuel activity and applicable species-specific factors on compatible bases. No national default is adopted as a kiln-specific value. |
| epa-refractory-ap42 | official_guidance | US EPA, AP-42 § 11.5 Refractory Manufacturing, §§ 11.5.1–11.5.2 and Figure 11.5-1, https://www.epa.gov/sites/default/files/2020-10/documents/c11s05.pdf | Route and sources of process and combustion releases. Use to identify what to collect from current site records. No generic factors are adopted. |
