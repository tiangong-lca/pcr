---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.legal-documentation-and-certification-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# In-person California notarial acknowledgment of a commercial deed of trust

## 1. Scope and Applicability

Use this PCR for an in-person acknowledgment of a paper commercial deed of trust supplied by a commissioned California notary engaged as an external private provider by the ordering party or its closing agent. The signer appears in California, the notary establishes the signer's identity on satisfactory evidence and takes the signer's acknowledgment of execution. The notary completes, signs and seals the certificate and hands off the certified instrument to the designated recipient. The certificate concerns the signer and their acknowledgment. The substantive truth, accuracy, validity and enforceability of the instrument and the signer's claimed authority are outside the certification and this inventory.

In the Los Angeles City Clerk's case file 20-0160-S29, the recorded commercial deed of trust contains the borrowers' signatures and two signed and sealed acknowledgments by Teresa Alonso in Los Angeles County. The June 6, 2017 certificate covers three appearing signers. The June 7 certificate covers one. The recorder's cover sheet shows acceptance into the official records on June 14 under instrument 20170655986. The record establishes two certificate outputs and downstream receipt for that instrument. It gives no provider procurement record, notarial fee, travel distance, site use or resource quantity.

A federal receivership filing for a separate business-financing deed supplies evidence of the mobile route. The receiver reports that the proposed lender brought the deed to the signer with a mobile notary present. Exhibit A includes the signer's execution, Lori J. Leib's signed and sealed September 2, 2019 acknowledgment naming the signer among the people who personally appeared, and the San Diego County recording stamp dated September 3. The seal shows a California commission expiration in June 2023. The receiver identified the investor as the party who recorded the deed and reported the signing circumstances through counsel. The receiver disputed the underlying deed. Use the exhibit as historical evidence of an issued certificate and documented downstream receipt. The exhibit does not establish contracting terms, fees, journal compliance or operating quantities.

The California Court of Appeal's Hutton opinion documents Lauri Kilpatrick's two completed acknowledgments in a separate residential refinancing engagement. Fidelity National Title, the escrow holder, disbursed $75 for her bundled signing services. That amount covers the bundle and does not establish the fee for either certificate. The Secretary of State's 2026 handbook lists a $15 statutory ceiling per signature for acknowledgment, including the certificate and seal. These sources distinguish the notarial act, the purchased signing package and the study's physical inventory.

Apply the method only when controlled study records establish the external notary engagement, scope, physical appearance and qualifying handoff. Standalone acknowledgment is the covered service. Exclude drafting or revising the instrument, selecting a notarial act for a client, legal advice or representation, broader loan-signing assistance, escrow and title services, lending and property operations, jurats, proofs of execution by subscribing witness, copy certification, remote notarization, apostilles, government recording and later enforcement.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.legal-documentation-and-certification-services |
| classification_refs | CPC 3.0 82130 Legal documentation and certification services, narrower scope. The subclass also includes drafting and certification concerning intellectual property and other legal documents. |
| covered_products | In-person California acknowledgment of a paper commercial deed of trust by an externally engaged private commissioned notary |
| excluded_products | Instrument preparation and advice, other types of legal documents and notarial acts, financing, general closing and escrow services, authentication of public documents, and government recording |
| representative_product | One signed and sealed acknowledgment certificate on or attached to a commercial deed of trust and handed off to its designated recipient |
| production_route | Receive the eligible request and existing instrument → arrange and attend the face-to-face session → take the acknowledgment and record the notarial act → complete the signed and sealed certificate → hand off the certified instrument |
| market_state | Supplied private acknowledgment service at documented handoff to the signer, ordering party or designated closing recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete and hand off a signed and sealed California acknowledgment certificate linked to a commercial deed of trust |
| How much | 1 completed acknowledgment certificate |
| How well | Controlled evidence links a commissioned external notary, face-to-face appearance, satisfactory identity evidence and acknowledgment, required official record, signed and sealed certificate, and completed handoff |
| How long or cycle | From intake of the eligible request through documented handoff. Record actual activity under the same intake cohort through documented disposition. |
| reference_flow_link | completed_acknowledgment |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed in-person commercial deed of trust acknowledgment service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | California venue and governing period, paper commercial deed of trust, commissioned external notary and ordering or receiving roles, site or mobile session, distinct completed certificates and appearance counts, linked attempts and replacements, physical or traced delivery method and outcome, provider work locations, cohort period and resource coverage |

