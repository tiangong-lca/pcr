---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-non-metallic-mineral-product-manufacturing-services-n-e-c
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll finishing of synthetic graphite laboratory specimen trays

## 1. Scope and Applicability

Apply to an independently charged dry mechanical finishing order on already manufactured solid synthetic graphite billet. The customer continuously owns the principal stock, work in progress and resulting tray. The independent processor takes custody, shapes the billet into a new, open, one-piece specimen tray, inspects and weighs it, and makes its first accepted release at the workshop gate. The tray is a freestanding, removable article for holding solid specimens during ordinary civilian laboratory heat-treatment trials. Its function is passive containment. Confirm from the drawing and declared use that it has no electrical, heat-generating, permanent mounting, or machine-component function. Require the executed order, its separately identified conversion charge and subsequent release evidence. [unsd-cpc3-2025, graphite-sales-toll, expo-toll, qdzrt-trays]

The CPC manufacturing service subclass refers to the Division 88 ownership and fee note. The CPC goods headings distinguish semi-manufactured artificial graphite from finished non-electrical graphite articles. ISIC Rev. 4 class 2399 independently includes non-electrical graphite articles. This paid conversion of a customer billet into the declared finished article is narrower than the CPC service subclass. The worked-graphite discussion in US Customs ruling HQ 961999 corroborates the stock-to-article distinction. Its actual decision concerned electrical articles. Graphite Sales and Expo describe quotable machining of customer material. Semco describes a case where the customer's purchased blank stock was unsuitable and different stock was used. QDZRT documents completed trays and distinguishes their finished specimen layout from stock graphite plate. These sources establish the commercial service form and the distinct finished article separately. Continuous title, a conversion charge, the grade and exact use, and the accepted tray identity must be supported for the actual order. [unsd-cpc3-2025, unsd-isic4-2399, cbp-hq-961999, graphite-sales-toll, expo-toll, semco-toll, qdzrt-trays]

Exclude natural graphite processing, billet manufacture or purification, plain stock cut to size, wet machining, coating or impregnation, ceramic or clay-bonded bodies, fibre and other composites, moulds, crucibles, dedicated furnace furniture, furnace parts, susceptors, heating elements, electrodes, gaskets and semiconductor, nuclear or defence applications. Exclude non-converting inspection, repairs, restoration, standalone packaging, waste recovery services, off-site carriage and downstream operation. Orders in which the contractor owns the principal billet or takes title to the resulting tray are goods supply outside this service. A replacement funded or selected by the contractor is eligible only when the customer already owns the replacement when the processor first holds it for the order and retains title through final release. [unsd-cpc3-2025, unsd-isic4-2399, cbp-hq-961999, semco-toll, qdzrt-trays]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-non-metallic-mineral-product-manufacturing-services-n-e-c |
| classification_refs | CPC 3.0 Other non-metallic mineral product manufacturing services n.e.c., narrower. See manifest and unsd-cpc3-2025. |
| covered_products | Separately charged dry mechanical finishing of customer-owned synthetic graphite billet into one declared design and grade of finished passive laboratory specimen tray. |
| excluded_products | Own-stock goods, semi-finished stock, wet machining, bonded and composite articles, dedicated equipment parts, electrical articles, moulds, crucibles and other uses or services excluded in section 1. |
| representative_product | One workshop, one grade and drawing revision, and a matched set of customer-owned billets and released trays traceable to a paid conversion order. |
| production_route | Custody intake, dry mechanical finishing, necessary cleaning and inspection, net weighing, and first accepted workshop release. |
| market_state | Clean, complete, uncoated tray accepted against the order and first released to the owner or authorized recipient at the workshop gate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted specimen tray toll finishing service, evidenced by accepted workshop release of a finished tray. |
| How much | Service for 1 kg of measured net conforming specimen tray mass at first accepted workshop release. |
| How well | Meet the documented material grade, drawing revision, and specified dimensions, surface and appearance criteria. Record the inspection scope, method, results and acceptance against those criteria. |
| How long or cycle | From identified billet receipt into workshop custody to first conforming acceptance and release, including the measured burden of pre-release rework. Record the service cycle separately from the reporting period. |
| reference_flow_link | tray_finishing_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll finishing service for accepted synthetic graphite laboratory specimen trays |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | executed order and separate conversion charge; customer and processor roles; continuous billet and tray title and custody; billet grade and lot; tray drawing revision and intended passive use; site and period; acceptance criteria and results; net condition and weighing; first workshop gate and release ID; stock and rework; shared energy; separate residual and air fates |

