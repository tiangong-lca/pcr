---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-external-affairs-diplomatic-and-consular-serv-f8164360
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First issue of a limited-use Canadian emergency travel document abroad

## 1. Scope and Applicability

This PCR covers a Canadian government mission abroad first authorizing, issuing and officially making available one limited-use emergency travel document in an eligible urgent consular case. The selected service concerns a Canadian citizen outside Canada for whom a temporary passport cannot be obtained in the urgent circumstances. The issuing mission records the allowed travel purpose, for example direct return to Canada, return to the country of residence or travel to a Canadian office abroad with full passport services, as applicable to the issuing rules in force.

Global Affairs Canada (GAC) reported 1,663 emergency travel documents issued in FY 2024–25, in a separate category from temporary and new passports. In the report’s anonymized Mexico case, the traveller returned to the embassy the next day to start an application for a new passport. The consular officer later told the traveller to return the following day to complete the travel document process. An emergency travel document was subsequently issued, and the officer then assisted the traveller at the airport. Use the annual count for reported issuance and the case for the documented sequence. Establish first availability, issue method, physical quantities and attributable activities from verified records for each study case.

The gate starts at first official receipt of the linked urgent document request by the issuing mission or a traceably referred intake service. It ends with the first authorized handover or documented release for actual availability to the authorized recipient. Include the mission's case-specific verification and instructed support. Exclude ordinary and temporary passports, domestic passport office outputs, other domestic or foreign-authority documents, copies and reissues, independent consular welfare work, border or transit processing, and actual passenger travel or evacuation. Earlier welfare work and later airport accompaniment in a joint case stay outside unless a distinct documented task belongs directly to the pre-issue document determination.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-external-affairs-diplomatic-and-consular-serv-f8164360 |
| classification_refs | CPC 3.0 91210 Public administrative services related to external affairs, diplomatic and consular services abroad (narrower scope) |
| covered_products | First authorized issue and availability of a Canadian limited-use emergency travel document in an eligible case handled by a Canadian mission abroad |
| excluded_products | Ordinary, special, diplomatic and temporary passports; unrelated eligibility or civil status outputs; domestic and third-country issuers; repeated and replacement documents; passenger travel or aid and post-issue support |
| representative_product | One authorized and first available limited-use emergency travel document from the issuing Canadian mission |
| production_route | Linked official urgent intake, citizenship and urgent eligibility verification, issuance conditions and production, authorization and first official release |
| market_state | Completed public consular service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Assess the urgent case under the applicable mission process and issue the official Canadian emergency travel document with limited validity and authorized use |
| How much | One distinct original document actually issued and first made officially available for one eligible applicant-level case |
| How well | Document authorized overseas issuer, eligible citizen/urgency and temporary-passport unavailability, limited use under the decision and recorded actual first issue and official availability |
| How long or cycle | First official receipt or traceable referral intake of the eligible linked urgent document request through first authorized availability, including qualifying follow-ups and evidence completion |
| reference_flow_link | `issued_emergency_travel_document` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First-issued Canadian limited-use emergency travel document from a mission abroad |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | issuing overseas authority and applicable dated program rules; pseudonymous applicant-level case lineage; verified urgency and eligible citizenship outside Canada; unavailability of a temporary passport; limited validity and authorized travel purpose category; original authorizing and issue record; case-linked first authorized availability and release channel; actual language support and document handling route; completion cohort and mission/provider coverage |

