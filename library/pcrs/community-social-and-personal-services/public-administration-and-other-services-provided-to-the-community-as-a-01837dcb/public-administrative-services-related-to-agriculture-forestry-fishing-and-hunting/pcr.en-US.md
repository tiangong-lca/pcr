---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-agriculture-forestry-fishing-and-hunting
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First issuance of woodland tree-felling licences in England

## 1. Scope and Applicability

This PCR covers the Forestry Commission's first issuance of a woodland tree-felling licence in England under the Forestry Act 1967. The service starts at the authority's first receipt of the linked application and ends when the approved licence and first issue notice are available to the authorized recipient. A licence with conditions is eligible. The same initial authorization may cover multiple woodland compartments or felling operations.

The Forestry Commission's public approved-felling dataset records case `019/526/17-18` as approved on 30 April 2018. Two spatial features for clear felling and selective felling/thinning share the same case reference, date and conditional status. They are evidence of one approval identity. The register does not show the exact first release, channel, visits, conditions text or related EIA. Operations Note 045 v2.6 describes the separate December 2025 Felling Licence Online workflow in which notification and access to the approved download complete issue.

Apply only to a separately identifiable initial felling licence. For shared dossiers confirm and separate the licensing activity. An existing approval within a woodland management plan or grant protocol that substitutes for a separately issued licence is outside scope. Also exclude extensions, appeals, enforcement, monitoring, stand-alone EIA or privately supplied woodland advice, and physical felling, log movement and restocking. Pre-issue regulator assessment of environmental constraints and proposed restocking conditions remains part of qualifying licence work.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-agriculture-forestry-fishing-and-hunting |
| classification_refs | CPC 3.0 91131 Public administrative services related to agriculture, forestry, fishing and hunting (narrower scope) |
| covered_products | Statutory first issued, distinct woodland tree-felling licence in England, with or without conditions |
| excluded_products | Substitute grant/plan permissions, separate EIA, planning/permitting outside the felling decision, appeals, renewals, actual forestry work and independently supplied consultancy |
| representative_product | One authorized woodland felling licence at documented first availability |
| production_route | Case receipt, spatial and evidence review, conditional consultation and site check, determination and first release |
| market_state | Completed public regulatory service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Assess a woodland felling proposal and issue the Forestry Commission’s first statutory authorization including any required conditions and map |
| How much | One distinct first-issued and made-available felling licence for one qualifying case |
| How well | Record eligible legal route, felling plans and case constraints reviewed, required consultation and checks, authorized positive decision and first delivery evidence |
| How long or cycle | First official authority receipt through completed first release, including case-linked corrections, visits and reviewer queries before issue |
| reference_flow_link | `issued_felling_licence` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First-issued woodland tree-felling licence |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | issuer and applicable England instrument edition; stable case and application lineage; qualifying woodland scope and statutory route; conditional or unconditional first grant; exact issue and initial availability evidence; issuance channel; consultation and visit status; standalone or defensibly separable output; cohort and relevant provider boundaries |