Q is the sum of measured net conforming tray mass for the unique first accepted releases of the matched order cohort. Use one declared grade and drawing revision per dataset. Keep count for traceability, including partial releases.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh the bare, clean, dry, accepted tray or individually identified release group on a calibrated scale. Use direct net mass or subtract the recorded actual container tare from the corresponding gross mass. Exclude supports, packaging and loose dust. |
| material_basis | graphite mass closure | Mass | kg | Compare measured parent billet, accepted trays, stock, offcuts and fine material on a consistent dry graphite basis. Record the original weigh condition and documented corrections for tare, dust container, foreign material or moisture; retain any unresolved correction as a data gap. |
| energy_basis | matched workshop meters | Energy | kWh, MJ | Preserve electricity meter scope and interval and original unit. Convert 1 kWh = 3.6 MJ when needed and record the conversion. |
| matched_basis | all inventory rows | Declared exchange property | Declared exchange unit | Divide attributable cohort exchange quantity by Q once. Qualify the exchange's own numerator unit and measure it over the same matched cohort and assigned dates. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified, dry solid synthetic graphite billet, already manufactured and in workshop custody with continuous customer title. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Paid finishing of a customer-owned billet into a new finished freestanding non-electrical graphite article for holding solid laboratory specimens. |
| recursive_input_rule | Follow parent billet and all separated graphite masses from receipt to stock, internal movement, first accepted handoff or other external exit. Pre-release rework and recovered material moving inside the site are internal movements. |
| upstream_dataset_requirement | Link actual workshop energy and auxiliary input supply and outgoing waste treatment to the service. In the combined tray model, link the attributable customer billet production once, including graphite removed or otherwise lost during conversion, net of unused material carried or returned. |
| disclosure | Record the title and separate fee, material grade and design revision, foreground loads and gate, release IDs, mass basis, residue fates, external releases and evidence coverage. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_workshop | tray_finishing | Include workshop receipt and handling, order preparation, finishing, extraction, necessary cleanup, inspection, weighing, and first release. Include attributable consumables, idling, setup, changeovers, and pre-release retries. Exclude billet manufacture, separate packaging, off-site freight and use. | graphite-sales-toll, expo-toll, qdzrt-trays, semco-dust |
| b_release | tray_finishing_service | Close at the documented workshop gate after acceptance. Link measured net mass, inspection and the owner's or authorized recipient's release authorization to the same release event. Exclude rejected or held units from Q and deduplicate reversals, replacement records and later handoffs. | unsd-cpc3-2025, graphite-sales-toll, expo-toll |
| b_dust | dust capture and direct air releases | Track contained graphite as stock until an evidenced internal or external disposition. Record the actual filtered outlet and diffuse outside-air releases separately. Report any release into another compartment only when the pathway and quantity are supported. Indoor exposure and collector residue do not establish outside-air emissions. | semco-dust, pef-method |
| b_link | linked article system | Separate the custody records for billets and trays from the charged service. Include electricity and attributable auxiliaries within the service and link external waste treatment once. Require the combined article system to trace its actual billet supply without duplicating it between the two models. | unsd-cpc3-2025, graphite-sales-toll, pef-method |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| tray_finishing | Dry finishing and first workshop release | required | One documented workshop and product specification, from custody intake to first accepted release. | foreground | tray_finishing_service |

### Process: Dry finishing and first workshop release (`tray_finishing`)

Create atomic rows for any additional actual utilities, consumables and releases. Distinguish packaging only if it is an incidental measured input charged within the agreed service. For each waste independently identify the material and destination and model distinct treatment routes when evidenced.

#### Inputs

##### Product flows

###### Customer-owned synthetic graphite billet (`billet_receipt`)

Weigh the parent lot on intake and retain its identified unused stock and return masses. Connect original and replacement lots separately to the order.

- Selected flow: Customer-owned synthetic graphite billet
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, graphite-sales-toll, semco-toll

###### Workshop grid electricity (`grid_electricity`)

For actual purchased grid supply include attributed machine, extraction, handling and inspection load and the attributable portion of shared services. Record the supplier and period. Represent another evidenced supply separately.

