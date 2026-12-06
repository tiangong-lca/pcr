---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-chemical-products-manufacturing-services-n-e-c
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll blending of waterborne PVAc paper packaging adhesive

## 1. Scope and Applicability

Apply this PCR to the paid final blending and first accepted bulk release of one specified grade of ordinary waterborne polyvinyl acetate (PVAc) adhesive for bonding paper or paperboard packaging. The principal input is an already manufactured aqueous PVAc dispersion. The commissioning customer retains title to that dispersion and other principal physical inputs and to the resulting adhesive throughout the service. The provider performs the documented blending service and charges for it separately. Custody, a customer's recipe, brand or equipment, and an agreement to buy finished adhesive cannot establish material title. Document ancillary supplies bought from the provider separately from the service charge and identify where their title changes. [unsd-cpc3-notes; intercol-waterborne; paramelt-waterborne; ts-resins-toll]

CPC 3.0 subclass 88427 follows the Division 88 rule for manufacturing on physical inputs owned by another unit and valuation by fee. UNSD ISIC Rev. 4 class 2029 explicitly includes manufacture of glues and prepared adhesives. The accepted prepared adhesive remains a good under CPC 3.0 class 3542, subclass 35420. The fee service described here covers a narrower scope within 88427. Exclude upstream dispersion or polymer manufacture (CPC 88423 for applicable toll manufacture), paint and coating preparation (including 88425 where applicable), application of adhesive, coating or surface treatment of substrates, paper or carton manufacture, own-account goods manufacture, finished adhesive sale, packing-only contracts and post-acceptance logistics. Also exclude solvent-based or reactive adhesive routes and other binder chemistries. [unsd-cpc3-notes; unsd-cpc3-structure; unsd-isic4-2029]

Jiangyin Bangte's issuer response distinguishes its purchase of finished adhesive from Nantong Mogeng from Mogeng's separate paid arrangement with Jiangsu Guojiao. The latter intake included principal materials supplied by Mogeng and separate charges for processing, facility support and waste handling. It also included purchases of some supplies from the provider and work by the commissioning company at the facility. Use this as evidence for real fee-based delegation and the need to separate activities, charges and the downstream goods sale. The filing describes acrylic adhesive manufacture and does not establish PVAc final blending, continuous title or a first accepted mass for the selected route. Huizhou Haoming independently reports actual waterborne adhesive processing in 2020–2021 with customer-purchased principal inputs, processor labour and some ancillary supplies, recorded processing fees, and return of finished adhesive. Its starting material was an acrylic raw material before dispersion manufacture, outside this PCR. Intercol documents toll blending and waterborne PVAc formulations for paper and packaging markets, Paramelt independently documents commercial waterborne PVAc adhesives for packaging and waterborne toll manufacture, and Tailored Adhesives identifies waterborne PVAc paper-converting glue within its toll compounding offering. TS Resins confirms customer-supplied materials as characteristic of its toll model. A qualifying dataset requires linked evidence from an actual order. [bangte-review-2024; haoming-listing-2022; intercol-waterborne; intercol-toll; paramelt-waterborne; tailored-toll; ts-resins-toll]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-chemical-products-manufacturing-services-n-e-c |
| classification_refs | CPC 3.0 other chemical products manufacturing services n.e.c., narrower. See the canonical classification mapping for any accepted relation and decision evidence. |
| covered_products | Separately paid final blending into a specified bulk waterborne PVAc adhesive grade for ordinary paper or paperboard packaging, using previously manufactured customer-owned dispersion and other customer-owned principal physical inputs. |
| excluded_products | Polymer or dispersion manufacture, reactive or solvent-borne adhesive manufacture, other binder chemistries, paints and coatings, adhesive application and substrate surface treatment, paper or carton manufacture, own-account goods production, finished adhesive sales, packing-only services and post-acceptance logistics. |
| representative_product | Contracted final blending service for one accepted bulk grade of waterborne PVAc paper packaging adhesive. |
| production_route | Documented site custody through paid final blending of existing dispersion and input lots and first accepted bulk release of the specified grade. |
| market_state | Accepted wet adhesive made available to the same owner at the facility gate on a measured bulk net mass basis. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the paid final blending service for the customer-owned, accepted waterborne PVAc paper packaging adhesive. |
| How much | Service corresponding to 1 kg of first accepted net wet bulk adhesive, measured at release, excluding vessel or conveyance tare. |
| How well | One agreed ordinary packaging grade that passes documented acceptance. Record grade and specification revision, the declared solids basis and actual solids result, any other agreed quality criteria and their recorded results, and release authorization. [intercol-waterborne; intercol-toll; paramelt-waterborne] |
| How long or cycle | One closed or reconciled cohort of documented intake lots through first conforming, owner-authorized release, including attributable supporting activity and eligible same-order rework. |
| reference_flow_link | pvac_blending_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll blending service for first accepted waterborne PVAc paper packaging adhesive |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer title to the actual incoming principal materials and released adhesive; paid processing charge linked to the order; facility and line; provider and owner activity split; order and input and output lot identifiers; period and carryover; incoming aqueous PVAc dispersion and one finished grade specification revision; measured solids basis and actual acceptance results; first release event and measured wet net mass and tare basis; utility coverage and verified residual destinations |