Declare all qualifiers in dataset metadata, process notes, the reference comment or an equivalent field. A missing qualifier leaves the package’s reference flow definition incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| licence_count | reference product | First issuance count | item | Count by authority case lineage and first approved issue event. Deduplicate compartments, polygons, mapped operation descriptors, notices, downloads and the same active case's linked resubmissions. Do not use hectares, planned wood volume, fee, visits or staff numbers as the denominator. |
| record_evidence | proposed felling attributes | Case-specific area, spatial, proposal and constraint facts | original geometry and recorded units | Keep the operative plan version, map lineage, geographic and temporal scope of constraint evidence, proposed operations and attached conditions traceable to the case. Use them to identify the authority's work. Actual biomass, water, machinery or forest emissions are outside the service inventory. |
| physical_basis | inventory quantities | Exchange-specific physical quantity | row unit | Preserve observed source units and conversions by exchange with technology, measurement scope and period. Reconcile the same cohort calculation basis for operating, field, and lifetime asset stages. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Forestry Commission first receives an application linked to one statutory woodland tree-felling case, including a first submission needing clarification. |
| starting_condition_role | Starts linked regulatory handling and resources before validity determination and first issue. |
| product_classification_scope | Initial tree-felling licence issuance is administrating a forestry operation explicitly covered by CPC 3.0 91131. Fuel regulation, general environmental administration and actual forestry are separate. |
| recursive_input_rule | Carry each validated dossier and determined record through the case once. Include qualifying outsourced assessment procured by the authority following either physical coverage or the supplier's documented inventory, with complete non-overlap. |
| upstream_dataset_requirement | Link attributable energy, GIS/hosting, field and office supplies, duty travel, equipment, premises, maintenance and treatment to compatible datasets with delivery and covered stages documented. |
| disclosure | Declare statutory route and edition, case and first release evidence, channel, forestry map and decision evidence boundaries, actual visit and consultation work, co-delivered outputs, resources and all attribution rules. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| authority_only | case validation and pre-issue review | Include authority intake, eligibility and map checks, constraints review, site verification when carried out, consultation and pre-issue register processing where required for the licence, assessment and drafting of felling and restocking conditions, sign-off and initial notice/document delivery. Case work by a contracted supplier on the regulator's behalf belongs within this boundary when verified. Applicant commissioning of forest surveys and independently supplied professional advice is outside. | uk-forestry-act-1967, fc-tree-felling-2025, fc-flo-2025, fc-public-register |
| coordinated_dossier | linked environmental and other approvals | Retain the regulator's consideration of existing ecological/designation evidence and any required licence consultation as licence work. Exclude an independently issued EIA screening or consent, wildlife licence, grant or woodland-plan approval. Separate the authority's consumption of supporting data or procured work from independent delivery and use physical attribution for any shared case work. Reject materially inseparable scopes. | unsd-cpc3-2025, fc-tree-felling-2025, fc-public-register, eu-pef-2021 |
| first_release | authorization and publishing | End at the first authorized issue that makes the approved licence and required communication available to the recipient. Include associated case record and first register write only when required as part of that release. Separate register viewing, later publication, retention, post-issue restocking monitoring and licence enforcement. Approval in a spatial register supports the identity and approval date and is insufficient by itself to infer actual issue channel or field activity. | fc-tree-felling-2025, fc-flo-2025, fc-public-register, fc-approved-map, fc-felling-case |
| land_and_asset | forestry output and support | Exclude felling, skidding, timber marketing, hauling and restoration implementation, as well as landscape carbon or habitat changes under the permit. Include physically attributable authority office, field and supplier support through first issue, with procurement, operating use, upkeep and end-of-life stages of administrative assets partitioned to avoid duplicates. | unsd-cpc3-2025, fc-tree-felling-2025, fc-annual-2025-26, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| licence_intake | Linked application intake and validation | required | Every eligible first-issue case | Establish operator right, linked case, map completeness and corrections | One validated case package for the issued scope |
| woodland_assessment | Woodland spatial review and conditional consultation | required | Every eligible case, with field and public steps conditioned on observed route | Check felling plans, map and land designations, consult and inspect where required; formulate recommended scope and conditions | One assessed regulatory case passed to first issue |
| licence_issue | Licence sign-off and first availability | required | Positive approval and documented first issue | Authorize licence, conditions and map; issue through the applicable channel | One first-issued woodland tree-felling licence |
| regulator_support | Regulatory field, office and digital support | required | Observed authority and commissioned resources related to the receipt-to-issue gate | Measure non-overlapping operations, supplier stage and capital shares; apply conditional site or paper resource cards only if used | Reconciled resource quantity per first-issued licence |

Match each of the two internal case handovers once. Reconcile attribution of support resources between direct stages and support pools. Conditional cards apply to observed technology and activity. Add separate atomic exchanges for any other material actual mailing service, consumable, vehicle, network service, energy, waste or emission, documenting protocol, stage and evidence. Record absent conditional activity and data gaps.

### Process: Linked application intake and validation (`licence_intake`)

#### Outputs

##### Product flows

###### Validated linked woodland felling dossier (`validated_felling_dossier`)

The authority packages the verified standing, corrected map and linked plan version for handover to assessment. Count one logical dossier regardless of files or corrections.

- Selected flow: Validated linked woodland felling dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `uk-forestry-act-1967`, `fc-tree-felling-2025`

### Process: Woodland spatial review and conditional consultation (`woodland_assessment`)

#### Inputs

##### Product flows

###### Validated linked woodland felling dossier (`validated_dossier_received`)

Match receipt by the assessing team to the intake output using authority case lineage. Keep the dossier internal and avoid a second background supply.

- Selected flow: Validated linked woodland felling dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `fc-tree-felling-2025`

#### Outputs

##### Product flows

###### Assessed woodland felling regulatory record (`assessed_felling_record`)

Hand over one assessed case with reviewed maps, recorded consultation and verification decisions, recommendations and proposed conditions. The work is attributable to the licensing decision.