- Selected flow: Workshop grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: semco-dust, pef-method

###### Cemented tungsten carbide cutting insert (`carbide_insert`)

Include where actually used and material. Verify insert composition and allocated consumption from recorded issue and remaining life. Record different tooling as distinct inputs.

- Selected flow: Cemented tungsten carbide cutting insert
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: expo-toll, pef-method

###### Polyester dust collector filter media (`polyester_filter`)

Include where used and material. Record verified media identity, net clean media mass, and supported share of the actual replacement interval.

- Selected flow: Polyester dust collector filter media
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: semco-dust, pef-method

#### Outputs

##### Product flows

###### Toll finishing service for accepted synthetic graphite laboratory specimen trays (`tray_finishing_service`)

Use measured accepted net tray mass at first workshop release to quantify the paid conversion. This service output is the sole quantitative reference.

- Selected flow: Toll finishing service for accepted synthetic graphite laboratory specimen trays
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, graphite-sales-toll, qdzrt-trays

###### Conforming graphite specimen tray returned to its owner (`accepted_tray_return`)

Record the physical handoff linked to the same measured net mass and release ID. Keep the tray's custody identity available for a linked article system.

- Selected flow: Conforming graphite specimen tray returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, graphite-sales-toll

###### Unused synthetic graphite billet returned to its owner (`unused_billet_return`)

Track unused billable-job stock that is physically returned using its parent lot, net weight, status and recipient acknowledgement.

- Selected flow: Unused synthetic graphite billet returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: graphite-sales-toll

###### Solid graphite offcut returned to its owner (`offcut_return`)

Weigh separately identifiable solid offcuts returned in custody, with the lot, return record and receiving owner. Record discarded offcuts separately.

- Selected flow: Solid graphite offcut returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: graphite-sales-toll, pef-method

###### Rejected graphite specimen tray returned to its owner (`reject_return`)

Use only for an actual custody return of a rejected tray. Retain the rejection and receipt, and exclude that mass from Q.

- Selected flow: Rejected graphite specimen tray returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: graphite-sales-toll, pef-method

###### Captured graphite fines returned to their owner (`fines_return`)

Use for separately contained identified graphite fines returned to their owner as a documented custody transfer. Keep returns sent as classified waste in the waste ledger.

- Selected flow: Captured graphite fines returned to their owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: graphite-sales-toll, semco-dust, pef-method

##### Waste flows

###### Solid graphite offcut sent to waste management (`offcut_waste`)

Where dispatched as waste, document weighed mass, receiving handler and actual recycling or disposal route. Keep waste kept in stock separate.

- Selected flow: Solid graphite offcut sent to waste management
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: graphite-sales-toll, pef-method

###### Rejected graphite specimen tray sent to waste management (`reject_waste`)

Record measured rejected articles sent out for waste management by separate disposition. Retain the job's processing load regardless of rejected status.

- Selected flow: Rejected graphite specimen tray sent to waste management
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: graphite-sales-toll, pef-method

###### Captured graphite fines sent to waste management (`fines_waste`)

Net out the actual container tare and document the outgoing fate. For filter-bound fines track their graphite component in the balance and link to the whole spent filter transfer without booking that component again as loose fines.

- Selected flow: Captured graphite fines sent to waste management
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: semco-dust, pef-method

###### Spent graphite-loaded polyester dust filter media (`spent_polyester_filter`)

If waste media is actually dispatched, measure the net loaded media after container tare and secure the fate evidence. Retain separately measured or justified graphite loading and clean media estimates for the graphite ledger without double booking their masses as waste.

- Selected flow: Spent graphite-loaded polyester dust filter media
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: semco-dust, pef-method

###### Spent cemented tungsten carbide cutting insert (`spent_carbide_insert`)

If sent out, record the attributable as-worn net mass and verified recipient and route. Separate material wear in the shop ledger and assign an actual released compartment only with evidence.

- Selected flow: Spent cemented tungsten carbide cutting insert
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: expo-toll, pef-method

##### Elementary flows

###### Graphite particulate emitted to outdoor air through an extraction outlet (`graphite_outlet_air`)

Use measured or otherwise justified graphite particulate mass after collection that actually exits to ambient air. Record tested outlet, size definition, control coverage, compatible volume and concentration or supported source term.

- Selected flow: Graphite particulate emitted to outdoor air through an extraction outlet
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: semco-dust, pef-method