The reference is the blending service. The actual adhesive custody transfer provides its measured basis and remains a separate material flow with a separate downstream role. A fee or shipment quantity alone cannot determine the reference amount. Report dry-solids information separately from the wet reference basis.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use a calibrated mass record for each uniquely identified first accepted batch or disjoint sublot. Deduct actual matched tare from measured gross mass, or use an independently validated net mass reading. Retain the method, lot-level readings, tare basis and recorded wet release condition. |
| solids_mass | physical reconciliation | Mass and wet-basis solids mass fraction | kg, kg/kg | Record net wet mass m and measured wet-basis solids fraction s, including sample and method basis. Compute solids S = m × s for a solids subtotal where supported. Do not treat the complement as water if other liquid or volatile mass may be present. Use independently evidenced water fractions for a water mass subtotal. |
| water_basis | water exchanges | Volume or mass | m3, kg | Retain actual original units and distinguish purchased supply from self-withdrawal when applicable. When a volume is converted to mass for reconciliation, retain the site-supported density and basis. Keep in-product water, services supplied, physical discharges and contained waste distinct. |
| electricity_units | electricity supply | Energy | kWh, MJ | Retain meter readings in kWh. Convert the same attributable electricity once if needed using 1 kWh = 3.6 MJ. Preserve meter interval and hierarchy when joining readings. |
| cohort_basis | inventory numerator and denominator | Declared row property | Declared row unit | Determine the positive total Q of eligible first accepted wet net kg and divide each matched attributable total A_i by Q once. Use measured product mass for the denominator even where the fee uses a different billing basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Verified site custody of identifiable customer-owned, previously manufactured aqueous PVAc dispersion and other documented principal input lots for one final-blending order. Join physical quantities, title and specification to that order. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Fee-based final blending of a prepared adhesive on principal physical inputs owned by the commissioning unit, with the owner retaining the bulk product. |
| recursive_input_rule | Keep eligible same-order rework and prior work-in-progress in the lot ledger with original amounts and accrued burdens. Treat off-site reprocessing, a newly received finished adhesive or a new order as a separate boundary decision. |
| upstream_dataset_requirement | Account for upstream supply of the actual service's attributable purchased utilities and consumables and actual external waste treatment. Preserve the customer's dispersion, other physical inputs and accepted adhesive transfers for linkage to the owner's goods model once. |
| disclosure | Declare fee and title basis, custody checkpoints, facility and provider versus owner activities, declared grade and solids basis, release and tare records, cohort dates and carried stock, meters and residual destinations. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_gate | contract_blending | Include site intake and internal custody, final blending, attributable line setup and wash, quality assessment, same-order rework and first documented conforming bulk release to the owner. Include attributable waste management as linked treatment. Exclude upstream manufacture of the dispersion, integrated substrate use, external freight after release and independently purchased services. | intercol-waterborne; intercol-toll; paramelt-waterborne; ec-pef-2021 |
| b_fee_title | contract and custody | Link the executed order, principal input ownership, finished output ownership and actual processing fee to the same lot genealogy. Identify genuine processing settlements separately from sale value, ancillary purchased materials, facility support charges and waste treatment charges. A transfer in custody and a change in ownership are distinct events. | unsd-cpc3-notes; bangte-review-2024; haoming-listing-2022; ts-resins-toll |
| b_activity_control | facility and owner operations | Assign provider activities and explicitly contracted site utilities to the service. Where the owner performs its own work or brings separately accounted resources, make a measured split and preserve companion owner records. Shared meters and shared residual streams require documented attribution. If independent owner work includes the entire blending and the fee only provides facility support, classify that order outside this service. | bangte-review-2024; ec-pef-2021 |
| b_rework | lot and release state | Keep pending, rejected, reworked and released mass distinct. Trace each stock movement and preserve burdens from earlier periods. An inspection, re-test, repack, return or second shipment does not by itself generate first accepted mass. A batch or sublot with no qualifying first release contributes zero to Q. | intercol-toll; ec-pef-2021 |
| b_residuals | water and residual boundary | Record actual water supply, wash liquid, contained adhesive wastes and any verified discharges separately by fate and boundary. Record sewered wash liquid for its actual treatment route. Record only releases that physically cross into the environment as elementary flows, using identifiable substance, compartment and observed or supported site quantities. | bangte-review-2024; ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contract_blending | Toll blending and first bulk release | required | One site and documented line, one waterborne PVAc packaging adhesive grade and one matched order cohort. | foreground | pvac_blending_service |