- Selected flow: Assessed woodland felling regulatory record
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assessment` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assessment`
- Sources: `fc-tree-felling-2025`, `fc-public-register`

### Process: Licence sign-off and first availability (`licence_issue`)

#### Inputs

##### Product flows

###### Assessed woodland felling regulatory record (`assessed_record_received`)

Match the sign-off input to the assessment output on the same case and plan version. Treat the handover as an internal exchange.

- Selected flow: Assessed woodland felling regulatory record
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assessment` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assessment`
- Sources: `fc-tree-felling-2025`, `fc-flo-2025`

###### Uncoated A4 office paper (`issue_paper`)

Include office paper consumed for evidenced qualifying issue documentation, with spoiled or corrected print attributed by print job. Convert sheets using evidenced grade, size and grammage. Use the specified at-plant product for matching uncoated copy stock. Verify the grade and model delivery beyond the plant once. Track other stock separately by its actual grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `fc-flo-2025`, `eu-pef-2021`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For woodland licence print stock only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Black laser-printer toner (`issue_toner`)

Measure toner consumed by observed black laser print runs from replacement or usage evidence. Partition the cartridge from its toner only when the product dataset allows non-overlapping treatment.

- Selected flow: Black laser-printer toner
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `fc-flo-2025`, `eu-pef-2021`

###### Paper mailing envelope (`issue_envelope`)

Count envelopes uniquely dispatched for qualifying first issue and convert from documented unit mass. Model physical delivery separately when used and material.

- Selected flow: Paper mailing envelope
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `fc-flo-2025`, `eu-pef-2021`

#### Outputs

##### Product flows

###### First-issued woodland tree-felling licence (`issued_felling_licence`)

Issue one approved licence with all required conditions, map and associated notice at first authorized availability. The authority record links paper or digital delivery evidence to its case.

- Selected flow: First-issued woodland tree-felling licence
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `uk-forestry-act-1967`, `fc-flo-2025`, `fc-felling-case`

##### Waste flows

###### Waste office paper from spoiled licence printing (`spoiled_licence_paper`)

Assign defective, replaced or discarded prints before first issue to the observed paper waste route. Retained or dispatched documents remain with the corresponding records.

- Selected flow: Waste office paper from spoiled licence printing
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `fc-flo-2025`, `eu-pef-2021`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For spoiled licence print stock only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: Regulatory field, office and digital support (`regulator_support`)

#### Inputs

##### Product flows

###### Petrol passenger-car transport service for a site verification visit (`visit_car_travel`)

Use this row for evidenced procured petrol-car passenger transport. From each leg's distance and travelling authority staff, derive passenger-km, then attribute joint stops once. Authority-operated vehicles instead use atomic fuel and emissions rows with vehicle lifetime when relevant.

- Selected flow: Petrol passenger-car transport service for a site verification visit
- Flow property / unit: Transport performance / passenger-km
- Amount rule: Attributable quantity from `cp_visit` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_visit`
- Sources: `fc-tree-felling-2025`, `eu-pef-2021`
- Range: Observed occupied-leg distance conversion
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 4
  - Unit: passenger-km/vehicle-km
  - Basis: For procured petrol-car woodland verification segments, use this check only when one to four documented relevant passengers ride a conventional car for the complete measured segment. Multiply the measured vehicle distance by each actual passenger’s occupancy and apply the shared-leg attribution once. Keep empty repositioning separate and document passenger grouping and driver treatment.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Grid electricity delivered to the regulator office (`office_electricity`)

Meter the relevant office load and derive the licensing share. Keep a metered office computer's electricity in this pool and separately bounded hosting electricity with the supplier.

- Selected flow: Grid electricity delivered to the regulator office
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_office` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `fc-annual-2025-26`, `eu-pef-2021`
- Range: Allocated residual share of a matched electricity meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Use for woodland licensing regulator office circuits with case workstation measurements. Divide the assigned residual kWh by positive independently metered parent kWh after subtracting every directly assigned kWh on those same circuits and intervals. Reconcile assigned uses plus idle or unassigned residual to the parent within metering uncertainty. When a bundled supplier profile already covers a load inside the parent meter, deduct its matched submeter quantity once. Otherwise confirm that the supplier load is outside the meter boundary.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Natural gas supplied to the regulator office for heating (`office_gas`)

Include a site boiler's purchased gas only where its consumption and combustion are inside the study boundary. Convert billed volume using the documented calorific basis and allocate heating using relevant occupancy and serviced floor area.