###### Graphite particulate released diffusely to outdoor air (`graphite_diffuse_air`)

Use only attributable graphite mass with evidenced diffuse transfer across the outdoor boundary. Separate from measured duct outlets and report unknown coverage. Neither collector dust nor unexplained mass loss establishes this exchange.

- Selected flow: Graphite particulate released diffusely to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange quantity A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: semco-dust, pef-method

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | job-specific stages | Subdivide by job and equipment interval when direct data permit. Assign setup, aborted runs, cleaning and rework to the job that caused them. Carry traceable loads with incomplete lots until closure. If an order produces zero accepted output, retain its documented loads without inventing a reference yield. Assign those loads to any beneficiary only when a causal link is evidenced. | pef-method, expo-toll |
| a_shared | shared extraction, idle and auxiliary loads | First reconcile nested meters. Allocate a measured shared remainder over all relevant users using a supported physical driver tied to the system demand. Metered demand or compatible runtime weighted by measured demand may support extraction attribution. Keep the calculation interval, all users, coverage, unsupported remainder and uncertainty. | pef-method, semco-dust |
| a_residue | returns, wastes and recovered graphite | Keep the conforming tray and any unused billet or offcut return as custody transfers. Assign disposal and waste recycling according to verified fate. Apply no automatic credit for captured dust, scrap, ordinary return or claimed recyclability. If a separately demonstrated useful output creates genuine multifunctionality, document its quality, recipient and allocation rationale before any treatment of a co-product. | unsd-cpc3-2025, graphite-sales-toll, pef-method |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | tray_finishing | fee, title and applicability | executed order, invoice and drawing | job ID, parties, billet purchase or title evidence, replacements, drawing and grade, use, workshop gate, conversion fee and invoice | Match signed order and billed conversion to stock and resulting tray ownership. Read grade and declared use from the lot and drawing records. | IDs and invoiced currency | Each job and amendment | Full order and settlement | Processor and customer records | Keep conversion and other invoice lines separate. | Order, settlement, custody chain and signed specification. |
| cp_release | tray_finishing | tray acceptance and mass | inspection and release log, scale ticket | tray or traced group ID, job, billet tag, drawing revision, criteria and measured results, release and reversal IDs, gate, date, gross and tare or direct net, weigh condition, scale ID | Pair calibrated net weighing of unencumbered trays with inspection decision and written or signed-equivalent first release. | kg, recorded unit and count | Each release and correction | First accepted release at the matched gate | Included inspection and handoff | Sum accepted net mass once per accepted physical tray across unique releases. | Calibration record, inspection sheet, release authorization and correction trail. |
| cp_material | tray_finishing | billet intake and fate-specific graphite | balance, stock and custody records | parent lot ID, received net kg, actual consumption, opening and closing by state, rejects, trial pieces, rework, offcuts, dust container tare, contamination status, fate, transfer ID, recipient and date | Measure dry graphite stock and movements with verified scales or assessed inventory method. Follow each fraction to its evidenced custody or treatment and link retained rework to its job. | kg on recorded basis | Each event and both cutoffs | Receipt through closure with delayed fate linked | Workshop, collection points, gate | Record the stock changes and separate external dispositions without duplicate transfers. | Scale or stock method record, matched inventory logs, receipt and treatment evidence. |
| cp_energy | tray_finishing | electricity and shared auxiliaries | interval meter and equipment log | parent and submeter scopes, interval readings, meter ID, jobs and shared users, operation and idle windows, measured demand, electricity source and coverage | Read matched meters for machining, capture, necessary handling and inspection. Join run and idle periods, then reconcile and attribute any shared load. | kWh or recorded unit, h and kW for drivers | Each metered interval and job or shift | Matched operating windows with open-job carryover | Included workshop, extraction and auxiliary supplies | Reconcile parent and exclusive submeters before attribution. | Meter verification, contemporaneous activity and load data, allocation worksheet. |
| cp_aux | tray_finishing | workshop consumables and worn items | issue, replacement and disposal log | actual item grade or media, count and net mass, issue and replace time, remaining useful stock, jobs served, spent weight and downstream fate | Record each actual item, use metered lifetime or traceable job issue and reconcile used and spent material. For dust-loaded filters distinguish clean media and entrained graphite. | item count or kg, as measured | Each issue and replacement | Included jobs and matched life interval | Included tools and extraction system | Attribute each consumable once over the actual supported duty. | Purchase specification, issue log, usage history, net mass and destination proof. |
| cp_air | tray_finishing | direct graphite particulate releases | whole-source test or emissions ledger | actual outlet and diffuse release path, control status, timing, particulate definition and size basis, graphite fraction if needed, concentration and discharge volume, detection limit, estimate and uncertainty | Use representative site evidence for each release path. Identify potential transfer between workplace and outdoor air, and document unknown source coverage. | mg/m3, m3 and kg on compatible conditions | Each source test and represented operating interval | Representative of cohort operations and abnormal events | Boundary-crossing outlet and diffuse pathways | Combine only nonoverlapping attributable amounts and retain separate pathways. | Test method and coverage, activity log, and documented attribution. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_net | tray_finishing_service | For each first accepted release use calibrated direct net mass in kg or paired gross minus actual tare. Q is the sum of those masses for uniquely identified accepted trays. A reversed release contributes nothing when superseded. Require positive finite Q. | cp_order, cp_release | Q in net kg of accepted tray | unsd-cpc3-2025, expo-toll, qdzrt-trays |
| c_balance | graphite custody and loss | Reconcile measured opening graphite mass plus receipts minus closing mass with accepted tray returns, unused billet returns, offcut, reject and fine fractions exiting by fate, and actual evidenced releases. Record the signed difference with stated uncertainty. Internal rework and retained graphite remain in the appropriate open or closing stock state. A discrepancy is a data gap until evidence identifies its source. | cp_material, cp_release, cp_air | Accepted, retained and outgoing graphite masses and signed balance gap | graphite-sales-toll, semco-dust, pef-method |
| c_shared | shared utility and consumable demand | For each matched interval add direct quantities to the cohort's share of the reconciled common quantity. Its share is the cohort's evidenced physical driver divided by the sum for all users. For documented shared tool or media service life apply the relevant measured attributable duty over its full corresponding duty. | cp_energy, cp_aux, cp_material | Attributable energy and consumables in their measured units | semco-dust, pef-method |
| c_air | graphite particulates to outside air | For compatible source and conditions, concentration of graphite particulates in mg/m3 multiplied by actual released volume in m3 and divided by 1,000,000 gives kg. If testing measures mixed particles, derive the graphite share only from a supported composition metric. For diffuse releases use a documented site-specific measurement or estimate with its uncertainty. Preserve disjoint source and size coverage. | cp_air, cp_energy, cp_material | Attributable graphite particulate mass by release pathway in kg | semco-dust, pef-method |
| c_inventory | all inventory rows | Divide each attributable cohort exchange quantity A_i by Q once. Set the service reference amount to 1 kg. Quantify the independent physical custody transfer of accepted trays from the same release mass, with its upstream identity for a linked article model. | cp_release, c_net, c_balance, c_shared, c_air | Per-reference exchange amounts in corresponding numerator units | unsd-cpc3-2025, pef-method |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_title | scope and title | Verify the principal's continuous title through the manufacture of this specific article, the independent fee and the evidenced distinction between the billet and finished tray. | Executed order, purchase and custody records, separately billed charge and grade and design records. |
| q_gate | positive reference and metrology | Verify one qualified grade and drawing revision, all required acceptance results, the gate and traceable net mass. Separate first release from handoff duplicates, losses and unusable units. | Identified tray or release group, scale checks, acceptance record and release audit trail. |
| q_close | physical balance | Quantify the signed graphite difference and justify an uncertainty tolerance from scale, sampling, stock and basis evidence. Investigate differences outside tolerance and mark unresolved material coverage incomplete. | Cohort balance, parent and finished weighings, weighed separated fractions, and order-level stock and fate records. |
| q_resources | coverage and allocation | Reconcile processing and capture electricity plus material auxiliaries over the same job windows, including setup and rework. Report uncovered periods, functions and any estimated amounts with uncertainty. | Meter and usage logs, material and replacement records, driver worksheet and coverage disclosure. |
| q_air | releases and dust fates | Verify separate masses and nonoverlapping pathways for on-site captured graphite, dispatched fines, counted outlet releases and diffuse releases. Distinguish measured, estimated, demonstrably inapplicable and unavailable releases. | Segregated residue records, actual receipt or treatment and representative monitoring or supported estimate. |

