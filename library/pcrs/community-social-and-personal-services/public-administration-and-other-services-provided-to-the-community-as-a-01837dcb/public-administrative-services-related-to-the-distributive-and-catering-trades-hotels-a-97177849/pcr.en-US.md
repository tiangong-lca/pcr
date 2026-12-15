---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-the-distributive-and-catering-trades-hotels-a-97177849
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Chicago’s first full retail food establishment licence issuance for a seated restaurant

## 1. Scope and Applicability

Apply this PCR to Chicago's first full municipal Retail Food Establishment operating licence for a fixed-site operator preparing and serving food for seated dining on the premises. The Department of Business Affairs and Consumer Protection (BACP) issues the licence. The Department of Public Health (CDPH) conducts the linked pre-issue licensing inspection. The unit includes both departments' identifiable contribution to that licensing decision. Use this narrower CPC 3.0 subclass 91135 route for a documented non-conditional initial issue.

The official BACP record 3035897-20251118 links licence 3035897, class 1006 and the recorded seated dining activity to `ISSUE`, status `AAI`, non-conditional approval and an issue date of 18 November 2025. The same licence number links CDPH inspection 2619866 on 27 June 2025 (`License`, `Not Ready`) and inspection 2626850 on 10 November 2025 (`License`, `Pass`). These are two pre-issue inspection records for one first issue. CDPH inspection 2630294 on 27 January 2026 is a later `Canvass`. The public evidence establishes formal issuance and the sequence of recorded results. Obtain the docket for first official receipt and evidence of permit availability and release when these are unconfirmed. The records give no inspection durations, verified trip counts or environmental quantities.

Include the initial application and prerequisite checks within the licensing docket, CDPH inspection preparation, on-site work and linked follow-up, and BACP's decision, licence production and first release. Exclude general public health administration and periodic canvass, complaint and enforcement inspections. Exclude renewals, ownership transfers, amendments and replacements, grocery and takeout-only retail, mobile or temporary vending, and separate zoning entitlements, building or liquor permits and standalone laboratory testing. Food production, dining service, applicant construction and routine restaurant operations are outside the boundary.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-the-distributive-and-catering-trades-hotels-a-97177849` |
| classification_refs | CPC 3.0 91135, narrower Chicago municipal initial full retail food licence for a fixed-site seated restaurant |
| covered_products | First full statutory authorization for an identified operator and fixed premises with seated on-premises prepared-food dining, after linked CDPH inspection |
| excluded_products | Other retail and catering authorizations, permits or repeat transactions, post-issue regulatory work and restaurant operations |
| representative_product | One first full retail food operating licence issued and first made available to the eligible restaurant operator |
| production_route | Application and prerequisite review, linked CDPH on-site licensing checks, BACP decision and first licence release |
| market_state | Full issued initial regulatory authorization |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Issuance and first official availability of a full retail food operating licence for an eligible fixed-site seated restaurant |
| How much | One distinct first issued licence for a verified legal operator, premises and initial application lineage |
| How well | Authoritative initial full issue with linked pre-issue CDPH licensing disposition and required case clearances. Identify the official issue and release evidence and disclose any timestamp precision limits. |
| How long or cycle | First documented official receipt or linked licence-specific public intake event through first authorized release or availability. Capture actual work in the delivery cycle across reporting periods. |
| reference_flow_link | `first_full_restaurant_licence` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First issued full municipal retail food operating licence for a seated restaurant |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Issuing authority, route and rule edition, statutory activity, operator and premises linkage, internal docket and public licence identifier, inspection and reinspection outcomes and linkage, official issue and release evidence, time coverage and dispositions, included provider and contracted resources, shared drivers, missing-data and allocation disclosures. |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_first_issue` | Licensing output | Number of items | item | For each reporting interval, count a full first issue once using the verified issuer, legal operator, fixed premises and initial case identity. Confirm date_issued, issuance status or signed decision, and official release or availability by file or authorized channel. Treat later status changes independently. Deduplicate repeated notices and matching public and internal rows. A fee, approval for issuance, inspection pass or record creation alone gives no count. A new operator at a previously licensed site qualifies only with evidence of a legally distinct full first issue under this route. |
| `measure_case_activity` | Case work and inspection cycle | Time | min | Tag actual handling, prerequisite review, inspection preparation, scheduling, site work, follow-up and release time to activity and case or shared pool. Distinguish work and travel from elapsed queue time. Use time only as a physical attribution driver where the resource follows time. |
| `measure_route` | Inspection passenger travel | Length and energy | km and kWh | Match dated, vehicle or mode-specific journey legs with agency visit and dispatch records. Reconcile odometer or log distance with depot, between-site and return legs. Use actual charge records for electric vehicles. Distinguish driven distance from purchased passenger-distance and record transport geography and mode. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First evidenced official receipt of business information or licence application tied to the same initial docket. Identify operator, premises, declared activity and statutory route. Public application_created_date is a system creation date and cannot by itself date receipt. |
| starting_condition_role | Trace required zoning confirmation, debt and payment-status checks, premises readiness scheduling, correction responses and reinspection to that same licence. Include case-attributable work by either department and required case-specific verification by supporting offices. |
| product_classification_scope | Initial full authorization of restaurant operation in CPC 3.0 subclass 91135. Distinguish the administrative output from separate public health or sanitation administration and from the food service entering the market. |
| recursive_input_rule | Use comparable upstream data for purchased goods, energy, hosting, passenger transport, mail and waste treatment. Unpack a provider's physical operations only after excluding overlapping exchanges from any purchased service profile. |
| upstream_dataset_requirement | Match goods and waste by physical form, treatment, location and period. Match travel by mode, vehicle and energy source. Match outsourced digital resources to the covered hosting boundary and declared service activity. |
| disclosure | Report the service boundary and evidence, periods, excluded authorizations, case disposition, interruptions and reinspection, provider offices and digital resources, allocated shared loads, asset and disposal profiles and unresolved gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_prerequisites` | Licence prerequisites | Include case-specific checking, receiving and using sanitation credentials, zoning confirmation and other official prerequisites. Separately supplied credentials, permissions and construction stay outside. Allocate the burden of shared municipal review only to its evidenced contributing work. | `chi-retail-food-license`, `chi-zoning-review`, `chi-regulatory-inspection-requirements` |
| `bound_pre_issue` | CDPH inspection and correction sequence | Include attributable preparation, visits, result entry and linked follow-up through first release. For an incomplete or Not Ready action, count only actual workload and travel. A cancelled visit without field dispatch may still entail scheduling or file work. Distinguish post-issue canvass, complaint and enforcement work using dispatch purpose, type and case status. Include incremental measured equipment operation during a required public check only if caused by the inspection and within the declared provider inventory. | `chi-case-inspections-3035897`, `chi-food-inspection-metadata`, `chi-regulatory-inspection-requirements` |
| `bound_release` | Final issue and notice | Include decision review, licence production, entry in the authority register and first dispatch or official availability. A pre-issue inspection disposition or approved-for-issuance date can support the gate, but cannot replace issue and release evidence. Routine post-release retention or processing relates to later administrative services. | `chi-business-license-metadata`, `chi-case-license-3035897`, `chi-inspection-existing-license-status` |
| `bound_restaurant` | Restaurant assets and food handling | Use refrigeration, handwashing, sanitation documentation and ventilation as observed readiness evidence. Keep the premises' equipment inventories, routine operating utilities, food, operator remediation and ongoing monitoring outside the regulatory service. No assumption of sampling or independent testing follows from a checklist. | `unsd-cpc-3-0-explanatory-notes`, `chi-regulatory-inspection-requirements` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `licence_docket` | Application, decision and first release | required |  | Trace case work from receipt and eligibility to first issue and availability. | 1 item |
| `field_inspection` | CDPH licensing preparation and site inspection | required |  | Trace pre-issue inspection, disposition and case-linked attempts and follow-up. | Per reference flow |
| `inspection_mobility` | Travel for CDPH licensing inspection | conditional | Recorded field dispatch entails agency or purchased transport. | Trace each attributed leg and the actual vehicle or provider. | Per reference flow |
| `licensing_facilities` | Licensing offices and municipal or contracted digital operations | required |  | Capture metered or reconciled shared office, public-contact and information system resources. | Per reference flow |
| `service_assets` | Licensing equipment, fleet and premises over service lives | conditional | Include materially relevant documented asset processes under the declared capital boundary. | Allocate production, material maintenance, replacement and retirement using complete service lives. | Per reference flow |

