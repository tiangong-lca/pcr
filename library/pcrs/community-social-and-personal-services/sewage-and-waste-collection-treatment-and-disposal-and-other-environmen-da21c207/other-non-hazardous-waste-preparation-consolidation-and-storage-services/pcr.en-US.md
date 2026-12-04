---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-non-hazardous-waste-preparation-consolidation-and-storage-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Noncompacting transfer of mixed municipal residual waste

## 1. Scope and Applicability

Apply this PCR to a paid fixed-facility service that accepts one declared ordinary nonhazardous mixed municipal residual waste stream from inbound carriers, receives it on an indoor tipping floor, holds it briefly as needed, and consolidates it into outbound loads without deliberate compaction or material transformation. The service starts with the facility operator's attributable gate and acceptance activity and ends at the first documented, weighed release to an authorized outbound carrier or an independently recorded transfer to the haul operation of the same provider. Verify the eligible stream and facility route against the site authorization, service order or tariff, and period operating records.

The service is a narrower case of CPC 3.0 94319, which also covers other preparation, consolidation and temporary storage of nonhazardous waste. CPC 94313 covers preparation, consolidation and storage of designated nonhazardous recyclables, including dry recyclables. Residential pickup is 94231 and other general pickup is 94239. Exclude separately collected organics, recyclables, bulky and construction waste streams, hazardous and clinical waste, outdoor or direct-drop routes without an indoor tipping-floor stage, compacting, baling, sorting for recovery, treatment, transport beyond the release gate and final disposal. Record nonhazardous admission exceptions only as evidence and attributable facility activity. CPC establishes the classification distinction. EPA describes the noncompacting transfer route. Olathe's approved bundled agreement documents paid facility consolidation and an outgoing scale-ticket basis, while the operator's own records establish which route and loads actually qualify at the modeled site.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-non-hazardous-waste-preparation-consolidation-and-storage-services |
| classification_refs | CPC 3.0 94319, narrower scope |
| covered_products | Paid preparation and consolidation of one declared nonhazardous mixed municipal residual waste stream at a fixed indoor noncompacting tipping-floor station, through first authorized weighed outbound release |
| excluded_products | Pickup, separate recyclable preparation, recovery, deliberate compaction or transformation, onward haul, treatment and final disposal |
| representative_product | Completed consolidation and transfer at the declared facility for the accepted waste stream |
| production_route | Facility gate acceptance, indoor tipping-floor receipt and temporary stock, consolidation, outbound weighing and authorized release |
| market_state | Delivered facility service for the eligible mass released through the outbound gate under the service agreement |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed noncompacting transfer service for the declared mixed municipal residual waste stream |
| How much | 1 kg of qualifying consolidated waste by net wet mass at the first authorized outbound release |
| How well | Document an eligible accepted origin, indoor noncompacting route, matched net outbound weight and authorization and custody records for the released portion |
| How long or cycle | A declared facility and service cohort covering intake, storage and consolidation through outbound release or documented exception disposition, with opening and closing stocks traced |
| reference_flow_link | `residual_transfer_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Noncompacting transfer of mixed municipal residual waste |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Facility and authorization; service order or tariff and eligible waste specification; indoor tipping-floor route and absence of deliberate compaction; observation period and cohort closure; net wet weighing and scale uncertainty; inbound to outbound and stock linkage; outbound authorization and custody or operational handoff; title if applicable; exception and actual outlet coverage; utility and asset attribution |

Declare these qualifiers in the dataset metadata or linked process and reference-flow records. The served kilograms quantify a product exchange for the service. The physical waste crossing each gate remains a distinct waste exchange. Record who holds custody and, where relevant, when ownership transfers under the actual agreement. Either can differ from weighing and from the payer's identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | outbound service and physical waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use net wet mass as released, including moisture and ordinary bags transferred with the waste. Subtract a measured empty weight or verified current tare for the same vehicle and container configuration from gross weight. Exclude reusable containers, carried inventory and unrelated materials. Retain raw scale units and the conversion to kilograms. One metric tonne is 1,000 kg, and one US short ton is 907.18474 kg. Resolve an ambiguous ton label against the source record before use. |
| `intake_mass` | inbound accepted portions | Mass | kg | Pair inbound loaded and post-unload weights or use a verified equivalent net measurement. Reconcile vehicle, container, personnel and equipment changes between readings. Measure accepted portions independently when a load is split. Keep refused, quarantined, voided and accepted mass separate. |
| `stock_and_water_basis` | temporary stock and drainage | Mass | kg | Determine temporary solid-waste stocks and any net moisture additions or withdrawals on a compatible wet-mass and time basis, using independently evidenced stock and fate records. Retain water-meter volume separately; use measured or justified density only when converting to mass. Do not use a nominal container volume or generic density for the service denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The declared mixed municipal residual waste stream is presented by an inbound carrier to the fixed site's acceptance gate under the actual service order. |
| starting_condition_role | Facility-controlled gate receipt and eligibility checks are foreground. Physical waste enters the inventory when facility custody of the measured accepted portion starts. Waste generation and inbound pickup and route travel are external. |
| product_classification_scope | Paid operation of an indoor noncompacting tipping-floor transfer service for one nonhazardous mixed municipal residual waste stream. |
| recursive_input_rule | Keep retained loads, temporary stock, rehandled or returned portions, and recovered spills under original movement and cohort IDs. A same-facility internal movement creates no extra waste receipt or service. |
| upstream_dataset_requirement | Link compatible supplies by electricity geography and period, fuel grade, water source and any evidenced material or asset coverage. Link waste through its physical exchanges without attributing prior waste generation or pickup to the facility service. |
| disclosure | Declare provider and site, eligible load and route, authorization, service boundary by activity, responsibility and custody, actual downstream outlets, recovery or exception disposition, and periods and quantities covered. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `include_facility_work` | facility inventory | Include attributable gate checks and scales, unloading assistance performed by the station, indoor temporary storage, rehandling, loading, station-controlled yard moves, outbound weighing and release. Include attributable lighting, ventilation, cleaning, maintenance and incident work. Carrier driving or stand-by is accounted by the carrier unless directly controlled and explicitly assigned to facility operations, with each duty assigned once. | `epa-transfer-stations-2002`; `olathe-transfer-contract-2020` |
| `outbound_release_gate` | custody and denominator | Count a released portion only after verified outbound net weighing and authorized release: record the receiving carrier, destination, authority and transfer event. Where the same provider hauls the waste, use the signed or logged operational change from station control to haul dispatch. Confirm actual receipt or alternate end fate independently when available and reconcile rejected, returned or redirected loads to the original event. Exclude line haul and final treatment even under a bundled fee. | `unsd-cpc3-notes-2025`; `epa-collection-transfer-1995`; `olathe-transfer-contract-2020`; `minnesota-transfer-rule-7035-2870` |
| `separate_nonqualifying_movements` | gate, stocks and exceptions | Keep refused loads that remain with the inbound carrier outside the physical intake. Track measured nonhazardous portions removed after acceptance, recorded holds and their disposition in the originating cohort. Keep attributable checks and corrective work. Preserve a rejected or returned shipment's history and count its final qualifying release at most once. | `epa-transfer-stations-2002`; `olathe-transfer-contract-2020` |
| `record_residual_and_liquid_fates` | station by-products and releases | Track recoverable spills and retained floor residues, cleaning supply, waste-contact liquid, external transfers and actual receiving pathway. Internal returns remain in stock or in the reloaded waste once. Separate isolated clean runoff from contact water. A wastewater transfer, a measured direct release by constituent and compartment, and unverified fate require distinct records. Never balance using an assumed emission. | `epa-transfer-stations-2002`; `minnesota-transfer-rule-7035-2870` |
| `separate_station_engine_and_outlet_coverage` | station duties, contractor coverage and outdoor outlets | Assign each loader, yard vehicle or other combustion source to the operation it performs. Include only documented station duty in scope, including attributable start, working and idle periods. For each segment either use foreground direct releases plus upstream-only fuel supply, or use a compatible full-use station equipment dataset that already represents both. Carrier pickup, queueing without station duty, onward haul and their equipment burdens remain outside. Attribute any actual discharge or captured residue to its station operation and its documented exit or handoff. | `epa-transfer-stations-2002`; `ipcc-mobile-combustion-2006`; `epa-mobile-ghg` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| residual_transfer | Indoor noncompacting consolidation and release | required | One accepted mixed municipal residual stream at a qualifying paid transfer facility, through documented outbound release | foreground | residual_transfer_service |

### Process: Indoor noncompacting consolidation and release (`residual_transfer`)

#### Inputs

##### Product flows

###### Station electricity (`station_electricity`)

Use net imported electricity attributable to the station scales, building and handling equipment, by the actual supply region and period. Keep any on-site generation separate, including its attributable fuel or other supply where present.

- Selected flow: Grid electricity supplied to station operations
- Flow property / unit: Energy / kWh
- Amount rule: Attributed imported kWh divided by qualifying released kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-transfer-stations-2002`

