---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-housing-and-community-amenities
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Public certification of residential potable-water availability on existing mains

## 1. Scope and Applicability

This PCR covers a competent public water authority’s first signed and released standard positive determination that new domestic potable-water service for the declared residential project and parcel set can be provided from existing public distribution mains without a main extension or upgrade. The gate runs from first official receipt or referral of the case through first availability of the authorized determination to the applicant or referring agency. The certificate supplies administrative evidence for the project. A service connection, tap, meter, water delivery, building permit or independent fire-flow approval is a separate activity.

Seattle Public Utilities’ historical CS-101 policy and October 2018 development standards describe a water-only WAC route, including review of domestic flow, pressure and required improvements. Seattle Hearing Examiner Exhibit 4 records receipt and signed standard approval of WAC 20181384 for three rowhouses on 24 October 2018, with no change to the existing distribution system and later service ordering subject to further requirements. The exhibit establishes the approval and its signing date. Count the case in a reporting period only when a linked dispatch log, external portal release record, recipient acknowledgement or equivalent authority record verifies when the signed determination first became available to the applicant or referring agency. A study must measure its own resource quantities and use the rule applicable at application.

Current Seattle rule WTR-440 defines a water, drainage and wastewater certificate. For that or another combined route, apply this PCR only when the independently traceable potable-water determination and its resources can be isolated from the concurrent drainage, wastewater or other decisions. A shared document, separate form headings or historical standalone practice do not demonstrate current operational separation. Exclude inseparable joint decisions from this reference cohort and disclose their work. A free determination remains an output when the same authority and release criteria are met.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-housing-and-community-amenities |
| classification_refs | CPC 3.0 91123 Public administrative services related to housing and community amenities (narrower scope) |
| covered_products | Initial standard positive public determination for new residential domestic potable-water service on existing mains without extension or upgrade |
| excluded_products | Unchanged existing service and no-new-service decisions, Not Approved and Approved with Contract, separate permits and fire-flow tests, inseparable combined determinations, private utility advice, physical connections and drinking-water supply |
| representative_product | First issued public water-availability determination for one eligible residential case |
| production_route | Authority intake, parcel and capacity review of existing public infrastructure, verification of standard eligibility and first authorized release |
| market_state | Completed public administrative service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Determine that the existing public mains can serve the proposed new residential domestic potable-water demand and officially issue the determination |
| How much | One complete first issued and released standard positive determination for one eligible authority case |
| How well | Carry a verified public service-area and parcel basis, documented domestic flow/pressure and main eligibility under the applicable rule, standard approval without system changes, and attributable first release |
| How long or cycle | First official receipt or referral through first signed or authenticated decision availability, including linked queries, corrections and review before issue. Record timing, applicable policy edition and channel. |
| reference_flow_link | `issued_water_determination` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First issued standard residential potable-water availability determination |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | issuing authority and service area; applicable instrument and edition at application; stable case identifier and approved parcel/project scope; new domestic potable-water service flag; approved existing public main with no system change; evidence of first authority receipt and first issue; operating channel and route; standalone or demonstrably separated combined case; cohort period and coverage of facilities and suppliers |