### Process: Application, decision and first release (`licence_docket`)

#### Inputs

##### Product flows

###### Uncoated office copy paper for the licence docket (`docket_copy_paper`)

Use paper issued to the actual case or traced print batch including licensing rework and the first paper licence if produced. Use the specified at-plant product for matching uncoated copy stock. Verify the grade and model delivery beyond the plant once. Track other stock separately by its actual grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_docket_stock`
- Sources: `chi-retail-food-license`, `chi-fleet-facility-management`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For licence docket print stock only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Paper mailing envelope for first licence delivery (`licence_paper_envelope`)

Use stock issue or documented mailing volume and measured empty envelope mass if the first release is mailed.

- Selected flow: Paper mailing envelope for first licence delivery
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_docket_stock`
- Sources: `chi-fleet-facility-management`

###### Contracted carriage of a letter containing the first licence (`mailed_licence_item`)

Enter each authorized first-release mail item where a matched mail service profile is used. Retain origin, destination, routing scope and service class. Use a separately measured carriage inventory if a matching service profile is unavailable.

- Selected flow: Contracted carriage of a letter containing the first licence
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_docket_stock`
- Sources: `chi-fleet-facility-management`

#### Outputs

##### Product flows

###### First issued full municipal retail food operating licence for a seated restaurant (`first_full_restaurant_licence`)

Count one qualifying initial full licence after official issue and authorized release or availability. Visits and separate prerequisites produce no extra licence items.

- Selected flow: First issued full municipal retail food operating licence for a seated restaurant
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `collect_case_gate`
- Sources: `chi-business-license-metadata`, `chi-case-license-3035897`, `chi-case-inspections-3035897`

##### Waste flows

###### Confidential paper waste from licensing operations (`discarded_docket_paper`)

Attribute paper destroyed or collected during in-scope licence work. Verify actual mass and treatment and remove retained records from this quantity.

- Selected flow: Confidential paper waste from licensing operations
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_docket_stock`
- Sources: `chi-fleet-facility-management`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For confidential licence docket waste only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: CDPH licensing preparation and site inspection (`field_inspection`)

#### Inputs

##### Product flows

###### Single-use sanitizer test strip for site inspection (`inspection_sanitizer_strip`)

Include only if the field record demonstrates a public inspection actually used the identified strip chemistry and article. A site checklist cannot establish consumption.

- Selected flow: Single-use sanitizer test strip for site inspection
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site_check`
- Sources: `chi-regulatory-inspection-requirements`

###### Single-use nitrile glove for site inspection (`inspection_nitrile_glove`)

Use actual issued gloves net of returns and measured or manufacturer-backed article mass if gloves are consumed during inspection.

- Selected flow: Single-use nitrile glove for site inspection
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site_check`
- Sources: `chi-regulatory-inspection-requirements`

###### Potable tap water used for a required licensing check (`inspection_test_water`)

Include separately observed incremental water under declared supplier scope. Record measured flow and duration or metered volume. Keep background handwashing and dishwashing outside.

