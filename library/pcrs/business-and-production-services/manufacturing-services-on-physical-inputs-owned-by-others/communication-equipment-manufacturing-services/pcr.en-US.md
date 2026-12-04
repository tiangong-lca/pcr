---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.communication-equipment-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fee-based first workshop assembly of new amateur radios from customer-owned kits

## 1. Scope and Applicability

This PCR covers the first separately paid, complete workshop assembly of one new enclosed, standalone civilian two-way amateur radio for nonbroadcast use from a physical kit the customer already acquired. The kit arrives unstarted as a kit, with all principal parts, including the enclosure, under customer title. Manufacturer-fitted subassemblies supplied as part of the unstarted kit are eligible. The workshop has temporary custody, and the same customer owns the principal inputs and the resulting radio throughout. The output is the completed service after documented conformance to the agreed complete article and the owner's actual accepted return. [unsd-cpc3-notes, dx-kit-service, qrp-qmx-product]

The CPC 3.0 communication equipment manufacturing services subclass refers to Division 88, whose ownership and fee conditions apply to this route. ISIC Rev. 4 places complete mobile communication equipment within class 2630 and separates electronic components and subassemblies into class 2610. CPC 3.0 subclass 47223 includes portable radio telephones and radiotelegraphic transmission apparatus and provides goods context for a qualifying nonbroadcast two-way radio. Determine any goods code from the actual article. The assembly scope is a narrower manufacturing service. [unsd-cpc3-notes, unsd-isic4-2630, unsd-cpc3-radio-goods]

DX Repair quotes assembly for customer-supplied kits including the QRP Labs QMX line, distinguishes untouched kits from previously started work, and reviews the completed kit against an agreed scope before pickup or return shipping. QRP Labs distinguishes its physical kit and enclosed article. Its assembled-order listing illustrates a separate goods offer. The public terms establish the commercial route and product context. The study must substantiate prior acquisition, retained title, a distinctly paid assembly fee, conformance, recipient acceptance, and actual receipt for each reported unit. [dx-kit-service, qrp-qmx-product, qrp-assembled-orders]

Exclude the sale of a kit or finished radio and arrangements where title to principal parts or the complete product passes from the provider, including combined supply and manufacture. Exclude partial-build salvage, existing-radio repair or upgrades, board or accessory manufacture as a separate service, standalone inspection, detector and covert equipment, broadcast equipment, and installation or network integration. The account uses only retrospective physical and environmental records. Ancillary configuration, firmware, software, communications activity, user operation and technical performance are outside the study scope. For a bundled job, use only independently attributable physical work with a separately evidenced fee. [unsd-cpc3-notes, unsd-isic4-2630, dx-kit-service, qrp-assembled-orders]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.communication-equipment-manufacturing-services |
| classification_refs | CPC 3.0 Communication equipment manufacturing services, narrower scope recorded in the manifest. |
| covered_products | Separately paid first complete workshop assembly of a new enclosed standalone nonbroadcast civilian two-way amateur radio from the same owner's already acquired and unstarted physical kit. |
| excluded_products | Kit or finished goods sales, assembly that includes provider title to the principal material or complete radio, separately manufactured boards and accessories, partial-build salvage, repair, detector or covert gear, broadcasting equipment, installation and ancillary configuration. |
| representative_product | Completed workshop assembly service for one newly assembled enclosed amateur radio, first found conforming and actually returned with acceptance to the same owner. |
| production_route | Authorized intake, physical first assembly at the declared workshop, documented complete-article conformance and closure of holds, packing, workshop release and verification of accepted owner receipt. |
| market_state | First accepted return of the complete new article under continuous customer title with the distinct assembly fee paid. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete first workshop assembly service for one new enclosed civilian two-way amateur radio from its owner's already acquired unstarted kit. |
| How much | One service delivery for one uniquely identified complete radio first accepted and actually received by that owner or authorized recipient. |
| How well | The workshop records first complete-article conformance to its agreed physical remit and closes holds. The same owner's signed or authenticated acceptance and receipt match the complete article and work order. |
| How long or cycle | From documented custody intake through first accepted return. Include attributable repeats before that return, and verify the distinct paid fee before retrospectively counting delivery. |
| reference_flow_link | radio_assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-based first workshop assembly service for a new amateur radio |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Work order and kit-to-radio identifier; kit family and as-received condition; physical article and enclosure boundary; already acquired kit and continuous customer title; separately stated paid assembly fee; conformance and closure evidence; accepted owner receipt and date; site and period of the closing cohort; overlap and measurement coverage; residual destinations. |

