---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.museum-services-except-for-historical-sites-and-buildings
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-site visit to an indoor permanent museum collection

## 1. Scope and Applicability

Apply to a documented on-site visit by one person who actually accesses at least one open indoor gallery displaying a museum's permanent collection at one site. Use the museum's defined permanent-display boundary and the actual opening schedule. An included visit may use ordinary paid, free or ticketless admission. Count it once across all eligible galleries and re-entries within the same arrival-to-exit visit episode. If a person also attends a temporary exhibition, count the permanent-collection visit once and assign only the evidenced permanent-display share of common operations.

The service product is access to a physical collection on display. Exclude temporary-only visits, building-entry counts without eligible gallery access, online viewing, retail, paid education as a separate service, independent conservation or loan contracts, and operation of historical sites and buildings as attractions. Where a site also delivers visits to a historic building, include only independently identified and measured collection-display visits and their attributable activities. Exclude undifferentiated building or site attendance or hold it for review until the two services can be distinguished. Artworks and other accessioned collection objects are standing holdings. Do not treat the accession or sale of objects as output or input mass of this visit. (unsd-museum-collection, mbam-admission, mbam-permanent-displays)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.museum-services-except-for-historical-sites-and-buildings |
| classification_refs | CPC 3.0 `96411` Museum services except for historical sites and buildings (narrower). |
| covered_products | Actual access to open permanent indoor physical displays at a museum facility. |
| excluded_products | Temporary-only and travelling displays, independent collection management and conservation, commercial displays and sales, and historical building tours as the delivered service. |
| representative_product | A public visit to a permanent art collection shown in conditioned and lit indoor gallery space. |
| production_route | Prepare and monitor the designated permanent displays, open serviceable galleries, support actual public access and reconcile attendance, utilities and associated operations. |
| market_state | On-site visit completed, regardless of ticket price or use of a paper or electronic ticket. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One person receives on-site access to the designated open indoor permanent museum collection during one visit episode. |
| How much | One completed eligible visitor episode at one defined site. Repeated doors, several eligible galleries, and concurrent temporary visits do not multiply the reference count. |
| How well | Identify the permanent galleries available for access, visitor rights to enter and evidence that the person actually accessed an open eligible display. Declare the configuration, temporary closures and actual or sampled dwell bands. Do not impose a generic minimum dwell time. |
| How long or cycle | From admission or walk-in at the site to end of that visit episode, with support in the matching operating cohort including opening tasks, applicable closed-hour display support and closeout. A new eligible arrival after an ended visit is a new episode. Resolve short gaps within the same authorized visit using the site's documented reconciliation rule. |
| reference_flow_link | `completed_collection_visit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed on-site visit to an indoor permanent museum collection |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | Site and permanent gallery boundaries; eligible display configuration and opening windows; admission mode and episode definition; observed access and deduplication evidence; joint-purpose visits and actual or sampled dwell; collection climate and accessible space zones; measurement cohort and exclusions. |

Footfall at a gallery threshold alone does not deduplicate people across rooms or separate through-traffic. Use a privacy-preserving session record or a representative and validated joint sample with actually attended areas and documented non-visit traffic exclusion. Conservator and staff passage, denied entrance, ticket no-shows, and visitors who only use excluded spaces do not yield the reference item.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_visits | Eligible visits | Number of items | item | Record distinct completed visit episodes. Keep tickets issued, admissions, gallery crossings and visitor-hours as separate observations or drivers. Counts and modeled uncertainty reflect the same open and closed windows as the inventory. |
| m_energy | Site electricity and heating | Energy | kWh for electrical supply and MJ LHV for purchased gas | Keep electricity, fuels and any purchased heat separate. Use fuel bill volume with site-specific reference conditions and LHV, or a verified conversion from the billing calorific value basis. Use 1 kWh = 3.6 MJ when conversion is required. |
| m_water | Water supply and sewer flow | Volume | m³ | Keep measured mains, alternative supplies and wastewater separate. Reconcile inflows with retained, evaporated or discharged quantities. Do not treat rainwater and mains use as the same exchange. |
| m_assets | Durable exhibit fit-out, paper and waste | Number of items or mass by exchange | attributable item-equivalent or kg | Record full asset counts and allocate unit-equivalents by useful service. For mass-based supplies and waste, apply measured weight or verified unit mass consistently and retain the actual transfer/treatment route. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified indoor permanent display with documented available collection, approved physical gallery access and an operator-controlled museum site and reporting cohort. |
| starting_condition_role | Standing collection and display configuration, opening and operating prerequisites. |
| product_classification_scope | Visitor service of displaying a permanent collection within CPC 96411. |
| recursive_input_rule | Link actual upstream utilities, materials, infrastructure and documented treatment by measured physical service shares once. |
| upstream_dataset_requirement | Match site, period, grid/fuel/water technology, capital condition and contracted service scope, maintaining an auditable meter/supplier coverage map. |
| disclosure | Record gallery/route/closure map, artifact and comfort environmental targets, access counting method, period bounds, other beneficiaries, shared allocation uncertainty, and omissions by reason. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| b_display | Preparing and keeping this display available | Include actual gallery preparation and lighting, operation of admission and security for this route, environment and display protection attributable to these displayed objects, fit-out support, attributable cleaning and closeout, including their necessary closed-hour consumption in the same cohort. Include moves and maintenance of the display only to the extent they serve this availability. | tate-annual-museum; cci-heritage-facilities |
| b_protection | Shared building operation and collections | Include the portion of shared air conditioning, structure and services that serves the documented permanent display and its public access, including display-directed storage or preparation where physically traceable. Independent reserves, archives, scientific research, loans and major preservation or restoration for other collection functions stay outside. Keep collection protection in occupied galleries visible separately from visitor-driven increment. | cci-heritage-facilities; ec-pef-museum-allocation |
| b_excluded | Mixed use and visit boundary | Exclude visitor transport to the site, temporary-only galleries and their installation, standalone historic-site operation, offices and outward services unrelated to the display, restaurants and retail. Include their verified shares as distinct beneficiaries in the applicable common resource denominator. Use no site-wide visit total unless its counting boundary demonstrably equals eligible episodes. | mbam-admission; tate-annual-museum; unsd-museum-collection |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| maintain_display | Prepare and protect permanent display | required | Protection of documented displays and their attributable shared facilities, also during covered closures. | foreground_production | Allocated exchange per eligible visit. |
| deliver_access | Admit visitor and deliver display access | required | Site admission and actual access to eligible open permanent displays with reconciliation of non-visit and closure activity. | foreground_production | `completed_collection_visit` |

Use these cards for representative atomic exchanges. Add all other material actual resources separately by specified material, energy supply, process, asset or waste type, such as the actual replaced HVAC filter or leaked refrigerant species and separate district heat. Keep direct combustion emissions separate from purchased-fuel supply, and verify upstream completeness for purchased cleaning, security and facility services. Count the same supply, treatment or plant energy only once.

### Process: Prepare and protect permanent display (`maintain_display`)

#### Inputs

##### Product flows

###### Permanent-display protection electricity (`climate_electricity`)

Include electricity for display-protection environmental control and actually allocated shared plant components, including needed unoccupied intervals. Exclude duplicate supply already measured at gallery loads or included as purchased heating or cooling.

- Selected flow: Purchased grid electricity for permanent gallery environmental control
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_climate_electricity`
- Sources: cci-heritage-facilities; tate-annual-museum; doe-museum-metering; nist-museum-energy