- Selected flow: Potable tap water used for a required licensing check
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site_check`
- Sources: `chi-regulatory-inspection-requirements`
- Range: Provisional tap draw during a measured check
  - Range role: Default estimate (`default_estimate`)
  - Lower: 2
  - Upper: 8
  - Unit: L/min
  - Basis: For a checked faucet with a conventional flow-restricting outlet temporarily opened only for the licensing check, use a provisional 2–8 L/min at the observed setting. Multiply by actual timed use. Replace the assumed rate with a timed graduated-vessel reading or a compatible meter. Quantify bottled liquids or other separately observed water inputs on their actual basis.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

#### Outputs

##### Waste flows

###### Discarded sanitizer test strip from site inspection (`discarded_inspection_strip`)

Use actual collected mass or discarded count with documented unit mass. Record contamination and the receiving treatment route.

- Selected flow: Discarded sanitizer test strip from site inspection
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site_check`
- Sources: `chi-regulatory-inspection-requirements`
- Range: Provisional dry indicator-strip mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 1.8e-05
  - Upper: 0.000144
  - Unit: kg/item
  - Basis: Use only for a dry simple paper sanitizer indicator strip matching the assumed width of 5–8 mm, length of 30–60 mm and effective full-strip grammage of 120–300 g/m². Multiply by the observed discarded dry count. Use as-discarded measured mass for wet, contaminated, plastic-backed or multi-pad items and retain the authorized destination.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Discarded nitrile glove from site inspection (`discarded_inspection_glove`)

Reconcile discarded mass with used stock, any retention and authorized destination. Confirm contamination and actual treatment.

- Selected flow: Discarded nitrile glove from site inspection
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site_check`
- Sources: `chi-regulatory-inspection-requirements`
- Range: Provisional dry inspection glove mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.002
  - Upper: 0.012
  - Unit: kg/item
  - Basis: For a dry disposable nitrile glove used during food licence inspection, assume 2–12 g for one conventional unlined disposable nitrile glove, excluding bag and tare. Multiply by observed discarded count. Use actual mass for contaminated, wet, lined or thicker stock and determine the authorized route from the waste record.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Effluent from an incremental licensing water check to sanitary sewer (`inspection_check_effluent`)

Record only the incremental licensing check batch discharge that enters the sanitary sewer. Define the batch’s physical boundary, start and end times and receiving outlet. Retain measured outlet volume, other liquid destinations and any quality differences requiring separate treatment. Reconcile external inflows and opening and closing liquid stock inside the same boundary.

- Selected flow: Effluent from an incremental licensing water check to sanitary sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site_check`
- Sources: `chi-regulatory-inspection-requirements`
- Range: Sewered fraction of the observed test water balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: For the licensing check batch, match the physical boundary, time window and volume conditions. Divide measured or reconciled sanitary-sewer outflow at the matching outlet by positive available liquid volume. The divisor is all external liquid inflow crossing the batch boundary (including reagent carrier liquid) plus opening stock minus closing stock for liquid held inside that boundary. Retain the sign of the storage change so a stock increase reduces the available volume. Water drawn from inside stock is represented once by the stock change. Water brought in from outside is recorded once as inflow. Reconcile other outlets, evaporation and measurement uncertainty. Apply the stock change only once in the divisor. With an incomplete balance, omit the ratio and keep the verified outlet measurement.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Travel for CDPH licensing inspection (`inspection_mobility`)

#### Inputs

##### Product flows

###### Motor gasoline for agency-operated inspection vehicle (`inspection_vehicle_gasoline`)

Use matched vehicle-level fuel records and compatible service windows or verified telematics. Attribute fuel to the eligible visit share. Use a separate exchange for another actual fuel. For matching unleaded motor petrol use the point-of-use fuel input. Verify supplied grade and blend, and convert recorded litres to m³ by dividing by 1,000. Verify the production and delivery coverage of the fuel supplier profile and account for direct combustion once.

- Selected flow: Petrol `1611d42e-3a3f-46ff-b994-466fa33ca65d`
- Flow property / unit: Volume / L
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_route`
- Sources: `chi-fleet-facility-management`, `chi-oig-fleet-data-2022`, `eu-pef-2021`
- Range: Provisional conventional petrol vehicle screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 4
  - Upper: 16
  - Unit: L/100 vehicle-km
  - Basis: For the agency-operated compact or mid-size conventional petrol licensing car, assume 6.25–25 vehicle-km/L for ordinary moving operation, equivalent to 4–16 L per 100 actual vehicle-km. Use matching fuel and odometer records and account for idle fuel, cold operation and deadhead in observed route totals. Apply to neither purchased transport nor electric legs.
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Grid electricity delivered for charging an agency-operated inspection vehicle (`inspection_vehicle_charge`)

Use grid-side charging records, including measured charger losses within the boundary, allocated to vehicle use. Avoid counting charging already assigned from the office supply meter.

- Selected flow: Grid electricity delivered for charging an agency-operated inspection vehicle
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_route`
- Sources: `chi-fleet-facility-management`, `eu-pef-2021`
- Range: Provisional light EV charging screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 10
  - Upper: 35
  - Unit: kWh/100 vehicle-km
  - Basis: For licensing fleet EV charging, use only with a verified small or mid-size battery-electric car in ordinary moving duty. The provisional screen combines 10–28 kWh per 100 vehicle-km of battery-side demand with 0.8–0.95 session charge efficiency, rounded outward to whole kWh. Use matched grid-side measurements and actual distance, reconcile opening and closing charge and allocate real charging loss once. Track any separately measured non-grid charge.
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Purchased taxi travel for an inspector (`contracted_taxi_inspector_travel`)

For actual purchased taxi travel, compute passenger distance with documented riders and ridden legs and match the supplier dataset basis. If the source is vehicle-distance-based, use its native basis with documented occupancy rather than counting both. Model other modes separately.

