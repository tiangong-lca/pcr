---
pcr_id: pcr.community-social-and-personal-services.education-services.other-tertiary-education-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Shared classroom instruction for master's and doctoral programmes by a non-awarding provider

## 1. Scope and Applicability

Measure the operation of one separately supplied teaching block. A tertiary teaching centre without degree-awarding powers delivers one common syllabus in person to a combined class. Home universities confirm in advance that the teaching counts towards specified master's and doctoral degree pathways, subject to individual completion. The centre delivers instruction and the universities retain responsibility for the degrees. Record one closed run at one site.

Require one teaching obligation with common learning outcomes, a single delivery record and acceptance of the joint block. Exclude two independently supplied courses sharing a room. Separate registrations can document eligibility but cannot establish the unit supplied. The published AT-301 and AT-801 descriptions illustrate combined teaching. Neither those pages nor historical examination counts establish the terms, code or actual minutes of a qualifying supply.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.other-tertiary-education-services` |
| classification_refs | Restricted subset of other tertiary education services. For use under CPC 3.0 require a competent statistical authority's written determination of 92590 for the specific external teaching supply, including its distinction from the level-specific subclasses. Otherwise withhold the classified result. |
| covered_products | A separately commissioned common block of credit-bearing classroom teaching serving both ISCED 7 and 8 degree pathways. |
| excluded_products | Programme provision, individual enrolments, single-level delivery, short cycles, non-degree training, research supervision, standalone tests, student exchanges, administration, remote teaching, laboratory and field activities. |
| representative_product | A jointly attended classroom seminar delivered by a university centre for students pursuing degrees at their home institutions. |
| production_route | Prepare common material, set up the room, teach and give formative feedback, close the register, clear the room and reconcile site use. |
| market_state | Completed classroom delivery accepted by the commissioning party, before separate examinations and degree decisions. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | In-person instruction of one combined master's and doctoral class under one teaching obligation. |
| How much | One elapsed hour of verified joint instruction for the class. |
| How well | Verify the common outcomes, eligible instructor, approved degree links, teaching log, attendance from both pathways and acceptance against the agreed syllabus. Keep class size, group mix, language and delivery format visible. |
| How long or cycle | One closed run from attributable preparation through site close-out and acceptance. Normalize over its verified joint teaching hours. |
| reference_flow_link | `shared_instruction` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Shared in-person classroom instruction for master's and doctoral programmes |
| Reference flow property | Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` |
| Reference unit group | Units of time `6a7100d5-6bfe-5fc4-90ca-ff048fe9cf4e` |
| Reference unit | h |
| Required qualifiers | Provider and commission, degree approvals and levels, coding decision and scope, run and event keys, site, dates and time zone, room, class size and mix, teaching format and language, outcomes, instructor eligibility, actual common minutes and interruptions, acceptance, utility systems, allocation, excluded stages and waste routes |

