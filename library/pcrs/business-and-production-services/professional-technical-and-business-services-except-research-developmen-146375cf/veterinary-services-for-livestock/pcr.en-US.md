---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.veterinary-services-for-livestock
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Veterinary services for livestock

## 1. Scope and Applicability

This category covers, across providers and brands and across livestock species, hospital and nonhospital medical, surgical and dental veterinary services aimed at curing/restoring/maintaining animal health, hospital/laboratory/technical work and dietary recommendations. Define species/population, individual versus herd, function, quality and duration separately; an actual route example never restricts the full category [un-cpc-2025].

Exclude pet and other-animal services and independent husbandry such as artificial insemination (86122). Farm production and continuing animal care have their own goal/scope. Environmental accounting here gives no clinical recommendation, dose, diagnostic threshold, efficacy, licence or treatment choice. Acceptance is a documented service endpoint, not necessarily cure; incomplete/failed work retains responsible resources.

General service-unit, boundary disclosure and allocation principles use ghg-product-2011. Detailed ledgers and route controls are explicit candidate authored policy; UN provides identity only, WHO provides general waste distinctions/conditional options only, and the DailyMed February2024 label provides chemical identity only. Its horses/dogs and non-food-horse scope does not authorize food-livestock use or establish this category boundary. No universal recipe or emission fraction is adopted.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.veterinary-services-for-livestock |
| classification_refs | CPC 3.0 83520; classification context only |
| covered_products | All livestock species and the full care/laboratory/technical/dietary strata in section 1, across brands and providers |
| excluded_products | Pet and other-animal veterinary services; independent animal husbandry including artificial insemination; farm production as a separate function |
| representative_product | One accepted, explicitly scoped livestock veterinary package; a herd package is distinguished from an individual-animal package |
| production_route | Contract/scope; preparation; actual care and/or laboratory/technical/dietary service; acceptance/report; finite included follow-up and actual waste settlement |
| market_state | Delivered professional veterinary service, not sale of an animal or guaranteed cure |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivered livestock veterinary package with a declared care function |
| How much | 1 accepted defined package |
| How well | Declared contractual function, endpoint, actual quality and acceptance; clinically different strata are not automatically comparable |
| How long or cycle | Actual declared service interval plus finite included follow-up deadline |
| reference_flow_link | veterinary_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Livestock veterinary service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | animal species and livestock population/individual or herd basis; contracted functional stratum and hospital/nonhospital setting; package extent and accepted endpoint/quality; site and reporting interval; original cohort Q and failure/rework/idle responsibility; owned versus purchased laboratory/mobile resources and supplier inclusions; asset/stock original manufacturing histories; finite included follow-up scope and deadline; original waste cohort and actual/pending treatment boundary |

Declare each qualifier in dataset metadata or equivalent fields. The service flow UUID is unresolved; count support establishes no service identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | veterinary_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount fixed 1 Item(s); original Q finite positive, one normalization after allocation/expansion. |
| electricity_energy | care_electricity; lab_electricity; report_electricity; support_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh*3.6=MJ; W*h/1000=kWh; actual disjoint process intervals only. |

## 5. System Boundary