- Selected flow: Purchased taxi travel for an inspector
- Flow property / unit: Passenger transport service / person-km
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_route`
- Sources: `chi-fleet-facility-management`, `eu-pef-2021`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air from agency vehicle gasoline combustion (`inspection_vehicle_fossil_co2`)

Use measured combustion or a compatible tailpipe factor with actual attributed gasoline. Exclude embodied fuel supply and outsourced travel emissions from this direct exchange. When the release compartment is documented more specifically, use a verified flow for that compartment. Check the separately modelled activity for other material combustion emissions and account for each in a distinct exchange or in the complete process that covers it. Apply the named fossil CO₂ exchange for direct release to non-long-term air with no evidenced finer receiving compartment. Confirm the fuel fossil carbon share separately for a blend.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_route`
- Sources: `chi-oig-fleet-data-2022`, `eu-pef-2021`
- Range: IPCC fossil CO₂ factor uncertainty
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 67500
  - Upper: 73000
  - Unit: kg/TJ
  - Basis: Per TJ of attributed motor gasoline at net calorific value for on-road operation, IPCC Energy Table 3.2.1. Multiply by the documented fossil-fuel energy and keep all non-fossil contributions separate. Use direct measurements or a better matched fuel-specific factor where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`

### Process: Licensing offices and municipal or contracted digital operations (`licensing_facilities`)

#### Inputs

##### Product flows

###### Purchased grid electricity for licensing office end uses (`licensing_office_power`)

Attribute residual office plugs, lighting and electrically supplied building loads with service-specific records and compatible shared-use drivers. Remove parent-meter loads already represented in the fleet or digital subinventories.

- Selected flow: Purchased grid electricity for licensing office end uses
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_utilities`
- Sources: `chi-fleet-facility-management`, `eu-pef-2021`
- Range: Allocated residual share of a matched electricity meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Use for licensing office electric loads with separately logged fleet and computing loads. Divide the assigned residual kWh by positive independently metered parent kWh after subtracting every directly assigned kWh on those same circuits and intervals. Reconcile assigned uses plus idle or unassigned residual to the parent within metering uncertainty. When a bundled supplier profile already covers a load inside the parent meter, deduct its matched submeter quantity once. Otherwise confirm that the supplier load is outside the meter boundary.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Pipeline natural gas for licensing office heat (`licensing_office_gas`)

Use actual heating fuel under matched meter periods and declared volume conditions. Distinguish gas combustion from bought district heat or electric heating. Use the specified flow when the supply matches gaseous pipeline consumption handover. Match the regional profile and verify the same reference temperature, pressure, composition, density and net calorific value in the meter and supply records.

- Selected flow: Natural gas, gaseous `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_utilities`
- Sources: `chi-fleet-facility-management`, `eu-pef-2021`
- Range: Matched thermal supply subdivision
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Divide assigned residual pipeline gas delivered for licensing office heat at matched reference conditions by positive residual metered supply after subtracting direct assignments at the same meter and over the same delivery period. Check closure among other direct gas uses and remaining non-licensing users, the case cohort and any unassigned residual. Keep separately supplied heat, boiler fuel and electricity in their respective pools.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Potable tap water for licensing office hygiene (`licensing_office_water`)

Collect agency building or submeter water and occupancy or observed use data. Do not attribute restaurant operating water to this office flow.

- Selected flow: Potable tap water for licensing office hygiene
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_utilities`
- Sources: `chi-fleet-facility-management`, `eu-pef-2021`
- Range: Provisional washroom draw per observed visit
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: For observed uses of a conventional plumbed washroom in the licensing authority’s own office, assume one 4–9 L flush plus one 0.5–3 L handwash. Multiply by attributed fixture-use counts. Measure actual flush and basin draw and account for clean-up, drinking and other loads separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Purchased grid electricity for a municipal licensing server workload (`licensing_owned_server_power`)

For a municipally operated host, attribute computing, storage, network and matched site overhead using measured energy and documented workload, including preparation, shared idle and support. Include a contracted hosting profile only when supplier delivery, relative use and physical boundaries are evidenced and separated.

- Selected flow: Purchased grid electricity for a municipal licensing server workload
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_host`
- Sources: `chi-retail-food-license`, `chi-fleet-facility-management`, `eu-pef-2021`
- Range: Measured host power allocation reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide the attributed residual kWh of the municipally operated licensing host by its positive measured residual over the same rack or site and metering period. First remove directly assigned loads. Reconcile measured shared idle and other users using compatible workload and storage accounting. Do not apply facility overhead where the same overhead is included in the parent meter or a purchased service.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

#### Outputs

##### Waste flows

###### Licensing office sanitary effluent to municipal sewer (`licensing_office_sanitary_effluent`)

Determine the sewer-bound volume from discharge data or a supported physical balance. Separate other destinations, including check water at premises, from office discharge.