- Selected flow: Natural gas supplied to the regulator office for heating
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity from `cp_office` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `fc-annual-2025-26`, `eu-pef-2021`
- Range: Matched thermal supply subdivision
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: MJ/MJ
  - Basis: Divide assigned residual the woodland regulator office’s metered boiler gas input on one calorific basis by positive residual metered supply after subtracting direct assignments at the same meter and over the same delivery period. Check closure among any unrelated zones and direct gas loads, the case cohort and any unassigned residual. Keep separately supplied heat, boiler fuel and electricity in their respective pools.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Hosted virtual CPU service for regulatory GIS and case assessment (`gis_hosted_compute`)

Record attributed compute for map checks and case processing when the supplier accounts for virtual CPU hours. Match provider generation, region and service window with the measured workload.

- Selected flow: Hosted virtual CPU service for regulatory GIS and case assessment
- Flow property / unit: Virtual CPU service time / vCPU·h
- Amount rule: Attributable quantity from `cp_hosting` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `fc-tree-felling-2025`, `fc-flo-2025`, `itu-l1410-2024`

###### Hosted active block-storage service for regulatory case files (`gis_hosted_storage`)

Measure the attributable in-boundary active storage capacity-time for case documents and maps when the storage stage is distinct. Exclude post-release retention and overlapping storage supplied within compute.

- Selected flow: Hosted active block-storage service for regulatory case files
- Flow property / unit: Storage capacity-time / GB·h
- Amount rule: Attributable quantity from `cp_hosting` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `fc-flo-2025`, `itu-l1410-2024`

###### Handheld GNSS receiver for field verification (`survey_gnss_receiver`)

Charge the recorded lifetime share of a dedicated receiver only when it was used on qualifying checks. Leave its operating electricity and independently modelled battery outside the receiver stage if already counted.

- Selected flow: Handheld GNSS receiver for field verification
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `fc-tree-felling-2025`, `eu-pef-2021`
- Range: Tagged asset ledger reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: For the tagged receiver actually used during woodland checks, divide attributable item-equivalents by positive starting item stock of the same unit. Allocate via logged active survey time and positive full-life survey capability on the same basis. Reconcile assigned shares, other documented uses and any residual, with each asset or treatment handover booked once. A reused unit remains in the service ledger until its verified retirement.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Laptop computer used for woodland case work (`regulator_laptop`)

Charge case work a share of embodied laptop manufacture and separately tracked maintenance or treatment from useful lifetime. Measure the operating load only once with a compatible boundary.

- Selected flow: Laptop computer used for woodland case work
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `fc-tree-felling-2025`, `fc-annual-2025-26`, `itu-l1410-2024`

###### Office fit-out area for the regulatory team (`regulator_office_space`)

Attribute a documented share of embodied fit-out, maintenance and replacement of the relevant office area across its useful life and all users. Use only where a distinct premises or fit-out dataset and measured space exist.

- Selected flow: Office fit-out area for the regulatory team
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `fc-annual-2025-26`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Waste laptop routed to electronics treatment (`retired_office_laptop`)

If laptop treatment is outside the embodied product dataset, assign documented retired laptop mass and treatment route using the same full-life case share. A covered supplier treatment stage suppresses this separate waste exchange.

- Selected flow: Waste laptop routed to electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `fc-annual-2025-26`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Tagged asset ledger reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For one documented retired woodland licensing laptop handover, divide apportioned waste mass by positive the independently weighed net discard mass of the same unit. Allocate via matched lifetime device use including other work served by that unit. Reconcile assigned shares, other documented uses and any residual, with each asset or treatment handover booked once. A reused unit remains in the service ledger until its verified retirement.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

##### Elementary flows

###### Carbon dioxide, fossil, emitted to air by office gas boiler (`boiler_fossil_co2`)