The reference unit item corresponds to the Tiangong count unit `Item(s)`. A certificate can record several eligible signers at the same session. Distinct signed and sealed certificates for separate appearances on one instrument count separately. Signatures, pages, instruments and appointments alone give no output count. Count the final handed-off certificate once when void, corrected or duplicate versions serve the same completion. Record separately issued acts only when the case record distinguishes and supports them.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_certificate` | completed_acknowledgment | Number of items | item | Count one distinct qualifying handed-off certificate under cp_completion. A failed, voided, open or superseded certificate has zero reference output. Reconcile all qualifying outputs against the matching cohort. |
| `measure_travel` | provider_petrol_transport | Distance | vehicle-km | Count actual provider vehicle kilometres by mode and trip leg, including returns attributable to the service. Subdivide shared routes and reconcile attributed distance to the full trip. Verify the dataset's vehicle, occupancy and fuel scope before using its distance basis. |
| `measure_paper` | certificate_paper, office_paper_waste | Mass | kg | Use weighed mass or multiply counted sheets by their actual usable sheet area and documented grammage, with 1,000 g per kg. Collect waste independently when possible. A statutory form or the pages of the original deed alone provide no consumption or waste quantity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | External provider receives an eligible request for acknowledgment with an existing paper commercial deed of trust, or receives the existing instrument from the ordering party as part of that request |
| starting_condition_role | The existing instrument is the subject of the acknowledgment. Include the notary's attributable handling and any additional production resources. |
| product_classification_scope | Private commissioned notarial acknowledgment on a paper commercial deed of trust in a California face-to-face session through documented handoff of the certificate |
| recursive_input_rule | Link scheduling, the session, certificate preparation, rework and handoff using one engagement record. If another external notary provides a documented segment, include its bounded inventory once. |
| upstream_dataset_requirement | Link the actual electricity market, travel mode and vehicle, paper, printing and notarial supplies, digital activities, third-party logistics and the observed waste treatments as applicable. Inspect boundaries for overlap between provider and supplier records. |
| disclosure | Declare the provider and recipient roles, work sites and mobility, custody and handoff evidence, intake cohort and outcomes, evidence gaps, coverage of shared equipment and premises, and the treatment boundary for wastes. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_intake` | intake_handoff | Include receiving the request and existing instrument, operational screening, scheduling, document handling, any provider-side printing or secure transfer, and the resources of actual handoff or delivery retries before the declared end event. | `ca-sos-notary-handbook-2026`, `ec-pef-2021` |
| `sb_act` | acknowledgment_session | Include the provider's attributable travel where it occurred, face-to-face appearance, identity and acknowledgment work, the required journal entry including applicable fingerprint handling under law, certificate completion, signature and seal. Include attributable in-route refusal, failed appointments and replacement work through disposition. | `ca-sos-acknowledgments`, `ca-sos-notary-handbook-2026`, `ani-receiver-deed-2019` |
| `sb_exclusions` | document, financing and public services | Exclude the underlying instrument's preparation and pre-existing paper, advice, general closing or lender work, the parties' own activities and travel, and the county recorder's operations even when a recorder's stamp supplies receipt evidence. Exclude manufacture or operation of the secured property. Include independently supplied notarization logistics only to the extent attributable and inside the handoff boundary. | `unsd-cpc3-82130`, `la-commercial-deed-2017`, `hutton-fidelity-2013`, `ec-pef-2021` |
| `sb_ancillary` | material operating inputs | Cover actual electricity, provider transport, certificate and confidential-discard paper, stamp or fingerprint ink, toner, journal paper, shipping and information handling where materially used. Count a supplier's embedded travel, equipment, energy or digital infrastructure only once. Retain waste treatment and material gaps. | `ca-sos-notary-handbook-2026`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake_handoff | Request intake and certificate handoff | required | From eligible request intake through documented handoff, abandonment or route exit | Screening, scheduling, document handling and transfer to the designated recipient | completed_acknowledgment |
| acknowledgment_session | Face-to-face notarial acknowledgment | conditional | On-site preparation, travel or session activity actually occurs on the eligible route | Appearance and identity check, acknowledgment, journal and certificate completion | Attributable session activity linked to the same intake record |

### Process: Request intake and certificate handoff (`intake_handoff`)

#### Inputs

##### Product flows

###### Office electricity (`intake_electricity`)