###### Purchased natural gas burned in site boiler (`boiler_natural_gas`)

Include only if actual natural gas supplies the onsite boiler serving the permanent display areas. Model fuel supply and actual combustion once, with gas quantity on LHV basis and attributed across the documented thermal demand users.

- Selected flow: Natural gas delivered to museum boiler
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_boiler_natural_gas`
- Sources: tate-annual-museum; cci-heritage-facilities; ec-pef-museum-allocation

###### Reuse of enclosed glazed display case (`glazed_display_case`)

Include the life-cycle share of a case dedicated to these collections, using its inventory or an applicable verified component build. Apply documented service-life inventory, use occupancy and material components. Use separate treatment for leased pieces where the supplier inventory does not cover it.

- Selected flow: Reusable glazed museum display case
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_glazed_display_case`
- Sources: cci-heritage-facilities; ec-pef-museum-allocation

#### Outputs

##### Elementary flows

###### Fossil CO₂ from onsite natural gas combustion (`onsite_fossil_co2`)

Quantify fossil stack CO₂ only from actual onsite gas use with a verified site-compatible emission factor or carbon balance. Attribute using the same fuel coverage split. If adding a linked combustion dataset, use its compatible emissions inventory and do not also add a duplicated explicit row.

- Selected flow: Carbon dioxide, fossil, emission to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_onsite_fossil_co2`
- Sources: tate-annual-museum; ec-pef-museum-allocation

### Process: Admit visitor and deliver display access (`deliver_access`)

#### Inputs

##### Product flows

###### Electricity for display lighting and access operation (`access_electricity`)

Include distinct lighting, public-access and actually attributable public-operation ventilation and security electricity. Log display lighting standby and actual closures. Partition any shared plant once. Exclude its part already assigned under display-protection climate electricity.

- Selected flow: Purchased grid electricity for museum permanent-display access
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_access_electricity`
- Sources: tate-annual-museum; cci-heritage-facilities; doe-museum-metering