Use the same work order and article key for the service count and physical custody transfer. Report the latter by net physical mass in the companion custody balance.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| delivered_count | radio_assembly_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique complete article and job once when conformance, accepted actual return and payment of the separate fee are verified. An invoice, a ready notice, a shipment label and a carrier scan on their own are insufficient. |
| physical_mass | Physical kit parts, returned radio, packaging and material dispositions | Mass | kg | Record net quantities from a calibrated scale or verified item-specific mass records when weighing is impracticable. Retain tare, state and uncertainty. Exclude the transport packaging from radio mass and reconcile the actual included parts. |
| bench_energy | grid_electricity_in | Energy | kWh, MJ | Preserve actual meter increments and attribution intervals. Apply 1 kWh = 3.6 MJ once if MJ is required. |
| cohort_normalization | Attributable exchanges | Declared row property | Declared row unit | Normalize each measured exchange total by the positive accepted service count for the same site, route and closed cohort. The reference is an item of service. Retain the original measurement unit and basis for each numerator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The identified, unstarted and already acquired physical kit and customer-owned enclosure enter the declared workshop under a reconciled intake record and agreed separate assembly fee. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | First separately paid complete assembly of a new enclosed civilian nonbroadcast two-way amateur radio under continuous owner title, ending with verified accepted actual return. |
| recursive_input_rule | Link repeats, replaced owner parts and carryover to the original job and final disposition. Attribute each physical exchange once. Post-return services use their own boundary. |
| upstream_dataset_requirement | Keep actual customer kit materials and associated losses on the custody schedule. A linked radio study accounts for their upstream manufacture and external logistics once. Include upstream burdens of consumed provider inputs and attributable residual treatment once in the service account. |
| disclosure | Report site, route, intake condition, title, paid fee, accepted receipt, physical remit, allocation and measurement coverage, uncertainty, open balances and actual residual fate. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_intake | radio_assembly | Verify same-order prior customer acquisition and continuing title to the principal kit parts and resulting article, the separate quoted assembly scope and charge, and workshop custody at intake. Include attributable unpacking, physical assembly, complete-article conformance evidence, pre-return rework and workshop handback preparation. | unsd-cpc3-notes, dx-kit-service, qrp-qmx-product |
| b_conformance | radio_assembly | Retain the agreed physical remit, the dated conformance disposition, any holds, correction links and the measured resources for separately identifiable physical activity. Where mixed or excluded activities overlap, require recorded segregation and flag material unresolved intervals as incomplete. | dx-kit-service, ghg-product-standard |
| b_handoff | radio_assembly_service | Match documented first complete conformance, unconditional acceptance and actual return to the same owner or authorized recipient. For shipped units, verify receipt and acceptance separately as needed. Include workshop packing and release handling. Exclude carriage outside the workshop in both directions. Payment corroborates eligibility and does not establish the handoff date. | unsd-cpc3-notes, dx-kit-service |
| b_material_fate | radio_assembly | Follow each recorded item to installed, retained, returned or authorized discarded status, or report the balance as unresolved. Use the matched actual recipient and corroborate treatment separately. If treatment remains unknown, record its coverage gap. Exclude later use, service and end of life of the accepted radio. | unsd-cpc3-notes, ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| radio_assembly | First workshop assembly of a customer-owned amateur radio kit | required | An unstarted owner kit, independent paid physical scope, documented first complete conformance and verified accepted actual return are traceable to the same job. | foreground | radio_assembly_service |

### Process: First workshop assembly of a customer-owned amateur radio kit (`radio_assembly`)

