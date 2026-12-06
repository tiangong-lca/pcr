---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fish-processing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract processing of frozen Pacific halibut fillet portions

## 1. Scope and Applicability

This PCR covers a paid shore-based route for a customer's identified, chilled, headed-and-gutted Pacific halibut (*Hippoglossus stenolepis*) lot. The customer retains title to the raw fish and finished portions. The processor takes custody, fillets and portions the fish to the order, vacuum packs the portions, freezes them without an applied ice glaze, and documents the first conforming frozen release at the plant. Model the processing service and the custody movement of the fish separately. [unsd-cpc3-2025; noaa-pacific-halibut; alaska-sea-grant-marketing; codex-fish-practice]

CPC 3.0 subclass 88120 takes the Division 88 condition of a fee for manufacturing on someone else's physical inputs with output remaining outside the processor's ownership. This is a narrower paid conversion route. Alaska Sausage describes fee-based filleting and vacuum packaging of customer-supplied headed-and-gutted halibut in its sport-catch service. Homer Fish Processing describes paid filleting, portioning, vacuum packaging and a frozen option in its custom sport-fish service. Those provider examples corroborate the physical operations and a service fee. For commercial-market lots, the Alaska commercial operator's annual reporting materials separately identify customer-side and contractor-side custom production, and Alaska Sea Grant describes commercial custom orders and lot custody. The current ADF&G-listed customer-side form for applicable reporting asks for contractor and production details for the wholesale or retail market and excludes product frozen for later canning. Verify each commercial lot's eligible provenance, actual transaction, release and any applicable site authorization from the order records. [unsd-cpc3-2025; alaska-sausage-custom-fish; homer-custom-faq; homer-custom-pricing; adfg-coar-custom; adfg-coar-reporting; alaska-sea-grant-marketing; ak-dec-seafood-permitting]

Exclude capture, landing and upstream heading and gutting, operator-owned seafood manufacture or sales, purchase-and-resale arrangements including sale with buy-back, separately contracted packaging alone, and independent storage and transport. The frozen fillet is a physical good. Packaging furnished with this conversion belongs to the service inventory, while CPC subclass 85400 covers standalone packaging within its own scope. A separately supplied cold-store service, including any freezing associated with that storage, has a different gate. The covered method concerns environmental inventory. It sets no food-safety criteria or process settings. [unsd-cpc3-2025; unsd-cpc3-frozen-fillets; unsd-cpc3-packaging; unsd-cpc3-cold-storage; alaska-sea-grant-marketing; codex-fish-practice]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fish-processing-services |
| classification_refs | CPC 3.0 Fish processing services, narrower scope. See the manifest and unsd-cpc3-2025. |
| covered_products | Paid shop conversion of a commercial customer-owned chilled headed-and-gutted Pacific halibut lot to raw, vacuum-packed, unglazed frozen fillet portions. |
| excluded_products | Fishing, landing, heading or gutting, already filleted inputs, other species, operator-owned production, sports-catch jobs, packaging alone, chilled or glazed output, smoking, cooking, independent storage and transport. |
| representative_product | The first accepted lot of the customer's individually identifiable vacuum-packed unglazed frozen halibut fillet portions for the commercial market at the declared plant. |
| production_route | Documented lot receipt, in-plant hold if needed, filleting, trimming and portioning, vacuum packing, freezing, documented inspection and first authorized release. |
| market_state | Raw, frozen, unglazed, accepted at the plant and available for transfer to the customer's custody before separate storage or dispatch. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform the complete contracted halibut filleting, portioning, vacuum packaging and freezing service. |
| How much | Service for 1 kg of accepted net fish in frozen portions from the customer's lot at its first conforming plant release. |
| How well | Meet the stated species and order specification, portion and skin/bone presentation, package integrity and documented unglazed frozen release state. |
| How long or cycle | From documented shop acceptance of the raw lot into custody to its first authorized conforming release, with attributable pre-release holding and rework. |
| reference_flow_link | halibut_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Halibut filleting, portioning, vacuum packaging and freezing service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Service order and fee basis, customer title in input and output, facility and interval, commercial eligibility and provenance, species and intake lot, chilled headed-and-gutted condition, portion and package specification, actual unglazed frozen state and tare method, first release ID and timestamp, matched stock and rework, residual ownership and receiving routes. |