Declare these qualifiers in the dataset metadata, process notes, reference comment or an equivalent field. A package missing a required qualifier has an incomplete reference flow.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| case_count | reference product | Completed determination count | item | Count one completed first issue per issuing authority, stable case lineage and declared approved project and parcel scope. Pages, copies, lots, dwellings, maps, revision messages, shared contacts and meters under one documented decision add no output. Where the authority groups or splits cases, prove independently issued decisions and retain the crosswalk. Renewals after expiry, appeals and materially altered projects are excluded from this cohort. |
| engineering_evidence | capacity eligibility | Flow, pressure and physical configuration | recorded engineering units | Keep demand, pressure and flow records tied to the correct parcel, pressure zone, network option and date. Record source, unit and valid configuration and apply the versioned authority criterion. These are decision evidence. Model the staff and information system activity that uses them. |
| flow_basis | non-reference exchanges | Physical quantity specific to the exchange | row unit | Preserve measured source units and physical conversions with period, geography, measurement scope and evidence. Normalize atomically by the same completed cohort. Reconcile paper mass by actual format and basis weight or direct weighing. Keep existing-main hydraulic capacity and projected water demand out of the inventory denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First official receipt of a new domestic potable-water request or qualifying referral by the competent authority, linked to one identifiable case and scope. |
| starting_condition_role | Opens the authority’s case ledger and permits matching early incomplete submissions, duplicate referrals and pre-issue review to the same delivery lineage. |
| product_classification_scope | Application of public water-supply regulation to a new residential service case, within CPC 3.0 subclass 91123. |
| recursive_input_rule | For an authorized reviewer, shared GIS or ICT provider, take the in-scope supporting supply once through the underlying inventory or a matched supplier service boundary. An intermediate case file or duplicated departmental register remains part of the same service. |
| upstream_dataset_requirement | Link attributable energy, purchased hosting or communications, business travel, paper and consumables, infrastructure manufacture and maintenance, and waste handling to profiles that match technology, location, time and stage coverage. |
| disclosure | State water-only eligibility, observed first-issue event, case lineages and exclusions, decision role of existing data, distinct site and supplier scopes, shared resource and asset shares, and any conditional travel or paper route that was actually used. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| authority_gate | eligible case | Include intake, case identity and completeness checks, service area and main eligibility, domestic demand and capacity checks, ordinary standard conditions, clarification, correction, signing and first release. Stages include necessary authority staff work and attributable resources. Initial decision preparation excludes applicant pre-lodgement and unrelated pre-application advice. | spu-development-2019, spu-wac-2018 |
| water_split | joint certificate and referrals | Where a competent department bundles water, drainage, wastewater or building work, require evidence of a separately identifiable potable-water decision, distinct stages and a causal resource split for common work before applicability. Do not infer a separate product from a heading, ratio of pages, fee or the 2018 example. Include the water authority’s receipt and first release across the referral handoff. Exclude distinct work by the building and fire authorities. | spu-development-2019, spu-wtr440-2026, spu-wac-portal, eu-pef-2021 |
| excluded_physical | water-system activity | Existing main, pressure, hydrant and demand records remain administrative inputs to the decision. Include use and case-specific verification of those records, plus ordinary duty travel if proved. Exclude separate fire-flow tests or capacity engineering projects, upgrades, meter and connection installation, extraction, treatment, pumping, use and later water operation. Stop at the first authorized release. Exclude appeal, changes reopening the project, long-term archiving and service orders after issue. | unsd-cpc3-2025, spu-development-2019, spu-wac-2018 |
| resource_gate | support across case stages | Cover case-specific desktop and hydraulic-record retrieval, workflow and GIS systems, communications and record delivery, office resources, utilities, conditional paper and material evidence handling, and attributable business travel. Attribute only incremental contracted work or physically apportioned agency/provider resources within the case window. Separate in-scope operational asset use and relevant capital stages from ongoing utility operations or supplier inventories already embedded. | spu-development-2019, spu-ghg-2022, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| case_intake | Receipt and case definition | required | Every eligible authority case | Receive or match referral, deduplicate project/parcel identity and establish jurisdiction and new-service status | One linked intake dossier for an eligible completed output |
| capacity_review | Existing-main and domestic capacity review | required | Every eligible standard determination | Check service territory, public main and pressure zone, declared new demand and recorded suitability; document standard decision and manageable conditions | One reviewed potable-water case record |
| first_issue | Decision approval and first release | required | Every eligible issued decision | Authenticate, retain authoritative issue record and make the initial standard determination available | One issued standard determination |
| case_support | Case support and shared resources | required | Documented authority, office, electronic and supplier resource boundary | Assign actual resource use and lifetime shares to the three direct stages without repeating resources already booked there | Per issued reference flow, disjoint resource pools |

Internal dossiers and determination records are one matched process transfer each. Report office, ICT and resource-support exchanges once in the recorded shared resource pools or directly at the relevant activity. Apart from the one reference flow, model individual carriers, consumables, wastes and emitted constituents separately. The cards describe discrete examples for observed technology and route. Add an individual flow for each other material actual carrier, consumable, refrigerant, shipment, waste or release, and link its proper protocol, unit and evidence. Document observed absence or a gap for inapplicable or uncertain routes.

### Process: Receipt and case definition (`case_intake`)

#### Outputs

##### Product flows

###### Linked potable-water application dossier (`linked_intake`)

Transfer the single identity-reconciled case to capacity review. Repeated intake messages and copies remain in the same case.

- Selected flow: Linked potable-water application dossier
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `spu-development-2019`

### Process: Existing-main and domestic capacity review (`capacity_review`)

#### Inputs

##### Product flows

###### Linked potable-water application dossier (`review_dossier`)

Match the dossier to the receipt stage. Model the internal transfer once without a market dataset for a duplicate dossier.

- Selected flow: Linked potable-water application dossier
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `spu-development-2019`

#### Outputs

##### Product flows

###### Reviewed existing-main potable-water determination record (`reviewed_determination`)

Count one reviewed determination record carried forward to the signed eligible first release. Keep approval and denial branches identifiable.

- Selected flow: Reviewed existing-main potable-water determination record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `spu-development-2019`, `spu-wac-2018`

### Process: Decision approval and first release (`first_issue`)

#### Inputs

##### Product flows