### Process: Toll blending and first bulk release (`contract_blending`)

Add each observed additional input or output as a separately named atomic exchange, including each material addition, auxiliary, utility supply, packaging component if attributable before the bulk gate, and each verified direct release. Use the material IDs in the site ledger to distinguish plant supplies, principal inputs and residues without publishing confidential formulation. Use documented absence for `not_applicable`. Unidentified or unmeasured material coverage remains open. The ledgers in section 8 support collection before matching an exchange to a compatible native flow.

#### Inputs

##### Product flows

###### Principal dispersion received (`pvac_dispersion_receipt`)

Record measured net wet receipts, composition basis and title by lot. Trace unconsumed stock and in-process material across periods.

- Selected flow: Previously manufactured aqueous polyvinyl acetate dispersion
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: intercol-waterborne; paramelt-waterborne; ts-resins-toll

###### Purchased electricity (`grid_electricity`)

Include unique metered quantities for attributable blending, internal transfers, inspection, cleaning and rework. Reconcile shared supply and segregate independently performed owner activities.

- Selected flow: Grid electricity at the blending facility supply point
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021; bangte-review-2024

###### Piped water supplied to the facility (`piped_supply_water`)

Record actual purchased supply where present. Disaggregate measured use in adhesive, washes and auxiliaries, and keep internal reuse separate. Different supply or abstraction is a separate exchange.

- Selected flow: Purchased piped water at the facility inlet
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

#### Outputs

##### Product flows

###### Quantitative reference service (`pvac_blending_service`)

Report the paid service for the first accepted net wet mass. This is the sole quantitative reference.

- Selected flow: Toll blending service for first accepted waterborne PVAc paper packaging adhesive
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes; intercol-toll; paramelt-waterborne

###### Accepted bulk material made available to the owner (`accepted_pvac_adhesive`)

Record net wet material custody transfer at the first release used for Q. Link that physical event to the owner's goods model.

- Selected flow: First accepted bulk waterborne polyvinyl acetate paper packaging adhesive
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-structure; intercol-waterborne; paramelt-waterborne

###### Unused material returned to the owner (`unused_pvac_dispersion_return`)

Record the measured net mass actually returned as non-waste stock. Quantities held on site remain in closing stock until disposition is evidenced.

- Selected flow: Unused aqueous polyvinyl acetate dispersion
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes; ec-pef-2021

###### Off-specification material returned to the owner (`offgrade_pvac_adhesive_return`)

Record this return where no first acceptance occurred and a non-waste destination is evidenced. Exclude this mass from Q. Track material returned after prior release in the status ledger.

- Selected flow: Off-specification waterborne polyvinyl acetate paper packaging adhesive
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes; ec-pef-2021

##### Waste flows

###### Contained rejected adhesive waste (`discarded_pvac_adhesive`)

Record verified net waste mass and actual treatment destination. Track internal rework or hold as stock, and account for separate waste or sample streams without duplicate counting.

- Selected flow: Discarded bulk waterborne polyvinyl acetate adhesive
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: bangte-review-2024; ec-pef-2021

###### Contained aqueous wash residue sent for treatment (`contained_pvac_wash_liquid`)

Record the actual mass and destination when this waste is collected and sent for treatment. Distinguish it from bulk rejects and sewered wash liquid.

- Selected flow: Contained aqueous wash residue bearing polyvinyl acetate
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: bangte-review-2024; ec-pef-2021

###### Wash wastewater conveyed to treatment (`sewered_pvac_wash_water`)

Use actual volume and destination only where sewer treatment is documented. Separate this treatment exchange from contained waste and measured direct environmental releases.