Maintain separate customer custody and attributable service burden accounts. Use the physically identified item as received. When a verified mass includes integral parts, avoid counting those parts separately. The conditional cards describe concrete exchange types and apply only on evidence of occurrence and identity. Record any other actual part, consumable, packaging material, energy supply, residual or directly observed elementary release in its own atomic exchange. A missing reading or unidentified stream is a coverage gap. Public sources supply no transferable mass, bench-energy, yield, consumable, emissions or allocation ranges for this route.

#### Inputs

##### Product flows

###### Customer-owned amateur radio main board assembly (`kit_board_in`)

Record the main board assembly in its as-received condition. Keep any integral manufacturer-fitted pieces in this card's mass.

- Selected flow: Customer-owned amateur radio main board assembly
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: qrp-qmx-product

###### Customer-owned aluminium radio enclosure (`kit_enclosure_in`)

Record the actual enclosure identity, net mass and supplied boundary. Use a different row for a physically different enclosure.

- Selected flow: Customer-owned aluminium radio enclosure
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: qrp-qmx-product

###### Customer-owned steel machine screw (`kit_steel_screw_in`)

Record this item when supplied separately and verified as steel. Exclude pieces already covered in another intake mass.

- Selected flow: Customer-owned steel machine screw
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: dx-kit-service, qrp-qmx-product

###### Customer-owned corrugated fibreboard box (`owner_box_in`)

Record this packaging at intake when present. Track reuse, return, retention or actual discard by the same box identifier.

- Selected flow: Customer-owned corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

###### Purchased grid electricity (`grid_electricity_in`)

Record the supplied site grid electricity associated with physical work, attributable conformance work and documented shop release preparation. Preserve the source market, meter intervals and any verified share of shared loads.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

###### Tin-silver-copper solder alloy (`shop_solder_in`)

Record net consumption when this alloy is supplied separately and verified. Track unused returns and wastes separately. Model actual flux-cored wire or other combined solder once under its verified as-supplied identity. Factory-installed solder and retained flux stay with the incoming board assembly.

- Selected flow: Tin-silver-copper solder alloy
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: dx-kit-service, ghg-product-standard

###### Separately issued hand-soldering flux (`bench_flux_in`)

Include the actual separately issued flux, with verified lot, form and amount, only when applied during this workshop build or eligible correction. Account for flux already incorporated in the used wire or other documented combined solder supply at the single as-supplied product level.

- Selected flow: Separately issued hand-soldering flux
- Flow property / unit: Mass / kg
- Amount rule: Divide measured attributable net mass for the matched closed cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: rosin-solder-primary-aldehyde-experiment, ghg-product-standard

###### New provider-supplied corrugated fibreboard box (`shop_box_in`)

Record once when a new box is issued for the qualifying work. Reconcile with packing transfer, stock or documented losses.

- Selected flow: New provider-supplied corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

#### Outputs

##### Product flows

###### Fee-based first workshop assembly service for a new amateur radio (`radio_assembly_service`)

Count the service once for a qualified job and complete article with verified paid fee, conformance and accepted actual return.

- Selected flow: Fee-based first workshop assembly service for a new amateur radio
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes, dx-kit-service
- Range: Exact reference output by definition
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: per reference flow
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: unsd-cpc3-notes, dx-kit-service

###### First accepted enclosed amateur radio (`accepted_radio_out`)

Record the assembled radio as a customer custody transfer. Confirm its identity and net mass without detachable transport packing.

- Selected flow: First accepted enclosed amateur radio
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-notes, dx-kit-service, qrp-qmx-product

###### Rejected amateur radio main board assembly returned to its owner (`rejected_board_return`)

Record an actually returned, identifiable rejected board with its net mass and confirmed recipient. Retain the job disposition and customer title.

- Selected flow: Rejected amateur radio main board assembly returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

###### Reused customer-owned corrugated fibreboard box (`owner_box_out`)

Record reuse with documented handback and the original box identifier. Keep reuse visible in the custody account.

- Selected flow: Reused customer-owned corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

###### Provider-supplied corrugated fibreboard box handed over with the radio (`shop_box_out`)

Record the identified box in the packaging balance. Account for its production burden once within the consumed provider inputs.