- Include actual service resources from preparation through care, laboratory/technical work, reporting, attributable facilities/equipment, mobile provision, finite included follow-up and treatment of service-generated waste. Hospital and nonhospital, medical/surgical/dental and dietary advice are all category strata, not a universal bill of materials. Add separate atomic cards/protocols for every actual drug/formulation, anaesthetic, carrier gas, sterilant, cleaner, feed provided during service, packaging component, transport fuel/service, refrigerant, waste and emission not represented here. An absent card is an unresolved route, not zero. [ghg-product-2011]
- Do not automatically charge animal production, feed cultivation, routine farm housing, continuing husbandry, future milk/meat/offspring production or client care beyond the finite service to this veterinary package. Include actual attributable veterinary-period resources with documented responsibility. Artificial insemination and independent husbandry are excluded; project-level consequences or avoided farm emissions need a separate justified study and counterfactual. [ghg-product-2011]
- For eligible unexpanded upstream product/service INPUTS only, first assign native cohort quantity, expand q_native/S with finite positive compatible supplier S and matching quality/unit/boundary, add cohort direct and carried vectors, then divide original Q once. S is distinct from signed vector V. Reference output is fixed one. Waste generation and elementary emission OUTPUTS make zero supplier calls; actual treatment is a separate input. Purchased laboratory services need a separate exact functional/basis card if used; exclude their already-included resources from internal rows. [ghg-product-2011]
- Finite included internal follow-up is a nonexchange event register cp_followup, linked to actual performing resource protocols and original cohort/Q, contractual deadline, versions, pending scope and unique settlement keys. Internal work is never represented by purchased support sessions. Separate service extensions create separately declared outputs; no durable asset-lifetime treatment/support fraction. [ghg-product-2011]
- Preserve original generating cohort and finite positive Q. Onsite closing=opening+new generation-dispatch; transit closing=opening+dispatch-receipt; operator pending closing=opening+receipt-completion. Separately record actual returns/transfers/losses. Stored opening waste is not new generation; old waste may be treated with its original Q. Receipt proves custody only. Actual completion replaces matched forecast or posts one versioned delta, never duplicate cumulative totals; do not redispatch already received material. Sample retention/return is custody until waste designation. [ghg-product-2011]

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original service contract/cohort; actual animal/sample custody, stock and capital history at opening |
| starting_condition_role | Observation/collection boundary, not zero upstream burden |
| product_classification_scope | Full livestock veterinary category; strata cannot be substituted solely because their counts match |
| recursive_input_rule | A genuinely purchased veterinary/laboratory input has a distinct deliverable and nonoverlapping compatible supplier scope; internal work uses actual resources, never recursive reference output |
| upstream_dataset_requirement | Match exact product/formulation/grade, unit, finite positive S, technology, geography/time and supply boundary; identities and performance remain separate |
| disclosure | All actual routes, exclusions, gaps, pending duties, original histories, animal/client responsibilities and supplier inclusions; no universal clinical waste route or animal-production allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| care | Livestock veterinary care | required | Actual medical, surgical, dental, hospital/nonhospital or dietary-advice service | foreground | Original cohort Q |
| lab | Internal veterinary laboratory and technical work | conditional | Actual internal laboratory or technical work | foreground | Original cohort Q |
| report | Reporting and finite included follow-up | required | Accepted delivery and actually contracted finite follow-up | reference | 1 Item(s) |
| support | Shared facility and equipment support | conditional | Actually used shared facility or equipment | foreground | Original cohort Q |
| treatment | External treatment completion | conditional | Actual evidenced compatible completed treatment | foreground | Original cohort Q |

### Process: Livestock veterinary care (`care`)

#### Inputs

##### Product flows

###### Alternating current (`care_electricity`)

Cohort-assigned measured electricity in MJ divided by original Q; exclude supplier-included electricity and other process meters. W*h/1000 gives kWh; multiply by 3.6 for MJ.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Cohort-assigned measured electricity in MJ divided by original Q; exclude supplier-included electricity and other process meters. W*h/1000 gives kWh; multiply by 3.6 for MJ.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_care_electricity)
  - Upper: max(H_care_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for care_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Isoflurane, USP liquid (`isoflurane_supply`)

Only where actually used with documented clinical/legal applicability: eligible unexpanded gross formulation consumption plus irreversible unused loss, assigned to original cohort; carried manufacture is posted separately once; no prescribed dose or default loss.

- Selected flow: Isoflurane, USP liquid
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only where actually used with documented clinical/legal applicability: eligible unexpanded gross formulation consumption plus irreversible unused loss, assigned to original cohort; carried manufacture is posted separately once; no prescribed dose or default loss.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_isoflurane`
- Sources: `dailymed-isoflurane-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Isoflurane, to air (`isoflurane_air`)

Species-specific measured or validated modelled isoflurane mass actually reaching air, including separately evidenced unused-stock loss fate; divide by original Q. Supply minus recovery is not an air measurement. Zero supplier calls.

- Selected flow: Isoflurane, to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Species-specific measured or validated modelled isoflurane mass actually reaching air, including separately evidenced unused-stock loss fate; divide by original Q. Supply minus recovery is not an air measurement. Zero supplier calls.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_isoflurane_air`
- Sources: `dailymed-isoflurane-2024`

### Process: Internal veterinary laboratory and technical work (`lab`)

#### Inputs

##### Product flows

###### Alternating current (`lab_electricity`)

Cohort-assigned measured electricity in MJ divided by original Q; exclude supplier-included electricity and other process meters. W*h/1000 gives kWh; multiply by 3.6 for MJ.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Cohort-assigned measured electricity in MJ divided by original Q; exclude supplier-included electricity and other process meters. W*h/1000 gives kWh; multiply by 3.6 for MJ.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_lab_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lab_electricity)
  - Upper: max(H_lab_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for lab_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polypropylene sample tube body, uncapped (`polypropylene_tube`)

Actual unexpanded eligible tube-body mass used plus irreversibly lost unused body mass, per original Q; cap, label, packaging and retained sample are separate actual cards.

- Selected flow: Polypropylene sample tube body, uncapped
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual unexpanded eligible tube-body mass used plus irreversibly lost unused body mass, per original Q; cap, label, packaging and retained sample are separate actual cards.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_tube`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_polypropylene_tube)
  - Upper: max(H_polypropylene_tube)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for polypropylene_tube
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purified water, supplied liquid (`purified_water`)