###### Diesel used in station handling (`handling_diesel`)

Include the actual diesel grade used by documented station-controlled handling and yard equipment. Reconcile attributable burned fuel and documented unburned losses, retaining each actual fate. For a linked full-use equipment operation, exclude fuel supply or direct emissions already included by that dataset. Keep carrier and other duties outside this exchange.

- Selected flow: Diesel fuel for on-site transfer equipment
- Flow property / unit: Volume / L
- Amount rule: Attributed upstream-only supplied litres divided by qualifying released kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_engine_exhaust`
- Sources: `epa-transfer-stations-2002`; `olathe-transfer-contract-2020`; `ipcc-mobile-combustion-2006`; `epa-mobile-ghg`

###### Mains water for station cleaning and dust suppression (`cleaning_mains_water`)

Use this exchange only for documented mains supply for station cleaning or dust suppression. Track each end use with actual meters or a justified causal split, with each quantity recorded once. Identify other actual water supplies separately, and trace used water to its recorded fate or report the gap. Internal recirculation adds no supply. When a cleaning or odor-control product is actually used, identify its commercial formulation and metered or issued attributable amount separately. Use the documented constituent basis for any actual release.

- Selected flow: Mains water supplied to station cleaning or dust suppression
- Flow property / unit: Volume / m3
- Amount rule: Attributed metered mains water volume divided by qualifying released kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-transfer-stations-2002`; `minnesota-transfer-rule-7035-2870`

##### Waste flows

###### Accepted inbound mixed residual waste (`accepted_residual_inbound`)

Count the unique eligible mass taken into station custody as newly admitted material. Temporary stock carried in from an earlier time and internal rehandling are explicit ledger entries.

- Selected flow: Mixed municipal residual waste admitted to the station
- Flow property / unit: Mass / kg
- Amount rule: Newly admitted net kg assigned to the matching service cohort divided by qualifying released kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-transfer-stations-2002`; `epa-collection-transfer-1995`; `olathe-transfer-contract-2020`

#### Outputs

##### Product flows

###### Completed transfer service (`residual_transfer_service`)

Declare one quantitative reference for the completed service, measured by qualifying net wet kilograms at verified outbound release.

- Selected flow: Noncompacting transfer of mixed municipal residual waste
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `epa-collection-transfer-1995`; `olathe-transfer-contract-2020`

##### Waste flows

###### Consolidated mixed residual waste released (`consolidated_residual_outbound`)

Use the physical release established by the joint weigh and handoff evidence. Link the real receiving route when verified and disclose unresolved final fate.

- Selected flow: Consolidated mixed municipal residual waste transferred to outbound custody
- Flow property / unit: Mass / kg
- Amount rule: Qualified net released kg divided by qualifying released kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-transfer-stations-2002`; `olathe-transfer-contract-2020`