###### Reviewed existing-main potable-water determination record (`issue_determination_input`)

Link the internal decision record to its signed output. Intermediate review and release are two stages of one administrative service.

- Selected flow: Reviewed existing-main potable-water determination record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `spu-development-2019`, `spu-wac-2018`

###### Uncoated office printing paper (`office_paper`)

Where paper accompanies the authorized issue or its pre-issue review, use net stock movement or actual sheets and exact format mass. Keep incoming documents and retained archives out of waste unless actually discarded in scope. Use the specified at-plant product for compatible uncoated copy stock and record delivery only for stages outside that product boundary. Identify other stock separately by its grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `spu-development-2019`, `eu-pef-2021`
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per counted dry A4 uncoated office sheet (whole-sheet equivalent for documented offcuts). The provisional grade span is 70–100 g/m² over 0.210 × 0.297 m, yielding 4.36–6.24 g per sheet after outward rounding. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Black printer toner (`print_toner`)

When monochrome printing occurs, meter toner consumption or allocate verified cartridge drawdown using the attributable print run. Record cartridge housing separately if relevant and uncovered.

- Selected flow: Black printer toner
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `eu-pef-2021`

###### Paper mailing envelope (`paper_envelope`)

If first release uses mail, measure envelopes issued for that dispatch and their mass. The same delivery by secure electronic access creates no envelope input.

- Selected flow: Paper mailing envelope
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `spu-development-2019`, `eu-pef-2021`

#### Outputs

##### Product flows

###### First issued standard residential potable-water availability determination (`issued_water_determination`)

An eligible signed determination with documented first delivery or official availability. It records standard positive availability from existing mains for new residential domestic service.

- Selected flow: First issued standard residential potable-water availability determination
- Flow property / unit: Count / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `spu-development-2019`, `spu-wac-2018`

##### Waste flows

###### Discarded uncoated office printing paper (`discarded_paper`)

Where pre-issue or issue activity creates this waste, obtain the attributable mass and link its actual treatment. A signed certificate released to the recipient is the service record.

- Selected flow: Discarded uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `eu-pef-2021`
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per counted dry A4 uncoated office sheet (whole-sheet equivalent for documented offcuts). The provisional grade span is 70–100 g/m² over 0.210 × 0.297 m, yielding 4.36–6.24 g per sheet after outward rounding. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


### Process: Case support and shared resources (`case_support`)

#### Inputs

##### Product flows

###### Grid electricity (`office_grid`)

Measure or physically allocate office electricity covering attributable intake, desk review and release. Use end-use subdivision where possible and remove independently booked local IT or provider electricity from overlapping totals.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `spu-ghg-2022`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .015
  - Upper: .15
  - Unit: kWh/h
  - Basis: Per active device-hour for one casework desk endpoint with a single display. The screen assumes 15–150 W for the assumed notebook or desktop configuration. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Natural gas (`facility_gas`)

If the office consumes this fuel for facility operation and the use is not already in a matched premises profile, allocate its metered or invoiced fuel energy on a documented compatible basis.

- Selected flow: Natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `spu-ghg-2022`, `eu-pef-2021`

###### District heat (`purchased_heat`)

Apply only where the occupied office receives this delivered heat. Use meter or supplier delivered-heat data and distinguish it from direct boiler combustion and electricity already modelled.

- Selected flow: District heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `eu-pef-2021`

###### Potable mains water (`office_water`)

Use water actually consumed by the in-scope office or apportioned from a qualified office pool. Keep proposed residential demand and distribution-system water delivery out of the administrative inventory.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m³
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `eu-pef-2021`
- Range: Provisional sanitary fixture water screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: Per sanitation visit using one flush and one handwash at conventional plumbed fixtures in the case-processing office, separate from the proposed development site. For screening, assume 4–9 L per flush plus 0.5–3 L of basin draw. Multiply by recorded attributable fixture uses and sum separate cleaning and drinking water. Use measured fixture volumes in preference to this provisional range.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Hosted virtual compute service (`virtual_compute`)

Use measured case-related compute or instance hours on the applicable hardware or tenancy for hosted intake, GIS or case-release work. Record the relevant capacity per hour and covered electricity, equipment and cooling stages. Use a matching service profile or separate disjoint physical inventories.

- Selected flow: Hosted virtual compute service
- Flow property / unit: Time / h
- Amount rule: Attributable quantity from `cp_it` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_it`
- Sources: `spu-development-2019`, `itu-l1410-2024`

###### Hosted case-record storage service (`record_storage`)

Quantify attributable active-case and necessary pre-issue record storage by retained volume and time. Deduplicate replicated data according to the provider metering boundary and stop at issue. Separate this flow only when the compute profile does not already cover it.

- Selected flow: Hosted case-record storage service
- Flow property / unit: Data storage time / GB·h
- Amount rule: Attributable quantity from `cp_it` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_it`
- Sources: `itu-l1410-2024`