Actual supplied purified-water mass assigned to laboratory per original Q, only where this grade is supplied. Other grades need separate cards.

- Selected flow: Purified water, supplied liquid
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual supplied purified-water mass assigned to laboratory per original Q, only where this grade is supplied. Other grades need separate cards.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purified_water)
  - Upper: max(H_purified_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for purified_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded polypropylene sample tube body, biologically contaminated (`tube_bio_waste`)

Newly waste-designated contaminated body mass per original Q; sample contents and other contaminations remain separate.

- Selected flow: Discarded polypropylene sample tube body, biologically contaminated
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly waste-designated contaminated body mass per original Q; sample contents and other contaminations remain separate.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_tube_bio_waste`
- Sources: `who-healthcare-waste-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tube_bio_waste)
  - Upper: max(H_tube_bio_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tube_bio_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded polypropylene sample tube body, unused and fractured (`tube_clean_waste`)

Actual irreversibly lost unused fractured body mass per original Q; no presumed recycling or treatment route.

- Selected flow: Discarded polypropylene sample tube body, unused and fractured
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual irreversibly lost unused fractured body mass per original Q; no presumed recycling or treatment route.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_tube_clean_waste`
- Sources: `who-healthcare-waste-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tube_clean_waste)
  - Upper: max(H_tube_clean_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tube_clean_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Reporting and finite included follow-up (`report`)

#### Inputs

##### Product flows

###### Alternating current (`report_electricity`)

Cohort-assigned measured electricity in MJ divided by original Q; exclude supplier-included electricity and other process meters. W*h/1000 gives kWh; multiply by 3.6 for MJ.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Cohort-assigned measured electricity in MJ divided by original Q; exclude supplier-included electricity and other process meters. W*h/1000 gives kWh; multiply by 3.6 for MJ.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_report_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_report_electricity)
  - Upper: max(H_report_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for report_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Livestock veterinary service package (`veterinary_output`)

Fixed reference output 1 Item(s); original Q counts accepted defined packages, not automatically animal heads, visits or successful cures.

- Selected flow: Livestock veterinary service package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_output`
- Sources: `un-cpc-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

### Process: Shared facility and equipment support (`support`)

#### Inputs

##### Product flows

###### Alternating current (`support_electricity`)

Cohort-assigned measured electricity in MJ divided by original Q; exclude supplier-included electricity and other process meters. W*h/1000 gives kWh; multiply by 3.6 for MJ.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Cohort-assigned measured electricity in MJ divided by original Q; exclude supplier-included electricity and other process meters. W*h/1000 gives kWh; multiply by 3.6 for MJ.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Veterinary ultrasound scanner, complete configured unit (`ultrasound_manufacture`)

Only the eligible unexpanded native manufacturing draw D for the actual configured scanner divided by original Q; physical movements with already-posted/carried manufacture call no supplier. Signed carried vector is posted directly once. No assumed device mass or life.

- Selected flow: Veterinary ultrasound scanner, complete configured unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only the eligible unexpanded native manufacturing draw D for the actual configured scanner divided by original Q; physical movements with already-posted/carried manufacture call no supplier. Signed carried vector is posted directly once. No assumed device mass or life.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: External treatment completion (`treatment`)

#### Inputs

##### Product flows

###### Steam autoclaving followed by shredding of biologically contaminated polypropylene sample tube bodies, completed-input basis (`tube_steam_service`)

Only actual compatible tube-body kg completing both stated stages, assigned to original generating Q, divided by Q. Match completed-input supplier reference S; a received-input dataset is not substitutable.

- Selected flow: Steam autoclaving followed by shredding of biologically contaminated polypropylene sample tube bodies, completed-input basis
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual compatible tube-body kg completing both stated stages, assigned to original generating Q, divided by Q. Match completed-input supplier reference S; a received-input dataset is not substitutable.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_steam`
- Sources: `who-healthcare-waste-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

- Subdivide and directly assign first. For unavoidable positive shared pools require finite nonnegative beneficiary drivers and finite positive total; use the causally evidenced driver (metered energy, occupied equipment time or measured capacity), include responsible failed/rework/idle beneficiaries and disclose sensitivity. A known-zero pool bypasses division; unknown is not zero. Resolve failed/idle burdens to actual responsible output cohorts; a zero-output intermediate account is not a final sink. No default revenue or animal-head allocation and no coproduct/avoided-treatment credit. General principles: ghg-product-2011; detailed conservation rules here are candidate authored policy.
- Before EVERY branch validate finite nonnegative original N0, remaining native R, remaining capacity C and draw d; 0<=R<=N0, 0<=d<=C; reconcile original finalized/native/carried physical portions and history; every component of V must be finite signed. Valid d=0 preserves R,V,C/history without division even C=0. Positive d requires C>0. Native branch D=R*d/C, R_next=R-D; exclusive carried branch D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known-zero burden/vector bypasses division after validation but positive use still decrements capacity. Carried physical movements make no new manufacture calls. A prospective evidenced capacity revision changes C only, never N0, historical postings, R or V. Retirement settles remaining R/V to actual responsible output cohorts with conserved finite drivers; unknown beneficiaries block final settlement.
- Physical opening stock is based on prior physical receipts/consumption/returns/losses, not on whether manufacture was finalized or paid. Opening+receipt=use+irreversible unused loss+return+closing, with paired internal transfers separate. Tag each original manufacturing portion exclusively finalized, unexpanded native or already-expanded carried. Only actual eligible native use+irreversible loss calls its compatible whole-product supplier once; allocate carried vector portions directly once, preserving remaining vector and original histories. Previously posted portions have no new manufacture. Irreversible unused loss cannot disappear from manufacture accounting; its actual chemical/physical waste/non-air/air fate is separate. Never infer whole-product manufacture from one active ingredient or refill; match complete supplied configuration and track component and whole-product ledgers separately.

Synthetic bookkeeping demonstration, not clinical or industry data. Four accepted packages of one declared identical stratum give original Q=4. Measured cohort electricity is care20 MJ, laboratory6 MJ, initial reporting4 MJ and shared support10 MJ. Synthetic event F1 has contractual deadline acceptance+7 days (example only), v0 forecast6 MJ split segments A2/B4 MJ in cp_followup; first actual2 MJ from cp_report_electricity replaces only its matched2 MJ, leaving forecast4 MJ; final incremental actual3 MJ replaces the remaining forecast4 MJ. Version v1 actual A2 MJ uses unique key F1:A:actual, with B4 MJ pending; v2 incremental B3 MJ uses F1:B:actual, closes the event and retires matched B4 forecast once. Actual supplier components are A2/5*0.5=0.2 U and B3/5*0.5=0.3 U, not purchases of follow-up sessions. Actual follow-up total5 MJ; final electricity45 MJ. These intervals do not overlap initial reporting or care. With supplier S=5 MJ and supplier vector0.5 U, electricity contributes4.5 U. U is one explicitly abstract environmental-vector component unit, not a clinical outcome or kg CO2e.

A native scanner account has N0=1 Item(s), finalized manufacture0.4, native R=0.6, C=60 measured scan-minutes, d=12; D=0.12, R_next=0.48, C_next=48. Compatible supplier S=2 Item(s) and vector20 U contributes1.2 U. Alternative carried account, never added to that native account: all original manufacture was expanded to10 U; past finalized4 U plus V=6 U for the remaining physical0.6 item, native R=0, C=60, d=12 gives D_V=1.2 U and V_next=4.8 U, C_next=48, zero new manufacture. Alternative prospective revision after the native draw C48->96 preserves N0/history/R0.48; later d24 gives D0.12, R0.36, C72 and additional1.2 U. Alternative immediate retirement instead of that continued-use branch assigns residual0.48 item to documented current/past responsible cohorts with drivers1:3, giving0.12/0.36 item and1.2/3.6 U respectively; this retirement is not combined with later reuse or the base sum.

For tube-body stock original1 kg had0.2 kg physically used previously; opening is0.8 kg. All original manufacture is expanded: past2 U plus carried8 U. Current use0.10 kg and irreversible clean fracture loss0.02 kg leave0.68 kg; carried draw8*(0.12/0.8)=1.2 U, remaining6.8 U, zero native manufacture calls. Current used0.10 kg becomes newly contaminated tube-body waste; clean loss0.02 kg is a distinct waste card with downstream route gap, not air. Actual sample contents/caps are outside these body-only numbers and would require separate accounting.

For current cohort contaminated-body waste, opening zero, generation0.10 kg, dispatch0.08, receipt0.07, completion0.05 give onsite0.02, transit0.01, operator pending0.02 kg. Final increments dispatch0.02, receipt0.03, completion0.05 close each compartment to zero; do not dispatch0.10 again. Completed steam-plus-shredding supplier S=0.20 kg with vector4 U gives current0.10/0.20*4=2 U, or0.5 U per original package. Separately historical opening waste0.04 kg, original historical Q=2, with dispatch=receipt=completion0.04 kg, adds0.8 U to that historical cohort,0.4 U per historical package, with zero new generation and no current-Q reassignment. Final base current vector subtotal=(4.5+1.2+1.2+2)=8.9 U; divide Q once gives2.225 U per package. It includes base native scanner draw, not the carried alternative/revised-capacity/retirement branches. This is an incomplete resource subtotal: clean fractured-body treatment and downstream treated-solid/condensate/air routes remain explicit gaps; no whole-service impact claim, invented closure, dose or treatment efficacy follows.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_care_electricity | care | care_electricity | foreground_record | cohort; meter ID; calibrated opening/closing kWh; interval; device W and hours if integrated; actual performing process; event/version; supplier inclusions; all beneficiary drivers; original Q; actual examination/surgical/dental/hospital device IDs and occupied intervals | Read calibrated submeters or documented power-time integration for this process; report records distinguish initial reporting from each internal follow-up interval. Record actual examination/surgical/dental/hospital device IDs and occupied intervals. Reconcile disjoint meter intervals; direct assign first, then allocate shared remainder using cp_pool; preserve actual follow-up resource keys. | MJ | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Calibration, interval map, supplier boundary and nonoverlap reconciliation |
| cp_lab_electricity | lab | lab_electricity | foreground_record | cohort; meter ID; calibrated opening/closing kWh; interval; device W and hours if integrated; actual performing process; event/version; supplier inclusions; all beneficiary drivers; original Q; actual sample-preparation/analyser/sample-storage device IDs and intervals | Read calibrated submeters or documented power-time integration for this process; report records distinguish initial reporting from each internal follow-up interval. Record actual sample-preparation/analyser/sample-storage device IDs and intervals. Reconcile disjoint meter intervals; direct assign first, then allocate shared remainder using cp_pool; preserve actual follow-up resource keys. | MJ | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Calibration, interval map, supplier boundary and nonoverlap reconciliation |
| cp_report_electricity | report | report_electricity | foreground_record | cohort; meter ID; calibrated opening/closing kWh; interval; device W and hours if integrated; actual performing process; event/version; supplier inclusions; all beneficiary drivers; original Q; actual initial report and F1-version internal follow-up workstation IDs and disjoint intervals | Read calibrated submeters or documented power-time integration for this process; report records distinguish initial reporting from each internal follow-up interval. Record actual initial report and F1-version internal follow-up workstation IDs and disjoint intervals. Reconcile disjoint meter intervals; direct assign first, then allocate shared remainder using cp_pool; preserve actual follow-up resource keys. | MJ | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Calibration, interval map, supplier boundary and nonoverlap reconciliation |
| cp_support_electricity | support | support_electricity | foreground_record | cohort; meter ID; calibrated opening/closing kWh; interval; device W and hours if integrated; actual performing process; event/version; supplier inclusions; all beneficiary drivers; original Q; actual shared lighting/HVAC IDs, subtract care/lab/report submeter intervals | Read calibrated submeters or documented power-time integration for this process; report records distinguish initial reporting from each internal follow-up interval. Record actual shared lighting/HVAC IDs, subtract care/lab/report submeter intervals. Reconcile disjoint meter intervals; direct assign first, then allocate shared remainder using cp_pool; preserve actual follow-up resource keys. | MJ | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Calibration, interval map, supplier boundary and nonoverlap reconciliation |
| cp_isoflurane | care | isoflurane_supply | foreground_record | batch/grade; assay; gross opening/purchase/use/unused loss/return/closing kg; historical physical consumption; original manufacturing portions/tags; unused/circuit/recovered active-mass compartments; paired transfers; actual air/non-air fate evidence; original Q | Weigh actual stock and reconcile formulation gross mass; measure assay and species-specific circuit/recovery/fate independently; match exactly one formulation supplier. Use stock rule; active component balance cannot substitute for gross waste mass; recovered charge has no new manufacture. | kg | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Batch specification, clinical applicability, scales, assays, compartment records; unknown fate remains gap |
| cp_isoflurane_air | care | isoflurane_air | foreground_record | cohort; isoflurane identity; assay; sampling locations/interval; air volume and concentration or validated model operands; unused/circuit/recovery compartments; uncertainty; original Q | Independent species-resolved atmospheric measurement/model with actual boundaries; no generic CO2 formula or default release fraction. Sum nonoverlapping actual species masses only; keep unknown/non-air fates explicit. | kg | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Species method validation and complete fate reconciliation |
| cp_tube | lab | polypropylene_tube | foreground_record | supplier tube-body identity; batch; actual polymer/grade; calibrated unit body mass or total kg; physical opening/receipt/use/loss/return/closing; previously consumed physical quantity; manufacturing state and original vectors; cohort; sample custody; Q | Reconcile weighed body stock and sample custody independently; read original manufacture stage and prior postings. Apply stock rule; retained/returned nonwaste samples remain custody only until actually discarded; no waste from custody alone. | kg | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Stock counts/scales, specification and historic manufacture/physical ledger |
| cp_water | lab | purified_water | foreground_record | grade; supplier boundary; calibrated water-meter volume or weighed kg; measured density if converting volume; interval; lab and other beneficiaries; Q | Read calibrated water meter or scales, match supplied grade; any onsite purification energy/residues are separately collected. Use measured mass or volume times evidenced density; no electricity-meter water measurement and no assumed density. | kg | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Water calibration, density evidence when needed and supplier grade |
| cp_tube_bio_waste | lab | tube_bio_waste | foreground_record | original generating cohort/Q; waste designation; body gross kg excluding separately weighed contents; onsite opening; new generation; dispatch; transit opening/receipt; operator opening/completion; returns/transfers; custody identifiers; technology; version | Weigh actual segregated body stream and follow manifests through completion; historical stored waste retains historical Q. Apply three-compartment custody rule; no supplier calls for generation output. Clean fractured-body downstream route remains unverified until actual evidence. | kg | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Scales, waste designation, matched transport/receipt/completion records; distinguish every compartment |
| cp_tube_clean_waste | lab | tube_clean_waste | foreground_record | original generating cohort/Q; waste designation; body gross kg excluding separately weighed contents; onsite opening; new generation; dispatch; transit opening/receipt; operator opening/completion; returns/transfers; custody identifiers; technology; version | Weigh actual segregated body stream and follow manifests through completion; historical stored waste retains historical Q. Apply three-compartment custody rule; no supplier calls for generation output. Clean fractured-body downstream route remains unverified until actual evidence. | kg | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Scales, waste designation, matched transport/receipt/completion records; distinguish every compartment |
| cp_asset | support | ultrasound_manufacture | foreground_record | asset/configuration/components; original N0; original stage; finalized native history; carried physical portions; remaining native R; signed carried V; capacity C unit/history; actual draw d and beneficiaries including failed/idle; revisions; retirement responsibility; supplier reference S; original Q | Read original manufacture and capacity/usage logs; establish measured configuration and prospective remaining service capacity without inventing default mass or life. Apply asset rule before every branch; manufacture stages are finalized, unexpanded-native or already-expanded-carried exclusively. Operating electricity is collected separately. | Item(s) | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Original-stage conservation, validated finite capacity, full beneficiary history and retirement plan |
| cp_steam | treatment | tube_steam_service | foreground_record | original waste/cohort/Q; actual body chemistry/contaminations; supplier acceptance and authority; entry weighed kg; receipt; cycle/shredding completion IDs; completed-input S; included transport/storage/steam/electricity; exit treated-solid/condensate/air measurements; downstream recipients; prior forecasts/actual/version keys | Verify actual supplier completion of steam autoclave and shredding, exact accepted waste and entry/exit boundary. No cycle, kill-rate, yield or downstream route default is given. Actual replaces its matched pending segment once; treated shredded polymer, condensate and air are separated supplier outputs, not proof of final disposal. Unverified downstream treatment is a gap. | kg | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Compatible waste acceptance, completed-input supplier boundary, validated completion records and exit fate evidence |
| cp_output | report | veterinary_output | foreground_record | contract/package ID; actual animal population/species and individual/herd basis; medical/surgical/dental/hospital/nonhospital/lab/technical/dietary stratum; service endpoint/quality; acceptance ID/date; original Q; failures/rework/idle responsibility; finite follow-up scope/deadline | Reconcile actual service completion/acceptance against contract and clinical/service records without publishing identifying clinical data or prescribing treatment. Count accepted complete packages once; failed/incomplete work resources remain assigned to responsible outputs or disclosed unresolved. | Item(s) | Each event and period end | Original cohort opening through finite actual settlement; retain history | Actual performing sites and named suppliers/operators | per reference flow | Acceptance record, case-mix strata, service scope and finite duty register |
| cp_pool | support | shared_pool_nonexchange | event_register | original resource pool; process meter map; direct exclusions; all beneficiaries; finite nonnegative driver; sum; responsible failed/idle cohorts; Q | Reconcile common resource to all responsible output cohorts, with causally evidenced driver and no duplicated direct intervals | event | Each pool | Actual accounting interval | Actual shared facility | Subdivide and directly assign first. For unavoidable positive shared pools require finite nonnegative beneficiary drivers and finite positive total; use the causally evidenced driver (metered energy, occupied equipment time or measured capacity), include responsible failed/rework/idle beneficiaries and disclose sensitivity. A known-zero pool bypasses division; unknown is not zero. Resolve failed/idle burdens to actual responsible output cohorts; a zero-output intermediate account is not a final sink. No default revenue or animal-head allocation and no coproduct/avoided-treatment credit. General principles: ghg-product-2011; detailed conservation rules here are candidate authored policy. | Meters, beneficiary contract and responsibility audit |
| cp_followup | report | internal_event_nonexchange | event_register | event ID; original cohort/Q; contractual deadline; event version; matched forecast segment; pending scope; care/lab/report actual performer; cp_care_electricity/cp_lab_electricity/cp_report_electricity; actual resource row keys; incremental completion/acceptance; unique once-only settlement key | Read actual finite contract and versioned event/resource records; own examination, lab and reporting loads remain in their actual process protocols | event | Every version and completion | Original contract through finite deadline settlement | Actual internal performers | Finite included internal follow-up is a nonexchange event register cp_followup, linked to actual performing resource protocols and original cohort/Q, contractual deadline, versions, pending scope and unique settlement keys. Internal work is never represented by purchased support sessions. Separate service extensions create separately declared outputs; no durable asset-lifetime treatment/support fraction. | Original contract, matched actual resource intervals, acceptance and unique key |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| isoflurane_fate | isoflurane_supply; isoflurane_air | For each unused, circuit and recovered isoflurane active-component compartment: opening+actual inflows=actual air+actual nonair outflows+closing+explicit unresolved balance. Record every paired transfer once on each side; reconcile formulation gross mass and measured assay separately. Unknown fate is never air; recovered charge has no new manufacture. No density, assay or atmospheric release default. | compartment opening; paired inflows; measured assay; actual air; actual nonair; closing; unresolved balance; gross formulation mass; original Q | Separate active-component balances and gross-formulation closure with explicit gaps | ghg-product-2011 |
| normalize | all | For eligible unexpanded upstream product/service INPUTS only, first assign native cohort quantity, expand q_native/S with finite positive compatible supplier S and matching quality/unit/boundary, add cohort direct and carried vectors, then divide original Q once. S is distinct from signed vector V. Reference output is fixed one. Waste generation and elementary emission OUTPUTS make zero supplier calls; actual treatment is a separate input. Purchased laboratory services need a separate exact functional/basis card if used; exclude their already-included resources from internal rows. | cohort native quantity; compatible supplier reference S; direct cohort vector; carried cohort vector V; original Q | Inventory per 1 accepted package | ghg-product-2011 |
| convert_electricity_mj | care_electricity; lab_electricity; report_electricity; support_electricity | E_MJ=E_kWh*3.6; W*h/1000 yields kWh where power integration is evidenced. Allocate disjoint actual resource intervals before normalization. | calibrated interval kWh; W; hours; beneficiary driver; original Q | MJ per package | ghg-product-2011 |
| calculate_asset_draw | ultrasound_manufacture | Before EVERY branch validate finite nonnegative original N0, remaining native R, remaining capacity C and draw d; 0<=R<=N0, 0<=d<=C; reconcile original finalized/native/carried physical portions and history; every component of V must be finite signed. Valid d=0 preserves R,V,C/history without division even C=0. Positive d requires C>0. Native branch D=R*d/C, R_next=R-D; exclusive carried branch D_V=V*d/C, V_next=V-D_V; both C_next=C-d. Known-zero burden/vector bypasses division after validation but positive use still decrements capacity. Carried physical movements make no new manufacture calls. A prospective evidenced capacity revision changes C only, never N0, historical postings, R or V. Retirement settles remaining R/V to actual responsible output cohorts with conserved finite drivers; unknown beneficiaries block final settlement. | N0; R; C; d; V; original manufacture and capacity histories; responsible cohorts | Native D or carried D_V, conserved updated accounts | ghg-product-2011 |
| calculate_stock_account | polypropylene_tube; isoflurane_supply | Physical opening stock is based on prior physical receipts/consumption/returns/losses, not on whether manufacture was finalized or paid. Opening+receipt=use+irreversible unused loss+return+closing, with paired internal transfers separate. Tag each original manufacturing portion exclusively finalized, unexpanded native or already-expanded carried. Only actual eligible native use+irreversible loss calls its compatible whole-product supplier once; allocate carried vector portions directly once, preserving remaining vector and original histories. Previously posted portions have no new manufacture. Irreversible unused loss cannot disappear from manufacture accounting; its actual chemical/physical waste/non-air/air fate is separate. Never infer whole-product manufacture from one active ingredient or refill; match complete supplied configuration and track component and whole-product ledgers separately. | physical opening; receipts; use; unused loss; returns; closing; original manufacture tags and vectors; Q | Eligible native amount and separate carried vector with physical closure | ghg-product-2011 |
| custody | tube_bio_waste; tube_clean_waste; tube_steam_service | Preserve original generating cohort and finite positive Q. Onsite closing=opening+new generation-dispatch; transit closing=opening+dispatch-receipt; operator pending closing=opening+receipt-completion. Separately record actual returns/transfers/losses. Stored opening waste is not new generation; old waste may be treated with its original Q. Receipt proves custody only. Actual completion replaces matched forecast or posts one versioned delta, never duplicate cumulative totals; do not redispatch already received material. Sample retention/return is custody until waste designation. | opening onsite; opening transit; opening operator; new generation; dispatch; receipt; completion; other actual transfers; original Q | Three separate closings and original-cohort actual completed treatment | who-healthcare-waste-2024 |
| followup | cp_followup | Finite included internal follow-up is a nonexchange event register cp_followup, linked to actual performing resource protocols and original cohort/Q, contractual deadline, versions, pending scope and unique settlement keys. Internal work is never represented by purchased support sessions. Separate service extensions create separately declared outputs; no durable asset-lifetime treatment/support fraction. | event/version; original Q; finite deadline; actual performing resource keys; matched forecast segment; incremental completion; unique settlement key | Actual and explicit pending scope, no duplicate forecasts | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| complete | all | Unknown resource, fate or pending completion is not zero; extend all actual atomic routes before a complete package claim | Route screening, stock/asset/custody balances and gap list |
| function | veterinary_output | Same count alone never establishes equivalent species, herd size, care function, endpoint, quality or duration | Contract, acceptance and case-mix strata |
| identity | all | Confirm every exact chemical/formulation/grade and supplier basis; keep unresolved UUIDs and unsupported routes explicit | Actual full official identities, batch evidence and supplier completion |

## 9. Validation Rules

Reject absent qualifiers, nonfinite/nonpositive Q, negative/nonfinite physical amounts, invalid asset histories/capacities, overlapping intervals, duplicate forecast/actual settlement, unsupported supplier expansion, and unassigned failed/idle/retirement responsibility. Check all three waste compartments independently, retain original Q, and require actual technology completion. Unknown chemical/fate/route or downstream residual remains explicitly incomplete; never turn it into a default disposal, air release or clinical recommendation.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Livestock veterinary service production inventory |
| downstream_use | Goal/scope-compatible service procurement as secondary_dataset or background_dataset |
| allowed_use | Only declared animal/function/quality/duration strata and evidenced routes |
| excluded_use | Clinical advice; drug dose or diagnostic threshold; universal intensities; automatic farm-production LCA or avoided emissions |
| required_metadata | All qualifiers; original Q; method and supplier identities; capacity/stock histories; event/waste versions |
| required_quality_disclosure | Identity, clinical-applicability, route and fate gaps; pending duties; incomplete downstream treatment; uncertainty and measured coverage |
| update_trigger | Changed animal/function/route, supplier, actual finite-duty settlement, capacity revision or corrected measurement |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp.428–429. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 835 parent, livestock leaf and neighbouring pet/other categories/exclusion only; no LCA/clinical rules |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp.28,31,36,42,62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service functional unit, boundary disclosure and allocation principles; detailed ledgers are candidate authored policy, not whole-standard compliance |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste fact sheet, 24 October 2024. https://www.who.int/en/news-room/fact-sheets/detail/health-care-waste | General waste distinctions, conditional treatment options and downstream handling needs. Human health-care/animal-testing-laboratory overview; not veterinary-specific legal authorization, cycle/efficacy or route eligibility |
| dailymed-isoflurane-2024 | official_guidance | DailyMed Isoflurane USP veterinary label, Aspen Veterinary Resources, revised February 2024. https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=b633d67e-ea3a-409d-9da8-b97eea7bd900 | Chemical/formulation identity only, no emitted fraction. Label horses/dogs and non-food-horse limitation do not authorize use in food livestock; no dose/clinical policy adopted |