- Selected flow: Wash wastewater bearing polyvinyl acetate and conveyed to sewer treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | contract_blending | Subdivide by provider, line, order and batch using direct records first. Attribute setup, quality testing, cleaning, attributable failed runs and same-order rework to the cohort that incurred them. Carry open-order burdens separately until release or documented closure. A separately closed order with no output needs a disclosed loss treatment, with no division by zero or unsubstantiated transfer to a successful order. | ec-pef-2021; bangte-review-2024 |
| a_shared | shared facility resources | Reconcile meters and treatment records for a common interval. Subtract overlapping submeter quantities from the corresponding parent totals before attributing shared residual burdens. Use a measured physical or causal driver for served loads such as evidenced equipment draw and matched runtime, or measured waste quantity and treatment demand where appropriate. Account for other users and test material allocation uncertainty. A financial fee split cannot establish physical attribution. | ec-pef-2021; bangte-review-2024 |
| a_custody | material custody and fee service | Attribute the measured conversion to the service and report customer material receipts and handovers for physical reconciliation and downstream linkage. Accepted adhesive and documented non-waste stock or off-grade returns are custody transfers. Do not allocate a second burden or substitution credit to a custody transfer or a waste flow. A distinct recovered co-product with evidenced function and market requires separate scope and allocation review. | unsd-cpc3-notes; bangte-review-2024; ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_custody | contract_blending | Eligibility, fees and activity control | Order and settlement ledger | Parties, processor, facility and line, activity owner, principal input lot and title at intake, adhesive output lot and title before and at release, fee line and evidence of settlement, facility and waste charges, acceptance authority | Join executed contract, custody evidence, order charges and actual fee settlement to the lot genealogy. Review ownership clauses, invoice line-item records and who performed the work. | order, lot, local currency | Every order and fee settlement | Intake through release, plus later linked fee settlement if applicable | Site and contracted activities and separately performed owner activities | Match the evidenced fees and accepted output to the same order. Keep separate charges and ownership records current and deduplicate amendments. | Traceable contract, contract charge breakdown, checked payment or settlement, meter attribution and recorded custody. |
| cp_release_mass | contract_blending | Accepted mass and grade | Release and scale ledger | Order, unique batch or sublot and parent, gate timestamp, gross, tare or validated net reading, instrument, grade and revision, actual solids value and basis, measured acceptance results and status, release authority | Join calibrated scale records and grade-specific test and release records. Trace and deduplicate re-test, hold, return, reweigh and dispatch records. | kg, kg/kg | Every lot and release or status change | Entire cohort from intake through first conforming bulk release | Declared facility line and point of first acceptable transfer | Sum unique first accepted positive net kilograms. Split partially accepted lots and carry each portion by its actual status. | Calibration, underlying mass observations, grade and method records and signed release. |
| cp_materials_stock | contract_blending | Physical inputs, auxiliaries, stock and material returns | Lot mass and custody ledger | Actual physical item or restricted ID, title, source and destination, period, mass and unit, solids or water data where relevant, stock status, rework lineage and prior burdens | Read goods receipts, batch reconciliation, stock and traceability records and customer acknowledgements. Obtain actual measurements or explicitly justified stock estimates for closure. | kg, kg/kg or verified original unit | Every lot and movement, plus period stock checkpoints | Opening through closing with prior burden and rework continuity | In-scope line, facility stocks and documented return handoff | Sum each external movement once by material and keep rework as internal movement. Carry quantities and burdens with work in progress. | Paired stock and custody records, measurements, uncertainty and evidence of use or verified returns. |
| cp_water_power | contract_blending | Electricity, water and ancillary supply | Interval supply and site attribution ledger | Meter, supplier and unit, timestamps, parent and child meters, draw or consumption by user, assigned activity and driver, reused water and supply route, owner versus provider shares | Read meters, invoices and usage records over matched intervals. Subdivide purpose and operator. Reconcile shared usage and intensity from actual site records. | kWh, MJ, m3, kg or verified original unit | Each measured interval or supply event | Intake, setup, blending, release, cleaning and matched carryover | Contracted line and attributable part of shared facility supply | Aggregate non-overlapping records by actual source and purpose, assign measured shares and retain period totals and unassigned quantities. | Calibration, interval joins, unit basis, checked site totals and evidence supporting the allocation driver. |
| cp_residue_fate | contract_blending | Residues, water destination and site releases | Waste, wastewater and release ledger | Stream identity, physical state, origin lot or interval, net mass or volume, composition evidence if needed, sewer or treatment destination, release compartment and magnitude, record ID, inventory carryover | Match actual weighings, site discharge records, sampled data where available and waste transfer or treatment documents. Identify distinct physical destinations. | kg, m3 and measured substance unit | Every transfer or monitoring interval | Matched order or attributable site window, including temporary waste stock | Site, authorized receiving treatment and any evidenced environmental boundary crossings | Aggregate by actual fate and stream. Close wash, reject and connected treatment records without double-counting the same material or treating unexplained losses as releases. | Verified waste receipt and route, scale or monitoring records, measured uncertainty and disposal or treatment evidence. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_q | First accepted service basis | At the documented gate calculate q as measured gross minus actual tare, or take the independently validated net reading. Sum q once for each conforming, first released lot or disjoint sublot. Require Q > 0. | cp_order_custody, cp_release_mass | Positive Q in kg of first accepted wet bulk adhesive | intercol-toll; paramelt-waterborne |
| c_material | Physical wet mass and solids closure | Measure opening stock plus receipts for the matched cohort and reconcile to accepted adhesive, material returns, residuals, measured losses and closing stock. Keep internal transfers and rework out of crossing totals. Check separate solids and water subtotals where composition and measurement coverage support them and record uncovered terms and error. | cp_materials_stock, cp_release_mass, cp_water_power, cp_residue_fate | Closed or explicitly incomplete site mass balance with basis, scope and residual by ledger | ec-pef-2021 |
| c_supply | Electricity, water and auxiliary attribution | Combine direct quantities with the supported shares of the matched shared pool and attributable prior burdens. Reconcile supply, assigned use, reuse, discharges and recorded water in material stocks or transfers on common bases where applicable. Preserve resource-specific units, allocation and unclosed quantities. | cp_water_power, cp_materials_stock, cp_residue_fate | Non-overlapping attributable quantity by atomic supply stream and unresolved coverage | ec-pef-2021; bangte-review-2024 |
| c_normalize | Inventory and service output | Divide each matched A_i by Q once. Express the service reference as 1 kg of accepted adhesive equivalent and its measured custody transfer separately, with the goods-side upstream material counted once in any linked model. | c_q, c_material, c_supply, cp_residue_fate | Inventory per 1 kg of first accepted wet bulk adhesive represented by the fee service | unsd-cpc3-notes; ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order | Commercial identity | Verify executed processing, charges and their settlement for the same order and independent evidence of principal-input and finished-product title. Establish which party actually performed blending and supplied each attributable resource. | Executed order, settlement, lot custody and activity responsibility records. |
| dq_release | Wet reference and grade | Verify every counted lot or sublot by unique first conforming release, documented grade revision and actual acceptance results including the stated solids basis. Assess scale, tare and sampling provenance. | Calibration and traceable gross and tare or validated net records, release decision and recorded acceptance tests. |
| dq_balance | Stocks, supply and waste completeness | Match times and lots across the balance, keep rework and prior-period mass and burdens, compare closure residuals to justified site measurement uncertainty, and verify every material fate. Missing observations or unjustified allocations stay incomplete. | Reconciled ledgers, meter hierarchy and allocation uncertainty, actual waste receipt and release coverage. |
| dq_identity | Native model use | Confirm identities, directions, properties, units and compartment where relevant against actual exchange evidence before formally linking protocols or substituting a native flow. Preserve unknowns separately from documented absence. | Direct native-flow compatibility evidence and matched records for each exchange. |