Published product, service and dust-control sources establish the claimed operations and article distinctions. They provide no representative job-specific yield, power intensity, capture efficiency, emission factor or tool wear rate. Qualify actual values from matched site records and disclose gaps and uncertainty. [expo-toll, qdzrt-trays, semco-dust]

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | paid conversion and article | Require separate legal units, retained customer title, a verified conversion charge and the declared finished freestanding passive synthetic graphite tray. Hold classification if intended use, composition, title or evidence of transformation is unresolved. | unsd-cpc3-2025, unsd-isic4-2399, semco-toll, qdzrt-trays |
| v_release | reference and gate | Require one positive finite reference basis tied to uniquely evidenced accepted net masses and first workshop release. Check matching grade and revision, paired measurements and traceable gate decisions. | expo-toll, qdzrt-trays |
| v_balance | cohort quantities and loads | Check parent and net finished masses, opening and closing stock, separate dispositions and emissions, utilities and pre-release retries against the same cohort. Do not infer emissions, yield, energy or allocation from the fee, nameplate or unspecified stock loss. | semco-dust, pef-method |
| v_identity | native dataset and upstream linkage | Require a compatible verified native service reference and independently resolved exchanges before claiming native dataset readiness. Expose unknown flow identity, evidence gaps and missing formal exchange protocol links. For combined tray production require one explicit upstream billet link and separate service and custody roles. | unsd-cpc3-2025, pef-method |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Foreground conversion service linked to the customer-owned billet and matching accepted finished laboratory specimen tray. |
| allowed_use | A matching grade, drawing, role, workshop route, gate and operating period, with representative cohort evidence and explicit review of applicable gaps. |
| excluded_use | Cradle-to-gate billet or tray manufacture represented by the service alone, merchant graphite sale, furnace component, tool or mould manufacture, repair, or estimation of furnace operation or specimen treatment. |
| required_metadata | Order roles and fee, title, billet ID and grade, drawing and use, material and release traceability, inspection, weighing, utility scope and allocation, stock and rework, actual residual destination and emission coverage. |
| required_quality_disclosure | Balance and uncertainty, temporal and source coverage, representativeness of any estimates, separate waste and release pathways, unresolved quantities and flow identities. |
| update_trigger | Change in title, charge scope, billet grade, tray design or intended use, site, gate, extraction, metering, shared driver or fate. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, Division 88, subclass and goods headings, pp. 186–187, 473 and 480](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Paid third-party manufacturing, ownership, service scope, and separate stock and non-electrical article goods headings. |
| unsd-isic4-2399 | official_guidance | [UNSD ISIC Rev. 4 Class 2399](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2399) | Manufacture of non-electrical graphite articles and exclusion of electrodes, electrical applications and graphite gaskets. |
| cbp-hq-961999 | official_guidance | [US Customs HQ 961999, 28 September 1998, discussion of EN 38.01](https://rulings.cbp.gov/ruling/961999) | Corroborates the worked graphite article distinction. The disputed goods were electrical articles. |
| graphite-sales-toll | literature | [Graphite Sales, Additional Services, Toll Machining](https://www.graphitesales.com/additional_services.html) | Customer-material toll machining offered by quotation with return of finished work, unused materials and by-products. |
| expo-toll | literature | [Expo Advanced Materials, Graphite Machining Services](https://expoadvancedmaterials.com/graphite-machining-services) | Customer-supplied billet, distinct quotation with grade and drawing, and final dimensional inspection capability. |
| semco-toll | literature | [Semco Carbon, Is Machining Graphite Plates and Graphite Rods Really for You?](https://www.semcocarbon.com/blog/is-machining-graphite-plates-graphite-rods-really-for-you-) | Commercial toll machining and a customer-purchased stock example with replacement and no stated title of the replacement. |
| qdzrt-trays | literature | [QDZRT Graphite, Graphite Trays](https://www.qdzrt.com/product/graphite-trays/) | Finished machined laboratory specimen carriers and physical distinction from unfinished stock plate. |
| semco-dust | literature | [Semco Carbon, Indoor Storage of Graphite](https://www.semcocarbon.com/blog/indoor-storage-of-graphite) | Actual dry-shop graphite dust captured into bags, distinct from releases. |
| pef-method | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I sections 4.2, 4.4 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Primary inventory quality, electricity, multifunctionality, waste and allocation principles. |