Separate actual operating locations and supply periods. Cover attributable booking, printing, digital handling and delivery preparation.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Divide attributed intake and handoff electricity by the positive matched completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ec-pef-2021`

###### Certificate paper (`certificate_paper`)

Include only provider-consumed uncoated office sheets used for the certificate, including sheets spoiled or replaced during the same service. Record paper consumed at the session or custody stages here once when drawn from the same measured stock.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Divide supported office-paper consumption across the eligible cohort by the positive matched completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Completed acknowledgment service (`completed_acknowledgment`)

Count at confirmed handoff of the original signed and sealed certificate with the linked instrument or as an accepted part of its custody chain.

- Selected flow: Completed in-person commercial deed of trust acknowledgment service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_completion`
- Sources: `ca-sos-acknowledgments`, `ani-receiver-deed-2019`
- Range: Defined count per qualifying certificate handoff
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ca-sos-acknowledgments`

##### Waste flows

###### Discarded certificate paper (`office_paper_waste`)

Record the observed waste paper stream and its actual treatment, including separate secure destruction if used.

- Selected flow: Discarded uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributed measured waste paper mass by the positive matched completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_waste`
- Sources: `ec-pef-2021`

### Process: Face-to-face notarial acknowledgment (`acknowledgment_session`)

#### Inputs

##### Product flows

###### Session electricity (`session_electricity`)

Include attributable on-site electricity for provider work and reconcile any overlap with intake and host premises.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Divide the face-to-face stage's attributed electricity by the positive matched completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_session_energy`
- Sources: `ec-pef-2021`

###### Petrol passenger-car travel (`provider_petrol_transport`)

Use this exchange when the notary actually uses a petrol passenger car and a compatible vehicle-kilometre transport dataset. For other actual modes, add their corresponding distinct exchanges when relevant. Where direct vehicle modelling is used, substitute actual fuel input and measured or defensibly modelled direct exhaust emissions with the appropriate upstream fuel links.