###### Fixed data network transfer service (`network_transfer`)

Track authority-side notice and necessary map/document transfer within the gate for the matching network service. Deduplicate transfers already scoped into hosting or another service profile.

- Selected flow: Fixed data network transfer service
- Flow property / unit: Data transfer / GB
- Amount rule: Attributable quantity from `cp_it` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_it`
- Sources: `itu-l1410-2024`

###### Passenger transport by petrol passenger car (`duty_travel`)

Use attributable case-specific duty journeys in this mode if documented, including the relevant return or routed shares. Model alternative travel modes, supplier trips and paper transport as separate route-specific exchanges when evidenced.

- Selected flow: Passenger transport by petrol passenger car
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Attributable quantity from `cp_transport` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `eu-pef-2021`

###### Office laptop computer (`workstation_asset`)

Attribute the lifetime inventory of this workstation type where deployed to in-scope case tasks by matched lifetime device-hours. Keep office operating electricity and any delegated embedded stages outside the device profile when modelled separately.

- Selected flow: Office laptop computer
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Office laser printer (`printer_asset`)

Use this asset only where an observed printing route uses it. Attribute lifetime capacity or print work shares with a consistent lifetime denominator and exclude toner and power already recorded separately.

- Selected flow: Office laser printer
- Flow property / unit: Count / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Constructed administrative office floor area (`premises_asset`)

Attribute the in-scope life-cycle stages of shared office space using service area-time over total comparable use over the space life. Leave operational utilities in their own pool and reconcile the owner and provider profiles.

- Selected flow: Constructed administrative office floor area
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Sanitary wastewater sent to municipal treatment (`office_sewage`)

Use the attributable office discharge and actual treatment route if material and documented. Distinguish sewered discharge from any use that does not flow to the wastewater system.

- Selected flow: Sanitary wastewater sent to municipal treatment
- Flow property / unit: Volume / m³
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `eu-pef-2021`
- Range: Single-outlet measured water balance QA
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Actual sewer outflow for casework office occupation holding building-system coverage constant divided by verified positive total liquid inflow plus measured net depletion of liquid storage, all on matched site, time and allocation scopes. Include every water source and carrier liquid. Track other exits and uncertainty. With no complete balance, use the actual discharge record and omit the ratio.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`


###### Discarded office laptop computer (`retired_laptop`)

Use this count-based exchange only if the verified receiving treatment accepts one discarded device as its reference unit. Reconcile retired devices against treatment receipts and devices sent for reuse or transfer. For a mass-based treatment, retain the count in the asset ledger and use a compatible waste exchange in kg for the same treatment instead. Use net mass actually received for the matching devices or cohort from a scale receipt with tare removed and separately treated accessories excluded. A documented prospective scenario may use the matching device specification for the same discarded configuration and a supported route. Do not assume a generic device mass. If the receiving route or treatment quantity is unsupported, record an unresolved gap. Include the allocated treatment once, only when it falls within the foreground or traced supplier scope and the acquisition or asset profile excludes that stage.