Declare all qualifiers in metadata, process notes, reference flow comment or an equivalent field using de-identified case links. Missing required qualifiers make the package reference flow incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| document_identity_count | one case with first original authorization | Distinct actual issued and available documents | item | Count by issuing mission, pseudonymous applicant-level case, original approved document token and first authorized availability. Match referral, contact, follow-up and repeat visit records once. One family contact may cover multiple persons, each countable only with a distinct original issue evidence and independently identifiable eligible case. Pages, notice, stock serials on spoiled media, refund, fee, duplicate dispatch or read receipt add no output. |
| service_evidence | actual mission time, language services and document handling | Matched person or workgroup activity and physical quantity | native recorded unit | Link intake, urgent determination, support or translation and issue to coded events. Record language pair/category and delivered translation or interpretation workload only where observed, preserving source words or commissioned interpreter minutes separately. Time awaiting a response or collection is a case window. Attribute only associated operating load or evidenced reserved capacity, with active work time measured separately. |
| measured_carriers | physical media, dispatch and ICT units | Physical quantity by carrier and provider delivery stage | row unit | Keep supplied document media quantities and mass or items tied to actual batch and supplier boundary. Reconcile usable, issued, retained, spoiled or destroyed units. Separate observed facility electricity, hosting/transfer, actual in-gate mission courier and end-of-life quantities with consistent physical units. A published document type or period count is not a consumable specification or environmental value. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First official receipt or documented referral of the linked applicant-level request for the limited-use emergency travel document, at the issuing mission or designated consular intake. |
| starting_condition_role | Opens documented issuer-side case activity. Admit separately identifiable referral work of another consular point only when it actually serves this document case. |
| product_classification_scope | Administrative work of a foreign mission delivering an emergency document is a bounded CPC 3.0 91210 consular service. Other permits, domestic passport processing, visa/immigration decisions, foreign cooperation or actual travel have distinct scopes. |
| recursive_input_rule | Carry each intake and approved issue dossier once. Measure each actual mission, other office or instructed supplier's attributable work by compatible disjoint inventories. Include use of evidence from another authority in the issue assessment without treating an independent authority output as the mission issuing the reference document. |
| upstream_dataset_requirement | Use measured physical media and consumables with declared manufacturer stages, actual facility or acquisition energy, translation or interpretation and delivery support, hosted ICT and networks, equipment and premises, upkeep and treatment. Select compatible local power and supplier technologies and relate direct quantities to the observed service periods. |
| disclosure | Describe class and purpose of the document, eligible gate and mission/referral division, modality, qualified completion evidence, language and support scope, physical units and state, shared and lifetime allocations, missing values and route exclusions. Use de-identified case summaries and omit document identifiers and applicant information from delivered LCA data. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| intake_and_referral | linked urgent request, mission opening and inter-office referrals | Include authority intake, formal triage that decides appropriate travel document type, linkage of contacts and relevant receipt/referral records from an embassy, high commission, consulate or case-specific support function. General emergency calls, routine advice, after-hours readiness and shared capacity only contribute to the extent of evidenced attributable support. Treat the originating and issuing offices as distinct resource owners and the same original case as one service chain. | ircc-document-types, canada-consular-charter, gac-consular-2024-25, gac-results-2025-26 |
| eligibility_and_language | urgent eligibility, supporting evidence, and language activities | Include documented activities to verify eligible Canadian citizenship, urgency, suitability, inability to obtain a temporary passport and limited travel requirements. Capture actual mission consultations, clarification, requested supporting information and case-specific text translation, live interpretation and quality review only where supplied or procured for this decision. Preserve minutes or words and provider coverage without confidential text. Outside the gate are applicant-procured services and unrelated hotel, family, hardship, rescue or travel arrangements. Where a contact served several tasks, subdivide and allocate its actual physically linked share. | ircc-document-types, gac-consular-2024-25, canada-consular-charter, pspc-language-services, eu-pef-2021 |
| producing_and_handing_off | authorizing, documented preparation and first availability | Include the issuing mission’s decision, attributable payment or waiver administration where performed, actual document preparation and checks, state/stock reconciliation and authorized first delivery or documented first availability for collection. Include a direct official transfer to a responsible release point only when necessary and evidenced before availability. Exclude preparation of a distinct passport or citizenship product, duplicate after issue, later personal support, foreign transit or immigration decisions, airport escort and actual journeys. Preserve document production as observed media and measured resources without using security design or control specifications. | ircc-document-types, ca-travel-doc-services-fees, gac-consular-2024-25, gac-consular-2025-26 |
| operations_and_privacy | mission shared properties, local transport, office hosts and external suppliers | Include physical quantities from evidenced mission or central support and procurement stages through first availability. Use separately metered local power, facility and equipment use, observed storage and contacts, and authorized route-specific transport or courier services with demonstrated scope. Keep landlord, shared tenants, translation partner and platform boundary stages mutually exclusive. For digital and privacy purposes use anonymous coded events and quantitative parameters. Exclude the content of case documents, identifiers, access controls and security features from the published inventory. | gac-results-2025-26, gac-2026-mission-sustainability, pspc-language-services, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| etd_intake | Document-specific urgent mission intake and referral reconciliation | required | Every eligible issued case, with actual referred or direct receipt identified | Open linked applicant-level evidence and identify the relevant document pathway and actual referred work | One linked urgent consular intake dossier |
| etd_eligibility | Eligibility assessment and limited-travel decision support | required | Every issued case with documented urgency and specific eligibility | Review citizenship, urgency and alternative availability, check evidence and the applicable travel purpose, and reconcile case-specific language or external support | One documented case decision record ready for authorized issue |
| etd_issue | Mission authorization, document preparation and first official availability | required | Authorized first limited-use document and release evidence | Assign work to original approved document token, reconcile actual media, authenticate outcome and record first availability | One first-issued limited-use Canadian emergency travel document |
| etd_support | Mission utilities, logistics, digital and equipment support | required | Actual case-attributable Canadian mission or directly enlisted support | Reconcile transport and site and provider resources and full-life asset stages without overlap | Measured and reconciled exchanges per qualifying first-issued document |

Match the two internal handovers on the same linked case. Attribute physical resources and supplier services once across direct and support stages. The conditional cards require actual evidence. Where the observed route includes other material carriers, single media types, equipment, vehicle fuel, wastewater, waste or direct releases, add separate atomic exchanges with documented physical basis, collection and disjoint stage boundaries. Record evidenced absences and gaps.

### Process: Document-specific urgent mission intake and referral reconciliation (`etd_intake`)

#### Outputs

##### Product flows

###### Linked emergency travel document intake dossier (`urgent_intake_dossier`)

Hand one case dossier to assessment with the relevant referral and urgent request confirmed. Match follow-up contacts to the case token.

- Selected flow: Linked emergency travel document intake dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `ircc-document-types`, `canada-consular-charter`, `gac-consular-2024-25`

### Process: Eligibility assessment and limited-travel decision support (`etd_eligibility`)

#### Inputs

##### Product flows

###### Linked emergency travel document intake dossier (`urgent_intake_dossier_received`)

Match the received dossier to the same applicant-level authorized intake. An internal handover carries an existing case across stages.

- Selected flow: Linked emergency travel document intake dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `ircc-document-types`, `canada-consular-charter`

###### Mission-commissioned human written translation of supporting evidence (`contracted_document_translation`)

Count documented source words for the actual commissioned written task relevant to the issue decision. Record delivered scope and boundary of revision and provider ICT. Use source-character quantities only with an evidenced compatible model or language-specific conversion and keep applicant-procured translation outside.