Public evidence supplies no transferable ranges for material quantities, power, water or residuals. Retain actual site evidence and disclose any unavailable quantities or unresolved balance components.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_contract | contract applicability | Require documented customer title to principal materials and finished adhesive, actually paid processing independent of goods sale, and evidence of provider blending. Verify the one grade, prior manufacture of aqueous PVAc dispersion and bulk first release. With incomplete fee, title, route or provider operation evidence, applicability remains unconfirmed. | unsd-cpc3-notes; bangte-review-2024; haoming-listing-2022; intercol-waterborne; paramelt-waterborne; tailored-toll |
| v_reference | first accepted batch denominator | Require finite positive first accepted wet net mass Q from unique releases, matched tare, declared solids basis and actual accepted quality results. Reject billing, shipment, gross or dry mass substituted for the reference denominator, and repeated release of the same material. | intercol-toll; paramelt-waterborne |
| v_balance | cohort and environmental coverage | Require matched physical and utility ledgers, source-specific units, evidence-based allocations, traceable stock and residue outcomes and closure against stated measurement uncertainty. Where the provider and owner share activity, verify the physical split and completeness of records used for the service. Flag missing flow identity, unexplained loss, unsupported zeros or release coverage as unresolved. | ec-pef-2021; bangte-review-2024 |
| v_roles | exchange and modelling roles | Verify the service is the sole quantitative reference. Keep returned accepted bulk material and any other qualifying custody transfer identifiable without treating it as a second reference. Check that physical product production, downstream use, separately modelled owner activity and external treatment each enter their respective model boundaries once. | unsd-cpc3-notes; unsd-cpc3-structure; ec-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | Represent matching outsourced final blending as one distinct service in the commissioning customer's work or adhesive goods model, with comparability assessed using the same route, gate, grade and mass basis. |
| excluded_use | Market-average adhesive, polymer manufacture, commercial goods sale, in-use adhesive performance, downstream packaging manufacture, coating application, full-life-cycle product comparisons and coverage without an evidenced fee, title and acceptance boundary. |
| required_metadata | Grade and specification revision, site, time, ownership and fee evidence references, measured wet reference basis, solids and acceptance, lot genealogy, provider and owner attribution, utility and residual routes and link to the owner's physical adhesive. |
| required_quality_disclosure | Record applicability and evidence coverage, native flow compatibility, measurement and balance uncertainty, unavailable quantities or terms, any loss treatment and actual handling of shared utilities and wastes. |
| update_trigger | Re-evaluate if principal input identity, binder chemistry, product grade, title or fee arrangements, site, activity ownership split, acceptance gate or residual routes change, or better metering or flow identity evidence becomes available. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | [UNSD CPC 3.0 Explanatory Notes, June 2025, pp. 172, 473 and 478](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 title and service fee rule, subclass 88427 and the separate class for glues. |
| unsd-cpc3-structure | official_guidance | [UNSD CPC 3.0 Structure, June 2025, class 3542 and subclass 35420](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv) | Separate prepared adhesive goods classification and adjacent service exclusions. |
| unsd-isic4-2029 | official_guidance | [UNSD ISIC Rev. 4, class 2029 explanatory note](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2029) | Explicit inclusion of glues and prepared adhesive manufacture in the associated activity class. |
| bangte-review-2024 | literature | [Jiangyin Bangte public listing-review response, October 2024, pp. 193–194](https://pdf.dfcfw.com/pdf/H2_AN202411041640698213_1.pdf?1730735150000.pdf=) | Actual delegated adhesive manufacture with principal supplied materials and separately charged services, mixed inputs and owner activity, distinct from downstream adhesive purchase. |
| haoming-listing-2022 | literature | [Huizhou Haoming public share transfer statement, July 2022, pp. 66 and 276](https://pdf.dfcfw.com/pdf/H2_AN202207291576682088_1.pdf?1659130722000.pdf=) | Actual separately charged waterborne adhesive processing, customer-purchased principal inputs, ancillary supplies and finished return on a different manufacturing route. |
| intercol-waterborne | extension_guidance | [Intercol, Formulation support water-based coatings and adhesives, Toll manufacturing section](https://adhesives.intercol.eu/formulation-support-water-based-coatings-and-adhesives/) | Toll manufacture of waterborne PVAc formulations and distinct paper and packaging applications. |
| intercol-toll | extension_guidance | [Intercol, Toll manufacturing](https://www.intercol.info/tollmanufacturing/) | Distinction between its own blends and customer-specific commercial aqueous blending, quality assurance and optional filling. |
| paramelt-waterborne | extension_guidance | [Paramelt, Water-based adhesives](https://www.paramelt.com/adhesives/water-based-adhesives/) | Waterborne PVAc packaging adhesive class, paper and board conversion market and waterborne toll manufacturing. |
| tailored-toll | extension_guidance | [Tailored Adhesives, Tolling and Private Label Adhesive Manufacturing, Water-based PVA section](https://www.tailoredadhesives.com/tolling/) | Waterborne polyvinyl acetate paper-converting glues and commercial toll compounding capability. |
| ts-resins-toll | extension_guidance | [TS Resins, Chemical Toll Manufacturing Services](https://www.tsresins.co.uk/products-markets/toll-manufacturing/) | Adhesive toll service and distinction between customer supply and manufacturer procurement. |
| ec-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I sections 4.2 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Inventory coverage, process subdivision and evidenced physical allocation. |