The mass realizes the extent of a service and the accepted portions remain customer property. The shop invoice can establish the fee relationship even when the invoiced basis is intake mass. Use only the actual first accepted net frozen fish mass for the service denominator. [unsd-cpc3-2025; alaska-sausage-custom-fish; codex-fillet-standard]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_fish | halibut_service, accepted_fish_return | Mass | kg | For each uniquely identified first conforming frozen release, use calibrated direct net weighing or measured frozen gross mass less measured constituent packaging tare and any separately measured removable external ice. Document both tare and ice basis. Exclude deliberately glazed output from this route, including after hypothetical deglazing. Keep only accepted portions in the denominator Q. [codex-fillet-standard] |
| intake_and_stock_mass | fish input, stock and dispositions | Mass | kg | Weigh the chilled input net of totes and removable ice. Record frozen or chilled state for every fish movement and distinguish free water from fish. Preserve original readings. For avoirdupois pounds multiply by 0.45359237 to convert to kg once. Reconcile with actual stock and losses. |
| utility_measure | process electricity, supplied water and wastewater | Energy and volume | kWh, MJ, m3 | Use measured interval electricity and actual inlet and outlet volumes in their respective ledgers. Convert 1 kWh to 3.6 MJ once when needed. Convert litres to cubic metres by dividing by 1000 when needed. [codex-fish-practice; ak-dec-seafood-wastewater] |
| pouch_mass | vacuum_pouch, pouch_waste | Mass | kg | Use measured empty pouch mass or counted units times measured or verified empty unit mass for the actual pouch lot and specification. Exclude retained fish and moisture from the pouch measure. |
| matched_basis | all inventory rows | Native row property | row unit | Divide the attributable native-unit total A_i for the same completed cohort by positive Q once. Track open work and zero-output attempts before normalization. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified commercial customer-owned chilled Pacific halibut already headed and gutted, received in documented custody at the named shop. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower scope within CPC 3.0 fish processing services on physical inputs owned by another party. |
| recursive_input_rule | Use actual received fish, attributable operations and site records. Carry incoming fish as customer custody and trace each split, hold and rework to its physical and burden disposition. |
| upstream_dataset_requirement | Assign capture, landing, heading and gutting and transport to the customer's fish product system. Link attributable electricity, water, primary packaging, actual process supplies and evidenced residual treatment to the conversion service. Combine physical quantities and service burdens once when integrating the two systems. |
| disclosure | Document the facility, order, both title and custody, joined lot and operation records, inputs, as-released portion and pack state, first conforming release, any work in progress, utilities and waste handoff. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_custody | all in-scope lots | Confirm that the customer's fish retains its identity and title to the processed fillets. Start at shop receipt after capture, landing, heading, gutting and inbound transfer. A titled purchase by the shop excludes the transaction from this route. | unsd-cpc3-2025; alaska-sea-grant-marketing; adfg-coar-custom |
| b_operations_gate | halibut_conversion | Include attributable intake and staging, pre-release chilled holding, setup, cutting, trimming, portioning, vacuum sealing, freezing, release inspection, sanitation, rework and necessary pre-release frozen holding. End on the first documented release satisfying the order at the plant, before independent storage, downstream packaging, freight or use. | homer-custom-pricing; codex-fish-practice; unsd-cpc3-cold-storage |
| b_actual_flows | halibut_conversion and waste destinations | Record each actual additional packaging component, ice, cleaning agent, fuel, purchased utility, fish residual or refrigerant species separately when present. For refrigerants use supported service and stock records to distinguish actual losses from charge or recovery. Trace water, waste and verified recovery at their actual site boundary and identify each direct emission by substance and receiving compartment. | codex-fish-practice; ak-dec-seafood-wastewater; epa-seafood-effluent |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| halibut_conversion | Contract halibut cutting, packing, freezing and first release | required | One named shore-based shop and one matched release cohort under the declared order, input provenance and unglazed frozen portion specification. | foreground | halibut_service |