Record all qualifiers in the foreground package or a controlled supporting file. Retain pseudonymous attendance links for audit. Missing qualifiers leave the definition incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `clock` | Joint delivery | Time / Duration (h) | h | Count 60 elapsed minutes per hour. Use actual start and end times on one time axis. A scheduled period, a student-hour, a teacher-hour and an academic credit cannot substitute for class time. |
| `power_basis` | Grid supply | Energy | kWh | Read gross delivered active electrical energy at the point of supply. Separate exports and generation. |
| `heat_basis` | District heat | Energy | MJ | Read delivered thermal energy. Multiply thermal kWh by 3.6 once to obtain MJ. Do not convert again for plant efficiency. |
| `water_basis` | Tap water and sanitary discharge | Volume | m3 | Measure tap water at delivery and sanitary discharge at handoff separately. Prefer a discharge meter. Only if unavailable, derive discharge from measured balance components with independent closure evidence. |
| `mass_basis` | Paper | Mass | kg | Weigh net of tare on calibrated scales at comparable moisture. Verify any count conversion against the actual batch. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A confirmed common teaching brief, approved pathways and an existing serviced classroom are available to the provider. |
| starting_condition_role | Start with run-specific preparation, including attributable use of offices and digital systems. Exclude development of the home degrees. |
| product_classification_scope | The centre supplies common instruction. Identify the product independently of the home programme, its level and the number of course codes. |
| recursive_input_rule | Consolidate internal bookings, printing and room services. Disaggregate internal supply before linking external purchases. Never add the same utility through both a room package and a meter. |
| upstream_dataset_requirement | Link delivered utilities, materials and purchased services once at compatible gates. Link waste and effluent treatment once beyond transfer. Record upstream geography, technology, period and cut-offs separately. |
| disclosure | Report a provider operations inventory with a site and period. Screen travel, accommodation, capital equipment and building construction separately and disclose their exclusion and likely effect before use in a wider model. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `decision` | Classification | Require the competent statistical authority’s written determination of CPC 3.0 92590 for this exact independent teaching supply. Verify issuer, date, version, description and reasons distinguishing it from 92520, 92530 and 92540. Also check short cycles, other training and support. Apply same-level specificity and essential character where relevant. Unknown level, mixed attendance and code order cannot justify the residual. Refer conflicts for review. | `cpc3`, `other` |
| `supply` | Educational function | Match the commission and acceptance to an independent non-awarding provider, common syllabus, approved credit pathways at both levels and eligible registrations. Require evidence of teaching. A test, an exchange arrangement or room hire alone fails. Before delivery, home universities must confirm both credit pathways for the same in-person class, covering master’s and doctoral programmes (ISCED 7 and 8). Exclude two independently delivered courses. | `centre`, `study`, `masters`, `doctoral`, `stats` |
| `operations` | Provider | Include attributable planning, room preparation, lighting, ventilation, heating, teaching equipment, printing, sanitation, in-class feedback, attendance administration, cleanup and transfer of wastes. Retain actual standby, interruptions, cancellations and repeat work within the run. Record each additional exchange separately under cp_extra with identity, property, native unit, amount, direction and evidence. Document absence and keep missing measurements open. | `campus`, `green`, `ilcd` |
| `route` | Site profile | Use a grid-supplied, district-heated teaching site with municipal water and sewer. Exclude on-site generation, boilers and direct discharge. Separate independent examinations, fieldwork, other courses, research and degree administration from both time and burdens. Reject inseparable out-of-scope delivery. | `masters`, `doctoral`, `campus`, `ilcd` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `joint_teaching` | Joint classroom teaching | `required` | Each eligible closed run | Provider operations | 1 h |

### Process: Joint classroom teaching (`joint_teaching`)

Keep one account for the common class. Screen every actual additional exchange, including toner, external printing, purchased cooling, digital services, cleaning agents, other wastes and direct releases. Add each applicable exchange separately with its own identity, property, native unit, amount, direction and evidence under `cp_extra`. Document absences. Keep missing observations open.

#### Inputs

##### Product flows

###### Purchased electricity (`grid_power`)

Include the run share of room, office and equipment electricity. Separate dedicated readings from central building loads.

- Selected flow: Grid electricity delivered at the teaching site
- Flow property / unit: Energy / kWh
- Amount rule: Attributed grid import in kWh / H
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `campus`, `ilcd`

###### Delivered heat (`purchased_heat`)

Read the building heat meter and isolate the share of heated rooms and preparation areas. Keep electricity for local pumps in the electrical account only.