###### Mains water for visitor-facing facilities (`public_mains_water`)

Attribute the distinct drawn mains water supporting eligible public restrooms and route cleaning. Submeter or use validated service allocation for shared restrooms. Separate rainwater, storage changes and other supplies if present.

- Selected flow: Municipal potable water for museum public facilities
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_public_mains_water`
- Sources: tate-annual-museum; doe-museum-metering

###### Printed gallery brochure (`printed_gallery_guide`)

Include attributable paper gallery guides placed out or handed over for use and the share of necessary stock loss, reconciling remaining reusable stock. Undertake printing/production once per actual item, regardless of repeated borrowing.

- Selected flow: Paper museum gallery brochure
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_printed_gallery_guide`
- Sources: louvre-map-distribution; ec-pef-museum-allocation

#### Outputs

##### Product flows

###### Completed actual permanent-collection access (`completed_collection_visit`)

Count one once for each eligible and completed actual gallery visit episode. Count open gallery access with evidence and deduplicate re-entry and repeat doors. Include mixed-purpose participants once for the permanent visit itself.

- Selected flow: Completed on-site visit to an indoor permanent museum collection
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completed_collection_visit`
- Sources: mbam-admission; louvre-room-attendance; mbam-permanent-displays; unsd-museum-collection

##### Waste flows

###### Wastewater sent to municipal sewer (`visitor_sewer`)

Collect the attributable volume from visitor restrooms and cleaning where sewer discharge is the actual route. Reconcile drain volume against measured supplies, evaporation, storage, reuse and other disposals. Match treatment separately where the service provider does not include it.

- Selected flow: Domestic-type wastewater to municipal treatment
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_visitor_sewer`
- Sources: tate-annual-museum; ec-pef-museum-allocation

###### Paper guides discarded at the museum (`discarded_gallery_paper`)

Count guide paper only when collected for an evidenced onsite discard route. Record reuse and visitor take-away separately and do not automatically turn every procured guide into museum waste.