For qualifying onsite combustion quantify atmospheric fossil CO₂ using the attributed gas load and documented compatible factor. Add other measured or material pollutants as separate elementary exchanges. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory. Apply the named fossil CO₂ exchange for direct release to non-long-term air with no evidenced finer receiving compartment. Confirm the fuel fossil carbon share separately for a blend.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_office` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `epa-ghg-hub-2024`
- Range: IPCC fossil CO₂ factor uncertainty
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 54300
  - Upper: 58300
  - Unit: kg/TJ
  - Basis: Per TJ of attributed pipeline natural gas at net calorific value for commercial and institutional stationary combustion, IPCC Energy Table 2.4. Multiply by the documented fossil-fuel energy and keep all non-fossil contributions separate. Use direct measurements or a better matched fuel-specific factor where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| case_direct | dedicated qualifying administrative work | Assign authority and commissioned work to the beneficiary case from linked records, including intake corrections and field checks. Subdivide distinct activities and outputs first. Treat a true independent authorization issued from the same dossier as a separate output. If a material component remains inseparable on physical evidence, withhold a qualifying dataset. | fc-tree-felling-2025, eu-pef-2021 |
| non_issue_case | refused, withdrawn, pending and repeated records | Keep refused and withdrawn case work as separately recorded regulatory work with zero qualifying output. Preserve its shares in every shared driver. Record pending work with an opening and closing case ledger and carry linked quantities to the period of first issue only if completed. Link corrections and resubmissions still inside the initial licence lineage to the same result. Disclose and reconcile distinct later cases and unlinked overhead separately without recasting any negative outcome as a licence. | uk-forestry-act-1967, fc-tree-felling-2025, fc-flo-2025, eu-pef-2021 |
| pool_partition | shared transport, site, consultation and digital pools | For each measured period and compatible exchange, use the causally relevant driver covering every user before summing the issued-case shares. Use officer minutes for shared review sessions and case-support tasks, leg distances and passengers for transport, metered demand or connected-load time for electricity, occupancy and floor area for thermal/site pools, and compute time, capacity-time or documented load metrics for digital pools. Subdivide heterogeneous workloads and cover common work, idle or unassigned shares explicitly. Use a supplier composite only if all included activities and stages are declared, partitioned once and compatible. | fc-tree-felling-2025, fc-annual-2025-26, eu-pef-2021, itu-l1410-2024 |
| asset_life | full lifetime and end-of-life partition | Across all users and both qualifying and other uses, reconcile each relevant asset's full useful-life workload against the same driver for the cohort. Use actual or documented forward lifetime asset-use time, office area-time, or vehicle lifetime distance for the corresponding stage. Apply the share to manufacture, maintenance, replacements and end of life. Track the numerator and denominator per stage if activity or life differs. Avoid double-counting supplier hardware, facilities, use-phase energy or treatment already present in another dataset. | fc-annual-2025-26, eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | licence_intake | Linked case dossier at handover | Authority intake and handover ledger | Case lineage, applicant authority verified, first authority receipt time, plan/version ID, geometry revision, handover ID and time | Join office intake, correction and transfer records. Use a de-identified case key in the model. Deduplicate versions into one validated case dossier. Reconcile assessment receipts to handovers. | item | Per application and correction | Linked receipt through validation | Responsible Forestry Commission team and its intake provider | per reference flow | Dated intake and transfer event, link audit |
| cp_assessment | woodland_assessment | Assessed decision-ready case | Spatial review and consultation case record | Case and map version, reviewed designations or evidence, consultations and authority response, visit reason/disposition, separate approval links, proposed conditions, handover ID | Join the review log, consultation record and plan package. Mark field activity only where the visit record supports it. Keep one operative assessed dossier per authorized case and link all authority case work by scope. | item | Per review, consultation and completed assessment | Case review through sign-off handover | Responsible regulator and commissioned case provider | per reference flow | Map revision history and consultation and handover record |
| cp_issue | licence_issue | First-issued felling licence | Authorized decision register and first delivery audit | Case lineage, original licence identifier, approval time, conditions status, map version, channel, availability time, first notice evidence, linked repeat and correction IDs | Join the signed or electronic approval to portal availability and notification or dispatch/collection proof. Verify both approval and actual first release. Count distinct original licences first made available. Keep notice non-duplicates linked to the licence. | item | Per issue event | Through first authorized availability, by completion cohort | Authority, relevant release service and authorized recipient interface | per reference flow | Original approval and independently evidenced first release channel and time |
| cp_media | licence_issue | Paper, toner, envelope and spoiled paper exchanges | Print, mailing and waste records | Licence or job linkage, paper sheets and grammage, toner usage or cartridge balance, envelopes and unit mass, waste weight and route | Link output queue or job ticket to material measurements, printer service stock and waste records. Reconcile mass separately for each exchange. Directly assign measured issues; for shared releases use covered print counts or dispatch records and reconcile stock and waste. | kg | Per print/dispatch and waste pickup | Actual issue preparation through first release | Authority or commissioned print and dispatch facility | per reference flow | Meter/job logs, stock records and treatment manifest |
| cp_visit | regulator_support | Procured site verification travel | Field officer itinerary and supplier travel record | Case-linked order and route, stop purpose, legs and distance, passengers on each leg, travel mode, separate field activities and return leg | Join verified visit log to supplier journey records and reconcile reported trip distance to itinerary. Record and separate all public and other stops. Directly assign single-purpose legs. Share common and return legs across actual stop purposes using evidenced distances or route-specific incremental contribution. | passenger-km | Per journey and leg | Trips actually undertaken during the pre-issue gate | Operator route including shared stops and return | per reference flow | Visit report, diary, route and passenger record, operator dataset scope |
| cp_office | regulator_support | Office electricity, gas and direct combustion | Site meter, invoice and relevant reporting boundary | Service location, occupiers and landlord, meter scope, time and kWh, billed gas and heating value, assignment driver, emission factors, outside-period reconciliation | Obtain authority or landlord/site records. Match energy and emission calculations to each source unit and stages, recording an unallocated residual if the pool cannot be reconciled. Separate office loads and drivers before assigning case cohorts. Reconcile all occupiers and tasks. Apply a documented compatible emission factor to assigned boiler gas. | kWh / MJ / kg | Each covered meter cycle | All occupied periods touched by the linked cohort | Covered authority office, occupiers, meters and separately supplied facilities | per reference flow | Meter interval, invoice, floor/occupancy register, fuel specification and factor |
| cp_hosting | regulator_support | Regulator case GIS compute and storage | Workload telemetry and provider system boundary declaration | Applicable case or workload, job vCPU-hours, GB-hours, region, capacity, facility load, network and hardware stage coverage, common workload and billing window | Join platform or host metering to case GIS and document records. Obtain provider environmental and delivery-stage inventories for the actual service. Assign dedicated use directly and allocate shared operation, idle capacity and supplier stages with physically relevant usage accounting. Remove overlapping compute and storage services. | vCPU·h / GB·h | Per job or billing period | Pre-issue service intervals; track the cutoff by case | FLO or other applicable case environment, GIS and covered host region | per reference flow | Provider workload metrics, allocation drivers and covered stage attestation |
| cp_assets | regulator_support | Regulator survey device, laptop, office fit-out and waste | Asset card, useful-life and disposal records | Asset identity or serviced area, in-service and disposal dates, observed or justified total lifetime workload, qualified use and other use, stage coverage, maintenance and treatment evidence | Link authority and relevant supplier asset registers to field assignment, occupancy and support records. Reconcile embodied quantity, upkeep and waste separately. Share manufacture, servicing, replacement and treatment over all user loads with matched full-life drivers. Partition operating energy separately. | item / m² / kg | At acquisition, deployment, upkeep and disposal; periodically for usage | Full justified useful life by asset and stage | Observed regulator or supplier assets; exclude the licence holder's assets | per reference flow | Acquisition and disposal records, useful life evidence, measurements and dataset stage coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| issue_cohort | first-issue denominator | N = count of distinct first-issued licences made available within the selected completion cohort. Deduplicate one statutory disposition by original authorization and linkage. If N = 0, do not report an intensity. | Case lineage, approval reference, approved plan, issue event and availability proof | N in item | fc-tree-felling-2025, fc-flo-2025, fc-felling-case |
| shared_physical | operation pools | Each period/pool share = measured pool quantity × cohort beneficiary driver / total matched driver. Include the resource-bearing cohort activities from every touched period. Cover all beneficiaries including non-output work and record any unresolvable residual as a completeness gap. | Metered pool, intervals, a complete observed driver and attribution ledger | Attributable source quantity in the row unit | fc-annual-2025-26, eu-pef-2021, itu-l1410-2024 |
| non_output_bridge | cross-period case balances | For each physical quantity and period, reconcile opening linked work + new occurrence = completed qualifying + separately disposed non-qualifying + closing linked work, with unrelated work and residual identified outside the linked bridge. Count first availability once. Carry body and stages with the identified cases until closure. | Case status over time, linked exchanges, units and issue date | Period and completion-cohort reconciliation | fc-flo-2025, eu-pef-2021 |
| leg_and_energy_units | conversion for selected exchanges | Procured leg service = recorded kilometres × attributable passenger count after route attribution. Convert sheets using sheet area × paper grammage, envelopes by unit mass, gas by documented calorific value, and fossil CO₂ by attributable gas quantity × compatible factor. Keep each resulting quantity separate. | Distance, occupancy, supplier basis, paper specifications and gas measurements and factor | Passenger-km, kg, MJ and kg as applicable | fc-tree-felling-2025, fc-annual-2025-26, eu-pef-2021 |
| lifetime_share | capital and separate treatment stages | Attributable asset quantity for a stage = measured complete asset stage quantity × beneficiary use / documented all-user full-life use, using the same physical driver and basis. Use non-overlapping provider, premises, travel and device inventories and disclose projected life assumptions. | asset/site records, scope, full life, driver use and stage coverage | Fractional item, area or stage mass attributable to the cohort | fc-annual-2025-26, eu-pef-2021, itu-l1410-2024 |
| normalize_inventory | each foreground exchange | Quantity per reference flow = (dedicated linked quantity + reconciled shared cohort quantity + relevant full-life stage quantity) / N. Include only non-overlapping components in the exchange's physical unit. Report the authorized output as one item and balance intermediate records internally. | One completion population, eligible units and exchange calculation records | Atomic physical exchange per issued licence | eu-pef-2021, itu-l1410-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_issue_identity | first licence and historical evidence | Use case and authorization lineage with contemporaneous delivery records, actual version and channel. Approval polygons alone are insufficient for issue availability or resource claims. | Authority issue log, case lineage and release proof |
| quality_assessment_scope | review, consultations, visits and co-bundles | Confirm scope and timing with regulator map, requirement, consultation and visit records. Use observed activity for conditional pathways. Compare metadata and evidence of any separate environmental or plan approval. | Versioned file and recorded visit, co-delivery boundaries and terms |
| quality_physical_pool | energy, field activity, provider and assets | Obtain boundary-aligned physical consumption, user loads and lifetime records by exchange. Do not substitute group-wide totals or registration counts for case-specific inventory evidence. Document geography, technology, periods, cutoffs and conversion factors. | Site and supplier datasets, metering, fleet and capacity records, allocation and lifecycle coverage |
| quality_unresolved | unobserved physical amounts and dataset links | Distinguish absent conditional activity, zero measured usage and missing data. Disclose unsupported flows, assumptions and material gaps and test sensitivity to driver, visits and capital lifetime where defensible. A documented applicability or materiality judgement cannot supply a missing quantity. | Completeness and sensitivity register, verified dataset identifiers and residual check |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_output | reference flow and completion cohort | Reject a reference without one item for a first-approved Forestry Commission woodland licence with evidence that the licence and its first issue notice were made available. Validate date/edition scope and stable case-to-authorization lineage including repeated polygons, corrections, permits and channels. | uk-forestry-act-1967, fc-flo-2025, fc-felling-case |
| validate_intermediate | linked regulatory process | Check that the validated dossier and assessed record match the corresponding handovers and conserve amounts on both sides. Verify qualifying maps, scope and conditions, actual consultation and field status and the independently modelled or excluded adjacent decisions. | fc-tree-felling-2025, fc-public-register, fc-flo-2025 |
| validate_quantities | foreground physical exchanges | Check direction, dimensions, source-to-row conversions, provider boundary and data coverage. One exchange per row. Assert conditional flows only with evidence. Quantify missing relevant flows or flag and withhold a qualified result if the material gap remains. | fc-tree-felling-2025, eu-pef-2021, itu-l1410-2024 |
| validate_reconcile | shared pools and assets | Check driver coverage over all activities, refusal and withdrawal shares, full-life documented denominators, period carryover and attribution reconciliation. Reject material double counting or out-of-scope forestry operations, post-issue activity and separately delivered regulatory outputs. | fc-tree-felling-2025, fc-annual-2025-26, eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset representing case-level Forestry Commission administration through first issue of a woodland tree felling licence |
| downstream_use | Link one qualifying first-issue service as an administrative input in a downstream woodland management or project LCA, or assess that service in a standalone study. Match the jurisdiction, statutory route, issue evidence and workflow scope. |
| allowed_use | Comparable Forestry Commission first-issue service of an evidenced historical or contemporary workflow with case-level foreground boundaries and separate physical supplies |
| excluded_use | Proxy for all forestry or 91131 administration, resource factors from the 2018 approval map, timber production, general environmental consent or control after issue |
| required_metadata | Jurisdiction, legal and workflow edition, case and authorization key, approved scope, issue availability evidence and channel, actual conditions/work, periods and cohort, shared driver and supplier coverage |
| required_quality_disclosure | Spatial record limitations, unresolved dataset links, candidate scientific status, exclusions, gaps, residuals and sensitivity treatment |
| update_trigger | A changed statutory licensing route, change to FLO issuance or consultation, altered provider scope, significant change of resource use or resolution of material evidence gaps |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 491 (91131), pp. 492 and 494 (91132 and 91140). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Explicit assignment of issuing tree-felling licences to forestry administration, with adjacent boundaries. |
| uk-forestry-act-1967 | official_guidance | Forestry Act 1967, §§1, 9 and 10, legislation.gov.uk revised texts. https://www.legislation.gov.uk/ukpga/1967/10/section/1/data.xml https://www.legislation.gov.uk/ukpga/1967/10/section/9/data.xml https://www.legislation.gov.uk/ukpga/1967/10/section/10/data.xml | Authority, cases requiring forestry approval and statutory power to grant conditions; apply the legally relevant edition. |
| fc-tree-felling-2025 | official_guidance | Forestry Commission, Tree felling: getting permission, July 2025, PDF pp. 15–19, §§5.3, 6.1–6.5.1. https://assets.publishing.service.gov.uk/media/689ef6c7b4b6acd341133a26/FC_Tree_Felling_July_2025.pdf | Intake, potential site visits, map and woodland review, statutory consultation, environmental constraints, approvals and proposed conditions. |
| fc-flo-2025 | official_guidance | Forestry Commission Operations Note 045, Felling Licence Online external user guide v2.6, December 2025, PDF pp. 19–21. https://assets.publishing.service.gov.uk/media/69442ffc9273c48f554cf636/FLO_external_user_guide_--_operations_note_45_full__v2.6_.pdf | Asynchronous review requests, first notification and available approved downloadable document; a contemporary workflow only. |
| fc-public-register | official_guidance | Forestry Commission, Consultation and the public registers, felling licence proposal, consultation and register decisions sections. https://www.gov.uk/guidance/consultation-and-the-public-registers | Required pre-issue consultation and public record steps, timing, exclusions; distinguish records independent of issuance. |
| fc-approved-map | official_guidance | Forestry Commission national Felling Licence Applications (England), publisher catalogue, dataset scope and field schema. https://www.data.gov.uk/dataset/470a3d60-612a-444d-8605-b7db96b89804/felling-licence-applications-england https://services2.arcgis.com/mHXjwgl3OARRqqD4/ArcGIS/rest/services/FellingLicenceApplicationsEngland/FeatureServer/0?f=pjson | Mapped approved areas and a shared FELLREF across individual operation areas. Identity and dates, without actual handling or resource telemetry. |
| fc-felling-case | official_guidance | Forestry Commission ArcGIS approved felling features for FELLREF 019/526/17-18, OBJECTID 8830 and 23134; both show conditional approval on 30 April 2018. https://services2.arcgis.com/mHXjwgl3OARRqqD4/ArcGIS/rest/services/FellingLicenceApplicationsEngland/FeatureServer/0/query?where=FELLREF%20%3D%20%27019%2F526%2F17-18%27&outFields=OBJECTID%2CFELLREF%2CFEATDESC%2Cdate_registered%2Cdate_approved%2Cdate_expires&orderByFields=OBJECTID%20ASC&returnGeometry=false&f=pjson | One historical statutory positive approval spanning multiple operations. The metadata do not establish issue channel, delivery time, visit, actual felling or physical flow quantity. |
| fc-annual-2025-26 | official_guidance | Forestry Commission Annual Report and Accounts 2025–26, Sustainability (PDF pp. 24–25, printed pp. 21–22). https://assets.publishing.service.gov.uk/media/6a54f8392467584757371e49/E03631961_Forestry_Commission_ARA_2025-26_ACCESSIBLE.pdf | Agency, landlord and shared-estate energy and travel coverage. The Core Forestry Commission estate is not independently occupied or apportioned by the landlord report. Group totals do not measure this licence. |
| eu-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, consolidated Annex I, §§3.2.1, 4.4.3–4.4.4 and 4.5. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Function, transport, capital relevance and physical attribution methods; use measured local sources. |
| itu-l1410-2024 | standard | ITU-T Recommendation L.1410 (11/2024), §§7.2.3.5 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Disjoint ICT hosting, supplier operations, equipment and covered stages; no numerical defaults. |
| epa-ghg-hub-2024 | method_factor | [U.S. EPA Emission Factors for Greenhouse Gas Inventories, 5 June 2024](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | Table 1 illustrates stationary-combustion gas-specific factors and their fuel or higher-heating-value basis. Select a factor for the actual jurisdiction, fuel blend, equipment and period. Report fossil CO₂ by mass and retain the underlying source and conversions. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Table 2.4. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | CO₂ factor uncertainty for matched fuel and combustion categories on a net calorific value basis. |