- Selected flow: District heat delivered to the building
- Flow property / unit: Energy / MJ
- Amount rule: Attributed district heat in MJ / H
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_heat`
- Sources: `campus`, `green`, `nist`, `ilcd`

###### Water supply (`tap_water`)

Allocate measured tap water for sanitation and cleaning to the run. Distinguish other building uses.

- Selected flow: Municipal tap water at the teaching site
- Flow property / unit: Volume / m3
- Amount rule: Attributed tap water in m3 / H
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `campus`, `ilcd`

###### Paper for handouts (`handout_paper`)

Measure uncoated printing paper used on site for this run, including spoiled copies. Exclude paper already represented in a purchased printing service.

- Selected flow: Uncoated printing paper for classroom handouts
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net paper issued in kg / H
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `campus`, `ilcd`

#### Outputs

##### Product flows

###### Common classroom service (`shared_instruction`)

Use the accepted joint time register. Each elapsed interval supplies one class even if several course codes or instructors appear.

- Selected flow: Shared in-person classroom instruction for master's and doctoral programmes
- Flow property / unit: Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` / h
- Amount rule: 1 h
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_time`
- Sources: `centre`, `study`, `masters`, `doctoral`, `ilcd`

##### Waste flows

###### Collected waste paper (`waste_paper`)

Weigh paper-only transfers where grade is unspecified. Use separate matching records for specified grades or mixed refuse. Handouts taken away by students are outside this waste transfer.

- Selected flow: waste paper (unspecified) `f140a5a2-5318-4d06-956f-a87b9c6fda25`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributed unspecified-grade paper transferred in kg / H
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `campus`, `ilcd`

###### Sewer transfer (`sewer`)

Determine sanitary effluent at transfer to the public sewer independently of the supply volume. Exclude stormwater.

- Selected flow: Untreated sanitary wastewater to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributed sanitary effluent in m3 / H
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sewer`
- Sources: `campus`, `ilcd`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `common` | Service | One common class has one output. Carry the full run burden including failed delivery into successful joint hours. Do not split by course code or grant recycling credits. If home programmes later divide a common supply, require causal evidence, shares summing to one and a common event key. Block duplicate full claims. | `masters`, `doctoral`, `ilcd` |
| `utilities` | Site pools | Subdivide by meter, circuit, zone and time before allocation. Separate base, occupied and standby loads. For comparable equipment use measured power and runtime, for heat use validated zone heat demand including weather and ventilation, for sanitation use measured fixture volumes and use counts. Include corridors, vacant periods and all other beneficiaries in the reconciliation. Reject untested floor area, enrolment, credit or fee shares. | `campus`, `ilcd` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_time | joint_teaching | common class | teaching register | decision, commission, run, event, room, instructor, timestamps, breaks, eligible presence by pathway, approval, acceptance | Match signed delivery to pseudonymous attendance intervals and home approvals, audit overlaps | min and h | each change in attendance or instruction | whole run | one class | per reference flow | signed register and acceptance |
| cp_power | joint_teaching | electricity | circuit log | meter, imports, dates, equipment state, load, runtime | Reconcile submeter intervals with gross imports | kWh | each meter interval | full billing periods covering run | connected areas | per reference flow | calibration and bills |
| cp_heat | joint_teaching | heat | heat account | meter, thermal unit, dates, zone demand, weather, ventilation | Check delivered heat against zone readings and demand model | MJ or thermal kWh | each reading | all intersecting heat periods | heated areas | per reference flow | thermal meter checks and invoices |
| cp_water | joint_teaching | tap water | supply log | readings, locations, fixture volumes, uses, cleaning | Submeter or validate use measurements against supply | m3 | each reading and use sample | matched water periods | supplied premises | per reference flow | meter and fixture checks |
| cp_paper | joint_teaching | paper | stock record | lot, opening, receipts, unused returns outside the account, closing including internal returns still on hand, takeaways, archives, spoilage | Weigh stock movements and track disposition | kg | each issue and return | opening to close | print and classroom areas | per reference flow | weighed batch and issue sheets |
| cp_waste | joint_teaching | waste paper | transfer ticket | source, grade, tare, mass, storage, destination | Separate paper by grade and source, weigh and trace transfer | kg | each collection | through traced handoff | run collection points | per reference flow | receipt and tare check |
| cp_sewer | joint_teaching | effluent | discharge log | outflow, other sources, storage change, losses, sewer connection | Prefer direct discharge metering. Only if unavailable, derive discharge from all other measured balance components for the same interval and verify independently against separate evidence such as receiver records. Substitution back into the same equation cannot verify closure. | m3 | each matched interval | water balance periods | sanitary connection | per reference flow | discharge records and closure |
| cp_pool | joint_teaching | shared loads | allocation register | pool, interval, total, dedicated amounts, beneficiaries, drivers, shares | Reconcile disjoint dedicated loads and all shared users per commodity | respective flow unit and dimensionless share | each pool interval | complete shared periods | site and all users | per reference flow | measured driver validation and totals |
| cp_extra | joint_teaching | additional exchange | separate register | identity, direction, unit, direct amount, source, fate, basis | Meter or weigh each exchange or verify its own service records | respective native unit | each occurrence | entire run | provider boundary | per reference flow | readings, invoices and transfer records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| joint_hours | shared_instruction | Intersect actual common instruction with verified presence of at least one distinct eligible participant from each pathway at the same time. Remove breaks, setup, tests, cancellations and uncovered time. Union duplicate intervals within each event, reconcile conflicting overlaps across events and sum the disjoint minutes. H = joint minutes / 60. Require H positive. | cp_time | Verified joint teaching duration H for the run (hours) | masters, doctoral, ilcd |
| pool_share | each shared flow | For each matched period subtract all dedicated amounts once from the measured pool to obtain residual R. Require R nonnegative. For positive R divide each user's verified physical driver by their sum, which must be positive. Run amount = dedicated run amount + R times run share. For zero R use only dedicated amounts. Sum periods after reconciling all users to the original total. | cp_pool, cp_power, cp_heat, cp_water, cp_sewer, cp_waste, cp_extra | attributed amount in each flow unit | campus, ilcd |
| paper_check | paper stock | Net issue = opening usable stock + receipts − unused returns leaving this stock account − closing usable stock. Include internal returns still on hand only in closing stock. Match net issue to handouts removed, archived copies, discarded paper and documented other dispositions. Trace waste storage and later transfer once. | cp_paper, cp_waste, cp_extra | kg | campus, ilcd |
| water_check | site volumes | Tap water + other incoming water = sanitary discharge + other outflows + measured losses + increase in storage. Reconcile before allocation in one period. Do not equate discharge with purchases. | cp_water, cp_sewer, cp_pool, cp_extra | m3 | campus, ilcd |
| intensities | every non-reference exchange | Divide each final attributed run amount by H once in its stated unit after conversion. Retain direction and separate each additional row. Multiplication by H must reproduce the run totals. | cp_time, cp_power, cp_heat, cp_water, cp_paper, cp_waste, cp_sewer, cp_pool, cp_extra | individual quantity per reference flow | ilcd, nist |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| trace | teaching | Bind the supply decision, syllabus, degree links, dated delivery and signed acceptance to the same run. Distinguish observed absence from missing attendance. | Redacted register, authority decision and approval trail |
| match | utilities | Cover preparation and closure as well as the timetable. Document meter resolution, sampling, weather, technology, data gaps and uncertainty. Test sensitivity to shared-load assumptions. | Calibration, comparable periods, allocation and alternative estimates |
| closure | inventory | Set reconciliation tolerances from instrument and sampling uncertainty in advance. Investigate excess residuals. Require evidence for zero use and every exclusion. No default campus intensities. | Stock, utility and transfer balances with exception log |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `scope_check` | Eligibility | Require a written determination by the competent statistical authority assigning CPC 3.0 92590 to this exact external teaching supply and explaining why 92520, 92530 and 92540 do not apply. School records, course pages or statistics alone cannot qualify. Withhold the classified profile for missing or conflicting evidence of the decision, independent supply, both credit pathways approved in advance by home universities, common delivery or acceptance. | `other`, `cpc3`, `study`, `stats` |
| `time_check` | Denominator | Reject missing logs, unresolved overlaps, duplicated course or instructor time, nonpositive H or credit-based estimates. Trace each counted minute to joint attendance. | `masters`, `doctoral`, `ilcd` |
| `balance_check` | All exchanges | Require finite nonnegative amounts by direction, complete pools, shares within zero and one summing to one for positive residuals, compatible identities and units, traceable transfers and reconciled balances. Withhold incomplete inventories. | `campus`, `ilcd`, `nist` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Provider operations per hour of one combined class. Use as a secondary_dataset only for that verified run. Exclude use as a generic background_dataset. |
| downstream_use | Multiply by the verified hours used once in a teaching model. Add missing life cycle stages explicitly. |
| allowed_use | Compare provider operations only for equivalent common learning outcomes, level mix, class size, delivery format, sites, periods and boundaries. |
| excluded_use | Whole degrees, individual attainment, credit conversion, programme rankings, campus averages or assignment of a statistical code. |
| required_metadata | All reference qualifiers, event reconciliation, decision scope, system boundary, units, data sources and links to external stages. |
| required_quality_disclosure | Attendance coverage, meter coverage, allocation sensitivity, exclusions, unresolved matches, uncertainty and balance exceptions. |
| update_trigger | Reassess on changes to the classification decision, provider role, degree recognition, delivery mode, room systems, attendance evidence or metering. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| cpc3 | official_guidance | [UNSD, CPC 3.0, October 2026 pre-edited version, §§52–56, 86 and printed pp. 841–844](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf), retrieved 2026-12-10 | Classification rules, education levels, programmes, training and support. |
| other | official_guidance | [UNSD, CPC 3.0, 92590, explanatory note](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/92590), retrieved 2026-12-14 | Degree pathways at levels 6 to 8. No assignment to a particular course. |
| centre | official_guidance | [Norwegian Ministry of Trade, Industry and Fisheries, The State Ownership Report 2017, PDF p. 115, UNIS](https://www.regjeringen.no/globalassets/departementene/nfd/dokumenter/state-ownership-reports/eierberetning-engelsk-2017_web.pdf), retrieved 2026-12-14 | Supplementary university courses that can form part of degree programmes. |
| study | official_guidance | [UNIS, Regulations for studies and exams, transcripts and inclusion in university education](https://www.unis.no/student-life/regulations-and-routines/regulations-for-studies-and-exams-at-unis/), retrieved 2026-12-14 | Provider role and home university confirmation. |
| masters | literature | [UNIS, AT-301 Arctic Infrastructures in a Changing Climate, entry requirements and learning activities](https://www.unis.no/courses/at-301-arctic-infrastructures-in-a-changing-climate/), retrieved 2026-12-14 | Master's enrolment and planned combination with AT-801. No measured hours. |
| doctoral | literature | [UNIS, AT-801 Arctic Infrastructures in a Changing Climate, entry requirements and learning activities](https://www.unis.no/courses/at-801-arctic-infrastructures-in-a-changing-climate/), retrieved 2026-12-14 | Doctoral enrolment, combined teaching and activities requiring separation. |
| stats | dataset | [UNIS, Student- and Education Statistics 2021, PDF p. 29, Arctic technology](https://unis.no/wp-content/uploads/2022/11/student-and-education-statistics-2021-web.pdf), retrieved 2026-12-14 | Historical exam entries in both courses. No proof of concurrent attendance. |
| campus | literature | [WU Vienna, Environmental Report 2022, PDF pp. 32, 35–36, 41–42](https://icap.sustainability.illinois.edu/files/projectupdate/7987/22-086_Umwelterklaerung-gesamt-EN_v2.pdf), retrieved 2026-12-14 | Classrooms, energy, paper, water, wastewater and waste screening at another institution. No transferred quantities. |
| green | literature | [UNIS, Green strategy, heating and travel](https://www.unis.no/about/strategy-and-plans/green-strategy/), retrieved 2026-12-14 | Screen heat and travel independently. No inference about the supply system for a study site. |
| ilcd | handbook | [European Commission JRC, ILCD Handbook, General guide for LCA, Detailed guidance, March 2010, §§7.4.2.6, 7.4.2.9, 7.4.2.11, 7.9.2–3](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf), retrieved 2026-11-20 | Reference unit, scaling, quality, subdivision and physical allocation. Class timing and eligibility rules are specific to this PCR. |
| nist | official_guidance | [NIST, SP 811, Appendix B.9, Energy, kilowatt hour to megajoule](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9), retrieved 2026-12-03 | Energy conversion only. |