- Selected flow: Discarded paper visitor brochure
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_discarded_gallery_paper`
- Sources: tate-annual-museum; louvre-map-distribution

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| a_space_meter | Site resources with direct and shared service | First subdivide by physically disjoint circuit, equipment, water fixture or cleaning route. Retain the attributable existing-building portion where material. Use verified supplier coverage plus uncovered components, or reconstruct a jointly complete set of disjoint physical exchanges. Include a third-party utility or operation in only one pathway. Conditioned zone service or occupied-use record takes precedence over institution-wide attendance or costs. | doe-museum-metering; cci-heritage-facilities; ec-pef-museum-allocation |
| a_climate | Collection baseline and visitor-driven demand | Separate measured or calibrated collection-target demand and visitor-driven increment (conditioning and outside-air delivery) before allocation. Stratify comparison by weather, occupied hours, equipment mode and legitimate conservation targets. Assign the base demand only to actual supported uses in each period. A permanent gallery's attributable conservation share can continue while closed. Collections kept solely for external loans, archives or non-display storage and unrelated rooms retain their own shares. Partition common residuals using measured delivered heat or airflow and measured load drivers. Use conditioned area-time only when zone intensity differences are measured or shown immaterial. Reconcile all patrons including temporary exhibitions and other identified users. | cci-heritage-facilities; doe-museum-metering; ec-pef-museum-allocation |
| a_access | Common access and visit cohorts | For shared entry, visitor facilities and circulation, use measured visits, visitor-time or serviced area according to the actual driver for that activity, including non-permanent uses. For mixed itineraries use attendance once for the service item and allocate common loads by actual services used without counting the person twice as an eligible denominator. Retain empty sessions, maintenance gaps and aborted openings needed for this display in the proper operational cohort where supported, with zero visits in that interval. Separate unusual closures or asset work that serves other periods; carry unfinished preparation through its actual service cohort once, avoiding period-mismatched numerator and denominator. | louvre-room-attendance; mbam-admission; ec-pef-museum-allocation |
| a_asset | Long-life fit-out, plant and building | Use verified whole-life physical capacity for each facility or asset across zones, users and periods. Assign measured case display-days, plant delivered service or attributable building occupancy/conditioned area-time as physically justified for the service received. Overlapping uses require a split within each interval. Base shares on actual use to date plus documented expected remaining use, disclose future unassigned share and uncertainty, and reconcile to cumulative share 1 across all beneficiaries at verified retirement. Keep construction, maintenance and disposal that are present in linked rental/building services out of component duplicates. The accessioned collection itself is not fit-out. | ec-pef-museum-allocation; cci-heritage-facilities |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_climate_electricity | maintain_display | climate_electricity | Interval meter or matched device state | Site, meter topology, interval kWh, condition/plant schedules with occupancy and weather, zone loads and recoverable heat coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_boiler_natural_gas | maintain_display | boiler_natural_gas | Traceable order or supplier record | Metered gas and reported volume condition or MJ, billing heating-value basis, boiler and served zone, partition denominator | Reconcile original site/activity or supplier measurements with the unique job and boundary. | MJ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_glazed_display_case | maintain_display | glazed_display_case | Traceable order or supplier record | Case ID and design, assigned zones, installation and useful display days across all deployments, procurement or bill of materials, planned residual service | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_onsite_fossil_co2 | maintain_display | onsite_fossil_co2 | Traceable order or supplier record | Fuel use, fuel carbon basis, emission calculation source, operating records by meter, check counted pollutants against linked dataset | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_access_electricity | deliver_access | access_electricity | Interval meter or matched device state | Lighting/branch meter kWh, site and operation zone, energized hours/device state, measured merged circuit coverage, access and closure schedule | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_public_mains_water | deliver_access | public_mains_water | Traceable order or supplier record | Mains and public operation zone meter, remainder/spatial coverage, installed water reuse identity, cleaning and use logs | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_printed_gallery_guide | deliver_access | printed_gallery_guide | Traceable order or supplier record | Brochure lot, allocated inbound/issued/remaining quantities, measured representative unit mass, loss or transfer records | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_completed_collection_visit | deliver_access | completed_collection_visit | Traceable order or supplier record | Unique anonymized episode or weighted observations, entry and completed eligible route, date/site, closure and other beneficiary flags | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_visitor_sewer | deliver_access | visitor_sewer | Traceable order or supplier record | Discharge meter or verified site balance, line/zone, water sources and removals, wastewater destination and its included treatment | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_discarded_gallery_paper | deliver_access | discarded_gallery_paper | Traceable order or supplier record | Weighed source-separated brochure mass or audited waste composition, collection slip and actual treatment/recycling | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_denominator | Actually attended visits and cohort | N = total unique eligible visit episodes closed within the defined site and measurement cohort. For sampled counting, sum by stratum the reconciled actual on-site episodes multiplied by the validated sampled share with eligible access, preserving joint itinerary and duplicate adjustments with uncertainty. Never multiply independently guessed attendance and visitation rates. Use the same N for every physical exchange and disclose discarded observations. Where N = 0, keep measured activity and report no per-visit quotient. For partial periods reconcile starting and ending unfinished preparation and included allocations once at the attributable cohort. | Site visit eligibility and episode rules, anonymous observation or validated counters with joint samples, coverage by open/closed zones, WIP and cohort records | item and each distinct allocated exchange per item | mbam-admission; louvre-room-attendance; louvre-visitor-study; ec-pef-museum-allocation |
| c_heat_electricity | Energy at branch meter and plant | For each site, interval and carrier use the disjoint dedicated exchange plus its justified share of the shared residual, calculated by subtracting all disjoint child readings from the meter total. Split permanent display baseline and visitor increment without re-adding the same circuit. If direct readings are missing, test actual state measurements or calibrated building model against matched open and closed hours, other users, weather and conservation requirements. Reconcile kWh or MJ by carrier and divide attributed quantities by N. For onsite gas show fuel conversion to LHV basis and matched direct emission record or compatible combustion inventory once. | Site meter map, submeter/bill reads, climate and occupancy diagnostic, allocation drivers, assigned fuel calorific basis and emission boundary | kWh, MJ and verified kilograms of individual direct emissions per eligible visit, kept separately | doe-museum-metering; cci-heritage-facilities; nist-museum-energy |
| c_water_paper | Actual supply, use and disposal | Balance mains and other water supplies against routed wastewater, losses, retained or recycled quantities. Sum only actual sourced and handled quantities allocated to the service. Reconcile opening paper stock plus receipts with closing stock, outgoing issues, transfers, measured waste and other documented disposition. Reusable guides that return to stock are not outgoing issues. Use representative measured unit mass as needed. Do not convert distributed brochures into measured waste. Retain destination and treatment coverage, then divide each distinct exchange by N. | Measured water/effluent and reuse records, stock and guide weights, routing evidence, treatment records | m³ of each applicable water exchange and kg of each material or waste per visit | tate-annual-museum; louvre-map-distribution; ec-pef-museum-allocation |
| c_life | Actual asset share | Physical asset share = attributable service units in the modeled cohort ÷ documented whole-life service units per asset. Multiply by a compatible unit inventory and divide by N. Use an actual area and building-service boundary for an area-basis asset. Reconcile life changes and provider coverage. No forward lifetime or area coefficient may be taken from a visitor number or exhibition cost. | Display case/site inventory, commissioning and reuse schedule, degradation and replacement record, end-of-life route and compatible supplier inventory | item-equivalent asset shares or matched physical quantities per visit with life consistency | cci-heritage-facilities; ec-pef-museum-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_episode | Actual attendance and availability | Confirm the set of available permanent galleries, site itinerary and closure flags, count/sampling protocol, and coverage including free groups and mixed visits. Check observed proportions against the exact sampling strata and record error. Do not require person names or device IDs in the dataset. | Map and window roster, anonymous visit evidence and sampling audit, reconciliation to physically observed entry/exit |
| dq_zone | Operation and conservation boundary | Use actual collection and comfort conditions, time-stamped control devices and zone evidence rather than transplanting prescriptive targets. Records should cover representative seasonal loads and closures within the selected period. Identify suppliers and shared resources, with separate uncertainty where the climate and access split is modeled. | Meter and mode records, zone map with humidity and temperature records, supplier coverage and calibrated allocation |
| dq_no_default | Quantities and transferability | Report sample/site, uncertainty of numerator and visit count, reporting period and data sources. Case attendance, design temperatures and organizational kWh per visitor are not compatible default ranges for a completed permanent-collection visit. | Geographic/temporal data quality statement and record of unmatched foreground evidence |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| v_visits | Counting the reference flow | Verify that actual qualifying access has occurred, deduplicate re-entry into eligible zones in the same episode, exclude building-only or temporary-only traffic and reconcile paid/free or unticketed admissions. Keep a mixed visit as one only when real permanent-gallery access is supported. | mbam-admission; louvre-room-attendance; unsd-museum-collection |
| v_shares | Meters, suppliers and asset ledger | Reconcile all physical users of shared services and the tracked use/decommissioning of each capital asset. Reject negative or double-counted residues and unexplained closed-hours reassignment. Check the material end-of-life route and use of the same cohort N for all exchanges. | doe-museum-metering; cci-heritage-facilities; ec-pef-museum-allocation |
| v_compare | Before reuse or comparison | Verify functional equivalence of collection availability, route/site and normal opening and closure mix, site-specific utility assignment and geographic boundaries. Unresolved identity, missing site/visit denominator or unavailable reconcilable allocation must remain explicit review items. | tate-annual-museum; louvre-visitor-study; ec-pef-museum-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process for the operation and support of actual permanent-collection visits. |
| downstream_use | Foreground or secondary input for a compatible museum or cultural program study using the same site activity and visit basis. |
| required_metadata | Eligible display footprint, access roster and counting method, study cohort, meter/supplier/room boundaries, measured availability, shared allocations and life assumptions. |
| required_quality_disclosure | Observed versus allocated quantities, sampling uncertainty, exclusions, unshared and shared collection operations and outstanding identity gaps. |
| allowed_use | Comparable on-site access to identified and open indoor permanent collection displays. |
| excluded_use | Organizational footprint, museums' trade or non-visit conservation outputs, or visits to temporary or historic attractions alone. |
| update_trigger | Change to permanent gallery footprint, counted access, building system, operating season or collection requirements, or material relocation or supplier changes. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-museum-collection | official_guidance | [UNSD CPC 3.0 Explanatory Notes, PDF p. 527](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Museum display within 96411, with commercial gallery and historic-site exclusions. |
| mbam-admission | extension_guidance | [Montreal Museum of Fine Arts, Visitor Guide and Policies, opening hours and visit FAQ](https://www.mbam.qc.ca/en/information/visitor-guide-and-policies/) | First-party permanent gallery closures within a temporary exhibition admission window and free tickets still requiring entry records. |
| mbam-permanent-displays | extension_guidance | [Montreal Museum of Fine Arts, Sunday free visits reopen (1 October 2021)](https://www.mbam.qc.ca/en/news/first-sunday-of-every-month/) | Identifies specific indoor pavilions and collection galleries accessible under the permanent-collection admission, separately from temporary displays. Historical opening example. |
| louvre-room-attendance | literature | [Musée du Louvre, Reopening of the Newly Renovated Salle des États (2019), Viewing the Mona Lisa and room panel](https://presse.louvre.fr/reopening-of-the-newly-renovated-salle-des-etatsbr-the-emmona-lisa-em-back-in-its-rightful-place/?lang=en) | Operator describes observed room access and viewing patterns for its displays. Use this for gallery observation and route mechanics only. This original does not distinguish historic-building attendance from museum display attendance at site level. |
| louvre-visitor-study | literature | [Yoshimura et al., An Analysis of Visitors' Behavior in the Louvre Museum, sections 2–3, author archive PDF](https://arxiv.org/pdf/1605.02227) | Actual sampled route measurements and coverage limitations distinguish individual visitor episodes and trajectories from building entries. |
| louvre-map-distribution | extension_guidance | [Musée du Louvre, Map, entrances and directions, Museum map](https://www.louvre.fr/en/visit/map-entrances-directions) | On-site issuance of a museum map and information on gallery closures. No issue counts or material quantities adopted. |
| tate-annual-museum | official_guidance | [Board of Trustees of the Tate Gallery, Annual Report and Accounts 2024–25, PDF pp. 19, 30 and 34–35](https://assets.publishing.service.gov.uk/media/68da610f49e17d00a56ffb4e/E03315170_HC_1055_Tate_Gallery_ARA_2024-25_Accessible.pdf) | Operational relationships between electricity, fuel, water, reuse, waste and multiple kinds of actual visits. Organizational totals do not yield the reference visit or compatible ranges. |
| cci-heritage-facilities | official_guidance | [CCI, Design Considerations for Preventive Conservation in New Heritage Collection Facilities, §§1.3, 3.1, 6.1–6.3 and 7](https://www.canada.ca/content/dam/cci-icc/documents/services/preventive-conservation/design-considerations/design-considerations-en.pdf) | Distinguish conservation and comfort, light and circulation, climate and sensor zones, and storage from gallery operation. Adapt role and evidence conditions without adopting design target values. |
| ec-pef-museum-allocation | official_guidance | [EC Recommendation (EU) 2021/2279, corrected Annex I §§3.2.1, 4.4.4 and 4.5, PDF pp. 32, 59 and 87](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Functional unit, capital relevance and physically justified subdivision and allocation adapted to the museum use case. |
| doe-museum-metering | official_guidance | [U.S. DOE FEMP O&M Best Practices Guide, Chapter 8, §§8.3–8.4 and 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | Utility meter/reconciliation structure sufficient to separate equipment and site submeter coverage. |
| nist-museum-energy | official_guidance | [NIST SP 811, Appendix B.9, Energy](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | kWh to MJ conversion. |