- Selected flow: Petrol passenger-car transport
- Flow property / unit: Distance / vehicle-km
- Amount rule: Divide attributable legs of petrol passenger-car travel including the supported share of return travel by the positive matched completion count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trip`
- Sources: `hutton-fidelity-2013`, `ec-pef-2021`

When used and material, add one distinct row per consumed supply or service and per waste stream. Examples include actual black toner, notarial seal ink, fingerprint-pad ink, journal paper, a mailing envelope, courier service or a separately supplied document transfer service. Match each material exchange to observed activity, physical units and a verified upstream or treatment boundary. Record printing impressions, digital transfer volume and by-site metering where they establish attribution. Keep use of a form, stored document, digital receipt or office address from standing in for physical quantities. Direct vehicle emissions belong to the foreground only under direct vehicle modelling. Exclude duplicate fuel, exhaust and logistics already embedded in transport or courier data.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_shared_work` | shared trips, sites, supplies and equipment | Subdivide booked time, trips and measured consumption where supported. Use actual leg distance and service stops for common trips, metered or timed power for electricity, and counted sheets, impressions or weighed material for supplies where those drivers explain use. Reconcile the chosen driver to total activity, including separately supplied closing work, and disclose its sensitivity. | `hutton-fidelity-2013`, `ec-pef-2021` |
| `alloc_outcomes` | eligible requests and bundled engagements | Carry attributable attempts, refusals, cancellations and retries made on the covered route in the numerator for the same cohort, with zero output for requests without a qualifying handoff. Keep other deeds, other acts and separately delivered services in their own inventories. Any per-signature statutory ceiling, actual fee, travel surcharge, bundled closing charge, interest, deed value, tax or recording fee is an accounting field only. | `ca-sos-notary-handbook-2026`, `hutton-fidelity-2013`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Select the eligible intake-period cohort before outcomes are known. Follow each request through qualifying handoff, withdrawal, refusal, permanent delivery failure or documented route exit. Link retries and replacements to their original attempt and retain the separate activity quantities attributable to complete, unsuccessful and open work. Keep open requests and their measured activity visible. Wait for disposition before reporting a normalized representative result. Omit activity after a documented route change from the covered service. No fee, paid appointment or unsigned form substitutes for supported issuance or handoff.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | intake_handoff | count and completion evidence | de-identified engagement, session, certificate and delivery register | request key, ordering and receiving roles, act and instrument class, venue and day, provider and commission verification flag, appearance count, identity and journal completion flags, certificate key and replacement keys, issue and handoff events, outcome with date, fees in accounting ledger only | Reconcile eligible intake to controlled provider records and documented completed handoff or terminal outcome. The provider confirms legally held evidence via status or redacted audit records. Count unique signed and sealed certificates with completed handoff. | item | each request, attempt and handoff | cohort through final disposition | covered California visits and related provider activity | per reference flow | controlled case evidence, retained de-identified extracts, receipt log and count reconciliation |
| cp_energy | intake_handoff | booking and handoff electricity | metering and use records | operating site and supplier, kWh, device operating states, measured power and durations, allocation scope | Measure matched electricity or attribute a reconciled electricity total using supported operating-state load and time. Remove coverage already in a separately modelled service. | kWh | site or device interval | each covered work interval | actual provider sites | per reference flow | meter records, calibrated device readings and allocation reconciliation |
| cp_paper | intake_handoff | office paper input | measured stock issue and job log | allocated grams or used sheets, sheet area, grammage, issue, rejects and date | Weigh actual stock issued or multiply counted consumed sheets by verified sheet area and grammage. Reconcile shared stock and ensure reject sheets are counted once. | kg | each job or matched stock issue interval | each covered print run | provider or printer site | per reference flow | stock records, paper specifications and reconciliation |
| cp_paper_waste | intake_handoff | office paper output to treatment | weight and discard or destruction records | weighed kg, attributable share, collection period, treatment destination and handling route | Measure separately collected discarded paper or use documented waste-service weights with attributable share and an actual treatment link. | kg | each collection or disposal interval | matching service waste period | covered provider and waste route | per reference flow | scale or contractor evidence, site and treatment records |
| cp_session_energy | acknowledgment_session | session electricity | provider and premises energy records | site, kWh or observed duration and measured device power, shared load and time | Measure or attribute provider and host-site energy for the session and reconcile the attributable share and potential overlap. | kWh | each session or metered interval | covered face-to-face work including attempts | actual session sites | per reference flow | meter records or timed device record and share reconciliation |
| cp_trip | acknowledgment_session | mobile provider travel | trip and activity logs | matched request and run keys, vehicle and fuel type, actual leg distance in vehicle-km, start and return events, served activities and route shares | Verify odometer or itinerary records and the relationship of all service legs and stops to the cohort. Allocate shared travel once and check the selected transport dataset for coverage. | vehicle-km | each actual leg | all traced outbound, intervening and return legs for the service | covered provider trips | per reference flow | trip record, mode evidence and whole-route reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_completion | all inventory rows | Divide each attributable cohort exchange total by the positive count of distinct signed and sealed certificates handed off. Keep attributable quantities from unsuccessful attempts in the numerator and record them separately. | eligible cohort, attributed exchange totals, qualifying certificate count, cp_completion | exchange quantity per reference flow | `la-commercial-deed-2017`, `ec-pef-2021` |
| reconcile_trip | provider_petrol_transport | Sum apportioned actual vehicle distance for the matched driving route and reconcile to the source trip record before dividing by the completion count. | cp_trip, cp_completion | transport quantity per reference flow | `hutton-fidelity-2013`, `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_case_trace | eligibility, outcome and confidentiality | Verify the external provider role and commission in effect, the correct dated and signed certificate, controlled journal confirmation and the designated recipient's handoff. Keep personal identification data, signatures, thumbprints, instrument text and controlled journal records out of exported LCA datasets. | redacted or aggregated controlled records and authorization for any verification, along with the receipt and reconciliation |
| dq_resources | physical exchanges and gaps | Document the quantity, units, time, location, supplier coverage and linkage per exchange. Retain supported absence and distinguish missing activity data from observed zero. The historical sources support boundary design and do not supply foreground operating quantities. | meters, trip logs, stock and supplier records, waste evidence and gap register |
| dq_comparability | study results | Disclose mobility, certificate and signer mix, shared travel and facility drivers, treatment and equipment scope, supplier representativeness, and the effect of unsuccessful attempts. Report a single case explicitly as such. | cohort distributions, activity and supplier boundaries, sensitivity and period coverage |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `vr_reference` | completed_acknowledgment | Verify the declared paper commercial deed of trust, California personal appearance before an externally engaged commissioned notary, recorded act, certificate signature and seal, and receipt by the designated custody point. Reconcile duplicate and replaced certificates and separate the count of signers and billing lines. | `ca-sos-acknowledgments`, `ca-sos-notary-handbook-2026`, `la-commercial-deed-2017`, `ani-receiver-deed-2019` |
| `vr_cohort` | cohort, denominator and activity | Reconcile all eligible requests, linked attempts, outcomes and open work. Require a positive handoff count before normalization and exclude activity outside the covered route. Flag a missing outcome or a material quantity without physical evidence as incomplete. | `ec-pef-2021` |
| `vr_overlap_privacy` | inventory and exported evidence | Verify units, upstream electricity, digital and transport scopes, actual waste treatment, evidence of absence and no duplicate activities. Reject currency as a physical exchange or proxy for allocation. Check public evidence exports for sensitive signer, journal and instrument information. | `ca-sos-notary-handbook-2026`, `hutton-fidelity-2013`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory of externally supplied in-person California commercial deed of trust acknowledgment through documented handoff |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Use for an equivalent documented route, supplier structure, geographic scope, visit and delivery mode, deed class, cohort and boundary. |
| excluded_use | General legal work, other instruments or notarial acts, whole closings, financing, title or escrow, government recording, and proof of the instrument's validity or fitness. |
| required_metadata | Reference qualifiers, positive completion count, operating and custody route, source periods and sites, scope of travel and shared work, background data and outcome reconciliation. |
| required_quality_disclosure | Explain failed and open case coverage, unavailable physical quantities, missing exchange identities, evidence access, cut-offs, uncertainty and limits of using a single case. |
| update_trigger | Legal or practice changes affecting evidence and completion, different instrument or supplier route, material change in travel, certificate production or handoff, or new verified study data. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-82130 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 411, subclass 82130. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=411 | Classification scope and narrower application |
| ca-sos-acknowledgments | official_guidance | California Secretary of State, Acknowledgments and California Civil Code § 1189. https://www.sos.ca.gov/notary/acknowledgments | Statutory certificate and signature identity scope |
| ca-sos-notary-handbook-2019 | handbook | California Secretary of State, 2019 Notary Public Handbook, Acknowledgment, Notarial Journal and Fees, with Civil Code §§ 1185 and 1189 and Government Code §§ 8206, 8211 and 8224. https://notary.cdn.sos.ca.gov/forms/notary-handbook-2019.pdf | Contemporaneous journal, appearance, commission practice and per-signature fee basis for the 2019 historic act |
| ca-sos-notary-handbook-2026 | handbook | California Secretary of State, 2026 Notary Public Handbook, Acknowledgment, Notarial Journal, Conflict of Interest and Fees. Civil Code §§ 1181, 1185, 1189 and Government Code §§ 8206, 8211, 8224 and 27287. https://notary.cdn.sos.ca.gov/forms/notary-handbook-current.pdf | Current workflow evidence boundary and the statutory acknowledgment fee ceiling of $15 per signature, with no cost proxy for a certificate |
| la-commercial-deed-2017 | official_guidance | Los Angeles City Clerk, Council File 20-0160-S29, Department of Building and Safety packet of February 11, 2020, PDF pp. 6–7, 35–36. https://cityclerk.lacity.org/onlinedocs/2020/20-0160-s29_rpt_DBS_02-11-2020.pdf#page=35 (legacy archive), Council File locator https://lms.lacity.gov/files/20-0160-S29 | Recorder cover sheet and executed commercial deed with two signed and sealed certificates for four borrowers, including actual downstream custody |
| ani-receiver-deed-2019 | official_guidance | SEC v. Gina Champion-Cain et al., No. 3:19-cv-01628-LAB-AHG, filed August 28, 2020, Doc. 440-2 para. 4, and Doc. 440-3 exhibit A, recorded document 2019-0376706 pp. 1, 4 and 6 of 8 (combined PDF pp. 7, 10 and 12). https://anireceivership.com/downloads/2020-08-28-Receiver-Decl-re-Amending-Order-Approving-Sale-of-737-Windeme....pdf#page=3 | Reported mobile attendance alongside an executed instrument, California notary's signed and sealed acknowledgment and subsequent recording. The underlying instrument was disputed. |
| hutton-fidelity-2013 | official_guidance | California Court of Appeal, Hutton v. Fidelity National Title Co., 213 Cal.App.4th 486 (2013), F063318 and F063922, published facts and Part II, slip opinion pp. 2 and 4–6. https://law.justia.com/cases/california/court-of-appeal/2013/f063318m.html | Separate residential refinance context showing two undisputed acknowledgment acts in a bundled signing engagement, and an actual escrow disbursement of $75 for the bundle. This is distinct from the fee, which is unknown, for the commercial examples. |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I §§ 3.2, 4.5 and 4.6.1. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Functional unit, subdivision and physical allocation, company-specific foreground evidence |