###### Admitted residual refuse removed as a reject (`removed_residual_reject`)

Use for weighed nonhazardous portions of the declared mixed residual stream leaving station custody as an exception, excluding inbound refusals that never enter custody. Report actual outlet or unresolved destination.

- Selected flow: Rejected mixed municipal residual waste removed from station custody
- Flow property / unit: Mass / kg
- Amount rule: Verified terminal removed kg divided by qualifying released kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `olathe-transfer-contract-2020`

###### Floor sweepings sent out separately (`removed_floor_sweepings`)

Use only when weighed floor sweepings leave separately. Material returned to normal stock stays in the original cohort and does not create an extra output.

- Selected flow: Nonhazardous mixed residual waste tipping-floor sweepings
- Flow property / unit: Mass / kg
- Amount rule: Separately transferred sweepings kg divided by qualifying released kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-transfer-stations-2002`; `minnesota-transfer-rule-7035-2870`

###### Floor wash wastewater transferred for treatment (`floor_wash_wastewater`)

Use for the nonhazardous floor wash wastewater stream transferred to an authorized sewer or receiver by actual invoice, meter or manifest. Keep independently transferred leachate and clean stormwater distinct. When leachate and wash water are already mixed at transfer, use the combined transfer row for that volume.

- Selected flow: Nonhazardous tipping-floor wash wastewater
- Flow property / unit: Volume / m3
- Amount rule: Verified transferred floor wash wastewater volume divided by qualifying released kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `minnesota-transfer-rule-7035-2870`

###### Separately transferred tipping-floor leachate (`separate_floor_leachate`)

Use only when a distinct nonhazardous drainage stream from the waste itself is collected and separately released to an authorized recipient. Keep the withdrawn mass trace in the wet-waste ledger and record the actual receiving pathway. Exclude liquids already counted in the floor wash wastewater or combined contact-water exchange.

- Selected flow: Nonhazardous leachate from mixed residual waste at the tipping floor
- Flow property / unit: Volume / m3
- Amount rule: Verified separately transferred leachate volume divided by qualifying released kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `minnesota-transfer-rule-7035-2870`

###### Mixed floor wash wastewater and leachate transferred for treatment (`combined_tipping_contact_water`)

Use when nonhazardous floor wash water and waste leachate are already commingled in the transferred stream. Record the actual sewer or authorized receiver and the net volume once, including tanker transfers. Do not also report the component volumes for the same transfer or use them as ambient releases.

- Selected flow: Combined nonhazardous tipping-floor wash wastewater and leachate sent for treatment
- Flow property / unit: Volume / m3
- Amount rule: Verified combined transferred m3 divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tipping_drainage`
- Sources: `minnesota-transfer-rule-7035-2870`; `epa-transfer-stations-2002`

###### Separately removed tipping-floor drainage solids (`trapped_tipping_floor_solids`)

Use for documented nonhazardous solids taken from a tipping-floor drain, trap or sump and separately transferred. Record wet net mass at removal to the recipient. Solids returned to the waste are tracked in stock until release. Exclude any mass accounted in separately released sweepings or manifested as part of the whole liquid transfer.

- Selected flow: Nonhazardous solids removed from contact-water drainage
- Flow property / unit: Mass / kg
- Amount rule: Verified separately transferred wet kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tipping_drainage`
- Sources: `minnesota-transfer-rule-7035-2870`; `epa-transfer-stations-2002`

###### Separately removed drain separator oily residue (`separate_drain_separator_oily_residue`)

Use only where an actual station contact-water separator produces nonhazardous oily residue and it leaves in a distinct documented consignment. Record the residue as received, including entrained water in that consignment. Keep mixed liquid manifests, returned material and separately removed solids disjoint, and document actual classification and management.

- Selected flow: Nonhazardous oily residue from a tipping-floor contact-water separator
- Flow property / unit: Mass / kg
- Amount rule: Verified separately transferred wet kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tipping_drainage`
- Sources: `epa-transfer-stations-2002`

###### Separately transferred solids captured from tipping-floor extraction (`captured_tipping_extraction_fines`)

Use only where documented tipping-floor extraction captures solids and the nonhazardous residue actually leaves the site as a separate waste. Record net consignment mass and actual receiver. Keep retained material in stock and record blended consignments once under their actual waste identity.

- Selected flow: Nonhazardous tipping-floor solids captured from extraction
- Flow property / unit: Mass / kg
- Amount rule: Verified separately transferred net kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tipping_dust`
- Sources: `epa-transfer-stations-2002`; `ea-waste-emissions-control`

##### Elementary flows

###### Fossil carbon dioxide from station equipment (`handling_fossil_co2`)

Report direct fossil carbon dioxide for documented station-controlled diesel duty from matched source measurement or a compatible factor and actual fuel burned. Verify the fossil carbon basis for the grade or blend and share the same carbon reconciliation with the biogenic row where applicable. Apply consistent foreground and full-use coverage.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced direct fossil carbon dioxide kg divided by qualifying released kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_engine_exhaust`
- Sources: `epa-transfer-stations-2002`; `ipcc-mobile-combustion-2006`; `epa-mobile-ghg`

###### Biogenic carbon dioxide from station equipment (`handling_biogenic_co2`)