- Selected flow: Licensing office sanitary effluent to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_utilities`
- Sources: `chi-fleet-facility-management`, `eu-pef-2021`
- Range: Matched single-outlet sanitary water balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: For the licensing authority office, excluding restaurant check discharges, divide measured sewer flow by positive total liquid input plus documented net storage depletion. Match site, time, physical allocation scope and volumetric conditions. Include all contributing mains and other liquid inputs, and reconcile other outlets, losses and metering uncertainty. At a treatment inlet use only the reconciled site-attributable volume. If the balance cannot close, use individual discharge records.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

##### Elementary flows

###### Fossil carbon dioxide to air from office gas combustion (`licensing_office_gas_fossil_co2`)

Use actual attributed stationary gas and compatible direct-gas combustion evidence. Differentiate the purchased fuel chain, purchased heat and actual direct releases. When the release compartment is documented more specifically, use a verified flow for that compartment. Check the separately modelled activity for other material combustion emissions and account for each in a distinct exchange or in the complete process that covers it. Apply the named fossil CO₂ exchange for direct release to non-long-term air with no evidenced finer receiving compartment. Confirm the fuel fossil carbon share separately for a blend.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_utilities`
- Sources: `chi-fleet-facility-management`, `eu-pef-2021`
- Range: IPCC fossil CO₂ factor uncertainty
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 54300
  - Upper: 58300
  - Unit: kg/TJ
  - Basis: Per TJ of attributed pipeline natural gas at net calorific value for commercial and institutional stationary combustion, IPCC Energy Table 2.4. Multiply by the documented fossil-fuel energy and keep all non-fossil contributions separate. Use direct measurements or a better matched fuel-specific factor where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`

### Process: Licensing equipment, fleet and premises over service lives (`service_assets`)

#### Inputs

##### Product flows

###### Light passenger car used for agency inspection circuits (`inspection_fleet_car`)

Use the actual vehicle registry and technology profile, including evidenced service life and maintenance. Separate manufacture and retirement where not already covered by a complete vehicle service profile.

- Selected flow: Light passenger car used for agency inspection circuits
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `chi-fleet-facility-management`, `chi-oig-fleet-data-2022`, `eu-pef-2021`

###### Laptop computer used by licensing staff (`licensing_workstation`)

Identify the actual platform, complete lifetime and case-specific use or shared resource driver. Isolate appropriately documented ancillary field devices and separate supplier-owned hosting assets.

- Selected flow: Laptop computer used by licensing staff
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `chi-retail-food-license`, `chi-fleet-facility-management`, `eu-pef-2021`

###### Electronic probe thermometer for official site inspections (`inspection_probe_thermometer`)

Use item count and full-life device use for documented equipment use only. Document calibration, maintenance, replacements and end of service without assigning the operator's own implements.

- Selected flow: Electronic probe thermometer for official site inspections
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `chi-regulatory-inspection-requirements`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded licensing office laptop computer (`licensing_discarded_laptop`)

Reconcile retirement records for municipal licensing laptops with receiving records for the same asset ID or traceable cohort of matching devices. Distinguish discarded equipment from units still in use, transferred for continued use or accepted for reuse. Use this count-based exchange only where the verified receiving treatment measures matching devices and treatment scope per item. For mass-native treatment, use a matching kg waste exchange. Use the net received kg on the receiver’s scale ticket for the same device or cohort. If the ticket records gross mass, subtract packaging and container tare. Account separately for removed accessories or components sent to a different treatment, deducting their mass from this exchange only if it was included in the received weight. A documented prospective scenario may estimate net kg using a mass specification for the matching configuration and handover scope. Label the result as estimated. Apply the existing lifetime-use driver once to the matching treatment burden. Model the treatment separately only when the acquisition or asset profile excludes it. Record the exchange as unresolved if the receiving route, unit or quantity lacks evidence.

- Selected flow: Discarded licensing office laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use verified discarded items for matched per-device treatment. Apply the existing lifetime driver and report per reference flow. For mass-native treatment, link the corresponding kg waste exchange using net received mass of the same device or cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `chi-fleet-facility-management`, `eu-pef-2021`
- Range: Per-device treatment handover reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: Use only when the receiver measures matching municipal licensing laptops and treatment scope per item. Divide attributable item-equivalents by the positive discarded item count accepted by the receiver for the same asset ID or cohort. Use the existing lifetime-use driver and reconcile other uses and the residual. Exclude equipment still in use, transferred for continued use or accepted for reuse from the discarded count. Reconcile mass-native treatment on net received kg for the matched device or cohort.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Applying the inventory

The inventory lists discrete exchanges to verify at each stage. Activate conditional exchanges only with physical evidence of the applicable work. Record additional material exchanges by actual flow identity, unit, source and receiving route, disclosing unknown exchanges, evidenced zeros and proxy quantities. The case and citywide reports identify activities and potential records but provide no case or team consumption quantities.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `trace_docket_and_visits` | Direct assignment and staged joint work | Tag supplies, licensing staff work and each field event to the linked initial case wherever records permit. For one visit covering several purposes, subdivide tasks and attributable equipment use first. For each residual joint pool, name all cases and non-licence purposes and use verified resource-related time, stops or another validated physical driver. Keep unsuccessful, pending and unrelated cases in the shared denominator when they use the pool. | `chi-case-inspections-3035897`, `eu-pef-2021` |
| `share_circuits` | Vehicle and purchased passenger services | Use recorded route legs including depot starts, return and empty legs. Assign dedicated legs to their service. Allocate common legs by the beneficiary visits or the passenger physical service actually supported by those legs, with a justified route driver and all beneficiaries present. Reconcile allocated distance, fuel and charging to the same vehicle and period. Keep a supplier's bundled vehicle operation separate from municipal fuel, power, tailpipe and asset exchanges. | `chi-oig-fleet-data-2022`, `eu-pef-2021` |
| `share_public_office` | Utilities, idle load and digital systems | Match physical meters to site and end uses. Subtract separately metered loads before sharing. Allocate lighting and space conditioning by relevant served or occupied area-time and measured loads, staff-support facilities by documented applicable occupancy, and digital load by comparable measured computing, storage or network activity. Record idle and reserve by assignment, then divide supported idle common loads among all beneficiaries by defensible use or committed capacity. Record the residual share and justify its treatment. Do not use fees, permits granted or crude transaction counts to allocate materially different workloads. | `chi-fleet-facility-management`, `eu-pef-2021` |
| `share_full_service_life` | Material shared capital | Screen for capital relevance under the declared study method. For included vehicle, device, document or host infrastructure and building components, assign each acquisition, material service, replacement and retirement phase on a documented full-life basis. Use vehicle distance, equipment activity time, host workload or served area-time matched to the cause for each asset. Include other public and contracted uses, downtime, unassigned capacity and disposition. Document full-lifetime actual and forecast portions and avoid overlap with bundled operations or purchased capital profiles. | `chi-fleet-facility-management`, `eu-pef-2021` |
| `keep_outputs_distinct` | Permits, notices and inspection evidence | The full first licence issued and made available is the sole qualifying output. Internal inspection dispositions, payment confirmations, prerequisite acknowledgements and duplicate copies are administrative evidence. Drop separable direct work for independently authorized products and allocate genuinely shared burdens before normalizing. A discarded material flow is assigned to its documented receiving route. | `chi-inspection-existing-license-status`, `chi-business-license-metadata`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_case_gate` | `licence_docket` | Licence output and case linkage | Official docket, issue ledger, CDPH observations and dispatch or availability audit | pseudonymous docket, operator and premises keys, declared activity, application lineage, first received or qualifying intake event, prerequisites and case handling timestamps, inspection IDs and purposes, issue authority and status, recorded issue and first release, interruptions and disposition | Join the agency and operator-site docket to public licence identity and actual visit IDs. Reconcile outsourced or supporting activity and event history against signed status and access evidence. Mask nonpublic identifiers in reporting. | item and min | Each case event and release, plus period close | Full prior and current case life through first release | Responsible BACP office, delegated units and participating CDPH district | per reference flow | Synced docket, duplicate resolution, authorization record and release channel evidence |
| `collect_docket_stock` | `licence_docket` | Docket stock, actual mail and waste handling | Store ledger, print queue, mailing record and waste manifest | opening and closing stock, deliveries, issues, returns, net stock mass or counts and article mass, print batch and case link, first-release mail service and destination, destroyed paper mass, recipient and treatment | Trace directly when possible and reconcile common print batches by actual paper issue or weighted sheets. Confirm parcel or letter basis and reconcile any destruction profiles already in a procured service. | kg and Item(s) | Per issue, stock event or measured disposal lot | Match operating and case release dates | BACP, supporting document centre and release channel | per reference flow | Traceable stock count, close report, actual print and mail logs and verified treatment chain |
| `collect_site_check` | `field_inspection` | Direct workload and resources of required site checks | CDPH assignment, result, equipment log, stock and measured draw or waste record | visit ID, case link and purpose, dates, time by task, dispositions, stock components and actual issued and returned quantity, qualified product identity, measurement conditions, observed incremental water use and discharge, calibration and waste custody, check batch ID, physical boundary and opening and closing times, externally sourced liquid crossing the boundary in m³ by source including reagent carriers, opening and closing liquid stock inside the boundary, measured sewer outlet volume and destination, other fates and compatible volume conditions | Observe or collate task records. Remove ordinary operator activity and reconcile actual single-case or joint support activity. Record evidence for measured zero and flag unknown separately. Define the liquid balance boundary and window for each licensing check batch. Measure external inflows by source, opening and closing liquid stock inside the same boundary, and actual discharge at the identified outlet. Distinguish internal transfers from external inflows and book each contribution once. Reconcile other outlets, evaporation, stock change and measurement uncertainty. Use verified outlet measurements if the balance is incomplete and disclose unknowns. | min, kg, Item(s) and m3 | Per planned and actual field event and associated rework | From linked preparation to licensing disposition handed to BACP | CDPH office and exact visited premises | per reference flow | Case linkage, exact task and asset boundaries, metered records and waste custody, batch boundary and times, measured source inflows, opening and closing liquid stock records, identified receiving outlet and volume, other fate records |
| `collect_route` | `inspection_mobility` | Agency and purchased travel | Assignment, odometer or location logs, refueling or charging and travel vouchers | visit purpose, stop and leg times, driven and passenger distance, charge meter, energy and fuel identity, quantity and period, vehicle technology, custody, trip beneficiaries, measured or evidenced factor and boundary | Reconcile complete route logs and vehicle-period fuel or traction electricity. Cross-check missing GPS with alternatives and distinguish dispatch with no field trip from a driven unsuccessful visit. | km, L, kWh, person-km and kg | Per trip and fuel or charge interval | All legs and users within the matched fuel or charging accounting interval | City fleet depots, agency and contracted trips and exact premises | per reference flow | Odometer or itinerary reconciliation, actual occupancy, meter and inventory corroboration and source coverage |
| `collect_utilities` | `licensing_facilities` | Office utilities and sanitary and stationary releases | Meter tree, bills, occupancy and facilities or disposal record | meter ID, zone and uses, served area and occupancy with timestamps, utility units and conditions, supplies, recorded downtime and site exclusions, sewage destination and energy reports including fuel, emissions and treatment boundaries | Reconcile supplier billing and interval meter record with served users. Deduct fleet and server allocations from the common meter before residual allocation. | kWh, m3 and kg | Meter intervals and each bill close | Service activity and evidenced associated idle and shared load in matched intervals | Involved office and ancillary facility zones only | per reference flow | Calibrated utilities, supported service footprint, outlet records and evidence for estimates |
| `collect_host` | `licensing_facilities` | Digital processing and storage for initial files | Workload logs, hosted service boundary, meter and contract records | task and file-class, compute duration or energy, storage-time, data movement, inspected idle capacity, facility overhead, vendor data centre and electricity geography, shared system users and matching service scope | Attribute by measured workload and energy or corroborated supplier inventory. Retain facility versus device meter scope and any allocated hosting, network and capital content. Confirm in-case retention and background backups before allocation. | kWh, h, allocated device-hours and measured storage-time | Per workload sample with representative idle windows and contract period | From eligible initial intake through release and active case storage | Declared municipal IT and applicable provider systems | per reference flow | Usage reconciliation, meter and site, infrastructure profile and scope attestations |
| `collect_assets` | `service_assets` | Material lifetime shares | Agency or provider asset registry, procurement, usage and retirement evidence | asset ID and technical configuration, component and acquisition data, handover and retirement dates, actual and expected physical use by all beneficiaries, standby and downtime, repair, replacement, transfer and waste destination, device- or cohort-level retirement and discard count, continued use, reuse or transfer, receiver and treatment scope, native treatment unit, scale ticket and tare, separately treated accessories or components, and scenario mass specification | Identify phases covered by procurement data and use physical matching over full useful life. Reconcile pooled and unassigned shares, separate maintenance identities and actual or projected final route. Match the asset or cohort to receiving evidence and distinguish discard from transfer or reuse. Verify the receiver’s unit. For mass-native treatment obtain net received kg. Deduct tare when deriving net kg from gross weight. Adjust for separately treated accessories or components only if their mass was included in the received weight. In a documented prospective scenario, use a mass specification of matching configuration and handover scope and identify the estimate. Apply the existing life driver once and check acquisition or capital coverage. Track unsupported routes, units or quantities as unresolved. | Item(s), kg, km, device-hours or area-time by physical record | Each equipment register change and inventory close | Complete elapsed and remaining life with explicit projections | Declared municipal, delegated and applicable hosting assets | per reference flow | Asset register, supply stage boundaries, actual use, comparable forecasts and final fate evidence, matching receiver ticket and native unit, net and tare weights or matched device mass specification for the documented scenario |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_initial_case_window` | Issuance count N and case stock | Identify first qualifying releases within the declared window. Independently reconcile opening active initial cases and received initial cases against first full releases, denied, withdrawn or cancelled, other route or transfer, and closing active cases. Assign one status per initial lineage at close. Maintain a separate issue awaiting release status among active cases. Carry direct work across periods with the same case key and include all traced direct work on the released cases, including preparations and linked pre-issue retries. Report direct effort for unsuccessful and still-open cases separately. Never transfer it to granted cases unless genuinely shared. | Linked stage ledger, case-event history and nonduplicated first release evidence | Distinct full first licences N in item and separate case status ledger | `chi-case-license-3035897`, `chi-case-inspections-3035897`, `chi-business-license-metadata` |
| `close_physical_records` | Docket, field-use and waste exchanges | Match opening stock and receipts to closing stock, documented issues net of returns and other stock transfers. Assign relevant articles to actual tasks. Convert counts to mass with verified representative unit mass when required. Reconcile draw and discharge separately and keep retained stock and evidence distinct from recorded waste. Resolve unknown mass, grade, identity or open disposal before declaring a complete inventory. | Material issues, event logs, stock closure, item weights, incremental water and receivers | Attributed exchanges in measured mass, volume or count | `chi-regulatory-inspection-requirements`, `chi-fleet-facility-management` |
| `allocate_route_and_direct_release` | Travel work, energy and direct emissions | Combine each documented leg's distance with actual riders only for a passenger-distance basis. Reconcile a vehicle and period's available fuel using recorded fueling and opening and closing stocks or equivalent measured usage. Allocate common energy by matched physical route share or measured energy. Derive a direct combustion species only with an applicable same-technology tailpipe or stationary-consumption factor on its native fuel basis, performing any supported conversion once. Report any non-exhaust releases or additional measured species individually when relevant. | Route IDs, rider logs, odometer, fuel and charge record, compatible factor coverage | Attributed travelled passenger distance, fuel and electricity and direct mass flows | `chi-oig-fleet-data-2022`, `eu-pef-2021` |
| `attribute_shared_pools` | Service period and full-life shares | For each physically homogeneous pool, first subtract amounts already assigned by direct measurement. Multiply remaining physical quantity by the completed eligible cases' driver share of the full comparable driver quantity. For each included asset phase, multiply phase quantity by the matched eligible full-life use share. Reconcile residual, other users and idle capacity on the same physical basis. Test material alternatives and keep period use and lifetime utilization separate. | Matched meter or asset-phase quantity, eligible driver and complete period or lifetime driver | Attributed physical quantity and reconciled non-eligible and residual shares | `chi-fleet-facility-management`, `eu-pef-2021` |
| `normalize_first_licence` | Eligible first licences and allocated exchanges | For each actual homogeneous exchange, sum eligible case- and stage-attributed amounts once, including supported cross-period and shared shares of the same releases. Divide that amount by the same verified positive whole N. Changes in date range, intake route, scope assumptions or boundary require full reconciliation of physical amounts and N. | Case-attributed exchange totals and validated N | Quantity per first licence in native or documented converted units | `chi-case-license-3035897`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `linkage_and_event_precision` | Application, inspection, issue and release linkage | Establish repeatable linkage across agencies using the appropriate official licence and docket keys. Validate purpose, status and date granularity. Document first availability evidence and open gaps in exact timing. Keep public case observations separate from the participating cohort records and remove unnecessary personal identifiers. | Public records and documented crosswalk with authorized records and controlled access |
| `observed_and_unknown` | Inventory and routes | Record independent supplier and operator scope, original units, measurements and documented estimates by physical flow. Mark true zeros with reasons and unresolved values as gaps. An inspection pass, a historical fleet study or a budget cannot establish specific consumption. | Stock and purchase records, calibrated measurements, route, billing and custody evidence |
| `periods_and_counter_claims` | Cross-period case effort and shared resources | Record dates, district, responsible offices, vehicle or provider, activity mix and inventory completeness. Review cases and other services claiming the same route, office load or digital capacity. Explain sensitivity to supported allocation and lifetime alternatives. | Period and case reconciliation, meter tree, driver ledger and full-life evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `check_route_and_output` | Eligible legal service | Require evidence for first non-conditional full municipal issuance and first availability for an eligible fixed-site seated restaurant. Reject candidate licence numbers with only payment, conditional approval, inspections, unreleased decisions, conflicting purposes or other place or operator identity. Exclude later canvass from initial work. | `chi-retail-food-license`, `chi-case-license-3035897`, `chi-case-inspections-3035897` |
| `reject_invalid_issue_count` | Reference denominator and cohort | Reject missing, zero, negative, fractional or non-finite N. Reject duplicated first grants, direct workloads of unrelated or unsuccessful cases assigned as eligible activity, unmatched movement between opening and closing case statuses and material missing eligible prior-period work. | `chi-business-license-metadata`, `chi-case-license-3035897` |
| `reject_driver_and_inventory_mismatch` | Physical quantities, shared pools and lifecycle | Reject nonpositive or non-finite division bases, incompatible denominators and units, shares outside zero to one, double-counted utilities, routes or coupled assets and unexplained materially incomplete pools. Reject unsupported substitute quantities and unverified treatment where material. Record unknowns separately from actual zero use. | `chi-oig-fleet-data-2022`, `eu-pef-2021` |
| `check_comparability` | Comparisons and downstream application | Compare only verified equivalent initial statutory scope, restaurant route, delivery and application statuses, geographically relevant providers, observed workload and supported attribution rules. Document differences in repeat visits, review structures, intake and release modes, travel, utilities and shared capital. Do not infer compliance risk or staffing performance from environmental exchanges. | `unsd-cpc-3-0-explanatory-notes`, `chi-retail-food-license`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Environmental inventory of first full municipal licensing for an eligible restaurant |
| allowed_use | Chicago reporting periods with equivalent statutory scope and materially matched physical foreground, agency roles and treatment boundaries |
| excluded_use | Meal supply, single inspection service, advisory screening, later public health surveillance, independent authorizations and restaurant permitting as a whole |
| required_metadata | Applicable authority procedures, case and premises scope, event linkage and timing, issue and first availability, period and dispositions, dispatch and site evidence, agency and contracted boundaries, resource profiles and allocation |
| required_quality_disclosure | Provider and reporting periods, evidenced coverage and unsupported gaps, case and route mix, estimation, actual zeroes and sensitivity of capital, shared load and transport |
| update_trigger | Change in jurisdictional rules, licence class, deciding authority, inspection or release workflow, fleet, contracted hosting, office service or physical source coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-0-explanatory-notes` | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), June 2025, pp. 492–493, subclass 91135 | Restaurant operation regulation and distinct adjacent products |
| `chi-retail-food-license` | official_guidance | [Chicago BACP, Retail Food Establishment License](https://chicago.gov/city/en/sites/chicago-business-licensing/home/restaurantscafesgrocerystoresandmarkets.html), application and operating requirements | Initial licence sequence, prerequisite checks and independent ongoing oversight |
| `chi-business-license-metadata` | official_guidance | [Chicago Data Portal, Business Licenses](https://data.cityofchicago.org/Community-Economic-Development/Business-Licenses/r5kz-chrr), About and field definitions | Initial application, official issue field and status versus changes and renewal |
| `chi-food-inspection-metadata` | official_guidance | [Chicago Data Portal, Food Inspections](https://data.cityofchicago.org/Health-Human-Services/Food-Inspections/4ijn-s7e5), About and field definitions | Inspection ID, type and observed result semantics |
| `chi-case-license-3035897` | official_guidance | [Chicago BACP Business Licenses, licence 3035897](https://data.cityofchicago.org/resource/r5kz-chrr.json?license_number=3035897&%24select=id%2Clicense_id%2Clicense_number%2Cdoing_business_as_name%2Clicense_description%2Clicense_code%2Cbusiness_activity%2Capplication_type%2Capplication_created_date%2Capplication_requirements_complete%2Cpayment_date%2Cconditional_approval%2Clicense_approved_for_issuance%2Cdate_issued%2Clicense_status%2Clicense_start_date%2Cexpiration_date), official API extract, row 3035897-20251118 | First actual non-conditional issue for the recorded seated dining activity |
| `chi-case-inspections-3035897` | official_guidance | [Chicago CDPH Food Inspections, licence 3035897](https://data.cityofchicago.org/resource/4ijn-s7e5.json?license_=3035897&%24select=inspection_id%2Cdba_name%2Clicense_%2Cfacility_type%2Crisk%2Cinspection_date%2Cinspection_type%2Cresults&%24order=inspection_date%20asc%2Cinspection_id%20asc&%24limit=100), official API extract, inspection IDs 2619866, 2626850 and 2630294 | Separate recorded Not Ready and Pass before issue and later Canvass |
| `chi-inspection-existing-license-status` | official_guidance | [Chicago License Application Inspections](https://webapps1.chicago.gov/RestaurantLicenseInspections/home), portal notice on inspection clearance and issuance | CDPH or other inspection clearance does not itself establish first issue |
| `chi-regulatory-inspection-requirements` | official_guidance | [Chicago Licensing Requirements for Food Establishments](https://webapps1.chicago.gov/healthinspection/licrequirements), premises condition and sanitation standards | Scope of physical checks and distinction from restaurant operations and inventory amounts |
| `chi-zoning-review` | official_guidance | [Chicago Department of Business Affairs and Consumer Protection, Zoning](https://chicago.gov/city/en/depts/bacp/supp_info/zoning.html), overview of business licence zoning review | Case-specific zoning confirmation submitted for licensing |
| `chi-fleet-facility-management` | official_guidance | [City of Chicago, Moving Chicago Forward](https://movingforward.chicago.gov/download/Moving%20Chicago%20Forward.pdf), p. 129, Fleet and Facility Management | City fleet, facility utilities, graphics and mail operations as resource collection scope |
| `chi-oig-fleet-data-2022` | official_guidance | [Chicago Office of Inspector General, Third Quarter 2022 Report](https://igchicago.org/wp-content/uploads/2023/08/OIG-Third-Quarter-2022-Report.pdf), p. 32, non-public-safety vehicle GPS notification | Fleet data sources and historical reporting limitations, with no case inventory estimate |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation (EU) 2021/2279, PEF Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), §§4.4.3, 4.4.4 and 4.5, PDF pp. 54, 59 and 87 | Transport parameters, conditional capital relevance and subdivision or physical allocation; no numerical input for Chicago |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Table 2.4 and 3.2.1. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | CO₂ factor uncertainty for matched fuel and combustion categories on a net calorific value basis. |