- Selected flow: Mission-commissioned human written translation of supporting evidence
- Flow property / unit: Source text count / source word
- Amount rule: Attributable quantity from `cp_language` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_language`
- Sources: `pspc-language-services`, `canada-consular-charter`, `eu-pef-2021`

###### Mission-commissioned live spoken interpretation for eligibility clarification (`contracted_live_interpretation`)

Measure time actually delivered by the authorized interpreter for the document decision. When several related subjects are discussed, separate documented case segments and allocate shared preparation and review with a causal driver.

- Selected flow: Mission-commissioned live spoken interpretation for eligibility clarification
- Flow property / unit: Service time / interpreter-h
- Amount rule: Attributable quantity from `cp_language` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_language`
- Sources: `pspc-language-services`, `canada-consular-charter`, `eu-pef-2021`

#### Outputs

##### Product flows

###### Validated limited-use emergency travel document authorization dossier (`validated_issue_decision`)

Combine the eligibility determination, applicable route category and conditioned decision evidence as one case package for issue. Preserve this decision stage separately from physical preparation and first handover.

- Selected flow: Validated limited-use emergency travel document authorization dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_eligibility` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_eligibility`
- Sources: `ircc-document-types`, `gac-consular-2024-25`, `gac-consular-2025-26`
- Range: Final dossier handoff completeness
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/case
  - Basis: One final validated authorization per matched handoff for first issue. Keep eligibility rework and spoiled booklets separate. Test per candidate case lineage at the handoff cutoff. Count zero only where the ledger confirms no completed final handoff by that cutoff. The range applies to the linked case state before normalization.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ircc-document-types`

### Process: Mission authorization, document preparation and first official availability (`etd_issue`)

#### Inputs

##### Product flows

###### Validated limited-use emergency travel document authorization dossier (`validated_issue_decision_received`)

Match issue preparation to the validated dossier, approved use category and case history once.

- Selected flow: Validated limited-use emergency travel document authorization dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_eligibility` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_eligibility`
- Sources: `ircc-document-types`, `gac-consular-2025-26`

###### Supplier-delivered unissued emergency travel document booklet stock (`supplied_document_booklet`)

Use inventory and supplier evidence for the actual delivered stock class and consumed item count. A purchased booklet includes its covered manufacturing materials, with any additional truly separate media modeled once. Do not infer its composition from the publicly described folding format.

- Selected flow: Supplier-delivered unissued emergency travel document booklet stock
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `ircc-document-types`, `eu-pef-2021`

###### Uncoated A4 office paper for actual case working prints (`working_office_paper`)

Record A4 working paper only when actually consumed in case preparation. Keep its quantity and treatment separate from supplied travel-document stock and measured other paper formats. Link this mass flow only for actual uncoated copy stock procured for the case. Check the supplier paper grade and use the plant production boundary. Include delivery separately when outside the linked dataset.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `gac-consular-2024-25`, `eu-pef-2021`
- Range: Provisional ordinary uncoated office sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.004366
  - Upper: 0.006237
  - Unit: kg/sheet
  - Basis: Per blank A4 office sheet, assuming ordinary copy stock of 70–100 g/m² and using sheet area times grammage divided by 1,000. Verify actual area and stock grammage or weigh sheets. Count physical sheets regardless of printed sides.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Black laser-printer toner for observed case printing (`working_black_toner`)

Use measured attributable toner consumption only for a confirmed separate laser-print stage with compatible stock records. Keep cartridge or bundled supplier production quantities from covering the same consumable twice.

- Selected flow: Black laser-printer toner for observed case printing
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `gac-results-2025-26`, `eu-pef-2021`

###### Paper envelope used in a documented first document dispatch (`document_dispatch_envelope`)

Include actual packaging for a verified authorized document dispatch within the gate. Link a measured envelope mass or justified stock conversion to load and packaging stage. Pickup has no assumed envelope.

- Selected flow: Paper envelope used in a documented first document dispatch
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `canada-consular-charter`, `eu-pef-2021`

#### Outputs

##### Product flows

###### First-issued Canadian limited-use emergency travel document from a mission abroad (`issued_emergency_travel_document`)

Record one valid original issue when first officially available to the authorized recipient. Link a protected non-identifying case token to evidence of document class, actual issue and first availability.

- Selected flow: First-issued Canadian limited-use emergency travel document from a mission abroad
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `ircc-document-types`, `gac-consular-2024-25`, `ca-travel-doc-services-fees`

##### Waste flows

###### Discarded emergency travel document booklet stock sent to documented treatment (`spoiled_travel_document_booklet`)

Use measured mass or an observed unit-mass conversion for spoiled units actually disposed of by the responsible issuer or supplier. Record treatment route without recording protections or document identity. Retain stock that is neither issued nor disposed as a balance.

- Selected flow: Discarded emergency travel document booklet stock sent to documented treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `ircc-document-types`, `gac-2026-mission-sustainability`, `eu-pef-2021`
- Range: Controlled booklet spoilage balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Discarded booklet mass divided by positive independently reconciled mass of the same issued stock lot available to the case process. Use matching stock masses before damage or weigh and report added water, labels or attached materials separately. Reconcile opening stock, newly issued stock, accepted documents, retained and returned booklets.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Discarded uncoated case working paper sent to documented paper treatment (`case_working_paper_waste`)

Record only the separate office-paper stream. Reconcile spoilage and dispatch or retention so the same paper does not enter both waste and delivered units.

- Selected flow: Discarded uncoated case working paper sent to documented paper treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `gac-2026-mission-sustainability`, `eu-pef-2021`
- Range: Documented paper discard balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the measured mass in kg of consular case working paper outside booklet stock discarded through this exchange’s documented treatment route by the independently reconciled positive mass in kg of matching paper issued to the same work. Use dry paper substrate mass for both quantities and match the lot and period. Include opening stock actually used, exclude returns, and reconcile retained records, dispatched records and other treatments separately. Remove or correct for toner, moisture, bindings and contaminants. Enter zero only when the disposition ledger confirms zero discarded mass for this exchange’s route. Paper sent to another documented route is recorded there.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Mission utilities, logistics, digital and equipment support (`etd_support`)

#### Inputs

##### Product flows

###### Road courier transport of a first-issue document on behalf of the mission (`issuer_road_courier`)

Use only when a documented movement by a contracted road courier served formal first availability, such as an authorized transfer to the release point. Account physically for shared legs, actual payload and any attributable common travel. Passenger journeys, airport accompaniment and later copies are outside.

- Selected flow: Road courier transport of a first-issue document on behalf of the mission
- Flow property / unit: Freight transport work / tonne-km
- Amount rule: Attributable quantity from `cp_transport` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `gac-consular-2024-25`, `canada-consular-charter`, `eu-pef-2021`

###### Grid electricity delivered to case-serving mission offices (`mission_grid_power`)

Identify which mission, shared property or authorized government support office actually serves the case. Subdivide locally metered loads for active work and shared background across all teams and sites and isolate hosted power already covered by a supplier.

- Selected flow: Grid electricity delivered to case-serving mission offices
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `gac-results-2025-26`, `gac-2026-mission-sustainability`, `eu-pef-2021`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide the allocated shared mission grid import kWh reconciled separately from PV self-use and export by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### On-site solar photovoltaic electricity consumed by case-serving facilities (`mission_solar_self_use`)

Record only a site with verified photovoltaic self-use supporting the included activities. Reconcile supply to metered timing and exclude exported electrical energy. Distinguish photovoltaic plant manufacture or upkeep from compatible electricity profiles already covering it.

- Selected flow: On-site solar photovoltaic electricity consumed by case-serving facilities
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `gac-results-2025-26`, `gac-2026-mission-sustainability`, `eu-pef-2021`
- Range: Photovoltaic electricity balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Attributed direct PV self-use divided by positive metered AC PV generation for the same installation and interval, with export, direct allocations and matched loads reconciled. Apply only where there is no net storage drawdown, imported charging or independently supplied electricity in the denominator. Trace stored generation by charge provenance and compatible periods if present.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Metered municipal drinking water delivered to an in-scope mission office (`mission_potable_water`)

Account for material on-site delivered water if supported by facility scope and an aligned occupation or end-use driver. Include separately measured relevant wastewater where it actually occurs.

- Selected flow: Metered municipal drinking water delivered to an in-scope mission office
- Flow property / unit: Volume / m³
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `gac-results-2025-26`, `gac-2026-mission-sustainability`, `eu-pef-2021`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Divide the allocated shared mission office potable volume for case-serving premises, excluding separate supplies or documented non-case direct uses by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Fixed-network voice call service used for mission case handling (`authority_fixed_voice_service`)

Record a distinct network voice supplier service where actually used for the qualifying handover or review. Use case call durations and measured provider coverage. Supplier transfer already included in this service is not a second network exchange.

- Selected flow: Fixed-network voice call service used for mission case handling
- Flow property / unit: Call duration / min
- Amount rule: Attributable quantity from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `canada-consular-charter`, `gac-results-2025-26`, `itu-l1410-2024`

###### Hosted virtual CPU time for urgent consular case processing (`case_platform_vcpu`)

Use only with measured or otherwise evidenced actual provider CPU service by defined instance class. Split intake and other emergency and consular work, de-identified case activity, region and interval.

- Selected flow: Hosted virtual CPU time for urgent consular case processing
- Flow property / unit: Compute service time / vCPU·h
- Amount rule: Attributable quantity from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `gac-results-2025-26`, `itu-l1410-2024`

###### Hosted active block storage for a pre-issue consular case record (`case_platform_storage`)

Integrate the actual eligible case service through first availability and use a distinct storage profile only if the corresponding stage is not embedded in compute or the supplied end-to-end service.

- Selected flow: Hosted active block storage for a pre-issue consular case record
- Flow property / unit: Storage capacity-time / GB·h
- Amount rule: Attributable quantity from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `gac-results-2025-26`, `itu-l1410-2024`

###### Laptop computer used for mission document case handling (`mission_laptop`)

Use actual authority or instructed provider hardware and attribute a fractional useful-life stage inventory. Keep device use electricity within the disjoint metered office or supported remote power pool.

- Selected flow: Laptop computer used for mission document case handling
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `gac-results-2025-26`, `gac-2026-mission-sustainability`, `itu-l1410-2024`
- Range: Single asset-stage allocation limit
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: Attributed items per verified consular laptop for this separate stage. Use actual cohort device-service hours divided by positive, compatible full-life all-user device-service hours. Reconcile the total of all users each time an asset or stage is split. Multiply by each asset separately before adding case quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Office laser printer used for observed consular case media work (`case_office_printer`)

Only include an evidenced office printer, independent of any covered document manufacturer or service provider stage. Allocate its manufacture and relevant service or disposal over its complete useful life and actual job use or capacity drivers.

- Selected flow: Office laser printer used for observed consular case media work
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `gac-results-2025-26`, `eu-pef-2021`

###### Office fit-out area serving the relevant mission consular work (`mission_fitout_area`)

Where material and evidenced, attribute installed area and related embodied/maintenance or retirement stages by full-life served area-time or other causally aligned driver. Reconcile common spaces and other government occupants.

- Selected flow: Office fit-out area serving the relevant mission consular work
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `gac-2026-mission-sustainability`, `gac-results-2025-26`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded casework laptop sent to electronics treatment (`retired_mission_laptop`)

Assign separately measured retired equipment waste using the same full-life service fraction only if the selected device profile excludes the relevant end-of-life stage. Apply actual treatment route and keep any separated material as a distinct exchange.

- Selected flow: Discarded casework laptop sent to electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `gac-2026-mission-sustainability`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Provisional bare office laptop mass screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 1
  - Upper: 3.5
  - Unit: kg/item
  - Basis: Per complete mission casework office laptop with its integral battery and no accessories, shipment packaging or other electronics. Screening assumes a 0.2–0.6 kg battery plus 0.8–2.9 kg of display, enclosure, boards and other internals for ordinary office portables. Replace with the exact model or receiving weight. Use actual records for other device classes and separately removed batteries.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| case_partition | direct case tasks and services delivered jointly | Assign actual mission and instructed supplier activities directly to the qualifying document case. Subdivide overlapping consular assistance, ordinary or temporary passport applications, family coordination, on-call response and shared document referrals. Allocate the remaining common workload only with a physically traceable driver and full coverage of other services. When a materially inseparable document and welfare or travel activity remains, withhold a qualifying case inventory and disclose the boundary gap. | gac-consular-2024-25, canada-consular-charter, eu-pef-2021 |
| no_output_and_retry | failed, withdrawn, pending and multi-person cases | Track work and stock retained or spoiled for refused, withdrawn, cancelled or uncompleted cases, and take zero qualifying outputs from these branches. Include their work in shared resource denominators. Where a verified pre-availability retry completes the same eligible case, carry the linked work and consumed media into its first-availability cohort once. Do not move a later duplicate or replacement into the original period. Subdivide distinct authorized family-member cases before assigning shared contacts, handling and dispatch. | ircc-document-types, gac-consular-2024-25, gac-consular-2025-26, eu-pef-2021 |
| shared_mission_load | all mission, referral and provider users and periods | Resolve dedicated work and meters first. Use observed active task or time for common officer work, delivered translation workload and interpretation time for actual language support, route leg and attributable payload/stop workload for document transport, and metered load or service area-time for facilities. Use measured CPU, storage, voice or traffic load for the distinct digital service. Preserve all other tenant, service, failed case and reserve/standby shares or a documented residual. A mission network headcount or total fees cannot allocate energy or devices. Use supplier totals only subject to verified complete stage and denominator coverage. | gac-results-2025-26, gac-2026-mission-sustainability, pspc-language-services, eu-pef-2021, itu-l1410-2024 |
| complete_life | owned, leased and provider assets across their useful life | For each relevant device, printer, facility, logistics or ICT infrastructure stage use the cohort’s matching service share of all users across the full justified useful life. Use case device time, measured print or asset work, whole-life route distance, service area-time or appropriately matched provider capacity-time, as applicable. Track in-use and idle or reserved use, observed and defensibly predicted service, and stages for manufacture, replacement, upkeep and retirement separately. Prevent overlap with an already covered supplier production/treatment or office operation. | gac-results-2025-26, gac-2026-mission-sustainability, eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | etd_intake | Linked case receipt and dossier transfer | Issuer intake and referral/handoff logs | Pseudonymous case lineage, first actual official intake or matched referral, document class and receiving site role, route and event times, prior contact task and handover key | Match in-gate contacts of the originating and authorized issuing points. Do not count general aid contacts or imply that intake by another entity grants issuing authority. Preserve case links and workload by producer without applicant identities. | item, h | Each linked intake, referral and transfer | First official intake through assessment handoff | Authorized overseas Canadian office and evidenced case-specific intake or referral actor | per reference flow | De-identified case ledger and documented role/timestamp link |
| cp_eligibility | etd_eligibility | Eligibility and authorized use decision record | De-identified mission decision docket and supporting evidence ledger | Case and route/authority edition, checked citizenship and urgent eligibility, alternative temporary passport unavailability, authorized limited use category, referrals, evidence checks and revisions, activity codes, contact and case transfer | Retain only authorization and scope evidence in the study record. Separate case work from closely timed general consular help or parallel products. Track credited outputs and incomplete or refused pathways separately. | item, h | Each eligibility decision, correction, contact and handoff | Linked initial assessment through issue authorization handoff | Issuing mission and actually enlisted review staff or approved partner | per reference flow | Eligibility outcome, operative scope evidence, time and role mapping |
| cp_issue | etd_issue | Case original issue and first authorized availability | Issuer registry and first authorized dispatch or handover log | Pseudonymous case and issue tokens, authoritative class and limited use category, positive decision and issue time, handover/collection/availability evidence and channel, cancellation and replacement links, actual issue and non-issue work | Join decision, valid issue and recipient availability. For collection use a documented authorized availability notice/record with actual ready release or signed first handover. For transfers prove recipient availability at the authorized point. A prepared stock, payment receipt or filed application is insufficient. | item | Each authorized issue and release event | Completion population by first official availability | Canadian mission authorized for issue and observed initial recipient interface | per reference flow | Original issuance and documented authorized availability evidence under non-identifying links |
| cp_language | etd_eligibility | Purchased language work and in-house activities used for qualification | Task record, provider job or time log, case officer work report | Case and task tokens, requested source/target language category, actual documented source words, revision, interpretation person-minutes and related meeting segments, provider coverage and reviewer active time | Use actual authorized task and delivery only; distinguish translated/revised text, interpreting and ordinary officer clarification. Count purchased output and associated provider stages once. In-house language staff time drives separately measured authority work, and does not generate a second purchased language-service flow. | source word, interpreter-h, h | Each translation delivery, meeting or case clarification | Actual linked tasks within intake-to-availability gate | Relevant mission language workers, government support or authorized external provider | per reference flow | Authorized service records and matched provider coverage with contents omitted |
| cp_media | etd_issue | Document stock, working media, packing and waste | Procurement, production/job, dispatch, inventory movement and disposal logs | Use batch and model scope, unit masses/format where applicable, opening/additions/uses/corrections/spoilage/closing, actual consumable and envelope, waste weights/treatment and custody boundaries | Use actual stock and mass-and-job data without protected document construction. Match supplier-embedded and direct media stages disjointly. Reconcile issued, retained/returned, damaged and disposed material and track cutoffs and applicable stock. | item, kg | Each relevant case preparation and stock/disposal reporting interval | Authorized pre-issue media handling to first availability | Mission or instructed supplier and verified stock or treatment scope | per reference flow | Procurement and job/stock evidence plus measured weight/specification and actual disposal |
| cp_transport | etd_support | First-availability government-directed document dispatch | Supplier consignment and transport leg record | Ship task and case tokens, verified document dispatch stage, route/mode and distance, actual load and allocated payload, other co-served loads, interval and provider stage declaration | Use documented issue transfer or delivery only. For road freight apply documented route distances, physical cargo and shared-leg utilization, including associated return only if attributable and within supplier coverage. Separate escort and passenger transportation or unrelated deliveries. | t·km, km, kg | Each verified relevant consignment and routing segment | Actual movement required through first official availability | Documented mission-controlled or instructed transport operator, not requester travel | per reference flow | Dispatch audit, actual route basis, payload and provider coverage |
| cp_site | etd_support | Locally used mission energy and water | Facility meter, occupier and supply-type records | Covered premises, meter type and intervals, actual site import and local solar supply/self-use, water source, office end uses, work and nonwork loads, all user occupancy and provider stage overlap | Assign measured case-dedicated consumption first. Attribute shared electricity and water by physical end-use, operating time or occupied service area with matched complete tenant and service denominators. Reconcile self-use, import, export and distinct provider operations. | kWh, m³, h, m²·h | Each meter and office use interval | Relevant physical pool periods through first availability and reconciliation | Actual mission leased/owned or documented separate supportive government offices | per reference flow | Meter/invoice statement, site boundary and physical all-user driver evidence |
| cp_digital | etd_support | Case administration ICT, voice and hosting | De-identified workflow and telecommunications/hosting service records | Case or task group tokens, channel and call minutes, actual host service class and CPU-time, pre-release GB-hours, relevant transfer volume, provider region and intervals, total work and included stages | Link actual eligible work, role-separated mission or central handling and issued case to hosted and communication quantities. Preserve host stage and capacity evidence. Exclude later file access/retention and double-counted network or cloud energy. | call-min, vCPU·h, GB·h, GB | Per actual task, call or service interval | Observed intake, review and first issue through eligible availability including shared intervals | Existing mission or governmental platform, actual relevant voice, network or host provider | per reference flow | Case-task linkage and provider metering/coverage proof with no identity exposure |
| cp_assets | etd_support | Relevant case, shared mission and provider equipment/fit-out | Asset/landlord/provider service and retirement records | Asset class and count or premises area, commissioning, full justified service period, use by all users, case active use, noncase or reserve activity, stage and location coverage, maintenance/replacements and actual waste | Use complete asset useful life and distinguish actual and justified forecast. Attribute at stage level using compatible device time, lifetime jobs, occupied area-time or supplier capacity-time. Partition manufacture, operation, upkeep, replacement and end of life without overlap. | item, h, m², m²·h, kg | Each deployment, use interval, upkeep and retirement | Full documented useful life of each relevant asset and stage | Actual issuer, owned or leased facility, and distinct recorded supplier boundaries | per reference flow | Assets and forecasts matched to all user activity and stage evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_first_available | one completed issue cohort | N = count of unique valid original emergency travel document authorizations actually issued and first officially available in the declared period. Group by verified case and original document tokens across offices, channels and contact records. When N = 0, report no per-document result. | Document and case class token, eligible outcome, issue and actual first availability | N in item | ircc-document-types, ca-travel-doc-services-fees, gac-consular-2024-25, gac-consular-2025-26 |
| case_window_bridge | cross-period work quantities | For each compatible physical quantity reconcile opening linked work + newly incurred work = eligible completed work + separately closed non-producing or out-of-scope work + closing open work. Record unrelated activities and losses or unresolved quantities separately when reconciling a shared source total. Carry each linked incomplete branch into the issued cohort only at qualifying first availability. | Case stage ledger, ownership, quantities by time and decision, earliest qualifying release event | Scope-specific reconciliation of in-gate, non-output and pending quantities | gac-consular-2024-25, gac-consular-2025-26, eu-pef-2021 |
| physical_pool_share | shared activities for actual completion cohort | Attributable quantity per pool and interval = measured pool quantity × eligible linked case driver / complete matched service-user driver. Attribute the same unit across directly measured and shared work, leaving unrelated and unallocated loads visible. If the driver is invalid or the beneficiary total is materially incomplete, declare the coverage gap and withhold qualification. | Source period quantities, complete service-user workload and valid compatibility assumptions | Shared mission or supplier quantity for included case activities | gac-results-2025-26, gac-2026-mission-sustainability, eu-pef-2021, itu-l1410-2024 |
| physical_conversions | media, delivery, language and ICT bases | With measured or supported conversion, determine media mass from actual quantity and stock mass or documented specifications. Reconcile total item and mass input with issued/returned, destroyed or retained quantities without assigning lost stock twice. Calculate transport work as attributed load in tonnes × actual leg distance in kilometres. Separately compile source-word and interpreter-hour workloads from actual transfer and duration. Integrate measured active storage across each eligible interval. Record the applicable source medium, units and carrier stages. | Source unit and measured mass, stock flow record, route and load, delivery proof and measured service interval | Atomic measured count or mass, service hours and workload, t·km or compatible ICT unit | ircc-document-types, pspc-language-services, eu-pef-2021, itu-l1410-2024 |
| lifetime_share | capital or separate end-of-life activity | Relevant asset exchange quantity attributed to the cohort = full asset-stage quantity × matching case use / complete documented all-user life use. Where stages differ track provider and equipment replacement or separate treatment by their own full-life basis. Reconcile any distinct foreground treatment to that same documented equipment share. | Asset, occupancy and supplier registers linked to full-life user demand and stage quantity | Allocated asset or separate treatment amount by exchange unit | gac-results-2025-26, gac-2026-mission-sustainability, eu-pef-2021, itu-l1410-2024 |
| per_document_exchange | atomic foreground inventory | Quantity per reference flow = (dedicated eligible case quantities + attributable shared cohort quantities + relevant allocated lifetime stage quantities) / N. Calculate once for each atomic flow using aligned units and stage coverage. Balance both matched intermediate handovers internally. Set the issued document count to one item per reference flow. | Reconciled use and waste, proper unit, each exclusive stage and the verified unique outcome set | Exchange quantities normalized for first issue of one travel document | eu-pef-2021, itu-l1410-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case_channel | authorized result and first availability | Use observed issued document type, eligibility, mission role, case intake, and matching first availability evidence. Preserve pseudonymous link only. The public annual type count and anonymous source example substantiate service occurrence without proving an individual study cohort’s case totals or processing measures. | Shared de-identified versioned issue and delivery record, separate from public aggregates |
| quality_admin_work | issuer scope and actual support roles | Confirm actual decision tasks, provider boundaries by contract or work record, language used or absence, and exact logistical and authority scope. Split ordinary and temporary passports, wider welfare and airport work, unrelated referrals and domestic support scopes. A verified direct issue prerequisite can be attributed once within its own operation scope. | Matched eligibility, task, referral, language and transportation evidence |
| quality_hardware_media | actual physical media and full life | Verify material flows against actual stock and treatment classification, observable mission resource service and meter and provider life boundaries. Use cutoffs and mass balance for delivered blank stock and independent operating consumables. Do not import site intensity or equipment/default materials from national publication or programme descriptions. | Authoritative stock/route, service provider, local utility and lifetime asset records |
| quality_gaps | missing evidence and uncertainty | Differentiate evidence of absence, observed zero and lack of measurement. Document data quality, exclusions, sensitivity and unresolved external flow identities. Assess physical user splits and useful-life uncertainties where material under the same cohort assumptions. Omit individual personal information and confidential document details from shared dataset evidence. | Model coverage and de-identified measurement, uncertainty and sensitivity audit |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_issued_case | end-qualified reference flow | Require actual overseas Canadian mission issue, verified urgent specific eligibility as a Canadian citizen abroad unable to obtain a temporary passport, limited-use status, and first official availability to the authorized recipient. Reject copies, stock, only paid/received cases, other documents and actual travel service. Reconcile separate valid first outputs when a shared intake concerns several applicants. | ircc-document-types, ca-travel-doc-services-fees, gac-consular-2024-25, gac-consular-2025-26 |
| validate_linked_route | actual roles and case stage coverage | Verify two internal matched handovers, issuer and referral roles, qualifying decision work and relevant resource activity through first availability with supporting time, modality and evidence. Keep family/welfare support, border work, travel assistance, another authority's decision and independent language procurement outside the issuer service except for directly attributable actual prerequisite work by the issuer or instructed provider. | ircc-document-types, canada-consular-charter, gac-consular-2024-25, pspc-language-services |
| validate_physical_balance | physical flow direction, units and stage non-overlap | Check atomic flows, unit conversions, original and spoiled stock balances, observed site/courier/language and provider quantities, and non-overlapping production and treatment. Material unmeasured support is a coverage problem. Do not silently assign zero or derive intensive quantities from a booklet shape, fees, mission averages or public annual volumes. | ircc-document-types, gac-results-2025-26, gac-2026-mission-sustainability, eu-pef-2021, itu-l1410-2024 |
| validate_pool_and_privacy | cohort, shared pools, full life and disclosure | Reconcile activities with no issue, shared user groups including other consular and non-consular work, cross-period routing, distinct provider scopes and full-life allocation. Confirm output N and physically compatible denominators. Retain no personal attributes or travel details in the public inventory beyond anonymized evidence necessary to define the categorical service. | gac-consular-2024-25, gac-results-2025-26, gac-2026-mission-sustainability, eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Upon publication, `secondary_dataset` for the Canadian overseas consular service that first issues and officially makes available one limited-use emergency travel document. |
| downstream_use | Use as one compatible administrative-service input in a downstream LCA or consular programme environmental inventory. |
| allowed_use | Reuse for a qualified case or representative completion cohort only when sending authority, overseas issuer, document class, first official availability and supplier coverage match. Use the published unit of one document and reconcile any consular support already included. |
| excluded_use | Whole travel document programme, temporary passport or visa/protection output, actual travel, airport support, domestic passport issuing, other sovereign authority or quantified personal case profile |
| required_metadata | Jurisdiction, applicable edition, de-identified case linkage, qualifying class and limited use, authorized first availability, support mode and site or supplier scope, data period and collection and allocation basis |
| required_quality_disclosure | Authorized scope, historical case limits, physical stock and actual provider coverage, uncertainty and measurement gaps and life stages with no private data |
| update_trigger | Change in eligible document procedure, entitlement, official availability channel, mission/provider system, records or relevant allocation and lifetime evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | United Nations Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, June 30, 2025, PDF p. 494, 91210. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Public administration and operations of diplomatic and consular missions stationed abroad. |
| ircc-document-types | official_guidance | Immigration, Refugees and Citizenship Canada, Types of passports and other travel documents, Emergency travel documents and Temporary passport. https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/document-types.html | Authorized offices abroad and limited-use eligibility for Canadian citizens in urgent situations unable to obtain a temporary passport. Public format supplies no material bill or apparatus assumptions. |
| gac-consular-2024-25 | official_guidance | Global Affairs Canada, Canada's Annual Consular Data Report, FY 2024–25, Passports and Consular cases, case study Well-being. https://international.canada.ca/en/global-affairs/corporate/reports/consular/data-2024-2025 | Reported annual issuance of 1,663 emergency travel documents, with new and temporary passports counted separately. The Mexico case documents the return to start an application, the later instruction to return to complete the process, and subsequent emergency travel document issuance before airport assistance. |
| gac-consular-2025-26 | official_guidance | Global Affairs Canada, Canada's Annual Consular Data Report, FY 2025–26, Passports and emergency travel document eligibility explanation. https://international.canada.ca/en/global-affairs/corporate/reports/consular/data-2025-2026 | Later reporting period corroborates distinct issue types and mission eligibility determination. No assumed service duration or per-issue factors. |
| ircc-passport-evaluation | official_guidance | Immigration, Refugees and Citizenship Canada, Evaluation of the Passport Program 2013 to 2018, PDF p. 14, table on Canadian citizens' travel document types. https://www.canada.ca/content/dam/ircc/documents/pdf/english/corporate/reports-statistics/evaluations/e3-2018-evalation-of-passport-program-accessible-english-pdf.pdf | Historical distinct temporary passport and emergency travel document routes. Verify current or studied case-period eligibility separately. |
| canada-consular-charter | official_guidance | Government of Canada, Canadian Consular Services Charter, Assisting Canadians Abroad and emergency contact/response sections. https://travel.gc.ca/assistance/consular-services/canadian-consular-services-charter | Consular points of service and referral including the Emergency Watch and Response Centre. Provides mission support context and distinctions between services. |
| ca-travel-doc-services-fees | official_guidance | Canada, Passport and Other Travel Document Services Fees Regulations, SOR/2012-253, current to November 12, 2026, § 3 and Schedule items 9–10 (PDF p. 10). https://laws-lois.justice.gc.ca/pdf/SOR-2012-253.pdf | Separate fee service listings and waiver context. Exclude financial receipts and fee amounts from both output count and physical allocation drivers. |
| gac-results-2025-26 | official_guidance | Global Affairs Canada, Departmental Results Report FY 2025–26, Core responsibilities 4 and 5, Results achieved. https://international.canada.ca/en/global-affairs/corporate/reports/departmental-results/global-affairs-2025-2026-departmental-results | Actual consular case platform migration, mission energy, water and waste audits, renewable supply and operational support categories. No evidence of a particular historical issue's deployed equipment or use intensity. |
| gac-2026-mission-sustainability | official_guidance | Global Affairs Canada, Departmental Sustainable Development Strategy 2023–2027, April 2026 update, section 5, International Platform. https://international.canada.ca/en/global-affairs/corporate/reports/sustainable-development/strategy-2023-2027/update-2026 | Shared services and users across the mission network, facilities, vehicles and procurement strategy. Site and case demand and service technology need disjoint local coverage. |
| pspc-language-services | official_guidance | Public Services and Procurement Canada, About the Translation Bureau, Mandate and Mission. https://www.canada.ca/en/translation-bureau/mandate.html | Federal written translation/revision and interpretation as distinct capacities. Actual mission demand and producer work must be observed; federal availability does not establish use for an example case. |
| eu-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, corrected Annex I §§3.2.1, 4.4.3–4.4.4 and 4.5. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Service function and reference, transport and capital evidence, subdivision and causal physical allocation. No agency default factors. |
| itu-l1410-2024 | standard | ITU-T Recommendation L.1410 (11/2024), §§7.2.3.5 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | End device, data centre, communications/network and other supplier stages, physical operations and life-stage sharing with no overlaps. |