Use for the evidenced biogenic exhaust fraction only. Require the actual fuel blend and documented biogenic carbon basis. Balance fossil and biogenic fractions to the same total CO2 using disjoint carbon amounts.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced direct exhaust biogenic carbon dioxide kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_engine_exhaust`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Methane from station equipment (`handling_ch4`)

Use source-specific CH4 measurement or an activity and factor matched to the actual engine, fuel and operating mode. Keep exhaust distinct from any noncombustion release.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced direct exhaust methane kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_engine_exhaust`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Nitrous oxide from station equipment (`handling_n2o`)

Use source-specific N2O measurement or a matched factor and activity explicitly covering this engine and duty. MOVES nonroad results do not include N2O. Keep an uncovered amount unresolved.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced direct exhaust nitrous oxide kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_engine_exhaust`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`; `epa-moves6-overview-2026`

###### Carbon monoxide from station equipment (`handling_co`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced direct exhaust carbon monoxide kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Nitrogen oxides expressed as nitrogen dioxide from station equipment (`handling_nox`)

Use only for an aggregate exhaust result with a documented compatible NO2-equivalent mass basis. Do not substitute it for released NO2 alone, or sum it with NO or NO2 amounts covering the same exhaust. Where reporting individual species, use measured or validated separate species and disjoint coverage.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced direct exhaust nitrogen oxides expressed as nitrogen dioxide kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Sulfur dioxide from station equipment (`handling_so2`)

Use measured SO2 or a matched method with the actual fuel sulfur and documented sulfur conversion and control coverage. A fuel purchase or limit does not establish SO2 released.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced direct exhaust sulfur dioxide kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Exhaust particulate matter no larger than 2.5 micrometres from station equipment (`handling_pm25`)

Use only the measured or modeled exhaust PM2.5 fraction on the method's compatible aerodynamic cut and filterable or condensable basis. Record aftertreatment and regeneration where relevant. Exclude abrasion and resuspension. Do not sum overlapping particle size fractions or count separately reported constituents twice.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced direct exhaust PM2.5 kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_engine_exhaust`
- Sources: `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust`

###### Filterable PM10 from tipping-floor handling released to outdoor air (`tipping_floor_filterable_pm10`)

Use for evidenced outdoor release of non-exhaust filterable PM10 from indoor tipping, floor rehandling or release loading. Establish outdoor exits and actual controls. Keep point and fugitive sources separate, include only the station handling share, and exclude captured fines, floor sweepings and engine exhaust. A building or receptor concentration does not establish released mass. Resolve coverage of condensable and other size fractions separately when relevant. Verify the applicability of the test to wet or misted exhaust. EPA Method 201A does not apply to wet gas containing water droplets.