### Process: Contract halibut cutting, packing, freezing and first release (`halibut_conversion`)

Record measurements through the first conforming release and each attributable treatment route. Keep the in-plant fish movements, stock and rework in the reconciliation ledger. When residues cross the plant boundary, distinguish ownership and verified fate, including for separately removed skin if present. Section 8 records the site evidence independently of native exchange identity.

#### Inputs

##### Product flows

###### Chilled headed-and-gutted Pacific halibut received (`halibut_in`)

Weigh the customer's identified input lot net of totes and removable ice. Verify chilled state and record owner and source lot at the custody receipt.

- Selected flow: Chilled headed-and-gutted Pacific halibut
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: alaska-sausage-custom-fish; alaska-sea-grant-marketing

###### Purchased grid electricity (`grid_electricity`)

Meter cutting and line support, vacuum packing, freezing, in-scope chilled or frozen holding, and sanitation. Assign shared load from measured demand and linked operation records.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: codex-fish-practice

###### Supplied process water (`tap_water`)

Measure tap water supplied to the route for documented rinsing and cleaning. Meter any water used for making ice on site within this supply and keep purchased ice separate if used.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: codex-fish-practice; ak-dec-seafood-wastewater

###### Primary vacuum pouch issued (`vacuum_pouch`)

Record net consumed pouches of the declared specification by issue, usable return and stock. Use measured net pouch mass or the actual lot's verified unit mass and include consumed replacements.

- Selected flow: Food-contact vacuum pouch
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: alaska-sausage-custom-fish; homer-custom-pricing

###### Anhydrous ammonia refrigeration makeup (`refrigerant_ammonia_makeup`)

Use only for documented new anhydrous ammonia (R717) actually charged as makeup to an existing on-site refrigeration circuit with attributable demand from the declared fillet processing and freezing. Verify grade, charge event and served loads. Retain usable stored purchases, recovered/reused charge and initial plant asset charge in their documented stock or asset records.