- Selected flow: Discarded office laptop computer
- Flow property / unit: Count / item
- Amount rule: Attributable discarded device count from `cp_assets` per reference flow, for verified per-device treatment.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`

##### Elementary flows

###### Fossil carbon dioxide to air (`facility_co2`)

Include measured or supported separately calculated emissions if gas combustion occurs within the assigned office boundary. Do not repeat combustion already characterised in an upstream heat profile. Use the listed exchange for emissions to air when the inventory supports no finer receiving compartment. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `epa-ghg-hub-2024`
- Range: IPCC Tier 1 CO₂ factor uncertainty for natural gas
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 54300
  - Upper: 58300
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (natural gas, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


###### Fossil methane to air (`facility_ch4`)

Account for documented office fuel combustion methane using constituent-specific evidence where applicable. Use this fossil methane exchange for the portion attributable to verified fossil fuel. For blended fuels, verify and separately account for non-fossil methane using the applicable factor and flow. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `spu-ghg-2022`, `eu-pef-2021`
- Range: IPCC Tier 1 CH₄ factor uncertainty for natural gas
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 1.5
  - Upper: 15
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (natural gas, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


###### Nitrous oxide to air (`facility_n2o`)

Account for documented office fuel combustion nitrous oxide using constituent-specific evidence where applicable. Use the specified exchange only for a direct release to non-long-term air when no finer receiving compartment is supported. Select the corresponding verified exchange when the release can be assigned to a finer compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `spu-ghg-2022`, `eu-pef-2021`
- Range: IPCC Tier 1 N₂O factor uncertainty for natural gas
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 0.03
  - Upper: 0.3
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (natural gas, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| direct_shared | case operations and co-delivery | Assign direct measurements to eligible actions and stage lineage first. From each well-defined shared period pool remove directly assigned quantities, divide the remaining quantity by physical driver totals across all beneficiaries and apply the eligible share. Document each split or exclusion for concurrent drainage, wastewater, building, fire or construction decisions and other work. Where a material shared quantity cannot be separated, the combined case or pool is unavailable for this narrow unit. | spu-wtr440-2026, eu-pef-2021 |
| lifecycle_shares | shared assets and purchased platforms | Use a consistent physical lifetime driver by asset and phase and multiply relevant per-asset manufacture, replacement, maintenance and retirement inventories by the eligible share. Match device-hours for workstation or assigned equipment, comparable capacity-time for hosting, and occupied or assigned zone area-time for office space. Document service dates, replacement, shared use, attributable reserve/idle capacity and expected remaining life. Reconcile period case / other uses / assigned idle to total covered use and reconcile the full lifetime ledger including past, study and forecast use. Remove embedded capital and operating stages supplied elsewhere before adding separate quantities. For discarded laptops, apply the existing device-hour share to the matched treatment quantity on the receiving process basis and include treatment only where the acquisition or asset profile excludes it. A count recorded for stock reconciliation does not create an additional treatment burden. | eu-pef-2021, itu-l1410-2024 |
| nonoutput_work | declined, incomplete and carried cases | Keep negative, existing-only, contract, still-open, canceled, repeated and inseparable combined case work visible in the receipt and resource ledger. Link and include pre-issue work and corrections of the same case that later delivers the eligible outcome. Do not charge directly traceable work of another outcome to a positive case. Allocate genuinely shared administration across all beneficiaries, track carry-in and carry-out explicitly, and reconcile unassigned residuals. Preserve one output even if internally rerouted or reissued for unchanged scope. | spu-development-2019, spu-wtr440-2026, eu-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | case_intake | Receipt and internal case reference | authority referral or intake log | jurisdiction, anonymized stable case key, linked identifiers, receipt time, project and parcel set, requested use, new-service status, channel, revision and referral links | Review initial intake and related referrals, resolve repeated submissions to one lineage, archive qualifying public service and new potable-water flag, record non-output statuses and any missing receipt records. | item, h | At first receipt and each status or scope update | First receipt through handoff and any pre-issue return | Issuing authority, referral entrance and intake sites | per reference flow | Authority case-link crosswalk, activity timestamps and eligibility evidence |
| cp_review | capacity_review | Potable-water review record and work drivers | authority utility review log and existing network records | case key, water-only stage, policy edition, proposed scope, recorded main class and pressure zone, demand and pressure/flow evidence with dates, standard conditions, active time, corrections and combined-scope exclusion key | Reconcile case-specific records from maps, engineering or asset systems, the first desk analysis and any independent water review. Subdivide documented active effort by potable-water and other decisions. Record referral links and version/condition changes. | item, h, recorded engineering units | Each review stage and revision | Official first receipt through signed-off review and any pre-issue clarification | Issuing authority case unit and any delegated reviewers | per reference flow | Versioned records, service/parcel match, no-upgrade decision basis and time/route evidence |
| cp_issue | first_issue | First authorized potable-water determination | authoritative issue register and dispatch/notification records | stable linked case key, parcel/project scope, new-service flag, category, water-only disposition or separated evidence, signing or authentication date/time, separately recorded first external availability date/time and supporting record, route and corrections | Join the signed or authenticated record to a dated first external portal release, verifiable external receipt or first paper dispatch under authority protocol. Establish the reporting period from the evidenced first external availability event. Treat cases with unverified first availability as uncounted until the event is verified. Deduplicate copies and record distinct cases and excluded paperwork. | item | Each first issue or qualifying correction | From official intake to first signed decision availability | Authority issue point and first authorized recipient or referring agency | per reference flow | Authenticated issue record, first delivery/availability witness and crosswalk to case cohort |
| cp_media | first_issue | Paper use and waste | print counter, stock, batch and waste records | route, issue and return quantities by format, exact sheet format and basis weight or sampled mass, toner drawdown, envelope stock, retained/dispatched/consumed/waste status and waste destination | Measure by direct issue, retained printing logs or comparable device batch data. Reconcile opening, issue, return, dispatch and discarded stock without double-counting dispositions. | item, kg | Each dispatch or stock period | In-scope pre-issue printing through first issue | Authority or its allocated printing and dispatch site | per reference flow | Sheet and stock trace, route proof for absence when digital, and waste receipt |
| cp_it | case_support | Case systems, utility-record retrieval and hosted resources | software, server and provider allocation logs | active user/device time, case events, GIS processing runtime or capacity, instance hour type and measured power, storage byte-time, file transfer in GB, shared totals, hosting geography and scope, provider cooling and embedded asset coverage | Capture actual office device and backend work serving this cohort, including map or hydraulic record access, authority notifications and authentication activity. Use resource-owner metering and time/retention/network records to separate load, common overhead and operator boundaries. Allocate reserve/idle physically and reconcile totals when material. | h, kWh, GB·h, GB | By office interval and provider billing/meter interval | First receipt through first release and corresponding common service intervals | Authority offices, any shared municipal GIS and digital suppliers | per reference flow | Meter or allocation basis and trace to actual referenced records, grid/site owner and non-overlap check |
| cp_site | case_support | Office utilities, water and direct releases | utility meters, landlord, premises and occupancy records | site, meter intervals, served spaces, actual utility carrier, occupied/assigned area-time, tenant pools, documented purchased heat, fuel quantity and energy basis, water, discharge destination and constituent-specific combustion or leakage evidence | Assign separately metered office use first. Reconcile supplier/landlord coverage by space, utility and interval. Allocate common loads by dominant physical driver across all users. Apply constituent-specific conversions only to actual combustion or leakage evidenced for the office boundary. | kWh, MJ, m³, kg, m²·h | Each meter, invoicing and documented service interval | Full shared interval and in-scope stage shares | Documented issuer and dependent support premises, excluding utility plant sites | per reference flow | Utility hierarchy, occupancy/heat-use evidence, site-specific factors and supplier boundary reconciliation |
| cp_transport | case_support | Duty movement and physical delivery | duty trip and supplier consignment records | case reason, origin/destination boundary, route, legs and vehicle/mode, travelers or allocated load, distance, fuel/charge if the vehicle is modelled directly, supplier scope and return routing | Capture actual special duty journeys for authority records or a routine case verification where observed, and first postal dispatch transport when documented. Trace route shares to all served cases. Exclude regular commuting, separate physical flow testing and post-issue trips. Use a transport service or underlying vehicle inventory for the same movement. | km, passenger-km, tonne-km, documented fuel/charge unit | Each relevant leg or consignment | First receipt through first authorized release | Authority office, verified field activity and first recipient pathway | per reference flow | Duty reason, route, payload evidence and fuel or transport non-overlap |
| cp_assets | case_support | Asset and supplier lifecycle | asset registers, supplier inventories, maintenance and retirement records | asset type and count or area, site, life start and end or expected interval, repair and replacement, use/availability by beneficiary and time, idle/reserve, supplier stage coverage and retirement destination, retired device or matched cohort identifiers, disposition counts for treatment, reuse and transfer, receiving process and reference unit, weighing receipt with gross weight, tare, separately treated removals and net received weight, matching device configuration and specification for a documented prospective scenario | Follow administrative equipment, facility, ICT and contracted resource use across all users and lifetime intervals. Obtain per-unit inventory or documented supplier profile. Reconcile allocated and residual capacity with observed or explicitly estimated lifetime denominator, avoiding overlapping energy, repair, capital and treatment. Match the retirement ledger and consignment. Confirm the receiving process and use its applicable count or net mass basis. Allocate the same retirement burden once using the matched lifetime driver, after checking acquisition, asset and supplier coverage. Report unknown route or quantity as an unresolved gap. | item, kg, m², h, capacity·h, m²·h | Per deployment, service interval, repair and disposal, plus regular inventory | Entire modeled life with an isolated study-period share | Agency, landlord and service or ICT provider with disjoint boundaries | per reference flow | Asset count balance, life evidence, complete measured plus forecast shares, and stage coverage audit. Retirement count reconciliation, receiving process and unit confirmation, net weighing receipt or configuration-specific prospective evidence, and no-overlap check |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_first_issue | issued_water_determination | N is the number of distinct qualifying authority/case/approved-project scopes with linked new domestic potable service, standard positive result, existing mains without change and verified first external availability of the signed determination in the reporting period. Preserve one output for each linked case irrespective of parcel, copy or work handoff. Require a positive and evidenced N. | cp_intake, cp_review, cp_issue | N in item | spu-development-2019, spu-wac-2018, spu-wtr440-2026 |
| cohort_bridge | first issue and attributable cases | Match receipt and metric samples across reporting windows. Reconcile opening work-in-progress plus new authority receipts into qualifying first issues, other final dispositions and closing work-in-progress using stable case IDs. Deduplicate linked receipts. Tie direct effort in all covered windows to each qualifying issued case. Maintain a physical effort ledger for remaining ongoing, changed, unapproved, returned and canceled cases and isolate it from the positive direct numerator. Allocate common resources across their true users before selecting the issued share. | cp_intake, cp_review, cp_issue | Reconciled output and case activity population | spu-development-2019, spu-wtr440-2026, eu-pef-2021 |
| common_physical_share | shared utilities, ICT and support | For each compatible residual shared quantity multiply that quantity by eligible physical driver divided by the complete driver sum for the same pool and time. Subtract direct metered entries once before sharing a residual. Separately reconcile intake and portal support, desktop/GIS power, provider resource time, communications and common premises energy. A meter driver or server activity may be used at only one layer of a partition unless a different resource quantity is identified. Document and reconcile idle or unallocable shares, and do not assign broad utility-provider totals directly to this work. | cp_it, cp_site, cp_transport | Compatible attributable physical quantities | spu-ghg-2022, eu-pef-2021, itu-l1410-2024 |
| lifetime_asset_share | each relevant asset and lifecycle stage | For each asset use eligible cohort driver divided by its documented total lifetime value in the same unit, time and asset boundary. Apply this share to the asset's matching physical production or used count, maintenance/replacement and retirement inventories or phases separately. Show actual and estimated lifetime shares for cohort, other clients, other years and assigned unused capacity. Reconcile the sum to the chosen complete lifetime denominator and do not add stages already represented by supplier profiles. | cp_assets, cp_it, cp_site | Asset-stage quantity attributable to the issued cohort | eu-pef-2021, itu-l1410-2024 |
| physical_exchange | paper, travel and facility exchanges | Reconcile stock by exact format with weighed stock or sheet area multiplied by technical basis weight, and track active disposal separately from retained or issued records. For travel multiply attributable persons or tonnes by actual leg distance on matching modes, while separately accounting for an empty leg not included in the transport profile. For documented onsite combustion or refrigerant leakage calculate each compound separately from measured flow or an applicable factor with specified numerator, denominator, fuel and geography. Where a utility or transport profile already covers an exchange omit the duplicate direct entry. | cp_media, cp_transport, cp_site | Mass, compatible transport quantities and constituent-level quantities | spu-ghg-2022, eu-pef-2021 |
| scale_case_inventory | all exchange rows | For each exchange divide the sum of eligible case-direct quantities and the reconciled eligible allocated shares by N for the same cohort. Reconcile temporal and spatial scope between numerator and denominator before division. Convert physical units consistently, disclose distinct channels and strategies for materially different cases, and retain excluded residuals separately. Document an affirmative absence or bounded estimate when primary evidence is missing, and reject unreconciled material scope. | cp_intake, cp_review, cp_issue, cp_media, cp_it, cp_site, cp_transport, cp_assets | One amount in the stated unit per reference flow | eu-pef-2021, itu-l1410-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| scope_trace | reference case | Observe authority, dated rule, water-only purpose, new domestic scope, no distribution change, standard outcome and first delivery. Flag the nonqualifying branches and provide a boundary statement if the document is combined. | Anonymized case and issue crosswalk, policy version and engineering/scope evidence |
| total_trace | resource and temporal reconciliation | Keep primary measured, authority ledger, supplier primary and explicitly modelled quantities identifiable. Explain uncertainty and validate that shared, lifecycle and carryover quantities reconcile. Document a material data gap rather than assuming zero. | Meters, case-time and supplier traces, demand from all users, phase map and stock bridge |
| privacy | case-level evidence and reporting | Represent cases using stable non-personal identifiers or controlled keys. Keep residential addresses, applicant identities, private engineering extracts and unnecessary infrastructure locations out of downstream inventory evidence. | Redacted source pointers with verifiable authority, dates and flags |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| valid_first_issue | reference product | Reject a dataset unless there is evidence of competent authority and an eligible first released standard approval for new residential domestic service on existing mains without a system change. Reject a generic request, an unissued favorable recommendation, unchanged existing-service or no-service approval, expired reissue, contract or refusal. Reject a mixed case without separately traceable water decision and resource shares. | spu-development-2019, spu-wac-2018, spu-wtr440-2026 |
| valid_case_count | case and normalization | Require nonzero reconciled N from deduplicated first issues and matching activity records across periods. Reject page, dwelling, parcel, fee, contracted volume or case activity as a substitute count. Reject the same authority case in two cohorts and cases without traceable linkage to the issue event. | spu-development-2019, spu-wac-2018, eu-pef-2021 |
| valid_scope_and_shares | inventory and allocations | Reject material unassigned quantities, time/asset scope gaps and duplicated authority-supplier burdens. Require same-scope shared and lifetime denominators, tracked negative/outside/carryover uses, embedded stage reconciliation and disclosed unknowns and positive absence evidence. Do not include residential consumption, mains operations or independent construction in this administrative product. | spu-ghg-2022, eu-pef-2021, itu-l1410-2024 |
| valid_laptop_retirement | Discarded office laptops | Require a reconciled retirement ledger that separates units actually sent for treatment from reuse or other transfers, plus evidence of the receiving route and reference unit. Accept count only for a matching per-device treatment. For mass-based treatment, require matched net kg supported by a receipt or by a configuration-specific mass and supported route for a documented prospective scenario. Reject duplicate treatment across count, mass, acquisition, asset or supplier profiles. Report an unsupported route or quantity as an unresolved gap. | eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Provider-side inventory of one first-issued standard residential potable-water availability decision |
| allowed_use | Use once as a standalone authority input to a broader residential permitting or eligible building service model when the receiving gate and equivalence criteria match. |
| excluded_use | Do not apply it to drinking-water consumption, network or connection operations, construction, service orders, sewerage or inseparable joint availability, field testing, and other permitting decisions. |
| required_metadata | Authority, instrument version and dates, approved existing-main and new potable-service flags, covered cohort and issue channel, water-only evidence, department and vendor scope, paired digital/physical route details and first-issue proof. |
| required_quality_disclosure | Reconcile first-issue case count, negative and cross-window activities, combined output separation, physical drivers and capital stages, route gaps, supplier/host coverage and uncertainty. |
| update_trigger | Changed rule or combined output, case register or geographic capacity review process, eligible service definition, delivery channel, provider, ICT mix, asset life or allocation changing result materially. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 490–492 and 494 and subclasses 91123, 91133, and 91140. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Government water-supply administration and separation from physical delivery and other regulatory activities. |
| spu-development-2019 | official_guidance | Seattle Public Utilities 2019 Water System Plan Volume 2 Part C, Development Services §§18.5.1–18.5.2 (October 2018, PDF pp. 146–147) and signed CS-101 §§1, 4 (effective May 2011, PDF pp. 195–197). https://www.seattle.gov/documents/departments/spu/aboutus/plans/water/water-historical/spufinal2019_wsp_volume2-partc.pdf | Historic water-only output, actual administrative stages and new-service screening. Historical process does not establish current workflow parameters. |
| spu-wac-2018 | official_guidance | Seattle Hearing Examiner, Exhibit 4, signed WAC 20181384, 24 October 2018, PDF p. 2. https://web6.seattle.gov/Examiner/case/document/12720#page=2 | Evidence of receipt and signed standard approval on 24 October 2018, unchanged distribution mains, and a separate subsequent service ordering stage. First external availability requires separate dated evidence. |
| spu-wtr440-2026 | standard | Seattle Public Utilities Director's Rule WTR-440, Requirements for Water Service, effective 1 January 2026, §§VI–VII, especially PDF pp. 5–6. https://www.seattle.gov/documents/Departments/SPU/AboutUs/Policies-Directors-Rules/WTR/WTR-440_Requirements-Water-Service.pdf | Defines current combined certificate and water decision statuses. It does not prove modern water-only resource separation. |
| spu-wac-portal | official_guidance | Seattle Public Utilities, Water, Drainage, and Wastewater Availability Certificate, application and issuance sections. https://www.seattle.gov/utilities/construction-resources/water/water-drainage-and-wastewater-availability-certificate | Authority intake and referral or direct application channels, actual gate and separately validated platform/agency coverage. |
| spu-ghg-2022 | official_guidance | Seattle Public Utilities, 2022 Greenhouse Gas Emissions Annual Inventory, purchased energy and Facility Fossil Gas and Fugitive Emissions, PDF pp. 4, 11 and 20. https://www.seattle.gov/documents/Departments/SPU/protecting-our-environment/climate-change/climate-change_HISTORICAL-CONTENT/Greenhouse-Gas-Emissions-Annual-Inventory_2022.pdf | Authority operating resource categories and organisation boundary. No permit-level factors, resource values or cross-service quantities adopted. |
| eu-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279 corrected Annex I, §§3.2.1 and 4.5. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Functional unit and physical allocation hierarchy, with local case and lifetime driver evidence required. |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024), §§7.2.3.5 and 7.3.3.9, PDF pp. 45 and 59. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT service delivery and separate host, provider and equipment boundary categories. No quantitative provider defaults adopted. |
| epa-ghg-hub-2024 | method_factor | [U.S. EPA Emission Factors for Greenhouse Gas Inventories, 5 June 2024](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | Table 1 illustrates stationary-combustion gas-specific factors and their fuel or higher-heating-value basis. Select a factor for the actual jurisdiction, fuel blend, equipment and period. Report fossil CO₂ by mass and retain the underlying source and conversions. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Tables 2.4 and 3.2.1. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | Published Tier 1 factor uncertainties for applicable fuel classes on a net calorific basis. The factor intervals are per unit of fuel energy. |