- Selected flow: Filterable non-exhaust particulate matter no larger than 10 micrometres to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Verified outdoor filterable handling PM10 kg divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tipping_dust`
- Sources: `epa-transfer-stations-2002`; `ea-waste-emissions-control`; `epa-method-201a`

###### Total suspended solids discharged directly to freshwater (`tipping_drain_tss_freshwater`)

Apply only when site records confirm a service-attributable tipping-floor contact-water discharge to freshwater and total suspended solids are determined on a compatible nonfilterable residue basis at the final outfall. Use a representative sample paired to the actual discharge volume. Exclude sewer or tanker transfers and separately captured solids. Do not substitute total solids, dissolved solids or turbidity, or sum an overlapping suspended-solids measurement.

- Selected flow: Total suspended solids to freshwater on the documented analytical basis
- Flow property / unit: Mass / kg
- Amount rule: Verified suspended solids kg discharged directly to freshwater divided by qualifying released kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_tipping_drainage`
- Sources: `epa-transfer-stations-2002`; `ea-waste-emissions-control`; `epa-method-1602`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `no_waste_coproduct` | service and physical waste | The service is the only reference product. Consolidated waste, separate floor sweepings and contact water crossing the gate retain their real waste identities and downstream routes. Custody, title, tipping fees and the landfill destination do not confer a saleable co-product or substitution credit. A separately contracted recovery route requires a separate inventory. | `unsd-cpc3-notes-2025`; `olathe-transfer-contract-2020` |
| `separate_and_trace_resources` | dedicated and shared resources | Assign dedicated loads, submetered utilities, fuel and task-specific cleanup and maintenance directly. Subdivide shared pools by equipment, area, task and time. For measured but shared pools, allocate handling energy by comparable recorded duty or equipment time and storage-related space and ventilation by recorded occupied area-time when those drivers explain use. Document which activities and customers fall in each pool. Use a mass share only for a demonstrated common load-related pool with comparable route and handling intensity. Reconcile shares to the pool total and test sensitivity where the driver matters. | `epa-transfer-stations-2002`; `olathe-transfer-contract-2020` |
| `exceptions_and_assets` | exception costs and capacity | Assign facility work on refused deliveries, hold, reloading and correctable return to the originating service or contract pool, including work with no qualifying output. Assign ongoing readiness needed for this service by the documented service-time or capacity demand if it cannot be traced directly. Disclose included equipment and building capital and upkeep and their supported use or lifetime attribution, or quantify or justify a study-specific exclusion. | `epa-transfer-stations-2002`; `minnesota-transfer-rule-7035-2870` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_gate_in` | residual_transfer | admission and nonadmission | permit, service order, scale and acceptance register | site; service specification and period; arrival, load and portion IDs; waste origin and stream; vehicle and container; loaded and after-unload weights or tare; units, scale and timestamps; acceptance decision, net portion, carrier and custody | Join posted scale tickets to signed or logged acceptance, reject and hold decisions. Flag voids and duplicates, retain raw values and pair configuration-specific measurements. | kg | every arrival and disposition | admission history for selected service cohort and stock windows | site intake gate and indoor receiving area | Sum unique newly admitted eligible net wet mass, separate from refusals or unclassified mass. | valid scale verification, compatible weights, acceptance and contract records |
| `cp_stock_moves` | residual_transfer | temporary stocks and movement genealogy | stock ledger, floor or container record and handling logs | stock snapshot time and location; lot, linked load and portion IDs; wet mass and method; carry-in/out; splits, mixes, retained portions, internal moves and reloaded waste; route, duty and timestamps | Reconcile named stock at both boundaries to measured movements. When known loads combine use documented mass attribution over traced mixing events. Carry portion links through multiple records and preserve independent stock observations and their uncertainty. | kg, h | boundary shift or counting interval and each move | consecutive intervals including intake, storage and release for all cohort portions | eligible indoor floor, bridging containers and station-controlled yard | Bridge opening to closing mass and trace stock shares by service cohort. Net out internal moves and same-portion returns once. | scale or independent stock records, transfer timeline and mass attribution evidence |
| `cp_gate_out` | residual_transfer | outbound weight, authorization and handoff | outbound scale tickets, dispatch releases, receiver acknowledgments and exceptions | shipment and source portion IDs; vehicle and container; loaded and empty weights or tare; units, scale and times; dispatch voids and revisions; release authority; recipient, destination and signed custody or operational transfer; actual receipt, return or reroute | Join approved outbound weight to the release and assigned party. Confirm carrier and outlet authorization against the local agreement and site requirements. Trace actual receipt or alternate fate and retain unresolved fate with explicit status. | kg | each release and subsequent revision or outcome | outbound window plus disposition follow-through for selected shipments | station outbound gate and downstream confirmation records | Sum only unique terminal qualifying release portions. Separate returns, voids, outside-scope, pending and disposal records. | paired verified weights, signed or logged release, recipient trace and correction history |
| `cp_station_resources` | residual_transfer | resources and causal allocation | utility and fuel meters, invoices, stock, duty and asset records | meter or fuel-store ID; period; tariff region and fuel grade; beginning and ending stock, receipts, issues and returns; water source, metered quantity and cleaning or dust control task; actually used chemical product, formulation and issue and return quantity; loader and yard task, engine-on time and shares; occupancy area and duration; repairs and service life | Match readings and deliveries to the site and time of service. Reconcile fuel stocks and operator duty, isolate all non-cohort work and record shared-pool drivers and maintenance or asset scope. | kWh, L, m3, h, m2 | each shift, meter period, delivery and relevant stock boundary | whole cohort and matched shared utility and task intervals | facility utility meters, yard and handling assets under station control | Sum dedicated use and conserved causal shares for each compatible pool and each resource. Preserve measured quantity, driver and allocated result separately. | bills, calibration, stock and duty reconciliation, asset documentation and allocation worksheet |
| `cp_exception_fate` | residual_transfer | exceptions, site residuals, liquids and releases | nonhazardous incident and reject records, drain meters, transfer documentation and environmental monitoring | origin and linked portion IDs; exception or spill status; recovered and retained mass; transfer date, location and actual recipient; removed sweepings; liquid source, collected or discharged volume and density if used; fate; species, compartment and method | Match the event to final authorized custody, measured discharge or remaining stock. Reconcile recaptured waste once and disclose missing fates and releases with their evidence status. Use a measured mass or compatible evidenced factor for attributable direct air releases. | kg, m3 | per event, discharge, monitoring or reporting interval | each cohort interval through disposition closure | indoor transfer operation, site environmental records and receiving evidence | Total separate nonhazardous residual, liquid and species records by destination and period, keeping unrelated runoff separate. Keep unknown quantities explicit. | linked incident and recipient logs, wastewater acceptance or authorized discharge evidence, monitoring or factor documentation |
| `cp_station_engine_exhaust` | residual_transfer | diesel supply, engine duty and exhaust | fuel receipts, stock and calibrated meters, duty logs, supplier fuel specification, emissions tests or model run | equipment ID, function and owner, station work orders and cohort, actual equipment and engine class, power, model year and controls, fuel grade and blend, sulfur where applicable, stores and engine meters, measured duty or load, start and idle, ambient conditions and control state, emission source and method or dataset coverage, measured or factor units | Match logs and supporting source data to operated segments. Verify which onsite assets actually use diesel and whether the engine falls under nonroad or road source coverage. Separate other duties, carryover fuel, unused returns, noncombustion losses and shared operation. Reconcile allocations to the actual pool. | L, kg, h, kWh | per operation or duty interval and fuel stock boundary | complete fleet or equipment coverage for the selected cohort including carry-in and shared use | station-controlled equipment and fuel supplies servicing the eligible tipping-floor route | per 1 kg reference flow | meter calibration, stock and work reconciliation, split of activity by engine and mode, fuel specifications, versioned factor or tests, and dataset coverage where linked |
| `cp_tipping_drainage` | residual_transfer | contact-water transfers, captured residues and aqueous discharge | drainage map and control records, water and waste meters, tank stock ledger, consignments and outfall sampling | source, receiver or actual outfall and compartment, timing and cohort, mixing and routing, clean runoff segregation, tank levels, recirculation and transfer volumes, net residue mass and classification, method-defined species or analyte, sample type, concentration and detection status, matched discharge volume and controls | Trace each portion from collection to hold, return, actual receiving transfer or direct outfall. Reconcile shared liquid systems with documented disjoint attributable quantities. Collect flow-proportional composite samples or representative event evidence for the discharge window as appropriate and preserve method, quantities and nontarget coverage. | m3, kg, mg/L | each waste handoff or stock boundary and representative discharge interval | capture and disposition over the selected cohort including carryover and matched discharge intervals | tipping floor drainage, applicable site controls and actual receiving boundary | per 1 kg reference flow | routing diagram and documented operation, independent receipt and sampling or flow trace, analytical QA, detection limits and uncertainty |
| `cp_tipping_dust` | residual_transfer | captured extraction residues and outdoor handling particulate release | waste consignments, source tests and validated fugitive assessment if applicable | dust generating task, cohort and timestamps, capture and discharge pathways, actual controls and door state, capture residue consignment and net weight, aerodynamic and filterable basis, source conditions and qualified releases, sample and gas flow reference conditions, method detection status, unrelated and exhaust-source coverage | Identify physical outdoor exits and use source-specific measurement for channelled release or independently validated site-specific fugitive quantification. Test housing, capture and exhaust coverage. Retain capture evidence separately. | kg, mg/m3, m3, h | each separate handoff and representative emitting interval | complete relevant operating and control modes for the selected cohort | indoor tipping and rehandling, subsequent release loading and documented outdoor exits | per 1 kg reference flow | receipt or compatible test data with matched gas flow and operation, or site-specific fugitive validation, method uncertainty and disjoint source map |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `paired_net_mass` | station intake and output | For every valid, measured portion, subtract compatible tare or unloaded weight from gross and convert to kg. Match separate portion weights where partial release or acceptance occurs. Correct duplicate, redirected, voided or returned events in the same ledger before aggregation. | paired scale values, same-configuration records, portion IDs and custody decisions | net eligible, held, refused or released wet kg by movement and portion | `epa-collection-transfer-1995`; `olathe-transfer-contract-2020` |
| `qualifying_release_kg` | reference denominator | Declare the outbound observation window and selected service before calculating. Let Q be the sum of unique net wet kg for eligible portions with their first qualifying outbound release in that window. Set aside any unresolved return or questionable source, and count the final qualifying release once where a prior release was voided or reversed. Retain trace to historical intake and subsequent fate and report exceptions separately. Require Q greater than zero. | outbound release records, scale tickets, service cohort, linked admitted lots or apportioned portions, corrections | qualifying outbound net kg for service cohort | `unsd-cpc3-notes-2025`; `olathe-transfer-contract-2020` |
| `reconcile_wet_stock` | material and moisture closure | In each closed accounting interval, opening eligible stock plus new admitted kilograms and documented net additions to waste equals closing eligible stock plus net qualified releases, net separate removals and independently supported net losses from that stock, including measured liquid withdrawals not counted as separate solid removals. Reverse same-portion returns against the outbound movement or show paired return entries, without counting new admission. Exclude clean water that never became part of the eligible waste. Reconcile contact liquid removed from waste, water supplied for cleaning and documented evaporation or spillage on separate records before combining compatible masses. Report the unexplained difference against an uncertainty derived from the actual scales, stock methods and portion attribution. | stock snapshots, paired movement weights, separate exception, liquid and loss records and recorded uncertainty | reconciliation and uncertainty by interval and cohort, with unresolved difference identified | `epa-transfer-stations-2002`; `minnesota-transfer-rule-7035-2870` |
| `attribute_station_resources` | inventory numerators | Use intake, handling history and stock shares to assign directly observed burden and caused shares of each matched utility, equipment and incident interval to the released cohort, including traced work before the outbound period. Reconcile and carry forward the burden assigned to other open lots or service cohorts. Include zero-output work belonging to the declared service within the matching service or readiness pool. For a shared pool multiply its reconciled total by the cohort's compatible driver divided by the total driver, with direct quantities outside the pool. Use the separate station fuel supply and burn reconciliation for the fuel and engine pools. | stock and release trace, submeter and fuel logs, duty and occupancy, exception work, asset and shared-pool records | attributed quantity by material, resource or emission and its period coverage | `epa-transfer-stations-2002`; `olathe-transfer-contract-2020` |
| `station_fuel_supply_and_burn` | attributed station diesel and combustion activity | For each documented fuel grade, reconcile beginning usable stock plus receipts and transfers in to closing stock, unused returns and transfers out, evidenced combustion and evidenced noncombustion losses. Use actual engine measurements or compatible operating evidence for fuel burned. Dispensed fuel can establish burn only if shown equivalent on that basis after excluding unused internal returns, drainage, bypass or recirculation and other losses. Attribute burn and losses separately to the selected station duty and cohort. Upstream-only supplied litres are attributable litres burned plus evidenced attributable unburned losses once. Record each loss and its recovered, transferred or environmental fate separately. Keep unsupported stock differences, other-cohort uses and unassigned fuel distinct. | metered or reconciled fuel, stock, loss and return records, engine and task tracking, causal allocation and supplier dataset boundary | raw attributable litres of fuel supply, separately attributable actual burn or applicable activity by source and mode, and a separate unburned fate ledger | `epa-transfer-stations-2002`; `ipcc-mobile-combustion-2006`; `epa-mobile-ghg` |
| `station_engine_exhaust_mass` | station engine exhaust species | For compatible measured source mass, attribute matched operating segments directly. Otherwise multiply each fractional or disjoint segment's attributable activity by its matching species-factor. Fuel-based factors use actual burn. Time-based factors use recorded covered source hours and power-based factors use evidenced engine work, with equivalent load and modes. Qualify equipment and engine class, model year, fuel, controls, loaded operation, start and idle as applicable. Apply a tested mass rate only over the represented operating segment. Keep fossil and biogenic carbon fractions disjoint on the same carbon basis. Omit component coverage already provided by a linked full-use dataset. Preserve units and sum matched mass in kg by source and species or documented analytical aggregate. Report unknown values, below-detection status or unsupported attribution as gaps. | source measurements or matched species factors, actual covered activity and fuel basis, controls and operator records, applicable segment shares and linked dataset coverage | raw attributable kg per species or nonoverlapping analytical aggregate | `ipcc-mobile-combustion-2006`; `epa-mobile-ghg`; `epa-moves6-overview-2026`; `epa-nonroad-ci-exhaust` |
| `trace_contact_water_and_outfall` | tipping-floor liquid and captured solid fates | Reconcile separate and mixed flows against drains, tank carryover, internal returns and actual handoffs. Sum each net transfer volume once as separated wash water, separated leachate or combined drainage. Sum separately handed-off net wet solid and oily residue masses by their actual identities, leaving returned or undelivered stocks in the ledger. For each verified direct environmental outfall and representative interval, multiply the final discharge concentration by the matching discharged volume and the attributable fraction if shared. Convert mg/L multiplied by m3 to kg by dividing by 1,000. Use only a justified representative sampling basis to pair with interval volumes. Report direct releases per analytical identity and compartment. Separate captured contaminants, sewer or tanker deliveries and unknown drainage. If only a permit limit, intake quantity, unmatched sample or unresolved compartment is available, keep that outlet amount unresolved. | actual routing, matched outlet samples and volume, confirmed compartment, time and causal sharing record, held stock and transfer receipts | raw attributable m3 by liquid transfer type and kg by captured waste or aqueous release identity | `epa-transfer-stations-2002`; `minnesota-transfer-rule-7035-2870`; `ea-waste-emissions-control`; `epa-method-1602` |
| `tipping_handling_outdoor_pm_mass` | filterable tipping-floor PM10 to outdoor air | At an identified discharge point after any actual controls, use measured handling-only filterable PM10 mass or multiply representative source concentration by discharged gas volume on the same reference conditions. Convert mg to kg and sum source and duty intervals. Add only separately quantified validated fugitive mass on the same size and filterability basis and exclusive source coverage. Assign compatible attributable shares if common. Exclude dust held or captured and remove the verified engine exhaust share from any mixed result before applying the handling row. If the result cannot be separated or the discharge quantity or physical pathway is unsupported, preserve the gap. Retain separately transferred extracted solids as confirmed net waste handoffs. | outdoor source maps, site tests and gas volumes or validated fugitive mass, task and control coverage, filter basis and records for capture or other source separation | raw attributable kg of nonoverlapping filterable outdoor handling PM10 and separate captured waste kg | `epa-transfer-stations-2002`; `ea-waste-emissions-control`; `epa-method-201a` |
| `normalize_transfer_exchanges` | all included exchanges | Divide each summed attributed cohort numerator by Q. The qualified physical waste output is Q divided by Q alongside the separate product exchange for one reference flow. Report any omitted or unknown exchange individually instead of substituting zero. Use kg for each separately evidenced elementary species and factor record, and disclose monitored but unquantified effects separately. | qualifying outbound mass, attributed input, physical outflow and emission ledgers | exchange quantities per reference flow, coverage and applicable uncertainty | `epa-transfer-stations-2002`; `epa-collection-transfer-1995`; `olathe-transfer-contract-2020` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `service_route_evidence` | cohort scope and custody | Verify the order, local permit, unique eligible stream, indoor noncompaction route, operator and first authorized recipient or operational handoff. Report declared destination and independently evidenced actual disposition with separate status. Assess representativeness of ordinary conditions and exceptions. | service and facility records, signed handoff and destination receipt or missing-evidence register |
| `paired_mass_and_stock_evidence` | balances and denominator | Audit instrument verification, resolution, timestamp windows, unit conversion, same-configuration pairing, rejected portions, partial loads and voids. Use independent stock evidence where possible. If a stock value is inferred from the same movement totals, label that part reconstructed and do not claim it independently validates closure. Disclose scale, stock and allocation uncertainty and investigate material unexplained differences. | weigh and stock records, calibration, correction and closure evidence |
| `cause_and_period_evidence` | utilities, handling and asset coverage | Maintain a documented join from times, lots and service activity to meters, fuel and shared pools. Demonstrate matched periods, conserve allocations, distinguish measured from modelled numbers and report coverage and sensitivity. | shared-pool and stock reconciliations, activity logs, invoices and sensitivity evidence |
| `environmental_completeness` | residuals, liquids and direct releases | Identify actual separate solid residuals, contact liquid fates and material direct releases by distinct flow. Document species, compartment, measurement or factor applicability and coverage. Report unquantified dust, odour or liquid effects as gaps where relevant. Treat absence, missing records and measured zero as separate evidence states. | incident and environmental monitoring records, outlet evidence and inventory coverage register |

The published evidence supports route and records. Site-specific metering, ledgers and release evidence must supply the amounts for electricity, diesel, water, temporary stock and residues. There are no transferable numerical ranges for these amounts, the material balance tolerance or pollutant releases for this specific service.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `verify_transfer_scope` | applicability | Verify one stated nonhazardous residual stream, evidence of a paid fixed indoor noncompaction route and distinct start and end roles. Require defensible separation of hauling and disposal in a bundled service, and disallow reuse as a collection, distinct recyclables or treatment dataset. | `unsd-cpc3-notes-2025`; `epa-transfer-stations-2002`; `olathe-transfer-contract-2020` |
| `verify_reference_release` | reference and measurement | Require one product output, a finite positive qualifying mass from compatible verified paired weights, downstream authorization and unique recorded handoff. Check corrections, partly accepted loads and terminal status. Missing traces, unresolved reversals, unknown tare or generic load conversions fail qualification for the affected portions. | `epa-collection-transfer-1995`; `olathe-transfer-contract-2020`; `minnesota-transfer-rule-7035-2870` |
| `verify_open_stock_and_allocation` | cohort and quantities | Verify arrival, stocks, departures and attributable resource intervals through the cohort, and reconcile mass using actual evidence and uncertainty. Require opening and closing stock records, a trace for returns and rehandling, and conserved resource assignment. A material unexplained imbalance or inability to assign material shares or costs leaves the dataset incomplete. | `epa-transfer-stations-2002`; `minnesota-transfer-rule-7035-2870` |
| `verify_inventory_and_fate` | exchange identity and downstream use | Require atomic native identity and compatible unit linkage before binding any dataset exchange. Retain custody and actual outlet evidence, indicate unknown final fate and report identified residuals, contact water and elementary releases separately. Explicitly report coverage gaps, in particular any omission affecting downstream or comparative use. | `epa-transfer-stations-2002`; `minnesota-transfer-rule-7035-2870` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | Facility transfer stage for a compatible residual stream, indoor noncompacting route, service responsibility and reporting period, subject to equivalent inventory coverage and independently verified flow links |
| excluded_use | Pickup, recyclable preparation, compaction, hauling, treatment or disposal models, avoided-disposal credits, municipal generation rates, or comparative claims relying on missing material or emission evidence |
| required_metadata | Section 3 qualifiers, authorization and service boundary, scale and stock methods, movement reconciliation, matched cohort and resource periods, shared allocation basis, custody and actual or unresolved fate |
| required_quality_disclosure | Operational period and completeness, wet mass uncertainty, excluded and unknown movements, coverage of utility, assets, incident, residual, liquid and direct releases, actual acceptance of releases downstream, and sensitivity to material allocations |
| update_trigger | Change in service order or facility authorization, eligible stream, indoor process, deliberate compaction status, equipment, weighing or custody, measured stock and resource coverage, or a sustained change in downstream outlets |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 514–515](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=515) | Classifies this route under nonhazardous waste transfer, separately from general collection, recyclable preparation and final disposal. |
| epa-transfer-stations-2002 | handbook | [US EPA, Waste Transfer Stations, A Manual for Decision-Making, EPA530-R-02-002, 2002, introduction and Transfer Station Design and Operation, figure 4A and pp. 41–43](https://www.epa.gov/sites/default/files/2016-03/documents/r02002.pdf) | Describes noncompacting front-end-loader handling and reloading, potential dust and building filtration, and management of contact water, solids and separated oil. Use actual station records for presence, fate and amount. |
| epa-collection-transfer-1995 | handbook | [US EPA, Decision Maker's Guide to Solid Waste Management, Volume II, chapter 4, pp. 4-16 to 4-18, 1995](https://archive.epa.gov/epawaste/nonhaz/municipal/web/pdf/chapter4.pdf) | Supports platform noncompaction as a distinct route and separate inbound, tare and outbound weighing records. |
| olathe-transfer-contract-2020 | official_guidance | [City of Olathe, Council agenda and approved transfer station contract, 4 August 2020, sections 3.2, 6, 8 and 26](https://olatheks.legistar.com/View.ashx?GUID=6d84f23e-6766-4884-ba50-e3a4a2767171&ID=90988&M=AO&N=MDgtMDQtMjAgQ291bmNpbCBQYWNrZXQ%3D) | Documents paid operation, on-site loading and consolidation, scope distinct from hauling and disposal activities, and a bundled fee supported by outgoing transfer trailer scale tickets. |
| minnesota-transfer-rule-7035-2870 | standard | [Minnesota Rules 7035.2870, Solid Waste Transfer Facilities, subparts 2, 4 H(6)–(8) and 5 H, K and O](https://www.revisor.mn.gov/rules/7035.2870/) | Jurisdiction-specific example of authorized receivers, containment and maintenance records, and separate waste-contact liquid management. Use the applicable authorization for the modeled site. |
| ipcc-mobile-combustion-2006 | official_guidance | [2006 IPCC Guidelines, Volume 2, Chapter 3, §§3.2.1 and 3.3.1](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Road and nonroad GHG methods, by actual source and activity basis. No default factor is selected by this PCR. |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §§2.1–2.4 and 4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Road and nonroad CO2, CH4 and N2O methods, biogenic carbon and measured activity, and reconciliation of fuel purchases versus combustion. |
| epa-moves6-overview-2026 | method_factor | [U.S. EPA, Overview of MOVES6, EPA-420-R-26-005, Table 1-1 and §§3.1–3.3, 4.1](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Pollutant coverage by model and source, and separate running, start and idle modes. Nonroad N2O requires other compatible evidence. No local rates are transferred. |
| epa-nonroad-ci-exhaust | method_factor | [U.S. EPA, Exhaust and Crankcase Emission Factors for Nonroad Compression-Ignition Engines in MOVES3.0.2, §§2 and 4–6](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | Documents nonroad engine power, model year, control, modeled pollutants and activity basis. Use any factor only when applicability and version are demonstrated. |
| ea-waste-emissions-control | official_guidance | [Environment Agency, Emissions control at non-hazardous and inert waste facilities, §§6.2–6.5](https://www.gov.uk/guidance/non-hazardous-and-inert-waste-appropriate-measures-for-permitted-facilities/6-emissions-control) | Documents examples of waste-handling extraction, distinct point and fugitive releases, and separate contained contact drainage. Follow the actual site configuration and authorization. |
| epa-method-201a | method_factor | [US EPA Method 201A, Determination of PM10 and PM2.5 Emissions from Stationary Sources, §§1–3](https://www.epa.gov/emc/method-201a-pm10-and-pm25-constant-sampling-rate-procedure) | Defines the filterable size basis and applicability to a suitable channelled source. It does not quantify a fugitive mass flow. |
| epa-method-1602 | method_factor | [US EPA, Methods for Chemical Analysis of Water and Wastes, Method 160.2, §§1–4 and 8](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=30000Q10.TXT) | Defines nonfilterable residue determined gravimetrically and its concentration basis. Actual outfall, discharge volume and coverage are independent evidence. |