- Selected flow: Anhydrous ammonia refrigeration makeup
- Flow property / unit: Mass / kg
- Amount rule: Attributable new charged kg for the matched release cohort divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-fdm-bat-refrigeration`

#### Outputs

##### Product flows

###### Paid halibut filleting service (`halibut_service`)

The billed conversion is a service for one accepted net kg of the customer's frozen portions. Use the signed first-release register for the positive cohort denominator.

- Selected flow: Halibut filleting, portioning, vacuum packaging and freezing service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: unsd-cpc3-2025; adfg-coar-custom

###### Accepted frozen fillet portions returned to customer custody (`accepted_fish_return`)

Report the verified first-release net fish mass as a physical movement of customer property. The pouch may leave attached to the consignment, but its mass stays outside the fish transfer and is tracked in the packaging ledger.

- Selected flow: Customer-owned unglazed frozen Pacific halibut fillet portion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: alaska-sea-grant-marketing; codex-fillet-standard

###### Edible halibut trim returned under customer instructions (`trim_return`)

Where returned separately as customer property, weigh the edible trim and document release and receiver. Exclude returned trim from the accepted fillet mass.

- Selected flow: Customer-owned edible Pacific halibut trim
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: alaska-sea-grant-marketing; codex-fish-practice

###### Unused headed-and-gutted halibut returned (`unused_fish_return`)

Weigh eligible input fish returned without conversion and distinguish it from material remaining in storage or work in progress. Keep the receipt linked to the order.

- Selected flow: Unprocessed headed-and-gutted Pacific halibut returned to customer
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: alaska-sea-grant-marketing

###### Nonconforming fillet portions returned (`nonconforming_fish_return`)

Where the applicable disposition permits a return, weigh and trace rejected portions transferred as customer property separately from accepted portions and separately from waste.

- Selected flow: Customer-owned nonconforming Pacific halibut fillet portion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: alaska-sea-grant-marketing; codex-fish-practice

##### Waste flows

###### Discarded halibut skeletal frame (`frame_waste`)

Weigh the actual drained frame waste separately and record its measured disposition. Record a verified useful transfer with its actual identity instead if one occurs.

- Selected flow: Pacific halibut skeletal frame waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: codex-fish-practice; ak-dec-seafood-wastewater

###### Discarded halibut flesh trim (`trim_waste`)

Weigh discarded flesh trim after drainage and record its receiver or treatment. Keep trim returned to the customer in the separate custody row.

- Selected flow: Pacific halibut flesh trim waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: codex-fish-practice; ak-dec-seafood-wastewater

###### Discarded halibut fillet portions (`rejected_fish_waste`)

Weigh rejected portions actually discarded after holds, inspection or rework. Keep their fish mass separate from rejected pouches and from loose trim.

- Selected flow: Discarded Pacific halibut fillet portion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: codex-fish-practice

###### Discarded vacuum pouch (`pouch_waste`)

Separate failed and replacement pouch waste from fish and identify the actual waste route. Record a pouch only once even when the order is reopened for rework.

- Selected flow: Discarded food-contact vacuum pouch
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: alaska-sausage-custom-fish; codex-fish-practice

###### Seafood process wastewater routed to offsite treatment (`process_wastewater`)

Where the site sends the stream to treatment, report actual volume at the transfer point and verify the receiving treatment. For on-site treatment or direct discharge use the evidenced treatment and individual released substances at the correct boundary.

- Selected flow: Seafood process wastewater for offsite treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ak-dec-seafood-wastewater; epa-seafood-effluent

##### Elementary flows

###### Ammonia from refrigeration released to air (`refrigerant_ammonia_air`)

Record only separately supported atmospheric ammonia from the identified R717 circuit. Use a compatible actual measured release or a closed equipment balance linked to evidence of the actual air receiving path. Keep recovered material, other verified fates and unknown missing charge distinct. New charge is independent from measured release.

- Selected flow: Ammonia from refrigeration released to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported kg of ammonia released to air divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-food-refrigerant-fates`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_and_shared | halibut_conversion | Assign metered loads, consumed supplies, packaging, setup, holds, sanitation, rejected work and rework to the causal order first. Use matched duty and measured loads for shared cutting and sealing and measured freezer demand with batch, occupancy, time and loading evidence for shared refrigeration. Reconcile to the supply boundary after excluding directly metered branches already counted. Document assumptions and test sensitivity where attribution is material. | codex-fish-practice |
| a_stock_and_rework | cohort and rejects | Track opening work and its attributed burden, new work, rework, closing stock and outgoing lots with unique identifiers. Attribute work on failed cuts or seals to the order that caused it. Carry forward burden once when the affected fish remains in stock or is cleared for later release. Keep a zero-accepted-output order separately if causal attribution to a positive cohort is unavailable. | alaska-sea-grant-marketing; codex-fish-practice |
| a_custody_and_fate | released fish, trim and waste | Attribute the paid conversion to the service once and preserve the fish movements as custody, including useful trim actually returned to the customer. Record the actual trim or frame destination, recipient, terms and quantity. If a distinct genuine co-product exists, use subdivisions and a supported physical causal relationship for shared stages where feasible and disclose the basis and sensitivity. Apply no assumed credit for recovery, disposal or avoided goods. | unsd-cpc3-2025; alaska-sea-grant-marketing; ak-dec-seafood-wastewater |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Join the following site ledgers by shop, period, order, lot, run and release as applicable. Retain batch splits and original records.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake_stock | halibut_conversion | fish custody and stock | Order, receipt and lot ledger | Customer and contractor, fee basis, title, commercial provenance and relevant eligibility evidence, intake lot, species, state, gross mass, tote tare, ice, net fish, lot splits, opening and closing work in progress and stock | Match the order and source records to labeled totes and calibrated intake weights. Reconcile all split, rework, carry-in, carry-out and return movements by lot. | kg, date/time | Each receipt and movement, plus inventory close | Matched interval including relevant carry-in, carry-out and returned lots | Receiving, internal holding and cutting at one shop | Total net fish by lot and state. Identify custody transfers independently of service and rework events. | Order, custody and source records, calibration and original scale and stock records |
| cp_first_release | halibut_conversion | first acceptance and frozen fish transfer | Inspection, scale and release register | Order, lot and sublot ID, portion and pouch specification, frozen state, glaze status, frozen gross mass, packaging tare and removable ice, hold/reject/rework history, approval and release time, downstream movement ID | Verify declared frozen state and package integrity against the actual site release evidence. Weigh eligible frozen portions net of packaging and external ice, or subtract actual tare and evidenced removable ice, and join each unique first release to its sublot. | kg, date/time | Each sublot release and material disposition | All attempted and released lots in the cohort including linked work in progress | Inspection and first release at the shop | Sum the first accepted net frozen fish mass Q. Exclude pending, rejected, glazed and duplicate releases, and track subsequent dispatch separately. | Signed release, scale calibration, tare verification, actual frozen state and exception log |
| cp_utilities | halibut_conversion | process electricity and supplied water | Meter, equipment and operations log | Supply and branch meter IDs, readings and times, equipment state, job, freezing time, loads and occupancy, sanitation cycle, water end use and any on-site ice production | Read attributable electricity and water meters over synchronized intervals. Reconcile branches with main supply and document measured demand used to assign shared refrigeration and utilities. | kWh, m3, h | Each metered interval, operation and material setup or clean-down | Intervals that serve the release cohort and traceable stock | Named shop, production line, freezer, water and auxiliary branches | Sum direct use and supported shared shares once by resource. Keep separate sources and end uses identifiable. | Meter checks, equipment and boundary logs, reconciled totals and allocation uncertainty |
| cp_pack | halibut_conversion | primary pouches and pouch waste | Packaging issue, stock and waste ledger | Pouch specification and lot, units issued and returned, opening and closing stock, verified unit tare, trial and failed seals, discarded units and destination | Verify one pouch type per declared configuration, weigh actual empty pouches or verify lot unit mass, and match consumed, fitted and rejected stock to order and disposal records. | item, kg | Each issue, return, stock count and waste collection | Cohort work including relevant trials, rework and transfer | Shop packaging and associated stores | Reconcile consumed and fitted mass with waste and documented stock changes. Measure other packaging components separately. | Supplier specification or verified unit mass, issue, stock and waste records |
| cp_residuals | halibut_conversion | fish residues and process wastewater | Scale, treatment and handover ledger | Lot, residue type and state, net mass and tare, opening/closing stock, return or discard, receiving treatment, monitored wastewater volume, boundary and any measured substance loads, actual discharge compartment | Weigh drained material by category and trace owner, custody and verified destination. Meter discharged or transferred water separately and match actual treatment to receipts, sewer records or monitoring evidence as applicable. | kg, m3 | Each residue movement and metered or representative wastewater interval | Matched cohort, including attributable stored residues and treatment transfers | Line, segregated residue storage and treatment or handoff point | Sum each distinct residue by verified fate. Reconcile water transfers and keep captured solids distinct from any measured discharge loads. | Tare and scale slips, retained stock records, signed handover or treatment records and sampling coverage |
| cp_additional | halibut_conversion | additional supplies and attributable releases | Material issue, equipment service and release records | Material or substance identity, issue and return, net amount, lot, equipment, initial and final charge or stock, recovered or transferred quantity, monitor, event timing and receiving compartment | Record each additional stream individually from site evidence. Calculate an attributable refrigerant loss only from a supported equipment balance or documented measured loss. Distinguish absent activity and missing evidence. For applicable refrigeration record actual circuit and grade, service intervals, unused stock, new makeup, previous internal recovery and reuse, opening and closing circuit charge, actual recovered or transferred stock, direct releases and receiving compartments. Match the freezing, pre-release cooling, other served loads and delivered cooling scope. Record known absence and measurement gaps separately. | kg, m3, kWh as applicable | Each issue, service or observed release | In-scope intervals and justified shares from shared equipment | Shop and actual relevant meter, equipment or receiving boundary | Assign evidenced quantity to the matching cohort once by flow, process and destination. Preserve unverified amounts as gaps. | Meter, custody and purchase records, service reports, substance identification and balance uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_release_net | halibut_service, accepted_fish_return | Sum measured net frozen fish mass for unique conforming first-release portions to obtain Q. Where measured gross is used, subtract measured packaging tare and separately evidenced removable ice before summing. Require documented unglazed state and positive Q. Track nonpositive output and excluded material in the cohort ledger. | cp_intake_stock; cp_first_release | Q in kg accepted net fish | codex-fillet-standard; unsd-cpc3-2025 |
| fish_reconciliation | fish inputs, returns, stock and residuals | Reconcile net opening fish material and receipts against accepted net fish, other customer returns, weighed separate fish residuals, evidenced fish-derived losses and closing fish material including work in progress. Use comparable conditions or document measured state corrections and uncertainty. Record actual drip and captured solids once where measured. Account for unexplained differences without presuming a yield or estimating wastewater organics from the gap. | cp_intake_stock; cp_first_release; cp_residuals | Net fish totals by state and fate, with unexplained difference in kg | codex-fish-practice; ak-dec-seafood-wastewater |
| utility_and_pack_totals | grid_electricity, tap_water, vacuum_pouch, pouch_waste, process_wastewater | Sum direct and supported shared quantities at the same operation and release boundaries. Remove direct amounts before assigning the shared remainder. Reconcile delivered pouch mass, verified consumption, remaining stock and pouch waste in a separate material ledger. Retain independent metered or evidenced wastewater volume and its actual treatment. | cp_utilities; cp_pack; cp_residuals; cp_additional | Attributable totals in native numerator units and documented reconciliation | codex-fish-practice; ak-dec-seafood-wastewater |
| reconcile_actual_r717 | refrigerant_ammonia_makeup, refrigerant_ammonia_air | For each identified circuit and matched period, reconcile opening usable unused stock and acquisitions to closing usable stock, unused returns, new charge and distinct evidenced transfers or losses. Separately reconcile opening circuit charge and actual new and reused charge to closing charge, recovered mass and independently evidenced other fates. Quantify an air release only from compatible measurement or a closed species balance with evidence for the actual atmosphere pathway. Use measured air mass or balance-derived mass for a given release only once. Keep recovery, aqueous or other transfer, unapportioned stock and unexplained loss separate. Subdivide attributable circuits or use a documented share of all matched served cooling loads. Separate delivered cooling from on-site charge, electricity and releases and count overlapping supplier stages once. Pass the raw attributed cohort quantities to normalize_cohort once. | cp_additional; cp_utilities; refrigeration circuit identity, load joins, inventories, release evidence and supplier boundaries | Raw matched R717 makeup and emitted NH3 masses in kg, by fate and receiving compartment | eu-fdm-bat-refrigeration; epa-food-refrigerant-fates |
| normalize_cohort | all inventory rows | For each attributable raw exchange quantity A_i from the matched cohort, divide A_i by positive Q once to report the amount per reference flow. Keep physical release and service identities separate and use 1 kg of service as quantitative reference. | first_release_net; fish_reconciliation; utility_and_pack_totals; cp_additional; reconcile_actual_r717 | Normalized exchange and supporting coverage in the declared row unit per reference flow | unsd-cpc3-2025; codex-fillet-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_ownership | Route and custody | Verify the commercial lot's provenance, applicable eligibility, fee agreement, facility and customer's continuing title. Join lot IDs through release and custody movement. | Order, intake and release identifiers, provenance and applicable permits or declarations |
| dq_state | halibut_service, accepted_fish_return | Reproduce the positive denominator from first accepted portions with documented frozen, unglazed state, actual net weighing or verified tare. Confirm the actual portion and package specifications. | Scale and calibration, observed state, pack and signed release records, tare and removable ice evidence |
| dq_stock_fate | Quantities and residuals | Reconcile stock, rework and rejects by lot. Report actual residual treatment and show numerator and denominator coverage for the same cohort. Record uncertainty and investigate gaps beyond the supported measurement uncertainty. | Joined stock and movement records, meters, waste and receiver tickets, treatment evidence and uncertainty |
| dq_completeness | All exchanges and identities | Report measured and calculated amounts, any estimates, applicable omissions, missing values and unresolved native identity separately. Use no generic yields, limit values or credit factors as data. | Source observations, calculation records, measurement coverage and explicit gap statement |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_applicability | fee, source lot and boundary | Verify a single eligible commercial customer-owned route with titled fish maintained from chilled headed-and-gutted receipt to unglazed frozen first release. Reject mixed ownership, packaging-only, untraceable commercial provenance or mixed release states for this route. | unsd-cpc3-2025; unsd-cpc3-packaging; adfg-coar-custom; alaska-sea-grant-marketing |
| v_reference | halibut_service, accepted_fish_return | Verify a unique positive first-release Q in kg from actual net frozen fish, excluding all packaging and removable ice. Confirm service and physical return are separately identified and no duplicate service is counted at dispatch or repeated inspection. | codex-fillet-standard; unsd-cpc3-2025 |
| v_cohort | material and operation ledgers | Reproduce the fish, pouch, electricity, water and waste checks for the same time and lot scope, with direct and shared use, pre-release holding, rework, opening and closing stock and failed lots tracked explicitly. Treat unverified amounts and unsupported allocations as findings. | codex-fish-practice; alaska-sea-grant-marketing |
| v_refrigerant_and_cold_source | Refrigeration source, same release gate and provider coverage | Verify the actual R717 supply and circuit, charge and recovery distinctions, air receiving compartment and basis of allocation across all served loads. Assess supply-stage overlap and carry unverified withdrawals and other fates as unresolved. Join the attributed cold activity to the accepted unglazed frozen release cohort. | eu-fdm-bat-refrigeration; epa-food-refrigerant-fates |
| v_residuals | documented waste and discharge | Verify the residual identities, custody, actual receiving routes and volumes or masses. Distinguish waste to treatment from environmental releases and check for duplicates between gross waste, measured components and reported treatment burdens. Escalate material unmeasured gaps. | ak-dec-seafood-wastewater; epa-seafood-effluent |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific conversion service dataset for a qualified, measured lot cohort after identity and methodological review. |
| downstream_use | Link the service amount to accepted net frozen kg in the customer's fish product model with matching state and quality. Carry fish custodial quantities and upstream fish burdens once. |
| allowed_use | A documented commercial owned-by-customer halibut order with the same input, route and frozen unglazed release gates. |
| excluded_use | Fisheries or whole seafood product assessment, sale by an owning processor, a different preservation or release state, independent storage or shipping, operating parameters, and food-safety or permit certification. |
| required_metadata | Customer title and fee, site, interval, input custody and state, portion and package specification, lot-linked first acceptance, net mass basis, stock and rework, utilities, residual destinations and quantity provenance. |
| required_quality_disclosure | Scale and meter coverage, mass and utility reconciliation, exclusions, uncertainty, attribution methods, unsupported quantities and unresolved native references. |
| update_trigger | Change in transaction title, fish species or incoming condition, release state, cut or pack specification, process equipment, plant, utility or waste route, or the supporting evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 473](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | Subclass 88120 and Division 88 ownership and fee test. |
| unsd-cpc3-frozen-fillets | official_guidance | [UNSD CPC Version 3.0 class 2122](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/2122) | Frozen fish fillets are separately classified physical goods. |
| unsd-cpc3-packaging | official_guidance | [UNSD CPC Version 3.0 subclass 85400](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/85400) | Standalone packaging boundary and exclusion of customer-owned material conversion. |
| unsd-cpc3-cold-storage | official_guidance | [UNSD CPC Version 3.0 subclass 67210](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/67210) | Independent refrigerated storage and associated freezing. |
| noaa-pacific-halibut | official_guidance | [NOAA Fisheries species account, Pacific halibut](https://www.fisheries.noaa.gov/species/pacific-halibut) | Pacific halibut species identity. |
| alaska-sausage-custom-fish | handbook | [Alaska Sausage and Seafood, custom fish processing](https://www.alaskasausage.com/custom-fish-processing/) | First-party paid sport-catch comparator for headed-and-gutted intake, custody, cutting and vacuum packaging. |
| homer-custom-faq | handbook | [Homer Fish Processing, FAQ](https://www.homerfishprocessing.com/pages/f-a-q) | First-party separation of custom sport-catch processing and sale of commercially caught fish. |
| homer-custom-pricing | handbook | [Homer Fish Processing, custom processing options](https://www.homerfishprocessing.com/pages/pricing) | First-party observations of cut, portion, vacuum pack and frozen service options. |
| adfg-coar-reporting | official_guidance | [Alaska Department of Fish and Game, Commercial Operator's Annual Reports](https://www.adfg.alaska.gov/index.cfm?adfg=fishlicense.coar) | Applicable commercial reporting roles and currently linked forms. |
| adfg-coar-custom | official_guidance | [Alaska Department of Fish and Game, Custom Production Done for You](https://www.adfg.alaska.gov/static/license/fishing/pdfs/coar_custom_production_for_you.pdf) | Customer-side reporting structure and eligibility of production intended for commercial markets, excluding freezing for later canning. |
| alaska-sea-grant-marketing | extension_guidance | [Alaska Sea Grant MAB-71, Fishermen's Direct Marketing Manual, ch. 13](https://alaskaseagrant.org/wp-content/uploads/2022/03/MAB-71PDF-Fishermena-s-Direct-Mark0.pdf) | Commercial customer orders, ownership and batch tracking, contract boundaries, and possible portioning and freezing operations. |
| ak-dec-seafood-permitting | official_guidance | [Alaska Department of Environmental Conservation, Seafood Permitting FAQ](https://dec.alaska.gov/eh/fss/seafood/seafood-faq/) | Commercial and sport-catch evidence have different scopes. |
| codex-fish-practice | standard | [FAO and WHO Codex CXC 52-2003, sections 8 and 9](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%3A%2F%2Fworkspace.fao.org%2Fsites%2Fcodex%2FStandards%2FCXC+52-2003%2FCXC_052e.pdf) | Fish preparation, filleting, packing, freezing and distinct steps for glazing and storage. |
| codex-fillet-standard | standard | [FAO and WHO Codex CXS 190-1995, amended through 2024, sections 2, 6 and 7](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/ua/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS%2B190-1995%252FCXS_190e.pdf) | Frozen fillet presentation and distinction between net fish, packaging and glazing. Basis context for environmental inventory. |
| ak-dec-seafood-wastewater | official_guidance | [Alaska Department of Environmental Conservation, Seafood Processing and Hatchery Section](https://dec.alaska.gov/water/wastewater/seafood/) | Site-specific actual seafood wastewater discharge route and treatment evidence. |
| epa-seafood-effluent | official_guidance | [US EPA Seafood Processing Effluent Guidelines overview](https://www.epa.gov/eg/seafood-processing-effluent-guidelines) | Wastewater arises at multiple processing steps. The applicable site records determine the actual route and quantities. |
| eu-fdm-bat-refrigeration | official_guidance | [Commission Implementing Decision (EU) 2019/2031, Annex §1.5, BAT 9, official adopted-text copy](https://www.legislation.gov.uk/eudn/2019/2031/annex/division/1/division/1.5/division/1/adopted?view=extent) | Establishes ammonia as a suitable refrigeration option in cooling and freezing. Condition on actual installation and observed use. |
| epa-food-refrigerant-fates | official_guidance | [US EPA, EPCRA Section 313 Reporting Guidance for Food Processors, §§4.1.4.2 and 4.2.2](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=20001IWZ.TXT) | Supports distinguishing actual refrigerant inputs, air release and evidenced other receiving fates. The applicable site evidence, rather than any example or reporting threshold, determines quantities. |