- Selected flow: Provider-supplied corrugated fibreboard box handed over with the radio
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

##### Waste flows

###### Discarded amateur radio main board assembly (`rejected_board_waste`)

Include only a separately identified discarded board with authorization, mass, documented handoff and actual destination. Assign the treatment once to the responsible study account.

- Selected flow: Discarded amateur radio main board assembly
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

###### Discarded corrugated fibreboard box (`corrugated_box_waste`)

Include the actual discarded box when its waste destination is documented. Reconcile the packaging balance and its origin.

- Selected flow: Discarded corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

###### Discarded tin-silver-copper solder residue (`spent_solder_waste`)

Use only for characterized alloy residue collected separately with actual mass and disposition. Material remaining on the discarded or returned board follows that assembly's actual disposition.

- Selected flow: Discarded tin-silver-copper solder residue
- Flow property / unit: Mass / kg
- Amount rule: Measured attributable cohort amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-product-standard

###### Separately removed hand-solder fume residue sent to treatment (`captured_hand_solder_residue_waste`)

Use only where actual separately removed extractor deposits or condensate are weighed and transferred for treatment. Track each documented material state and fate separately from tip solder residue and terminal board assemblies.

- Selected flow: Separately removed hand-solder fume residue sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide measured attributable net mass for the matched closed cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: dguv-solder-fume-capture

###### Spent hand-solder capture filter sent to treatment (`spent_hand_solder_filter_waste`)

Use the measured mass of actual removed and separately transferred filter media or similar capture material. Retained capture on that medium remains in the same measured waste quantity.

- Selected flow: Spent hand-solder capture filter sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide measured attributable net mass for the matched closed cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: dguv-solder-fume-capture

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | radio_assembly | Subdivide by job and meter interval before allocating. Assign measured job-specific physical work, attributable conformance, consumables and residual handling directly. For a remaining shared metered physical load, use documented station time only when comparable observed load states support it. Otherwise use another measured causal basis or flag the share as unresolved. Reconcile the attributed, out-of-scope and unresolved shares to the measured total. | ghg-product-standard |
| a_custody | radio_assembly | The fee-based service is the sole reference product. Track the owner's article, uninstalled items and reusable packing as custody transfers. Use no revenue share, co-product burden share or avoided-production credit for these transfers. Assign residual treatment once by actual responsibility and destination. | unsd-cpc3-notes, ghg-product-standard |
| a_repeats | radio_assembly | Charge attributable pre-return repetition and correction to the original job. Include the resources and residuals of attempts finally closed without delivery when they match the intake scope, title and separately ordered work. Record their zero delivered items even if the fee was waived or refunded. Carry open work with its accumulated inventory to a later cohort. Report unrelated routes separately. | dx-kit-service, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gate | radio_assembly | Job eligibility and delivered service count | Work order, ownership, payment and accepted receipt ledger | Work order and unit ID, kit identity and prior purchase, owner and title evidence for kit and article, intake condition and date, conformance and holds, separate assembly line and payment evidence, workshop release, actual receipt, acceptance and recipient | Match prior acquisition and title evidence to the same identified intake and output article. Reconcile the agreed scope and paid fee with the dated and authenticated handback and acceptance records. | item | Every intake, condition change and final disposition | Reporting window and all related prior events or reliable later corroboration | One declared workshop, declared comparable kit scope and documented recipient | Assign completed jobs to the later of actual receipt and acceptance, after first complete conformance. Record and reconcile final non-delivery dates, open orders and diverted orders. Keep a received and accepted unit with payment still unverified pending, and retain its receipt and acceptance dates for later reconciliation. | Same-order purchase and title documents, paid invoice or settlement, dated conformance release, pickup receipt or delivery proof, owner acceptance and authorization where relevant |
| cp_scope | radio_assembly | Physical work coverage and repeats | Work order and station event ledger | Station, kit or article ID, physical scope, event time and status, conformance result, hold and correction IDs, overlap and meter intervals | Match each retrospective event to job and measured time coverage. Record conformance outcome only and link corrections to the original job. Check for overlaps with excluded work. | h, item | Every recorded work interval, hold and closure | All events associated with the closed cohort, including carryover | Declared workshop stations | Attribute each evidenced physical interval once. Keep any materially unresolved shared or excluded scope explicit. | Authorized event logs, timestamps, matched closure, overlap and coverage review |
| cp_hand_solder | radio_assembly | Hand-solder material, extraction and final release | Station, job, actual supply and monitoring records | kit and order, active joining and correction interval, solder chemistry and supplied form, separate flux and lot, weighing, issues, returns and stock, preassembled board and retained solder, terminal board rejection or return, separate residues, extraction and filter status, recirculation and net exhaust path, actual outdoor outlet or fugitive coverage, chemical basis, concentration, matched discharge volume and detection limit | Match attributable physical hand soldering and correction to use, actual control and final fates. Verify whether extracted air returns indoors, is captured or actually passes outdoors. | kg, h, mg/m3, m3 | Each actual station interval, capture transfer and representative monitoring period | Matched closed jobs and evidenced failed attempts or rework | In-gate hand-soldering station, traced extraction and actual external outlets | Separate actual usage and treatment records and verified final emitted species masses | Job and lot use records, source map and coverage, control status, waste receipts and sampling evidence |
| cp_material | radio_assembly | Kit inputs, parts, complete article, rejects and material disposition | Owner custody, workshop stock, weighing and fate ledgers | Job and part IDs, titled owner, integral items, starting and ending holdings, received and issued amounts, net mass and tare, used and unused stock, installed parts, transfer, loss, actual waste receiver and treatment | Trace identified materials through intake, work in progress and fate. Use calibrated net scales or traceable item-specific mass evidence. Verify the recipient and responsibility for material sent for treatment. | kg, item | Each intake, stock change, placement or outward transfer | Beginning holdings through closure for the cohort, plus treatment corroboration | Workshop stores and the evidenced first recipient or treatment facility | Balance customer custody and provider material separately. Cross-check accepted net radio mass against incorporated parts and provider material retained in the article. | Matched tally, scale checks, ownership and custody evidence, treatment and authorized disposition records |
| cp_packaging | radio_assembly | Packaging receipts, issue, reuse and discard | Packaging stock, weighing and handback ledger | Container and material ID, owner or supplier, inbound condition, net mass, issue, returned stock, handover, reuse, discard and actual receiver | Match actual packing use, source and net quantities to the job, then record its handover or disposal. Separate each packaging material and avoid repeating nested weights. | kg | Each packaging receipt, issue and fate | Same closed cohort, with retained package stock reconciled across periods | Workshop receipt, store and release areas | Reconcile receipts and opening stock to transfers, actual loss or disposal and closing stock by identified material and owner. | Recorded tare, stock balance, return or receiver evidence |
| cp_meter | radio_assembly | Attributable workshop electricity | Meter and station interval records | Supply geography and voltage, meter boundary and ID, calibration, clock, start/end readings, job and load state, separately measured circuits, shared load and overlap | Read net attributable increments from reconciled job or branch meters and join to the work event log. Subtract verified submeter overlap from the shared pool before any causal allocation. | kWh, h | Each attributable interval and supply reconciliation period | Full physical work history for the closed cohort, including earlier-period effort | Declared workshop and documented meter coverage | Sum attributable direct increments and supported shares from the residual metered pool. Reconcile against the measured boundary, including out-of-scope and unresolved increments. | Original readings, device or calibration check, matched interval timestamps, supply reconciliation and uncertainty record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_closed_services | radio_assembly_service | N is the count of unique eligible work order and completed unit pairs with verified payment, first complete conformance and actual accepted return assigned to the declared site, route and closure period. Use final closure in that period for eligible attempts with no delivered item. Preserve all prior attributable work for those closed jobs. Keep open jobs and their loads in a carryover ledger. | cp_gate, cp_scope | N in item and reconciled matched job cohort | unsd-cpc3-notes, dx-kit-service |
| normalize_exchange | all inventory rows | Divide each applicable numerator measured for the matched closed cohort by N. Use the closed eligible jobs and their matched history for both the exchange totals and service count. If N equals zero or a material boundary remains unresolved, preserve absolute observations and withhold the normalized dataset. | cp_gate, cp_scope, cp_material, cp_packaging, cp_meter, cp_hand_solder, reconcile_hand_solder_fates, N | Exchange quantity per reference flow | ghg-product-standard |
| reconcile_material | radio_assembly | Reconcile opening holdings plus receipts against installed or transferred amounts, actual waste or losses and closing holdings for each material and owner. For mass of the accepted radio, compare the measured net amount with the sum of installed customer parts and retained provider inputs. Reconcile integrated or nested items only at their documented accounting level. Investigate differences beyond stated combined uncertainty. | cp_material, cp_packaging | Separate custody, shop material, radio and packaging balances with explained differences | ghg-product-standard |
| reconcile_hand_solder_fates | Actual hand soldering and final release | Reconcile opening stock and issues less unused returns and closing stock by actual supplied form. Track retained joint material, complete returned or discarded boards, separate solder residues, loaded media, removed deposits and verified final emissions on compatible bases. Recirculation stays internal. Captured material still held by discarded media follows the same transferred waste. Check whether indoor return air later leaves through a documented external ventilation path. Use only actual eligible soldering events, formulation and controls. Obtain representative final outdoor species mass or multiply matching concentration by net discharged volume for the same conditions and interval, converted to kg. An estimate must match the hand process, solder and flux system, activity and actual control coverage. Room readings, totals expressed as formaldehyde, laboratory identification, alloy or formulation composition do not establish individual outdoor species mass. Add an individual elementary flow only with verified compound or particle basis and actual environmental discharge evidence. Preserve detection limits, uncovered periods and unresolved differences. | cp_hand_solder, cp_scope, cp_material | Physical station intervals, raw material use, disjoint fates and verified final species masses | rosin-solder-primary-aldehyde-experiment, niosh-rosin-solder, dguv-solder-fume-capture |
| attribute_electricity | grid_electricity_in | Sum direct measured job increments and causal shares from independently measured remaining physical load. Use mutually exclusive meter intervals or branches and account for all in-scope, excluded and unresolved shares. Divide by N, preserving kWh or converting once to MJ with the stated factor. | cp_meter, cp_scope, N | Attributable electricity and reconciliation, per delivered service | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_joint_gate | Same job and article | Link the previously acquired unstarted kit to the new complete radio, customer title throughout, paid assembly fee, documented conformance, accepted return and the same owner's receipt. | cp_gate, work order and purchase or ownership record, paid line item, conformance closure and authenticated handback |
| dq_interval | Energy and physical work | Document meter boundaries, calibration, timestamps, matching work history, coverage and causal shares. Keep inseparable physical and excluded work explicit. | cp_scope, cp_meter, raw readings, overlap and meter reconciliation |
| dq_mass_fate | Parts, packing, finished article and residuals | Record tare and mass source, check balances at the same physical state and scope, and retain actual recipient and treatment evidence. Flag unknown amounts, unresolved paths and justified verified absences separately. | cp_material, cp_packaging, inventory, weight and disposition records |
| dq_representative | Dataset interpretation | State site, period, comparable kit population and eligible closures, including failure and carryover counts. Disclose exclusions and data gaps, uncertainty in meter, mass and shared attribution, and sensitivity where those gaps can change conclusions. | Closed-cohort ledger, meter and weighing checks, attribution and uncertainty review |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_category | radio_assembly | Check that the incoming kit had been previously acquired and was unstarted, that the completed article is an enclosed standalone nonbroadcast civilian two-way amateur radio, and that the same customer retained title to the principal inputs and complete output. Flag combined goods transactions and work on previously started kits or existing radios. | unsd-cpc3-notes, unsd-isic4-2630, dx-kit-service |
| v_delivery | radio_assembly_service | Reconcile and deduplicate unit and job IDs across the paid fee, dated complete-article conformance, unconditional acceptance and actual receipt evidence. Check authorization and hold closure. Count unresolved, failed, conditional, duplicate and open events as no delivery. Require N greater than zero for a normalized dataset. | unsd-cpc3-notes, dx-kit-service |
| v_cohort | radio_assembly | Confirm the numerator and denominator use the same site, declared route and closure period. Verify inclusion of eligible failed work and associated records, and carryover without duplication. Flag meter overlaps, unsupported causal shares and consequential unseparated scope. | ghg-product-standard |
| v_material | radio_assembly | Check for nested mass duplication, unaccounted material or packaging, unverified waste destination, and double attribution of upstream inputs or actual treatment. Compare the material balances with stated uncertainty and identify any consequential unexplained differences. | unsd-cpc3-notes, ghg-product-standard |
| v_exchange | radio_assembly | Require positively identified exchanges and compatible native property and unit for a linked dataset. Keep unresolved links visible in coverage and mark material binding or measurement gaps incomplete. A physical radio or generic hardware flow cannot identify the fee-based service. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Workshop service unit process per first accepted returned radio, with a separate physical custody schedule. |
| downstream_use | Link once to a separately specified radio model on the same kit and gate basis, accounting for actual kit manufacture and logistics outside the workshop in that physical model. |
| allowed_use | Physical production accounting for a comparable kit scope, workshop route, same-owner title and confirmed acceptance and actual return, using supported attribution and coverage. |
| excluded_use | Own-account goods, unspecified assemblies, combined excluded activities, product life-cycle or performance comparisons, technical operating guidance, later repair, use or disposal. |
| required_metadata | Site and period, kit and article identification, title, separate paid fee, conformance, actual receipt and acceptance, matched cohort, measurements, residual and packaging status, external logistics exclusions, and all unresolved links. |
| required_quality_disclosure | Show starting and closing cohort, eligible failures, open and excluded work, meter and custody coverage, uncertainty, allocation sensitivity and remaining material or destination gaps. |
| update_trigger | Change in the kit or principal parts boundary, ownership or fee terms, acceptance gate, work or meter segregation, retained inputs, or measured material fate that changes applicability or representativeness. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | CPC 3.0 Explanatory Notes, printed pages 473 and 481. Division 88 ownership and paid fee basis and the communication equipment manufacturing service referral. |
| unsd-isic4-2630 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2630 | ISIC Rev. 4 class 2630 complete communications equipment context and exclusion of standalone electronic components and subassemblies. |
| unsd-cpc3-radio-goods | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/47223 | Contextual goods subclass for eligible two-way radiotelephonic or radiotelegraphic apparatus. |
| dx-kit-service | extension_guidance | https://dxrepair.com/kit-assembly/ | Independent provider terms and actual offering for customer-supplied kit assembly, condition screening, quoted work, complete-article inspection and arranged return. |
| qrp-qmx-product | extension_guidance | https://qrp-labs.com/qmx/ | Manufacturer evidence of the physical kit and complete enclosed article distinction, including separately available case and the presence of factory-fitted hardware in an unstarted kit. |
| qrp-assembled-orders | extension_guidance | https://www.qrp-labs.com/qcxmini/assembled.html | Manufacturer assembled-goods order evidence, as commercial context separate from the continuous-owner service. |
| rosin-solder-primary-aldehyde-experiment | literature | https://pubmed.ncbi.nlm.nih.gov/10772621/ | Smith et al. (2000) heated rosin-core wire and liquid rosin flux and identified conditional gas-phase compounds. Actual formulation, analytical blanks and site discharge require independent evidence. |
| niosh-rosin-solder | official_guidance | https://www.cdc.gov/niosh/npg/npgd0547.html | Formulation-dependent rosin products. The occupational “as formaldehyde” convention is not an emitted formaldehyde mass. |
| dguv-solder-fume-capture | literature | https://www.dguv.de/ifa/forschung/projektverzeichnis/bia_3060-2.jsp | BIA 3060 standardized manual soldering study distinguishes capture, gas and particle filters and the influence of actual equipment. Assigns no workshop configuration or release rate. |
| ghg-product-standard | standard | https://ghgprotocol.org/product-standard | Product Life Cycle Accounting and Reporting Standard as general support for boundary, metered inventory, physical attribution, allocation and uncertainty principles. |
